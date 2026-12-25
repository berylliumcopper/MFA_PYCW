// Only game state from the active profile is portable. Never copy other
// localStorage entries, DOM state, or the original game's private save file.
(() => {
'use strict';
const maps=['proofs','solved','drafts','positions','selected','tails','redo','scroll','proofScroll'];
const fields=[...maps,'last','view','theme','showNames'];
const level=id=>typeof id==='string'&&Object.hasOwn(PY.levels,id);
const chapter=n=>Number.isInteger(n)&&n>=1&&n<=6;
const place=x=>level(x)||chapter(x);
const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const index=x=>Number.isSafeInteger(x)&&x>=0;
const check=ok=>{if(!ok)throw Error('Invalid game data')};
const tokens=new Set([...Object.keys(Lang.specs),...Object.keys(Lang.slots),...Object.keys(Lang.slotName),
 ...Lang.variables,'yes','no','then','seq','startpoint','w0','lock','key','sk','on','slot','goal','last','br','gap']);
function token(k){
 return typeof k==='string'&&(tokens.has(k)||(/^\d{1,6}$/.test(k)&&Number(k)<7**6));
}
function defaults(d){
 for(const key of maps)d[key]??={};
 d.view??='home';
 return d;
}
function encode(d,profile){
 const data=Object.fromEntries(fields.map(k=>[k,d[k]]));
 return JSON.stringify({game:'MFA_PYCW',version:1,profile,data});
}
function decode(text,profile,themes){
 const file=JSON.parse(text);
 check(object(file)&&file.game==='MFA_PYCW'&&file.version===1);
 if(file.profile!==profile)throw Error('profile');
 const d=file.data;
 check(object(d)&&Object.keys(d).every(k=>fields.includes(k)));
 check(themes.includes(d.theme)&&typeof d.showNames==='boolean');
 check(d.view==='home'||place(d.view));
 check(d.last===undefined||place(d.last));
 for(const key of maps){
  check(object(d[key]));
  for(const id of Object.keys(d[key]))check(key==='scroll'?/^[1-6]$/.test(id):level(id));
 }
 for(const y of [...Object.values(d.scroll),...Object.values(d.proofScroll)])check(index(y));
 for(const flag of Object.values(d.solved))check(flag===true);
 for(const id of Object.keys(PY.levels)){
  const draft=d.drafts[id]??[],proof=d.proofs[id]??[],redo=d.redo[id]??[];
  check(Array.isArray(draft)&&draft.every(token));
  check(Array.isArray(proof)&&Array.isArray(redo));
  for(const key of ['positions','tails']){
   if(Object.hasOwn(d[key],id))check(index(d[key][id])&&d[key][id]<=draft.length);
  }
  if(Object.hasOwn(d.selected,id))check(typeof d.selected[id]==='boolean');
  if(draft.length){
   const ranges=[];
   Lang.compile(draft,new Set(),ranges);
   Lang.written({tokens:draft,ranges});
  }
  if(proof.length||redo.length){
   // A completion flag can outlive a step the player subsequently undid.
   const commands=proof.concat(redo.slice().reverse());
   check(commands.every(c=>typeof c==='string'&&c.length>0));
   const state=PY.create(id,commands);
   for(const step of state.steps)check(Lang.fromCode(step.statement).tokens.every(token));
   if(state.won)d.solved[id]=true;
  }
 }
 d.slots=true;
 if(profile==='blank')d.practice=true;
 if(profile==='solved'){
  d.previewReady=true;
  d.namesMigrated=true; // Respect the explicit display setting in a backup.
 }
 return d;
}
globalThis.Saves={defaults,encode,decode,level,chapter};
})();
