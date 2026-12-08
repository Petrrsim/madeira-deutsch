import test from 'node:test';
import assert from 'node:assert/strict';
import { defaultState } from '../js/engine.js';
import { decideSync, canonical, snapshot } from '../js/sync.js';
test('first device uploads; empty second device downloads',()=>{
  const local=defaultState(),remote=defaultState();remote.xp=25;remote.activity['2026-12-08']={xp:25,answers:1};
  assert.equal(decideSync(remote,null,null,'r',null),'create');
  assert.equal(decideSync(local,remote,null,'l','r'),'pull');
  assert.equal(decideSync(remote,local,null,'r','l'),'conflict');
});
test('revision baseline avoids overwrites and catches concurrent changes',()=>{
  const s=defaultState();
  assert.equal(decideSync(s,s,'base','base','cloud'),'pull');
  assert.equal(decideSync(s,s,'base','local','base'),'push');
  assert.equal(decideSync(s,s,'base','local','cloud'),'conflict');
  assert.equal(decideSync(s,s,'base','same','same'),'equal');
});
test('snapshot excludes device-local active session and canonical order is stable',()=>{
  const s=defaultState();s.activeSession={id:'session'};
  assert.equal(snapshot(s).activeSession,null);
  assert.equal(canonical({b:{y:1,x:2},a:3}),canonical({a:3,b:{x:2,y:1}}));
});
