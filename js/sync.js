import { SYNC_URL, SYNC_KEY } from './sync-config.js';
import { exportProgress, validateImport } from './engine.js';

const AUTH_KEY = 'insel-deutsch-cloud-auth-v1';
const BASE_KEY = 'insel-deutsch-cloud-base-v1';
const TABLE = 'insel_deutsch_progress';
export const syncConfigured = Boolean(SYNC_URL && SYNC_KEY);
const read = key => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };
const remove = key => { try { localStorage.removeItem(key); } catch {} };
export const snapshot = state => JSON.parse(exportProgress(state)).state;
export const canonical = value => JSON.stringify(value, (k,v) => v && typeof v === 'object' && !Array.isArray(v)
  ? Object.fromEntries(Object.keys(v).sort().map(key => [key,v[key]])) : v);
const meaningful = s => !!(s.xp || Object.keys(s.activity).length || Object.keys(s.lessons).length || Object.keys(s.cards).length || s.bookmarks.length);
export function decideSync(local, remote, baseHash, localHash, remoteHash) {
  if (!remote) return 'create';
  if (localHash === remoteHash) return 'equal';
  if (baseHash) {
    if (localHash === baseHash) return 'pull';
    if (remoteHash === baseHash) return 'push';
    return 'conflict';
  }
  if (!meaningful(local)) return 'pull';
  // A new login must never overwrite established cloud data.
  return 'conflict';
}
async function hash(value) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(canonical(value)));
  return Array.from(new Uint8Array(digest), b=>b.toString(16).padStart(2,'0')).join('');
}
async function request(path, { method='GET', body, token, prefer }={}) {
  const response = await fetch(SYNC_URL.replace(/\/$/,'')+path,{
    method, headers:{apikey:SYNC_KEY, 'Content-Type':'application/json',
      ...(token?{Authorization:'Bearer '+token}:{}), ...(prefer?{Prefer:prefer}:{})},
    ...(body===undefined?{}:{body:JSON.stringify(body)}), cache:'no-store',
    signal: typeof AbortSignal !== 'undefined' && AbortSignal.timeout ? AbortSignal.timeout(15000) : undefined
  });
  const result = await response.json().catch(()=>null);
  if (!response.ok) {
    const error = new Error(result?.msg || result?.message || result?.error_description || 'Cloud request failed.');
    error.status=response.status; throw error;
  }
  return result;
}
export function createSync({getState, apply, onStatus, canApply, ids}) {
  let auth = read(AUTH_KEY), busy = false, timer = null, conflict = null, status='idle', generation=0, pending=false;
  const setStatus = s => {status=s;onStatus?.();};
  const getInfo=()=>({configured:syncConfigured,email:auth?.user?.email||'',connected:!!auth?.refresh_token,status,conflict});
  function saveAuth(data) {
    auth={access_token:data.access_token,refresh_token:data.refresh_token,user:data.user||auth?.user,
      expires_at:data.expires_at||Math.floor(Date.now()/1000)+(data.expires_in||3600)};
    write(AUTH_KEY,auth);
  }
  async function token() {
    if (!auth?.refresh_token) throw new Error('Sign in first.');
    if (auth.expires_at > Date.now()/1000+60) return auth.access_token;
    const g=generation;
    try {
      const updated=await request('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:{refresh_token:auth.refresh_token}});
      if(g!==generation) throw new Error('Signed out.');
      saveAuth(updated);return auth.access_token;
    } catch(e) {
      if(g===generation && [400,401,403].includes(e.status)){auth=null;remove(AUTH_KEY);setStatus('signin');}
      throw e;
    }
  }
  async function signIn(email,password,signup=false) {
    if(!syncConfigured || busy) return;
    busy=true; const g=++generation; setStatus('connecting');
    try {
      const data=await request(signup?'/auth/v1/signup?redirect_to='+encodeURIComponent('https://petrrsim.github.io/madeira-deutsch/'):'/auth/v1/token?grant_type=password',{method:'POST',body:{email,password}});
      if(g!==generation)return;
      if(!data?.access_token){setStatus('confirm');return;}
      saveAuth(data); conflict=null; setStatus('waiting');
    }catch(e){if(g===generation)setStatus('loginError');}
    finally{busy=false;if(auth?.refresh_token) schedule(0);}
  }
  async function signOut() {
    generation++;clearTimeout(timer);pending=false;conflict=null;
    const old=auth;auth=null;remove(AUTH_KEY);setStatus('idle');
    if(old?.access_token) await request('/auth/v1/logout?scope=local',{method:'POST',token:old.access_token}).catch(()=>{});
  }
  const baseFor = user => {const base=read(BASE_KEY);return base?.user===user?base:null;};
  const remember = (user, fingerprint) => write(BASE_KEY,{user,fingerprint});
  function schedule(delay=600) {
    if(!syncConfigured || !auth?.refresh_token || conflict)return;
    clearTimeout(timer);timer=setTimeout(()=>run(),delay);
  }
  async function run(choice=null) {
    if(!syncConfigured||!auth?.refresh_token)return;
    if(busy){pending=true;return;}
    if(conflict&&!choice)return;
    busy=true;const g=generation; let retry=false;
    setStatus('syncing');
    try {
      const access=await token(), user=auth.user.id;
      const previous=read(BASE_KEY);
      if(previous?.user && previous.user!==user && meaningful(snapshot(getState()))){setStatus('accountMismatch');return;}
      const path='/rest/v1/'+TABLE+'?user_id=eq.'+encodeURIComponent(user);
      const rows=await request(path+'&select=revision,state',{token:access});
      if(g!==generation)return;
      const row=rows?.[0]||null;
      const local=snapshot(getState()), localHash=await hash(local);
      const remote=row?validateImport(row.state,ids):null, remoteHash=remote?await hash(remote):null;
      if(g!==generation)return;
      let action=decideSync(local,remote,baseFor(user)?.fingerprint,localHash,remoteHash);
      if(choice) {
        // A conflict resolution is valid only for the exact versions shown.
        if(!conflict||conflict.revision!==row?.revision||conflict.localHash!==localHash||conflict.remoteHash!==remoteHash) choice=null;
        if(choice) action=choice==='cloud'?'pull':'push';
      }
      if(action==='conflict'){
        conflict={local,remote,localHash,remoteHash,revision:row.revision};
        setStatus('conflict');return;
      }
      if(action==='pull'){
        if(!canApply() || canonical(snapshot(getState()))!==canonical(local)){
          conflict=null; setStatus('waiting');return;
        }
        apply(remote,choice); remember(user,remoteHash);
      }else if(action==='create'){
        // A competing first upload gets a 409 and must be re-read, never upserted.
        try {await request('/rest/v1/'+TABLE,{method:'POST',token:access,body:{user_id:user,state:local,revision:1},prefer:'return=minimal'});}
        catch(e){if(e.status===409){retry=true;return;}throw e;}
        if(g!==generation)return;
        remember(user,localHash);
      }else if(action==='push'){
        const updated=await request(path+'&revision=eq.'+row.revision,{method:'PATCH',token:access,
          body:{state:local,revision:row.revision+1},prefer:'return=representation'});
        if(g!==generation)return;
        if(!Array.isArray(updated)||updated.length!==1){retry=true;return;}
        remember(user,localHash);
      }else{remember(user,localHash);}
      conflict=null;setStatus('synced');
      if(canonical(snapshot(getState()))!==canonical(action==='pull'?remote:local))retry=true;
    }catch(e){
      if(g===generation)setStatus(auth?'offline':'signin');
    }finally{
      busy=false;
      if((retry||pending)&&!conflict){pending=false;schedule(250);}
    }
  }
  function resolve(choice){if(conflict && !busy) return run(choice);}
  function syncNow(){if(!conflict)return run();}
  return {getInfo,signIn,signOut,schedule,syncNow,resolve};
}
