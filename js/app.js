import { course } from '../data/course.js';
import { tr, localize, currentLanguage, setLanguage } from './i18n.js';
import { createSync } from './sync.js';
import { defaultState, loadState, saveState, todayKey, checkAnswer, recordAnswer, completeLesson, getStats, getDueCards, validateImport, exportProgress, toggleBookmark } from './engine.js';

const $ = (selector, root = document) => root.querySelector(selector);
const escape = (value = '') => String(value).replace(/[&<>"']/g, x => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const icons = {
  compass:'<circle cx="12" cy="12" r="9"/><path d="m16.2 7.8-2.6 5.8-5.8 2.6 2.6-5.8z"/>',
  route:'<circle cx="6" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><path d="M8 6h7a4 4 0 0 1 0 8H9a4 4 0 0 0 0 8h6M4 13v5"/>',
  repeat:'<path d="m17 2 4 4-4 4M3 11V8a2 2 0 0 1 2-2h16M7 22l-4-4 4-4m14-1v3a2 2 0 0 1-2 2H3"/>',
  chat:'<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z"/><path d="M8 10h8m-8 4h5"/>',
  book:'<path d="M12 5c-3-2-7-2-10-1v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-3-1-7-1-10 1zm0 0v15"/>',
  chart:'<path d="M4 3v18h17M8 16v-4m5 4V8m5 8V5"/>',
  settings:'<path d="m9 3-1 3-3 1-2 4 2 2v3l3 2 1 3h6l1-3 3-2v-3l2-2-2-4-3-1-1-3z"/><circle cx="12" cy="12" r="3"/>',
  arrow:'<path d="M5 12h14m-5-5 5 5-5 5"/>',
  chevron:'<path d="m9 5 7 7-7 7"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  flame:'<path d="M12 3c2 5 5 5 5 9 1-1 2-3 2-3 4 7 1 13-7 13-7 0-10-7-5-13 0 4 2 5 2 5 0-5 3-7 3-11z"/>',
  bolt:'<path d="m13 2-9 12h7l-1 8 10-12h-7z"/>',
  star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  x:'<path d="m6 6 12 12M6 18 18 6"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  leaf:'<path d="M20 3C10 2 3 6 3 13a7 7 0 0 0 7 7c7 0 10-7 10-17zM3 21 15 9"/>',
  mountain:'<path d="m3 20 7-14 3 6 2-4 6 12zM7 12l3 2 3-2"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>',
  flag:'<path d="M4 22V3m0 1c6-4 10 4 16 0v10c-6 4-10-4-16 0"/>',
  bookmark:'<path d="M6 3h12v18l-6-4-6 4z"/>',
  search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
  upload:'<path d="M12 16V4m-5 5 5-5 5 5M4 16v5h16v-5"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v1"/>',
  light:'<path d="M8 17h8m-8 3h8m-9-8a7 7 0 1 1 10 0c-1 1-1 3-1 3H8s0-2-1-3"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-6 6-6 12 0 18 6-6 6-12 0-18"/>',
  trophy:'<path d="M7 3h10v6a5 5 0 0 1-10 0V3zm10 1h4v3a4 4 0 0 1-4 4M7 4H3v3a4 4 0 0 0 4 4m5 3v7m-5 0h10"/>',
  keyboard:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 12h.01M10 12h.01M14 12h.01M18 12h.01M7 16h10"/>',
  boat:'<path d="M12 2v14m0-13 7 10h-7M3 16h18l-4 5H7zM10 7l-5 6h5"/>',
  wifi:'<path d="M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0m-11 4a6 6 0 0 1 8 0m-4 4h.01"/>',
};
const icon = (name, cls = '') => `<svg class="icon ${cls}" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.compass}</svg>`;
const shuffle = list => {const a = [...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const id = () => globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;

const lessons = new Map(course.lessons.map(l => [l.id, l]));
const allCards = course.lessons.flatMap(l => [
  ...l.words.map(w => ({...w,type:'word',lessonId:l.id,unitId:l.unitId})),
  ...l.phrases.map(p => ({...p,type:'phrase',lessonId:l.id,unitId:l.unitId})),
  {id:`${l.id}-dialogue`,de:l.dialogue.reply,en:l.dialogue.replyEn,alternatives:l.dialogue.alternatives || [],hint:l.dialogue.hint,type:'dialogue',lessonId:l.id,unitId:l.unitId}
]);
const cards = new Map(allCards.map(c => [c.id,c]));
const words = allCards.filter(c => c.type === 'word');
// Confirmation emails may include a URL fragment containing auth credentials.
// We deliberately use manual password sign-in after confirmation; remove the fragment.
if (/(?:^#|&)access_token=/.test(location.hash) || /(?:^#|&)refresh_token=/.test(location.hash)) history.replaceState(null,'',location.pathname+'#settings');
const loaded = loadState();
let state = loaded.state;
let storageWarning = loaded.warning;
const validPages = ['learn','review','tours','words','progress','settings'];
let page = validPages.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'learn';
let session = null;
const ui = {unit:null,query:'',wordFilter:'all',wordUnit:'all',tour:course.tours[0].id,showEnglish:true,expandedWord:null,offline:false,updateWaiting:null,updateRequested:false};
const app = $('#app');
const modal = $('#modal');
let toastTimer;

const syncText = (de,en) => currentLanguage()==='de'?de:en;
const syncClient = createSync({
  getState:()=>state,
  canApply:()=>!session && !modal.open,
  ids:{lessonIds:[...lessons.keys()],cardIds:[...cards.keys()]},
  apply:(remote,choice)=>{
    const next={...remote,activeSession:choice==='cloud'?null:state.activeSession};
    const result=saveState(next);storageWarning=result.warning||null;
    if(!result.ok)throw new Error('Local progress could not be saved.');
    state=next;session=null;render();
  },
  onStatus:()=>{
    const section=$('#cloud-sync');
    if(section){section.outerHTML=renderCloudSync();localize($('#cloud-sync'));}
    const indicator=$('#sync-indicator');
    if(indicator){const info=syncClient.getInfo();indicator.textContent=info.connected?(info.status==='synced'?'☁ ✓':info.status==='conflict'?'☁ !':'☁ …'):'☁';}
  }
});
function renderCloudSync(){
  const info=syncClient.getInfo(),t=syncText;
  const labels={
    idle:t('Noch nicht verbunden','Not connected'),connecting:t('Verbindung wird hergestellt …','Connecting…'),
    confirm:t('Bestätige deine E-Mail und melde dich danach an.','Confirm your email, then sign in.'),
    loginError:t('Anmeldung fehlgeschlagen. Prüfe deine Daten und E-Mail-Bestätigung.','Sign-in failed. Check your credentials and email confirmation.'),
    waiting:t('Synchronisierung ausstehend','Sync pending'),syncing:t('Synchronisierung läuft …','Syncing…'),
    synced:t('Fortschritt synchronisiert','Progress synchronized'),
    offline:t('Offline oder Cloud nicht erreichbar. Fortschritt bleibt lokal gespeichert.','Offline or cloud unavailable. Progress remains saved locally.'),
    signin:t('Bitte erneut anmelden.','Please sign in again.'),
    accountMismatch:t('Dieser lokale Fortschritt gehört zu einem anderen Konto. Melde dich ab und verwende dein bisheriges Konto oder exportiere und setze den lokalen Fortschritt zurück.','This local progress belongs to another account. Sign out and use your original account, or export and reset local progress.'),
    conflict:t('Beide Geräte haben unterschiedliche Fortschritte.','Both devices have different progress.')
  };
  if(!info.configured)return '<section class="card settings-card" id="cloud-sync" data-i18n-skip><h2>'+icon('globe')+' '+t('Cloud-Synchronisierung','Cloud synchronization')+'</h2><p>'+t('Die Cloud ist noch nicht eingerichtet. Dein Fortschritt bleibt lokal gespeichert.','Cloud setup is not complete. Your progress remains saved locally.')+'</p></section>';
  let content='';
  if(!info.connected){
    content='<p>'+t('Melde dich auf beiden Geräten mit demselben Konto an. Beginne auf dem Gerät mit deinem bisherigen Fortschritt.','Sign in on both devices with the same account. Start on the device with your existing progress.')+'</p><form id="cloud-login"><label>'+t('E-Mail','Email')+'<input name="email" type="email" required autocomplete="email" maxlength="254"></label><label>'+t('Passwort','Password')+'<input name="password" type="password" required autocomplete="current-password" minlength="8" maxlength="128"></label><div class="button-row"><button type="submit" class="button primary" name="mode" value="login">'+t('Anmelden','Sign in')+'</button><button type="submit" class="button secondary" name="mode" value="signup">'+t('Konto erstellen','Create account')+'</button></div></form>';
  }else{
    content='<p>'+escape(info.email)+'</p><p>'+t('XP, Lektionen, Lernserie, gemerkte Wörter und Wiederholungen werden online automatisch synchronisiert. Laufende Übungen bleiben auf dem jeweiligen Gerät.','XP, lessons, streak, saved words and reviews automatically sync online. In-progress exercises stay on each device.')+'</p><div class="button-row"><button class="button primary" data-action="sync-now">'+t('Jetzt synchronisieren','Sync now')+'</button><button class="button secondary" data-action="sync-logout">'+t('Abmelden','Sign out')+'</button></div>';
    if(info.conflict){
      const c=info.conflict;
      content+='<div class="grammar-tip"><div><strong>'+t('Wähle den Fortschritt, den du behalten möchtest.','Choose which progress to keep.')+'</strong><p>'+t('Eine Sicherung der anderen Version wird zuerst heruntergeladen.','A backup of the other version will download first.')+'</p><p>'+t('Dieses Gerät: ','This device: ')+c.local.xp+' XP · '+Object.keys(c.local.lessons).length+' '+t('Lektionen','lessons')+'</p><p>'+t('Cloud: ','Cloud: ')+c.remote.xp+' XP · '+Object.keys(c.remote.lessons).length+' '+t('Lektionen','lessons')+'</p><div class="button-row"><button class="button secondary" data-action="sync-use-cloud">'+t('Cloud übernehmen','Use cloud progress')+'</button><button class="button secondary" data-action="sync-use-local">'+t('Gerät übernehmen','Use device progress')+'</button></div></div></div>';
    }
  }
  return '<section class="card settings-card" id="cloud-sync" data-i18n-skip><h2>'+icon('globe')+' '+t('Cloud-Synchronisierung','Cloud synchronization')+'</h2><p role="status" aria-live="polite" class="offline-status '+(info.status==='synced'?'ready':'')+'">'+escape(labels[info.status]||labels.idle)+'</p>'+content+'</section>';
}
function resolveCloud(choice){
  const c=syncClient.getInfo().conflict;if(!c)return;
  // Preserve the discarded version before permitting an overwrite.
  download(exportProgress(choice==='cloud'?c.local:c.remote),'insel-deutsch-conflict-backup-'+todayKey()+'.json','application/json');
  syncClient.resolve(choice);
}

function persist() {
  const result = saveState(state);
  if (!result.ok && !storageWarning) toast(result.warning || 'Progress could not be saved. Export a backup from Settings.');
  storageWarning = result.warning || null;
  if(result.ok)syncClient.schedule(150);
}
function saveSession() {state.activeSession = session;persist();}
function toast(text) {const el=$('#toast');el.textContent=tr(text);el.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('visible'),4200);}
function nextLesson() {return course.lessons.find(l=>!state.lessons[l.id]?.completed) || course.lessons[0];}
function unitIcon(unitId) {return ({welcome:'flag',city:'pin',monte:'leaf',west:'boat',east:'sun',valley:'mountain',guide:'compass',flavours:'boat',environment:'leaf',heritage:'globe','jeep-west':'mountain','jeep-east':'compass'})[unitId] || 'compass';}
function navigate(next) {
  if (!validPages.includes(next)) return;
  if (session) {if(session.stage!=='complete')saveSession();session=null;}
  syncClient.schedule(0);
  page=next;
  history.replaceState(null,'',`#${next}`);
  render();window.scrollTo({top:0,behavior:'instant'});
  $('#main')?.focus({preventScroll:true});
}
function namedGerman(value) {
  const match=String(value).match(/^(der|die|das) (.+)$/);
  return match?`<span class="article article-${match[1]}">${match[1]}</span> ${escape(match[2])}`:escape(value);
}
function percent(n,d) {return d?Math.min(100,Math.round(n/d*100)):0;}
function shell(content) {
  const stats=getStats(state),due=getDueCards(state,allCards).length;
  const nav=[['learn','route','Learn'],['review','repeat','Review'],['tours','chat','Tour practice'],['words','book','Wordbook'],['progress','chart','Your progress']];
  return `<div class="app-shell"><aside class="sidebar" aria-label="Main navigation">
    <a class="brand" href="#learn" data-page="learn"><span class="brand-icon">${icon('compass')}</span><span>Insel<span class="brand-light">Deutsch</span><small>A LITTLE GERMAN. EVERY DAY.</small></span></a>
    <div class="sidebar-caption">YOUR LEARNING SPACE</div><nav>${nav.map(([key,img,label])=>`<a href="#${key}" data-page="${key}" class="nav-item ${page===key?'active':''}" ${page===key?'aria-current="page"':''}>${icon(img)}<span>${label}</span>${key==='review'&&due?`<b class="nav-count">${due}</b>`:''}</a>`).join('')}</nav>
    <div class="sidebar-note"><span class="mini-flower">✳</span><strong>Made for your Madeira.</strong><p>Real places. Real guests.<br>German you can use today.</p><span class="coordinate">32.65° N &nbsp; 16.91° W</span></div>
    <div class="sidebar-bottom"><a href="#settings" data-page="settings" class="nav-item ${page==='settings'?'active':''}">${icon('settings')}<span>Settings & backup</span></a><div class="profile"><span class="avatar">${escape((state.profile.name||'P').slice(0,1).toUpperCase())}</span><div><strong>${escape(state.profile.name)}</strong><small>B1 refresher · Tour guide</small></div><span class="german-flag" aria-label="German"></span></div></div>
  </aside><div class="main-wrap"><header class="topbar"><div class="mobile-brand">${icon('compass')} InselDeutsch</div><div class="location-label">${icon('pin')} FUNCHAL, MADEIRA <span class="topbar-dot"></span> YOUR GERMAN COMEBACK</div><div class="top-stats"><button class="small-button" id="sync-indicator" data-page="settings" title="Cloud synchronization" style="padding:4px 8px;white-space:nowrap;min-width:0">${syncClient.getInfo().connected?(syncClient.getInfo().status==='synced'?'☁ ✓':'☁ …'):'☁'}</button><button class="small-button" style="padding:4px 8px;white-space:nowrap;min-width:0" data-action="language" aria-label="Switch interface language">${currentLanguage()==='de'?'EN':'DE'}</button><span title="Consecutive days of practice">${icon('flame')} <b>${stats.streak}</b><span class="stat-label">day${stats.streak===1?'':'s'}</span></span><span title="Total experience points">${icon('bolt')}<b>${stats.totalXp}</b><span class="stat-label">XP</span></span><button class="icon-button mobile-settings" data-page="settings" aria-label="Open settings and backup">${icon('settings')}</button></div></header>
  ${storageWarning?`<div class="storage-alert" role="alert">${icon('info')} ${escape(storageWarning)} <button data-page="settings">Open backup settings</button></div>`:''}
  <main id="main" class="content" tabindex="-1">${content}</main><footer class="page-footer"><span>Built for your next “Guten Tag”.</span><button data-page="settings">${icon('keyboard')} Text only · At your pace</button></footer></div>
  <nav class="mobile-nav" aria-label="Mobile navigation">${nav.map(([key,img,label])=>`<a href="#${key}" data-page="${key}" class="${page===key?'active':''}" ${page===key?'aria-current="page"':''}>${icon(img)}<span>${key==='tours'?'Tours':key==='progress'?'Progress':label}</span>${key==='review'&&due?'<i></i>':''}</a>`).join('')}</nav></div>`;
}

function islandArt() {
  return `<svg class="island-art" viewBox="0 0 390 260" fill="none" aria-hidden="true"><circle cx="280" cy="75" r="43" fill="#EACA74"/><path d="M20 207c92-23 222-31 359-7v60H20z" fill="#91C5B2"/><path d="m8 198 88-127 69 84 54-66 136 112z" fill="#6CA591"/><path d="m94 74 9 45 14-14 50 53-18-36z" fill="#B0D5BD"/><path d="m203 124 16-35 33 37-18-9-7 12-10-9z" fill="#B0D5BD"/><path d="M19 219c61-61 151-49 199-11 34 27 109 33 165 12" stroke="#EAF1DB" stroke-width="25"/><path d="M19 219c61-61 151-49 199-11 34 27 109 33 165 12" stroke="#6CA591" stroke-width="2" stroke-dasharray="7 9"/><path d="M49 105h31m-16-9h24M305 130h27m-13-10h28" stroke="#E7F1DC" stroke-width="5" stroke-linecap="round"/><g transform="translate(161 114) rotate(8)"><ellipse cx="61" cy="93" rx="66" ry="10" fill="#4C8873" fill-opacity=".25"/><path d="M12 39h64l25 24v24H5V55z" fill="#F2BC5D"/><path d="M25 14h47l14 46H17z" fill="#FBE3AE"/><path d="M34 22h28v30H24z" fill="#28594C"/><path d="M69 22h8l10 30H69z" fill="#28594C"/><path d="M20 15h59" stroke="#164A3A" stroke-width="9" stroke-linecap="round"/><path d="M15 61h75v9H15z" fill="#D89A38"/><rect x="10" y="78" width="92" height="10" rx="4" fill="#153F36"/><circle cx="28" cy="88" r="14" fill="#153F36"/><circle cx="28" cy="88" r="6" fill="#F6E8CE"/><circle cx="83" cy="88" r="14" fill="#153F36"/><circle cx="83" cy="88" r="6" fill="#F6E8CE"/><rect x="93" y="65" width="10" height="8" rx="3" fill="#FFF2C6"/><path d="M53 62v18M6 52h10" stroke="#153F36" stroke-width="3"/><circle cx="47" cy="37" r="6" fill="#F1B482"/><path d="M40 52v-7c0-6 14-6 14 0v7" fill="#72A58C"/></g><path d="M320 202v-57m0 14c-19-24-35-15-35-15 17 2 25 11 35 15zm0-6c8-30 25-27 25-27-13 7-17 17-25 27zm0 6c23-19 35-5 35-5-13-2-23 0-35 5z" stroke="#1F5A44" stroke-width="5" stroke-linejoin="round"/><path d="m145 40 4-7 4 7m-4-7v16" stroke="#6A9C80" stroke-width="3"/><circle cx="52" cy="155" r="4" fill="#EACA74"/><path d="m359 64 2-8 2 8 8 2-8 2-2 8-2-8-8-2z" fill="#A2BE87"/></svg>`;
}

function dailyCard() {
  const s=getStats(state),goal=state.profile.dailyGoal,progress=percent(s.todayXp,goal);
  const week=[];
  const current=todayKey();
  for(let offset=6;offset>=0;offset--){const d=new Date(`${current}T12:00:00Z`);d.setUTCDate(d.getUTCDate()-offset);const key=d.toISOString().slice(0,10);week.push({label:d.toLocaleDateString(currentLanguage(),{weekday:'narrow',timeZone:'UTC'}),active:!!state.activity[key]?.answers,today:offset===0});}
  return `<section class="card daily-card"><div class="section-heading"><h2>Your daily goal</h2><button class="icon-button" data-action="goal" aria-label="Change daily XP goal">${icon('settings')}</button></div><div class="goal-display"><div class="goal-ring" style="--progress:${progress}%"><span>${icon(progress>=100?'check':'bolt')}<b>${s.todayXp}</b><small>/ ${goal} XP</small></span></div><div><strong>${progress>=100?'Goal reached!':'Small steps.<br>Big confidence.'}</strong><p>${progress>=100?'A good day for your German.':`${Math.max(0,goal-s.todayXp)} XP to your daily goal`}</p></div></div><div class="week-strip">${week.map(d=>`<div class="week-day ${d.active?'done':''} ${d.today?'today':''}"><span>${d.label}</span><b>${d.active?icon('check'):'·'}</b></div>`).join('')}</div><div class="streak-note">${icon('flame')} <span>${s.streak?`<strong>${s.streak}-day streak.</strong> Keep your German growing.`:'Your first lesson starts your streak.'}</span></div></section>`;
}

function renderLearn() {
  const next=nextLesson(),day=course.lessons.indexOf(next)+1,s=getStats(state),due=getDueCards(state,allCards).length;
  const expanded=ui.unit||next.unitId;
  const complete=s.lessonsCompleted===course.lessons.length;
  return `<div class="page-heading"><div><div class="eyebrow">YOUR ISLAND. THEIR LANGUAGE.</div><h1>Willkommen zurück, <span data-i18n-skip>${escape(state.profile.name)}</span><span class="heading-dot">.</span></h1><p>Bring your German back to life, one tour at a time.</p></div><span class="level-chip">${icon('leaf')} A2 → B1 REFRESHER</span></div>
  <div class="dashboard-grid"><div class="learning-column"><section class="hero"><div class="hero-copy"><span class="hero-kicker"><span></span> ${complete?'YOUR JOURNEY CONTINUES':`DAY ${String(day).padStart(2,'0')} OF ${course.lessons.length}`} · ABOUT 8 MIN</span><h2>${complete?'Ready for another<br>great tour?':escape(next.title)}</h2><p>${complete?'Keep your vocabulary fresh with a quick review or a new conversation.':escape(next.subtitle)}</p><button class="button primary hero-button" data-action="${state.activeSession?'resume':'lesson'}" ${state.activeSession?'':`data-id="${next.id}"`}>${state.activeSession?'Continue your session':complete?'Practise again':"Start today’s lesson"}${icon('arrow')}</button><span class="hero-footnote">${icon('keyboard')} 5 words · Useful phrases · A guest conversation</span></div>${islandArt()}</section>
  <section class="route-section"><div class="section-heading route-heading"><div><span class="eyebrow">ONE CONFIDENT GUIDE, STEP BY STEP</span><h2>Your learning route</h2></div><span class="muted">${s.lessonsCompleted} / ${course.lessons.length} lessons</span></div><div class="course-progress"><span style="width:${percent(s.lessonsCompleted,course.lessons.length)}%"></span></div>
  <div class="units">${course.units.map((unit,u)=>{const unitLessons=unit.lessonIds.map(x=>lessons.get(x)).filter(Boolean);const done=unitLessons.filter(l=>state.lessons[l.id]?.completed).length;return `<section class="unit ${expanded===unit.id?'expanded':''}" style="--unit-color:${['#397d62','#bc8752','#728656','#618d9e','#b8815b','#847596','#497d77'][u] || unit.color}"><button class="unit-summary" data-action="unit" data-id="${unit.id}" aria-expanded="${expanded===unit.id}"><span class="unit-icon">${icon(unitIcon(unit.id))}</span><span class="unit-text"><small>CHAPTER ${String(u+1).padStart(2,'0')}</small><strong>${escape(unit.title)}</strong><span>${escape(unit.subtitle)}</span></span><span class="unit-count">${done} / ${unitLessons.length}</span>${icon('down','unit-chevron')}</button>${expanded===unit.id?`<div class="lesson-list">${unitLessons.map((l,i)=>{const completed=state.lessons[l.id]?.completed,current=l.id===next.id;return `<button class="lesson-row ${completed?'completed':''} ${current?'current':''}" data-action="lesson" data-id="${l.id}"><span class="lesson-step">${completed?icon('check'):current?icon('arrow'):String(i+1).padStart(2,'0')}</span><span class="lesson-row-copy"><strong>${escape(l.title)}</strong><span>${l.words.length} words · ${escape(l.level)}${completed?` · Best ${state.lessons[l.id].bestAccuracy}%`:''}</span></span>${current?'<span class="current-pill">UP NEXT</span>':completed?icon('star'):icon('chevron')}</button>`;}).join('')}</div>`:''}</section>`;}).join('')}</div><div class="path-note">${icon('info')} Follow the route, or jump to the tour you’re guiding next.</div></section></div>
  <aside class="dashboard-aside">${dailyCard()}<section class="card review-nudge"><span class="round-icon">${icon('repeat')}</span><h2>${due?`${due} things worth remembering.`:'Make it stick.'}</h2><p>${due?'A short review now makes the words easier to find on your next tour.':'Your learned words will come back just before they slip away.'}</p><button class="text-button" data-page="review">${due?'Review your words':'How review works'}${icon('arrow')}</button></section>
  <section class="phrase-of-day"><div class="eyebrow">POCKET PHRASE</div><span class="quote-mark">“</span><h3 lang="de">${escape(next.phrases[0].de)}</h3><p>${escape(next.phrases[0].en)}</p><div>${icon('pin')} FOR YOUR NEXT TOUR</div></section><button class="install-nudge" data-action="install">${icon('download')}<span>Take it on the road<small>Add InselDeutsch to your Home Screen</small></span>${icon('chevron')}</button></aside></div>`;
}

function renderReview() {
  const due=getDueCards(state,allCards),known=allCards.filter(c=>state.cards[c.id]?.seen>0),bookmarked=allCards.filter(c=>state.bookmarks.includes(c.id));
  return `<div class="page-heading"><div><div class="eyebrow">A LITTLE REPETITION GOES A LONG WAY</div><h1>Keep the words close<span class="heading-dot">.</span></h1><p>Recall them here. Find them more easily with your guests.</p></div></div><div class="review-overview"><section class="card review-hero"><div class="review-hero-icon">${icon('repeat')}</div><span class="eyebrow">READY TO REVISIT</span><h2>${due.length}<span>cards due today</span></h2><p>${due.length?'Start with up to 12 words and phrases. The trickier ones come back sooner.':known.length?'You’re caught up. Come back tomorrow, or practise a few learned words now.':'Complete a lesson to start your personal review collection.'}</p><button class="button primary" data-action="review" data-mode="due" ${due.length?'':'disabled'}>Start daily review ${icon('arrow')}</button>${!known.length?'<button class="text-button" data-page="learn">Find your first lesson →</button>':''}</section><div class="review-options"><button class="card review-option" data-action="review" data-mode="all" ${known.length?'':'disabled'}><span class="round-icon">${icon('book')}</span><div><h3>Mix it up</h3><p>Practise any of your ${known.length} learned cards.</p></div>${icon('arrow')}</button><button class="card review-option" data-action="review" data-mode="saved" ${bookmarked.length?'':'disabled'}><span class="round-icon gold">${icon('bookmark')}</span><div><h3>Your saved words</h3><p>${bookmarked.length} words and phrases you want to keep handy.</p></div>${icon('arrow')}</button><section class="card spaced-note"><h3>${icon('light')} Remembering takes a few visits.</h3><p>A correct answer without a hint moves a card to a later day: 1, 3, 7, 14, then 30 days. A mistake brings it back today. Repeating a word several times on one day won’t count as several days of recall.</p></section></div></div>${due.length?`<section class="card due-list"><div class="section-heading"><h2>In today’s review</h2><span class="muted">Words, phrases & replies</span></div>${due.slice(0,12).map(c=>`<div class="due-row"><span lang="de">${namedGerman(c.de)}</span><span lang="en" data-i18n-skip>${escape(c.en)}</span><small>${escape(c.type)}</small></div>`).join('')}${due.length>12?`<p class="muted">And ${due.length-12} more. Work through them in short sessions.</p>`:''}</section>`:''}`;
}

function renderTours() {
  const tour=course.tours.find(t=>t.id===ui.tour)||course.tours[0];
  const tourLessons=tour.lessonIds.map(x=>lessons.get(x)).filter(Boolean);
  return `<div class="page-heading"><div><div class="eyebrow">FROM YOUR SCREEN TO THE STREETS</div><h1>Your tours, auf Deutsch<span class="heading-dot">.</span></h1><p>A pocket script and a little conversation practice for every route.</p></div></div><div class="tour-layout"><aside class="tour-selector" aria-label="Choose a tour">${course.tours.map((t,i)=>`<button data-action="tour" data-id="${t.id}" class="tour-tab ${t.id===tour.id?'selected':''}" ${t.id===tour.id?'aria-pressed="true"':'aria-pressed="false"'}><span class="tour-number">${String(i+1).padStart(2,'0')}</span><span>${escape(t.shortTitle)}</span>${icon('chevron')}</button>`).join('')}</aside><section class="tour-detail"><div class="tour-banner"><span class="eyebrow">YOUR POCKET TOUR GUIDE</span><h2>${escape(tour.title)}</h2><p>${escape(tour.description)}</p><a href="${escape(tour.sourceUrl)}" target="_blank" rel="noopener noreferrer">View the original tour ${icon('arrow')}</a></div><section class="card tour-script"><div class="section-heading"><h3>${icon('book')} Your guiding notes</h3><button class="small-button" data-action="english" aria-pressed="${ui.showEnglish}">${ui.showEnglish?'Hide':'Show'} English</button></div><p class="muted">Learn these lines, then make them your own on the tour.</p>${tour.script.map((p,i)=>`<div class="script-line"><span>${String(i+1).padStart(2,'0')}</span><div><p lang="de">${escape(p.de)}</p>${ui.showEnglish?`<small>${escape(p.en)}</small>`:''}</div></div>`).join('')}</section><section class="tour-conversations"><div class="section-heading"><h3>When a guest asks…</h3><span class="muted">Guided text practice</span></div>${tourLessons.map(l=>`<button class="card dialogue-preview" data-action="dialogue" data-id="${l.id}"><span class="round-icon">${icon('chat')}</span><div><h4 lang="de">“${escape(l.dialogue.guest)}”</h4><p>${escape(l.dialogue.guestEn)}</p><small>${escape(l.dialogue.title)}</small></div>${icon('arrow')}</button>`).join('')}${!tourLessons.length?'<p>Explore the first chapter to practise welcoming your guests.</p>':''}</section><div class="tour-lesson-links"><h3>Build the vocabulary</h3>${tourLessons.map(l=>`<button class="small-button" data-action="lesson" data-id="${l.id}">${escape(l.title)} ${icon('arrow')}</button>`).join('')}</div></section></div>`;
}

function filteredWords() {
  const query=ui.query.toLocaleLowerCase().trim();
  return words.filter(w=>(ui.wordUnit==='all'||w.unitId===ui.wordUnit)&&(ui.wordFilter==='all'||ui.wordFilter==='saved'&&state.bookmarks.includes(w.id)||ui.wordFilter==='learned'&&state.cards[w.id]?.seen||ui.wordFilter==='new'&&!state.cards[w.id]?.seen)&&(!query||`${w.de} ${w.en} ${w.example}`.toLocaleLowerCase().includes(query)));
}
function wordGrid() {
  const list=filteredWords();
  return `<div class="word-count">${list.length} words ${ui.query?'matching your search':'for the road ahead'}<span>Learn nouns with their article: <b class="article-der">der</b> · <b class="article-die">die</b> · <b class="article-das">das</b></span></div>${list.length?`<div class="word-grid">${list.map(w=>{const progress=state.cards[w.id];return `<article class="card word-card"><div class="word-card-top"><span class="word-status ${progress?.streak>=3?'mastered':''}">${progress?.streak>=3?'Remembered':progress?.seen?'Learning':'New word'}</span><button class="icon-button bookmark ${state.bookmarks.includes(w.id)?'saved':''}" data-action="bookmark" data-id="${w.id}" aria-label="${state.bookmarks.includes(w.id)?'Unsave':'Save'} ${escape(w.de)}" aria-pressed="${state.bookmarks.includes(w.id)}">${icon('bookmark')}</button></div><h3 lang="de">${namedGerman(w.de)}</h3><p class="word-meaning">${escape(w.en)}</p><p class="plural">${w.plural?`Plural: <span lang="de">${escape(w.plural)}</span>`:'&nbsp;'}</p><div class="word-example"><p lang="de">${escape(w.example)}</p><small>${escape(w.exampleEn)}</small></div><button class="text-button" data-action="lesson" data-id="${w.lessonId}">${escape(lessons.get(w.lessonId).title)} ${icon('arrow')}</button></article>`;}).join('')}</div>`:`<div class="empty-state">${icon('search')}<h3>No words here yet.</h3><p>${ui.wordFilter==='saved'?'Tap the bookmark on any word to save it.':'Try another search or a different chapter.'}</p><button class="small-button" data-action="clear-search">Clear filters</button></div>`}`;
}
function renderWords() {
  return `<div class="page-heading"><div><div class="eyebrow">YOUR GROWING COLLECTION</div><h1>Words for the real world<span class="heading-dot">.</span></h1><p>${words.length} useful words, with articles, plurals, and examples from your tours.</p></div><button class="small-button" data-action="export-words">${icon('download')} Export word list</button></div><div class="word-toolbar"><label class="search-box">${icon('search')}<input id="word-search" type="search" value="${escape(ui.query)}" placeholder="Find a German or English word…" aria-label="Search German or English words"></label><label class="select-label"><span class="sr-only">Filter chapter</span><select id="word-unit"><option value="all">Every chapter</option>${course.units.map(u=>`<option value="${u.id}" ${ui.wordUnit===u.id?'selected':''}>${escape(u.title)}</option>`).join('')}</select></label></div><div class="filter-pills" aria-label="Vocabulary filters">${[['all','All words'],['learned','Learning'],['saved','Saved'],['new','Still to discover']].map(([key,label])=>`<button data-action="word-filter" data-id="${key}" class="${ui.wordFilter===key?'selected':''}" aria-pressed="${ui.wordFilter===key}">${key==='saved'?icon('bookmark'):''}${label}</button>`).join('')}</div><div id="word-results">${wordGrid()}</div>`;
}

function renderProgress() {
  const stats=getStats(state);
  const badges=[{icon:'flag',title:'First words',text:'Finish your first lesson',done:stats.lessonsCompleted>=1},{icon:'flame',title:'Finding your rhythm',text:'Practise three days in a row',done:stats.streak>=3},{icon:'book',title:'Pocket vocabulary',text:'Practise 25 different words',done:stats.wordsSeen>=25},{icon:'mountain',title:'A steady climb',text:'Finish 14 lessons',done:stats.lessonsCompleted>=14},{icon:'star',title:'Staying power',text:'Remember 20 words across 3 days',done:stats.wordsMastered>=20},{icon:'trophy',title:'Island storyteller',text:'Finish 28 lessons',done:stats.lessonsCompleted>=28},{icon:'trophy',title:'Madeira expert',text:'Finish 40 lessons',done:stats.lessonsCompleted>=40},{icon:'trophy',title:'Jeep & island guide',text:`Finish all ${course.lessons.length} lessons`,done:stats.lessonsCompleted>=course.lessons.length}];
  const days=[];const current=todayKey();for(let i=27;i>=0;i--){const d=new Date(`${current}T12:00:00Z`);d.setUTCDate(d.getUTCDate()-i);const key=d.toISOString().slice(0,10);days.push({key,day:d.getUTCDate(),value:state.activity[key]?.xp||0,answers:state.activity[key]?.answers||0});}
  return `<div class="page-heading"><div><div class="eyebrow">LOOK HOW FAR YOU’VE COME</div><h1>Confidence, collected<span class="heading-dot">.</span></h1><p>Every word you remember is another moment of connection.</p></div></div><div class="stat-grid">${[['bolt',stats.totalXp,'Total XP'],['flame',stats.streak,'Day streak'],['book',stats.wordsSeen,'Words practised'],['flag',`${stats.lessonsCompleted}/${course.lessons.length}`,'Lessons complete']].map(([img,value,label])=>`<div class="card stat-card"><span class="round-icon">${icon(img)}</span><b>${value}</b><span>${label}</span></div>`).join('')}</div><div class="progress-grid"><section class="card level-card"><div class="section-heading"><h2>Your guide level</h2><span class="level-chip">LEVEL ${stats.level}</span></div><div class="level-illustration">${icon('compass')}</div><h3>${['Finding your voice','Making connections','Island explorer','Local storyteller','Confident guide'][Math.min(4,Math.floor((stats.level-1)/3))]}</h3><p>${stats.levelProgress} / ${stats.levelTarget} XP to your next level</p><div class="course-progress"><span style="width:${percent(stats.levelProgress,stats.levelTarget)}%"></span></div><small>Game levels celebrate practice. They aren’t a language certificate.</small></section><section class="card activity-card"><div class="section-heading"><h2>Show up for yourself</h2><span class="muted">Last 28 days</span></div><div class="activity-grid">${days.map(d=>`<div class="activity-day ${d.answers?'active':''} ${d.value>=state.profile.dailyGoal?'goal':''}" title="${d.key}: ${d.value} XP, ${d.answers} answers"><span>${d.day}</span>${d.answers?icon('check'):''}</div>`).join('')}</div><p><strong>${stats.activeDays} days of practice.</strong> Your streak follows Madeira’s local date.</p><div class="activity-legend"><i></i> A little practice <i class="goal"></i> Daily goal reached</div></section></div><section class="badges-section"><div class="section-heading"><h2>Little milestones</h2><span class="muted">${badges.filter(b=>b.done).length} / ${badges.length} earned</span></div><div class="badge-grid">${badges.map(b=>`<div class="card achievement ${b.done?'earned':''}"><span>${icon(b.icon)}</span><h3>${b.title}</h3><p>${b.text}</p><small>${b.done?'EARNED':'ON YOUR WAY'}</small></div>`).join('')}</div></section><section class="card progress-explainer"><h3>${stats.wordsMastered} words with staying power</h3><p>A word counts as remembered after correct, unhinted recall on at least three different days. Your reviews help turn “I recognise that” into “I can use that”.</p><button class="text-button" data-page="review">Strengthen your vocabulary ${icon('arrow')}</button></section>`;
}

function renderSettings() {
  return `<div class="page-heading"><div><div class="eyebrow">MAKE YOURSELF AT HOME</div><h1>Your learning, your way<span class="heading-dot">.</span></h1><p>A few small settings. Then back to the good part.</p></div></div><div class="settings-grid">${renderCloudSync()}<section class="card settings-card"><h2>${icon('globe')} App language</h2><p>Choose the language of menus and explanations. English vocabulary meanings and translation tasks stay available.</p><div class="button-row"><button type="button" class="button ${currentLanguage()==='de'?'primary':'secondary'}" data-action="language" data-id="de" aria-pressed="${currentLanguage()==='de'}" data-i18n-skip>Deutsch</button><button type="button" class="button ${currentLanguage()==='en'?'primary':'secondary'}" data-action="language" data-id="en" aria-pressed="${currentLanguage()==='en'}" data-i18n-skip>English</button></div></section><section class="card settings-card"><h2>Your daily rhythm</h2><form id="settings-form"><label>Your first name<input name="name" maxlength="40" value="${escape(state.profile.name)}" required autocomplete="given-name"></label><label>Daily XP goal<select name="goal">${[[30,'A little · 30 XP'],[50,'Steady · 50 XP'],[100,'A good stretch · 100 XP'],[150,'Extra motivated · 150 XP']].map(([value,label])=>`<option value="${value}" ${state.profile.dailyGoal===value?'selected':''}>${label}</option>`).join('')}</select></label><p class="muted">A lesson takes about 8–12 minutes. Your goal is a nudge, not a limit.</p><button type="submit" class="button primary">Save preferences ${icon('check')}</button></form></section><section class="card settings-card"><h2>${icon('download')} Your iPhone companion</h2><p>In Safari, open this app, tap <strong>Share</strong>, then <strong>Add to Home Screen</strong>. If shown, leave <strong>Open as Web App</strong> on, then tap <strong>Add</strong>.</p><p>Launch it once while online to keep the lessons available offline. On Mac, use it in your browser or Safari’s <strong>File → Add to Dock</strong> where available.</p><div class="offline-status ${ui.offline?'ready':''}">${icon('wifi')} ${ui.offline?'Lessons are downloaded for offline use.':'Offline setup will finish when you are connected.'}</div>${ui.updateWaiting?'<button class="small-button" data-action="update">Install available app update</button>':''}</section><section class="card settings-card"><h2>${icon('book')} Keep your progress safe</h2><p>${syncText('Der Fortschritt wird lokal gespeichert und bei aktivierter Cloud-Synchronisierung zwischen deinen Geräten abgeglichen.','Progress is saved locally and synchronized across devices when cloud sync is enabled.')}</p><p>Export a backup, transfer it with AirDrop or Files, and import it on your other device. Import replaces that device’s progress. Clearing website data can erase local progress.</p><div class="button-row"><button class="button primary" data-action="export">${icon('download')} Export progress</button><button class="button secondary" data-action="import">${icon('upload')} Import backup</button><input id="import-file" type="file" accept="application/json,.json" hidden></div></section><section class="card settings-card"><h2>${icon('light')} How your teacher works</h2><p>This is a complete, curated course with guided text conversations. It checks prepared answers and accepted alternatives, and gives you a model reply when you need one.</p><p>Capitalisation and punctuation don’t block you. You can type <strong>ae, oe, ue, ss</strong> for <strong>ä, ö, ü, ß</strong>. Articles still matter. A natural sentence outside the listed answers may need comparing with the model.</p><p>Hints help you learn. Unhinted recall is what advances a word in your review schedule. No hearts, no lost lives, and no microphone.</p></section><section class="card settings-card sources-card"><h2>Made for your real tours</h2><p>The routes come from TukTuking and Safari Madeira. Guiding examples are original learning material, with place details checked against the sources below. Verify current opening hours, fares, and access before a real tour.</p><div class="source-links">${course.sources.map(s=>`<a href="${escape(s.url)}" target="_blank" rel="noopener noreferrer">${escape(s.title)} ${icon('arrow')}</a>`).join('')}</div></section><section class="card settings-card reset-card"><h2>Start a new chapter</h2><p>Reset your local XP, streak, lessons, saved words, and review history. Export a backup first if you may want them later.</p><button class="small-button danger" data-action="reset">Reset learning progress</button></section></div><p class="build-note">${syncText('InselDeutsch 1.4 · Nur Text · Keine Werbung · Für Madeira','InselDeutsch 1.4 · Text only · No ads · Made for Madeira')}</p>`;
}

function render() {
  if (session) return renderSession();
  const renderer={learn:renderLearn,review:renderReview,tours:renderTours,words:renderWords,progress:renderProgress,settings:renderSettings};
  app.innerHTML=shell(renderer[page]());
  localize(app);
  const skipLink = $('.skip-link'); if (skipLink) skipLink.textContent = tr('Skip to lesson content');
  document.title=`${tr({learn:'Learn',review:'Review',tours:'Your tours',words:'Wordbook',progress:'Your progress',settings:'Settings'}[page])} · InselDeutsch`;
}

function makeDeck(lesson) {
  const choices=lesson.words.slice(0,2).map(w=>({kind:'choice',cardId:w.id,options:shuffle([w.de,...shuffle(words.filter(c=>!checkAnswer(c.de,w.de,w.alternatives||[]).correct)).slice(0,3).map(c=>c.de)])}));
  return [...choices,...lesson.words.map(w=>({kind:'type',cardId:w.id})),{kind:'order',cardId:lesson.phrases[0].id,tokens:shuffle(lesson.phrases[0].de.split(/\s+/))},{kind:'type',cardId:lesson.phrases[1].id},{kind:'dialogue',cardId:`${lesson.id}-dialogue`}];
}
function startSession(mode,lessonId,deck,title) {
  const start=()=>{session={id:id(),mode,lessonId,title,stage:mode==='lesson'?'intro':'practice',studyIndex:0,deck,index:0,feedback:null,typed:'',chosen:null,order:[],hinted:false,correct:0,totalOriginal:deck.length,xpGained:0,missed:[],repairAdded:false,startedAt:Date.now()};saveSession();renderSession();window.scrollTo(0,0);};
  if(state.activeSession&&state.activeSession.stage!=='complete') confirmDialog('Start a new session?','You have a session in progress. Your earned XP and reviews are already saved; starting this one replaces the unfinished session.','Start this session',start);
  else start();
}
function startLesson(lessonId) {const l=lessons.get(lessonId);if(l)startSession('lesson',l.id,makeDeck(l),l.title);}
function startReview(mode) {
  const pool=mode==='due'?getDueCards(state,allCards):mode==='saved'?allCards.filter(c=>state.bookmarks.includes(c.id)):allCards.filter(c=>state.cards[c.id]?.seen);
  if(!pool.length){toast('There are no cards in this review yet.');return;}
  const chosen=(mode==='due'?pool:shuffle(pool)).slice(0,12);
  startSession('review',null,chosen.map(c=>({kind:c.type==='dialogue'?'dialogue':'type',cardId:c.id})),mode==='saved'?'Your saved words':mode==='due'?'A little daily recall':'Keep your words fresh');
}
function startDialogue(lessonId) {const l=lessons.get(lessonId);if(!l)return;startSession('dialogue',lessonId,[...l.phrases.map(p=>({kind:'type',cardId:p.id})),{kind:'dialogue',cardId:`${l.id}-dialogue`}],l.dialogue.title);}
function currentExercise(){return session?.deck[session.index];}

function sessionHeader() {
  const progress=session.stage==='complete'?100:session.stage==='practice'?percent(session.index,session.deck.length):0;
  return `<header class="lesson-topbar"><button class="icon-button close-session" data-action="close-session" aria-label="Save and leave lesson">${icon('x')}</button><a href="#learn" data-action="close-session" class="lesson-brand">${icon('compass')}<span>InselDeutsch</span></a><div class="lesson-track"><div><span style="width:${progress}%"></span></div><small>${session.stage==='practice'?`${session.index+1} / ${session.deck.length}`:session.stage==='complete'?'Session complete':session.stage==='study'?'Meet your new words':'A small step, a real difference'}</small></div><span class="session-xp">${icon('bolt')} ${session.xpGained} XP</span></header>`;
}
function renderSession() {
  if(!session) return render();
  let content;
  if(session.stage==='intro') content=renderIntro();
  else if(session.stage==='study') content=renderStudy();
  else if(session.stage==='complete') content=renderComplete();
  else content=renderExercise();
  app.innerHTML=`<div class="lesson-shell">${sessionHeader()}<main id="main" class="lesson-main" tabindex="-1">${content}</main></div>`;
  localize(app);
  document.title=`${tr(session.title)} · InselDeutsch`;
  if(session.stage==='practice'&&!session.feedback){const input=$('#answer-input');if(input&&matchMedia('(min-width: 760px)').matches)input.focus({preventScroll:true});}
  if(session.feedback)$('[data-action="next-exercise"]')?.focus({preventScroll:true});
  else if(session.stage==='complete') $('#main')?.focus({preventScroll:true});
}
function renderIntro() {
  const l=lessons.get(session.lessonId),unit=course.units.find(u=>u.id===l.unitId);
  return `<section class="lesson-intro"><span class="lesson-emblem">${icon(unitIcon(l.unitId))}</span><div class="eyebrow">${escape(unit.title)} · ${escape(l.level)}</div><h1>${escape(l.title)}</h1><p class="intro-subtitle">${escape(l.subtitle)}</p><div class="intro-meta"><span>${icon('clock')} 8–12 minutes</span><span>${icon('book')} 5 new words</span><span>${icon('chat')} 1 guest conversation</span></div><div class="intro-words">${l.words.map(w=>`<span lang="de">${escape(w.de)}</span>`).join('')}</div><div class="grammar-tip"><span class="round-icon gold">${icon('light')}</span><div><h3>${escape(l.tip.title)}</h3><p>${escape(l.tip.text)}</p><strong lang="de">${escape(l.tip.example)}</strong><small>${escape(l.tip.translation)}</small></div></div><button class="button primary wide" data-action="begin-study">Meet your words ${icon('arrow')}</button><button class="text-button skip-study" data-action="begin-practice">Already familiar? Go straight to practice</button></section>`;
}
function renderStudy() {
  const l=lessons.get(session.lessonId),w=l.words[session.studyIndex];
  return `<section class="study-view"><div class="eyebrow">MEET YOUR WORDS · ${session.studyIndex+1} OF ${l.words.length}</div><h1>A word for your next tour.</h1><div class="card study-card"><div class="study-card-top"><span>GERMAN → ENGLISH</span><button class="icon-button bookmark ${state.bookmarks.includes(w.id)?'saved':''}" data-action="bookmark" data-id="${w.id}" aria-label="${state.bookmarks.includes(w.id)?'Unsave':'Save'} word" aria-pressed="${state.bookmarks.includes(w.id)}">${icon('bookmark')}</button></div><h2 lang="de">${namedGerman(w.de)}</h2><p>${escape(w.en)}</p><div class="plural">${w.plural?`Plural: ${escape(w.plural)}`:'&nbsp;'}</div><div class="study-example"><span>ON YOUR TOUR</span><p lang="de">${escape(w.example)}</p><small>${escape(w.exampleEn)}</small></div></div><div class="study-dots">${l.words.map((_,i)=>`<span class="${i===session.studyIndex?'current':i<session.studyIndex?'done':''}"></span>`).join('')}</div><div class="study-buttons"><button class="button secondary" data-action="previous-word" ${session.studyIndex===0?'disabled':''}>Back</button><button class="button primary" data-action="next-word">${session.studyIndex===l.words.length-1?'Let’s practise':'Got it. Next word'} ${icon('arrow')}</button></div><p class="small-print">Read the example. Picture yourself saying it to your guests.</p></section>`;
}
function renderExercise() {
  const ex=currentExercise();if(!ex){finishSession();return '';}
  const card=cards.get(ex.cardId),l=lessons.get(card.lessonId),feedback=session.feedback;
  const headings={choice:'Find the right word.',type:card.type==='word'?'Bring this word to mind.':'Make it useful.',order:'Put the phrase together.',dialogue:'Your guest has a question.'};
  const labels={choice:'WARM UP',type:card.type==='word'?'ACTIVE RECALL':'YOUR WORDS IN ACTION',order:'BUILD A SENTENCE',dialogue:'A MOMENT ON YOUR TOUR'};
  let task='';
  if(ex.kind==='dialogue')task=`<div class="guest-message"><span class="guest-avatar">${icon('chat')}</span><div><small>YOUR GUEST</small><p lang="de">${escape(l.dialogue.guest)}</p><span>${escape(l.dialogue.guestEn)}</span></div></div><div class="reply-cue"><span>YOUR REPLY · TRANSLATE INTO GERMAN</span><p>${escape(card.en)}</p></div>`;
  else task=`<div class="translation-prompt"><span>${ex.kind==='choice'?'CHOOSE THE GERMAN':ex.kind==='order'?'BUILD THIS IN GERMAN':'TRANSLATE INTO GERMAN'}</span><p>${escape(card.en)}</p>${card.type==='word'&&/^d(er|ie|as) /.test(card.de)?'<small>Include the article: der, die, or das.</small>':''}</div>`;
  let answer='';
  if(ex.kind==='choice')answer=`<div class="answer-choices" role="group" aria-label="Choose a German translation">${ex.options.map((value,i)=>`<button class="choice ${session.chosen===i?'selected':''} ${feedback&&value===card.de?'correct-answer':''}" data-action="choose" data-index="${i}" ${feedback?'disabled':''} aria-pressed="${session.chosen===i}"><span>${i+1}</span><strong lang="de">${escape(value)}</strong>${feedback&&value===card.de?icon('check'):''}</button>`).join('')}</div>`;
  else if(ex.kind==='order')answer=`<div class="order-answer" aria-label="Your sentence">${session.order.length?session.order.map((tokenIndex,i)=>`<button class="word-token" data-action="remove-token" data-index="${i}" ${feedback?'disabled':''}>${escape(ex.tokens[tokenIndex])}</button>`).join(''):'<span>Tap the words in the right order…</span>'}</div><div class="word-bank" aria-label="Available words">${ex.tokens.map((token,i)=>`<button class="word-token ${session.order.includes(i)?'used':''}" data-action="token" data-index="${i}" ${feedback||session.order.includes(i)?'disabled':''}>${escape(token)}</button>`).join('')}</div>`;
  else answer=`<label class="answer-label" for="answer-input">Your German ${ex.kind==='dialogue'?'reply':'answer'}</label><textarea id="answer-input" rows="${card.type==='word'?2:3}" maxlength="2000" placeholder="${card.type==='word'?'Type the German word…':'Write your reply in German…'}" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" lang="de" ${feedback?'disabled':''}>${escape(session.typed)}</textarea><div class="keyboard-row"><div class="special-keys" aria-label="German characters">${['ä','ö','ü','ß','Ä','Ö','Ü'].map(c=>`<button type="button" data-action="character" data-char="${c}" ${feedback?'disabled':''}>${c}</button>`).join('')}</div><small>ae / oe / ue / ss work too</small></div>`;
  const hints=card.hint||`It starts with “${card.de.split(' ')[0]}”. ${card.type==='word'?'Remember its spelling and article.':''}`;
  const hintContent=session.hinted?`<div class="hint-box">${icon('light')}<div><strong>A little help</strong><p>${escape(hints)}</p><span lang="de">${escape(card.de)}</span><small>Study it, then type it from memory. A hinted answer stays in today’s review.</small></div></div>`:'';
  let response='';
  if(feedback){response=`<div class="answer-feedback ${feedback.correct?'success':'try-again'}" role="status" aria-live="polite"><span class="feedback-icon">${icon(feedback.correct?'check':'light')}</span><div><h3>${feedback.correct?session.hinted?'Good practice. Keep it close.':ex.repair?'That’s it. A useful second look.':'Sehr gut!':feedback.kind==='typo'?'Nearly there. Watch the spelling.':'A useful word to revisit.'}</h3><p>${escape(feedback.correct?feedback.message:card.type==='word'?'Here is the word to remember:':'Compare your reply with the model. Other natural wording may be possible.')}</p>${!feedback.correct||feedback.kind==='spelling'?`<strong class="model-answer" lang="de">${escape(card.de)}</strong>`:''}${!feedback.correct&&card.type==='word'&&card.example?`<small lang="de">${escape(card.example)}</small>`:''}${feedback.correct?`<span class="earned-xp">+${feedback.xpGained} XP</span>`:'<small>You’ll get another look before you finish, or in your next review.</small>'}</div></div>`;}
  const ready=ex.kind==='choice'?session.chosen!==null:ex.kind==='order'?session.order.length===ex.tokens.length:!!session.typed.trim();
  return `<section class="exercise"><div class="exercise-meta"><span class="eyebrow">${ex.repair?'ONE MORE LOOK':labels[ex.kind]}</span><button class="icon-button bookmark ${state.bookmarks.includes(card.id)?'saved':''}" data-action="bookmark" data-id="${card.id}" aria-label="${state.bookmarks.includes(card.id)?'Unsave':'Save'} this card">${icon('bookmark')}</button></div><h1>${headings[ex.kind]}</h1>${task}<form id="answer-form">${answer}${hintContent}${response}<div class="exercise-actions">${feedback?`<span class="answer-shortcut">${session.index===session.deck.length-1&&!session.missed.length?'Nicely done.':'One small step at a time.'}</span><button type="button" class="button primary" data-action="next-exercise">Continue ${icon('arrow')}</button>`:`<button type="button" class="text-button" data-action="hint" ${session.hinted?'disabled':''}>${icon('light')} ${session.hinted?'Hint shown':'Need a hint?'}</button><button type="submit" id="check-answer" class="button primary" ${ready?'':'disabled'}>Check answer ${icon('check')}</button>`}</div></form><p class="exercise-footnote">${ex.kind==='dialogue'||card.type==='phrase'?'Guided practice checks the model reply and its accepted variants.':'No hurry. Remembering is the exercise.'}${!feedback&&ex.kind!=='choice'&&ex.kind!=='order'?' · Press Enter to check':''}</p></section>`;
}

function submitAnswer() {
  if(!session||session.stage!=='practice'||session.feedback)return;
  const ex=currentExercise(),card=cards.get(ex.cardId);
  const answer=ex.kind==='choice'?ex.options[session.chosen]:ex.kind==='order'?session.order.map(i=>ex.tokens[i]).join(' '):session.typed;
  if(!answer?.trim())return;
  const result=checkAnswer(answer,card.de,card.alternatives||[]);
  const previousFailure=session.deck.slice(0,session.index).some(e=>e.cardId===card.id&&session.missed.includes(e.cardId));
  const hinted=session.hinted||!!ex.repair||previousFailure;
  const reward=recordAnswer(state,card.id,result.correct,{hinted,recognition:ex.kind==='choice'||ex.kind==='order',review:session.mode!=='lesson',awardXp:!ex.repair,cardType:card.type,attemptId:`${session.id}:${session.index}`});
  session.feedback={...result,xpGained:reward.xpGained};
  session.xpGained+=reward.xpGained;
  if(!ex.repair&&result.correct)session.correct++;
  if(!result.correct&&!ex.repair&&!session.missed.includes(card.id))session.missed.push(card.id);
  saveSession();renderSession();
}
function nextExercise() {
  if(!session?.feedback)return;
  session.index++;
  if(session.index>=session.deck.length&&!session.repairAdded&&session.missed.length){session.repairAdded=true;session.deck.push(...session.missed.map(cardId=>({kind:cards.get(cardId).type==='dialogue'?'dialogue':'type',cardId,repair:true})));}
  if(session.index>=session.deck.length){finishSession();return;}
  session.feedback=null;session.typed='';session.chosen=null;session.order=[];session.hinted=false;
  saveSession();renderSession();window.scrollTo({top:0,behavior:'instant'});
}
function finishSession() {
  if(!session||session.stage==='complete')return;
  if(session.mode==='lesson') {const result=completeLesson(state,session.lessonId,{correct:session.correct,total:session.totalOriginal,attemptId:`${session.id}:complete`});session.xpGained+=result.xpGained;session.firstCompletion=result.firstCompletion;}
  session.stage='complete';state.activeSession=null;persist();renderSession();window.scrollTo(0,0);
}
function renderComplete() {
  const accuracy=percent(session.correct,session.totalOriginal),stats=getStats(state);
  const l=lessons.get(session.lessonId);
  return `<section class="complete-screen"><div class="celebration"><span class="celebration-star one">✦</span><span class="celebration-star two">✧</span><span class="celebration-star three">✦</span><span class="complete-icon">${icon('flag')}</span></div><div class="eyebrow">ANOTHER STEP TOWARDS YOUR NEXT GREAT TOUR</div><h1>${accuracy>=80?'Wunderbar!':'Gut gemacht!'}</h1><p>${session.mode==='lesson'?'You showed up for your German. That’s how confidence grows.':'A few more words, a little closer to hand.'}</p><div class="result-stats"><div><span>${icon('bolt')} SESSION XP</span><b>+${session.xpGained}</b></div><div><span>${icon('target')} FIRST TRY</span><b>${accuracy}%</b></div><div><span>${icon('flame')} YOUR STREAK</span><b>${stats.streak} <small>day${stats.streak===1?'':'s'}</small></b></div></div>${session.missed.length?`<div class="completion-note">${icon('repeat')} ${session.missed.length} card${session.missed.length===1?' is':'s are'} ready for more practice. You can find them in Review.</div>`:'<div class="completion-note">'+icon('leaf')+' Your review schedule will bring these words back at the right time.</div>'}${l?`<div class="takeaway"><span>TAKE THIS ON YOUR NEXT TOUR</span><h3 lang="de">${escape(l.phrases[0].de)}</h3><p>${escape(l.phrases[0].en)}</p></div>`:''}<button class="button primary wide" data-action="finish">Back to your learning route ${icon('arrow')}</button><button class="text-button" data-action="finish-review">Keep practising in Review</button></section>`;
}

function confirmDialog(title,message,button,callback,danger=false) {
  modal.innerHTML=`<div class="modal-inner"><button class="icon-button modal-close" aria-label="Close dialog">${icon('x')}</button><span class="round-icon ${danger?'coral':''}">${icon(danger?'info':'compass')}</span><h2 id="modal-title">${escape(title)}</h2><p>${escape(message)}</p><div class="button-row"><button class="button secondary modal-cancel">Cancel</button><button class="button ${danger?'danger-fill':'primary'} modal-confirm">${escape(button)}</button></div></div>`;
  localize(modal);modal.showModal();$('.modal-close',modal).onclick=()=>modal.close();$('.modal-cancel',modal).onclick=()=>modal.close();$('.modal-confirm',modal).onclick=()=>{modal.close();callback();};
}
function installDialog() {
  modal.innerHTML=`<div class="modal-inner"><button class="icon-button modal-close" aria-label="Close instructions">${icon('x')}</button><span class="round-icon">${icon('download')}</span><h2 id="modal-title">An island of German, in your pocket.</h2><h3>On your iPhone</h3><ol><li>Open this app’s address in <strong>Safari</strong>.</li><li>Tap <strong>Share</strong> and choose <strong>Add to Home Screen</strong>.</li><li>Leave <strong>Open as Web App</strong> on, if shown, then tap <strong>Add</strong>.</li><li>Open the new icon once while online so lessons can download.</li></ol><h3>On your Mac</h3><p>Use this address in your browser. Recent Safari versions also offer <strong>File → Add to Dock</strong>.</p><p class="muted">Progress stays on the device you use. Settings → Export / Import lets you transfer it.</p><button class="button primary wide modal-close-bottom">Got it ${icon('check')}</button></div>`;
  localize(modal);modal.showModal();$('.modal-close',modal).onclick=()=>modal.close();$('.modal-close-bottom',modal).onclick=()=>modal.close();
}
function download(content,filename,type) {const url=URL.createObjectURL(new Blob([content],{type}));const a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);}
function exportBackup() {download(exportProgress(state),`insel-deutsch-progress-${todayKey()}.json`,'application/json');toast('Backup ready. Keep it in Files or transfer it to your other device.');}
function exportWordList(){const cell=v=>`"${String(v||'').replace(/"/g,'""')}"`;const content='\uFEFF'+[['German','English','Plural','Example (German)','Example (English)','Lesson'],...words.map(w=>[w.de,w.en,w.plural,w.example,w.exampleEn,lessons.get(w.lessonId).title])].map(row=>row.map(cell).join(',')).join('\r\n');download(content,'insel-deutsch-vocabulary.csv','text/csv;charset=utf-8');}
function validSession(saved) {
  if(!saved||typeof saved.id!=='string'||!['lesson','review','dialogue'].includes(saved.mode)||!['intro','study','practice'].includes(saved.stage))return false;
  if(typeof saved.title!=='string'||typeof saved.typed!=='string'||saved.typed.length>2000||typeof saved.hinted!=='boolean'||typeof saved.repairAdded!=='boolean')return false;
  if(!Array.isArray(saved.deck)||!saved.deck.length||saved.deck.length>40||!Number.isInteger(saved.index)||saved.index<0||saved.index>=saved.deck.length)return false;
  if(!Number.isInteger(saved.studyIndex)||saved.studyIndex<0||!Array.isArray(saved.order)||!Array.isArray(saved.missed)||!saved.missed.every(x=>cards.has(x)))return false;
  if(!Number.isInteger(saved.totalOriginal)||saved.totalOriginal<1||saved.totalOriginal>saved.deck.length||!Number.isInteger(saved.correct)||saved.correct<0||saved.correct>saved.totalOriginal||!Number.isFinite(saved.xpGained)||saved.xpGained<0)return false;
  if(saved.lessonId&&!lessons.has(saved.lessonId))return false;
  if(saved.mode!=='review'&&!lessons.has(saved.lessonId))return false;
  if(['intro','study'].includes(saved.stage)&&(saved.mode!=='lesson'||saved.studyIndex>=lessons.get(saved.lessonId).words.length))return false;
  if(!saved.deck.every(e=>cards.has(e.cardId)&&['choice','type','order','dialogue'].includes(e.kind)&&(e.kind!=='choice'||Array.isArray(e.options)&&e.options.length===4&&e.options.every(x=>typeof x==='string'))&&(e.kind!=='order'||Array.isArray(e.tokens)&&e.tokens.length<100&&e.tokens.every(x=>typeof x==='string'))))return false;
  const current=saved.deck[saved.index];
  if(saved.chosen!==null&&(!Number.isInteger(saved.chosen)||current.kind!=='choice'||saved.chosen<0||saved.chosen>=current.options.length))return false;
  if(!saved.order.every(n=>Number.isInteger(n)&&current.kind==='order'&&n>=0&&n<current.tokens.length)||new Set(saved.order).size!==saved.order.length)return false;
  if(saved.feedback!==null&&(!saved.feedback||typeof saved.feedback.correct!=='boolean'||typeof saved.feedback.message!=='string'||typeof saved.feedback.kind!=='string'||!Number.isFinite(saved.feedback.xpGained)))return false;
  return true;
}
async function importBackup(file) {
  if(!file)return;
  try{
    if(file.size>5_000_000)throw new Error('This file is too large to be a progress backup.');
    const restored=validateImport(await file.text(),{lessonIds:[...lessons.keys()],cardIds:[...cards.keys()]});
    const stats=getStats(restored);
    confirmDialog('Restore this progress?',`This backup contains ${stats.totalXp} XP and ${stats.lessonsCompleted} completed lessons. It will replace progress on this device. Export your current progress first if you want to keep it.`,'Restore backup',()=>{state=restored;session=null;persist();render();toast('Progress restored. Welcome back to your German.');});
  }catch(error){toast(error.message||'This backup could not be read. Choose an InselDeutsch JSON backup.');}
  const input=$('#import-file');if(input)input.value='';
}

document.addEventListener('click',event=>{
  const button=event.target.closest('[data-action], [data-page]');if(!button||button.disabled)return;
  if(button.dataset.page){event.preventDefault();navigate(button.dataset.page);return;}
  const action=button.dataset.action,cardId=button.dataset.id;event.preventDefault();
  if(action==='sync-now')syncClient.syncNow();
  else if(action==='sync-logout')syncClient.signOut();
  else if(action==='sync-use-cloud')resolveCloud('cloud');
  else if(action==='sync-use-local')resolveCloud('local');
  else if(action==='language'){setLanguage(cardId|| (currentLanguage()==='de'?'en':'de'));render();}
  else if(action==='lesson')startLesson(cardId);
  else if(action==='unit'){ui.unit=ui.unit===cardId?'none':cardId;render();}
  else if(action==='resume'){
    const saved=state.activeSession;
    if(validSession(saved)){session=saved;renderSession();window.scrollTo(0,0);}
    else {state.activeSession=null;persist();toast('Your progress is safe. Let’s start a fresh session.');render();}
  }
  else if(action==='begin-study'){session.stage='study';saveSession();renderSession();}
  else if(action==='begin-practice'){session.stage='practice';saveSession();renderSession();}
  else if(action==='previous-word'){session.studyIndex=Math.max(0,session.studyIndex-1);saveSession();renderSession();}
  else if(action==='next-word'){session.studyIndex++;if(session.studyIndex>=lessons.get(session.lessonId).words.length)session.stage='practice';saveSession();renderSession();}
  else if(action==='close-session'){if(session?.stage!=='complete')saveSession();session=null;render();window.scrollTo(0,0);}
  else if(action==='choose'){session.chosen=Number(button.dataset.index);saveSession();renderSession();}
  else if(action==='token'){session.order.push(Number(button.dataset.index));saveSession();renderSession();}
  else if(action==='remove-token'){session.order.splice(Number(button.dataset.index),1);saveSession();renderSession();}
  else if(action==='hint'){session.hinted=true;saveSession();renderSession();}
  else if(action==='next-exercise')nextExercise();
  else if(action==='character'){
    const input=$('#answer-input');if(!input||input.disabled)return;
    const start=input.selectionStart,end=input.selectionEnd;
    input.setRangeText(button.dataset.char,start,end,'end');session.typed=input.value;saveSession();$('#check-answer').disabled=!input.value.trim();input.focus();
  }
  else if(action==='bookmark'){toggleBookmark(state,cardId);persist();if(session)renderSession();else if(page==='words'){$('#word-results').innerHTML=wordGrid();localize($('#word-results'));}else render();}
  else if(action==='review')startReview(button.dataset.mode);
  else if(action==='dialogue')startDialogue(cardId);
  else if(action==='tour'){ui.tour=cardId;render();}
  else if(action==='english'){ui.showEnglish=!ui.showEnglish;render();}
  else if(action==='word-filter'){ui.wordFilter=cardId;render();}
  else if(action==='clear-search'){ui.query='';ui.wordFilter='all';ui.wordUnit='all';render();}
  else if(action==='finish'||action==='finish-review'){session=null;state.activeSession=null;persist();navigate(action==='finish'?'learn':'review');}
  else if(action==='goal')navigate('settings');
  else if(action==='install')installDialog();
  else if(action==='export')exportBackup();
  else if(action==='export-words')exportWordList();
  else if(action==='import')$('#import-file').click();
  else if(action==='reset'&&syncClient.getInfo().connected)toast(syncText('Melde dich zuerst von der Cloud ab, bevor du den lokalen Fortschritt zurücksetzt.','Sign out of cloud sync before resetting local progress.'));
  else if(action==='reset')confirmDialog('Reset your learning progress?','This clears the progress saved on this device. You can restore it later only if you keep an exported backup.','Reset progress',()=>{state=defaultState();session=null;persist();navigate('learn');toast('A fresh start. Your next lesson is ready.');},true);
  else if(action==='update'&&ui.updateWaiting){ui.updateRequested=true;if(session&&session.stage!=='complete')saveSession();ui.updateWaiting.postMessage({type:'SKIP_WAITING'});}
});
document.addEventListener('input',event=>{
  if(event.target.id==='word-search'){ui.query=event.target.value;{$('#word-results').innerHTML=wordGrid();localize($('#word-results'));}}
  if(event.target.id==='answer-input'&&session){session.typed=event.target.value;const check=$('#check-answer');if(check)check.disabled=!session.typed.trim();saveSession();}
});
document.addEventListener('change',event=>{
  if(event.target.id==='word-unit'){ui.wordUnit=event.target.value;{$('#word-results').innerHTML=wordGrid();localize($('#word-results'));}}
  if(event.target.id==='import-file')importBackup(event.target.files[0]);
});
document.addEventListener('submit',event=>{
  if(event.target.id==='cloud-login'){event.preventDefault();const data=new FormData(event.target);syncClient.signIn(String(data.get('email')).trim(),String(data.get('password')),event.submitter?.value==='signup');return;}
  if(event.target.id==='answer-form'){event.preventDefault();submitAnswer();}
  if(event.target.id==='settings-form'){event.preventDefault();const data=new FormData(event.target);state.profile.name=String(data.get('name')).trim().slice(0,40)||'Petr';state.profile.dailyGoal=Number(data.get('goal'));persist();render();toast('Your preferences are saved.');}
});
document.addEventListener('keydown',event=>{
  if(event.isComposing)return;
  if(event.target.id==='answer-input'&&event.key==='Enter'&&!event.shiftKey){event.preventDefault();submitAnswer();}
});
window.addEventListener('hashchange',()=>{const next=location.hash.slice(1);if(validPages.includes(next)&&next!==page)navigate(next);});
window.addEventListener('pagehide',()=>{if(session&&session.stage!=='complete')saveSession();else persist();});
window.addEventListener('storage',event=>{if(event.key==='madeira-deutsch-v1'){const wasPractising=!!session;const fresh=loadState();state=fresh.state;storageWarning=fresh.warning;session=null;if(modal.open)modal.close();render();if(wasPractising)toast('Progress changed in another tab. The latest saved session is ready to continue here.');}});

render();
if(typeof window.setInterval==='function'){
  syncClient.schedule(0);
  window.setInterval(()=>{if(!document.hidden)syncClient.syncNow();},30000);
  window.addEventListener('online',()=>syncClient.schedule(0));
  window.addEventListener('focus',()=>syncClient.schedule(0));
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncClient.schedule(0);});
}
if('serviceWorker' in navigator&&location.protocol!=='file:'){
  let refreshing=false;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{ui.offline=true;if(!ui.updateRequested||refreshing)return;refreshing=true;if(session&&session.stage!=='complete')saveSession();location.reload();});
  navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(registration=>{
    navigator.serviceWorker.ready.then(()=>{ui.offline=true;if(!session&&page==='settings')render();});
    if(registration.waiting)ui.updateWaiting=registration.waiting;
    registration.addEventListener('updatefound',()=>{const worker=registration.installing;worker?.addEventListener('statechange',()=>{if(worker.state==='installed'&&navigator.serviceWorker.controller){ui.updateWaiting=worker;toast('An app update is ready. Install it from Settings when you’re ready.');if(!session&&page==='settings')render();}});});
  }).catch(()=>{ui.offline=false;});
}
