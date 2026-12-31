(async () => {
'use strict';
const {el,box,btn,glyphs:g,num,expression,signature,diagram,prose}=View;
const root=document.querySelector('#game');
const params=new URLSearchParams(location.search);
function loadScript(src){
 return new Promise(resolve=>{
  const script=document.createElement('script');
  script.src=src;
  script.onload=()=>resolve(true);
  script.onerror=()=>resolve(false);
  document.head.append(script);
 });
}
const file=location.protocol==='file:';
// Only an explicit solved preview loads the example proofs online.
// The practice profile and short aliases are for local development.
const loopback=['127.0.0.1','localhost'].includes(location.hostname);
const local=loopback||file;
const preview=document.documentElement.hasAttribute('data-preview')||(loopback&&location.port==='8747');
const mode=params.get('debug')??(local&&preview?'solved':null);
let debug=null;
if(mode==='solved'||(local&&(mode===''||mode==='1')))debug='solved';
else if(local&&mode==='blank')debug='blank';
const store='mfa.pycw.1'+(debug?'.debug.'+(debug==='blank'?'1':'solved'):'');
const themes=['star','ice','paper','homeplanet'];
let data={proofs:{},solved:{},drafts:{},scroll:{},showNames:false,theme:themes[0]},offline=false;
try{Object.assign(data,JSON.parse(localStorage.getItem(store)||'{}'))}catch{offline=true}
delete data.scale; // Ignore the retired size setting in older saves.
if(!data.slots){
 for(const id in data.drafts)data.drafts[id]=Lang.migrate(data.drafts[id],!!data.infix);
 delete data.infix;
 data.slots=true;
}
Saves.defaults(data);
// Older solved profiles saved the old "on" default even without a click.
// Migrate that one option once, keeping the saved page and edits intact.
if(debug==='solved'&&!data.namesMigrated){
 data.showNames=false;
 data.namesMigrated=true;
}
const profile=debug||'normal';
let recordScroll=null,scrollTimer;
function watchScroll(el,capture){
 clearTimeout(scrollTimer);
 recordScroll=el?()=>{if(el.isConnected)capture()}:null;
 if(el)el.onscroll=()=>{
  if(!el.isConnected)return;
  capture();clearTimeout(scrollTimer);scrollTimer=setTimeout(save,160);
 };
}
function visit(view){
 recordScroll?.();watchScroll(null);
 data.view=view;
 if(view!=='home')data.last=view;
 // A direct link selects the initial destination, not every subsequent refresh.
 if(debug==='solved'&&params.has('level')&&params.get('level')!==String(view)){
  params.delete('level');
  try{
   const url=new URL(location.href);
   url.searchParams.delete('level');
   history.replaceState(null,'',url);
  }catch{}
 }
 save();
}
addEventListener('pagehide',()=>{if(recordScroll)save()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&recordScroll)save()});
// The original ?debug=1 profile is now the separate practice slot.
if(debug==='blank'&&!data.practice){
 data.drafts={};data.practice=true;
}
function save(){
 recordScroll?.();
 try{localStorage.setItem(store,JSON.stringify(data))}
 catch{if(!offline){offline=true;toast(LIB.errors.data)}}
}
function toast(str){
 const n=box('toast',g(str));document.body.append(n);setTimeout(()=>n.remove(),3500);
}
function title(ch){return BOOK[ch].title}
const list=ch=>Array.from({length:PY.counts[ch]},(_,i)=>ch+'.'+(i+1));
const done=ch=>list(ch).filter(id=>data.solved[id]).length;
const unlocked=ch=>!!debug||ch===1||done(ch-1)>=PY.minimum[ch-1];
const ids=[1,2,3,4,5,6];
// Changing cell height must not scroll a completed proof away from its last line.
function resizeText(change){
 const atEnd=[...root.querySelectorAll('.history,.paper')].filter(el=>
  el.scrollHeight-el.clientHeight-el.scrollTop<2);
 change();
 for(const el of atEnd)el.scrollTop=el.scrollHeight;
}
// MFA uses "unlock" to make a hidden word visible.
const namesYes=btn('yes',()=>displayNames(true),'','names-yes');
const namesNo=btn('no',()=>displayNames(false),'','names-no');
const names=box('languageChoice',g('unlock terran language'),namesYes,namesNo);
names.id='show-names';
names.setAttribute('role','group');
names.setAttribute('aria-label','显示地球语');
namesYes.setAttribute('aria-label','是，显示字名');
namesNo.setAttribute('aria-label','否，隐藏字名');
document.body.append(names);
function displayNames(on){
 resizeText(()=>document.documentElement.classList.toggle('show-names',on));
 if(!on)document.querySelector('.glyph[title]')?.removeAttribute('title');
 namesYes.setAttribute('aria-pressed',String(on));
 namesNo.setAttribute('aria-pressed',String(!on));
 if(data.showNames!==on){data.showNames=on;save()}
}
displayNames(data.showNames===true);
// In the first reading hint these two words name the definition frame.
// Keep the actual glyph, its caption and its hover name in sync.
function definitionColor(area){
 const word=data.theme==='homeplanet'?'yellowgreen':'infrablue';
 for(const glyph of area.querySelectorAll('.definitionColor')){
  if(glyph.dataset.g!==word){
   const next=g(word).firstElementChild;
   next.classList.add('definitionColor');
   glyph.replaceWith(next);
  }
 }
}
function applyTheme(theme){
 data.theme=themes.includes(theme)?theme:themes[0];
 document.documentElement.dataset.theme=data.theme;
 const paper=getComputedStyle(document.documentElement).getPropertyValue('--paper').trim();
 document.querySelector('meta[name=theme-color]').content=paper;
 definitionColor(root);
}
applyTheme(data.theme);
// Let a reader pause on a tiny keyboard label to read its unbroken ID.
document.addEventListener('pointerover',e=>{
 if(data.showNames&&e.target.matches('.glyph'))e.target.title=e.target.dataset.g;
});
document.addEventListener('pointerout',e=>{
 if(e.target.matches('.glyph[title]'))e.target.removeAttribute('title');
});
const sky=document.getElementById('sky');
for(let i=0,s=37;i<220;i++){
 const rand=()=>((s=s*16807%2147483647)/2147483647),star=el('i','dust');
 star.style.cssText='left:'+rand()*100+'%;top:'+rand()*100+'%;opacity:'+(rand()*.62+.12)+';width:'+(rand()*1.55+.4)+'px';
 sky.append(star);
}
function top(title,back,...actions){
 const left=btn([g(back===home?'home':'leave'),g(title,'pageName')],back,'brand','back');
 return box('topbar',left,box('tools',actions,settingsButton()));
}
function settingsButton(){return btn('modify game',settings,'quiet','settings')}
function settings(){
 const {body,pane,close}=modal('modify game');
 pane.classList.add('settings');
 pane.parentElement.classList.add('previewShade');
 const choices=box('themeChoices');
 const mark=()=>{
  for(const b of choices.children)b.setAttribute('aria-pressed',String(b.dataset.theme===data.theme));
 };
 for(const theme of themes){
  const sample=box('spectrum',Array.from({length:6},()=>el('i')));
  const b=btn([g(theme),sample],()=>{
   if(data.theme===theme)return;
   applyTheme(theme);
   mark();
   save();
  },'themeOption','theme-'+theme);
  b.dataset.theme=theme;
  choices.append(b);
 }
 mark();
 const savePanel=box('transferState');
 const fileInput=el('input','');
 fileInput.type='file';fileInput.accept='.json,application/json';fileInput.hidden=true;
 function status(message){
  savePanel.replaceChildren(g(message));
 }
 function download(){
  recordScroll?.();
  const blob=new Blob([Saves.encode(data,profile)],{type:'application/json'});
  const url=URL.createObjectURL(blob),link=el('a','');
  link.href=url;link.download='MFA_PYCW-'+profile+'.json';
  document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
  status('copy to terran data');
 }
 async function readFile(){
  const file=fileInput.files[0];fileInput.value='';
  if(!file)return;
  savePanel.replaceChildren();
  let next;
  try{
   if(file.size>5*1024*1024)throw Error('size');
   next=Saves.decode(await file.text(),profile,themes);
  }catch(error){
   status(error.message==='profile'?'different data warehouse':LIB.errors.data);
   return;
  }
  if(!pane.isConnected)return;
  const apply=()=>{
   // Write once, after validation and confirmation. A failed write leaves the
   // currently open board, its draft and the existing saved slot intact.
   try{localStorage.setItem(store,JSON.stringify(next))}
   catch{status(LIB.errors.data);return}
   watchScroll(null);
   data=next;App.data=next;offline=false;
   close();displayNames(data.showNames);applyTheme(data.theme);
   restore(data.view);
  };
  const summary=g('win . '+Object.keys(next.solved).length+' . 78');
  const yes=btn('yes',apply,'outline','import-yes');
  const no=btn('no',()=>savePanel.replaceChildren(),'outline','import-no');
  savePanel.append(summary,g('new data replace old data'),box('confirmImport',yes,no));
  savePanel.scrollIntoView({block:'nearest'});
 }
 fileInput.onchange=readFile;
 const incoming=btn('clone . copy from terran data',()=>fileInput.click(),'outline','import-save');
 const outgoing=btn('clonefrom . copy to terran data',download,'outline','export-save');
 incoming.setAttribute('aria-label','导入存档');outgoing.setAttribute('aria-label','导出存档');
 body.append(box('settingRow',g('theme .'),choices),
  box('settingRow saveRow',g('data warehouse'),box('transfers',incoming,outgoing)),
  fileInput,savePanel);
}
function modal(header){
 const shade=box('shade'),pane=box('modal'),body=box('manualScroll');
 const close=()=>shade.remove();
 const nav=box('modalbar',g(header),btn('leave',close,'close','close'));
 pane.append(nav,body);shade.append(pane);document.body.append(shade);
 shade.addEventListener('click',e=>{if(e.target===shade)close()});
 return {body,pane,nav,close};
}
function statusBar(ch){
 const bar=box('meter');
 list(ch).forEach(id=>bar.append(box(data.solved[id]?'lit':data.proofs[id]?.length?'partial':'')));
 return bar;
}
function stats(){
 const {body,close}=modal('complete de amount');
 let total=0;
 for(const c of ids){
  const open=unlocked(c), n=list(c).reduce((a,id)=>a+(data.proofs[id]?.length||0)+PY.levels[id].premises.length,0);
  total+=n;
  const row=box('stat',btn(Lang.chapterName(c),open?()=>{close();chapter(c)}:null),
    g('win . '+done(c)+' . '+PY.minimum[c]+' . '+PY.counts[c]),g('wordline . '+n),statusBar(c));
  body.append(row);
 }
 body.append(box('stat total',g('all'),g('win . '+ids.reduce((a,c)=>a+done(c),0)+' . 62 . 78'),g('wordline . '+total)),
 prose('first number be you solve de riddle de amount\nsecond number be you must solve de riddle de amount\nthird number be all riddle de amount\nexample . in first chapter . if you solve 4 riddle . then you unlock second chapter\nriddle give de sentence also be wordline'));
}
function chapterCard(c){
 const open=unlocked(c);
 const head=box('cardhead',num(c),g(open?(done(c)>=PY.minimum[c]?'complete':'book'):'lock'));
 const b=btn([head,g(title(c),'cardtitle'),statusBar(c)],open?()=>chapter(c):null,'chapterCard'+(open?' ready':''),'chapter-'+c);
 return b;
}
function home(){
 visit('home');
 document.body.dataset.screen='home';
 const controls=box('tools',btn('game creator',ending,'quiet','credits'),btn('complete de amount',stats,'quiet','stats'),settingsButton());
 const mast=box('mast',box('seal',g('logic'),g('logic game','small')),controls);
 function start(){
  const id=data.last;
  if(PY.levels[id]&&unlocked(PY.levels[id].chapter))return Game.play(id);
  chapter(BOOK[id]&&unlocked(+id)?+id:1);
 }
 const intro=box('intro',g('prove you can win','logo'),g('move from startpoint to endpoint','subtitle'),
  box('actions',btn(data.last?'continue':'start game',start,'primary','start'),btn('tutorial',()=>manual(),'outline','tutorial')));
 const center=box('hero',intro,diagram('cover'));
 const foot=box('chapterLabel',g('chapter'),box('hairline'),g('win . '+ids.reduce((a,c)=>a+done(c),0)+' . 78'));
 const rail=box('chapters',ids.map(chapterCard));
 const page=box('lobby',mast,center,foot,rail);
 root.replaceChildren(page);
}
function heading(k,title){
 const h=box('blockhead');
 if(Lang.specs[k])h.append(g(Lang.name(k)));
 if(title)h.append(g(title));
 return h;
}
// The book and the writing reference embed the same small, independent
// exercise at the point where that syntax is explained.
function walkthrough(kind){
 const logic=kind==='logic';
 const sequence=Lang.fromCode(logic?'and(or(p(1),p(2)),or(p(3),p(4)))':'in(x(1),{1,2})').tokens;
 const strip=box('lessonKeys'),result=box('lessonOutput'),progress=box('meter');
 const again=btn('again',()=>draw(0),'','lesson-again');
 const heading=box('lessonHeading',g('click'),progress,again);
 const lesson=box('lesson',heading,strip,result);
 lesson.dataset.lesson=kind;
 for(const [i,k] of sequence.entries()){
  strip.append(btn(Lang.name(k),()=>draw(i+1),'','lesson-'+kind+'-'+(i+1)));
  progress.append(box(''));
 }
 function draw(count){
  again.disabled=count===0;
  for(let i=0;i<sequence.length;i++){
   strip.children[i].classList.toggle('played',i<count);
   strip.children[i].classList.toggle('nextKey',i===count);
   progress.children[i].classList.toggle('lit',i<count);
  }
  // Use the editor's parser and spelling. The surrounding proof command
  // only supplies the argument type and is omitted from the exercise.
  const tokens=[logic?'a4':'as','?f'],ranges=[];
  for(const k of sequence.slice(0,count)){
   const pos=Lang.nextSlot(tokens);
   tokens.splice(pos,Number(Lang.blank(tokens[pos])),...Lang.template(k));
  }
  Lang.compile(tokens,null,ranges);
  const words=Lang.written({tokens,ranges}).slice(1);
  const next=words.find(w=>w.pending);
  result.replaceChildren();
  for(const w of words)result.append(w.pending?box('pending'+(w===next?' current':'')):View.tk(w.k,w.word));
  result.classList.toggle('done',count===sequence.length);
 }
 draw(0);
 return lesson;
}
function block(k,title,body,ch=0,lesson){
 if(k==='p')return prose(title);
 if(k==='graph')return diagram(title);
 const rule=!!Lang.specs[k];
 const n=box('block '+(rule?'rulebox':k));
 n.append(heading(k,title||(!rule?(k==='hint'?'tutorial':'math'):'')));
 if(rule)n.append(signature(k,-1,ch));
 n.append(prose(body));
 if(lesson)n.append(walkthrough(lesson));
 if(k==='hint'&&body.includes('infrablue')){
  n.querySelectorAll('[data-g=infrablue]').forEach(glyph=>glyph.classList.add('definitionColor'));
  definitionColor(n);
 }
 return n;
}
function manual(id,tab=id?'rule':'write',focus=''){
 const {body,nav}=modal('tutorial'),tabs=box('tabs');nav.insertBefore(tabs,nav.lastChild);
 let page;
 function open(k){
  body.replaceChildren();body.scrollTop=0;
  for(const b of tabs.children)b.classList.toggle('selected',b.dataset.action===k);
  if(k==='rule'){
   const ref={},ch=PY.levels[id].chapter;
   for(let c=1;c<=ch;c++)for(const [kind,t,b] of BOOK[c].blocks)if(Lang.specs[kind])ref[kind]=[kind,t,b];
   const row=box('manualIndex');body.append(row);
   for(const key of PY.available(id)){
    const section=block(...(ref[key]||[key,'','']),ch);
    const jump=()=>section.scrollIntoView({block:'start'});
    row.append(btn(Lang.name(key),jump,'','goto-'+key));
    body.append(section);if(key===focus)page=jump;
   }
   if(page)page();
  }else{
   for(const [t,b,lesson] of LIB[k==='write'?'help':'concepts'])body.append(block('def',t,b,0,lesson));
  }
 }
 for(const k of id?['rule','write','concept']:['write','concept'])tabs.append(btn(k==='concept'?'math and logic':k,()=>open(k),'',k));
 open(tab);
}
function ending(){
 const {body,pane}=modal('game creator');
 pane.classList.add('credits');
 const creators=box('creators');
 // Paired titles and signatures follow the layout of the original MFA credits.
 for(const [title,name,earth] of [
  ['prove you can win de creator','real strong','真强悍'],
  ['message from mankind de creator','artless game','Artless Games'],
  ['this variant de creator','Be Cu','berylliumcopper']
 ]){
  const signature=box('byline',g(name,'authorName'));
  signature.dataset.earth=earth;
  creators.append(box('credit',g(title),signature));
 }
 body.append(creators);
 for(const [t,b] of LIB.end)body.append(block('def',t,b));
}
function goal(id,pick,withPremises=true){
 const l=PY.levels[id],all=box('goals');
 if(withPremises&&l.premises.length){
  all.append(g('riddle give de sentence','tag'));
  for(const p of l.premises)all.append(expression(p,pick));
  all.append(g('prove','tag'));
 }
 l.goals.forEach((s,j)=>{if(j)all.append(g('or','or'));all.append(expression(s,pick))});
 return all;
}
function question(id,note){
 const l=PY.levels[id],solved=data.solved[id];
 const card=box('block question'+(solved?' cleared':''));
 card.dataset.question=id;
 const row=box('blockhead',g('riddle '+l.chapter+' . '+l.level),g(solved?'complete':l.open?'you whether can prove this':'prove'));
 card.append(row,goal(id),prose(note));
 if(l.open)card.append(g('you can ignore this riddle','optional'));
 card.append(btn(solved?'see prove ness':'prove',()=>Game.play(id),'go','solve-'+id));
 card.onclick=e=>{if(!e.target.closest('button'))Game.play(id)};
 return card;
}
function chapter(ch,jump){
 if(!unlocked(ch))return home();
 visit(ch);document.body.dataset.screen='read';
 const nav=top(Lang.chapterName(ch),home,btn('complete de amount',stats,'quiet','stats'),btn('tutorial',()=>manual(),'quiet','tutorial'));
 const chapters=box('chapterTabs',ids.map(c=>btn(String(c),unlocked(c)?()=>chapter(c):null,c===ch?'selected':'')));
 const sidebar=box('sidebar',g('chapter','sideTitle'),chapters,g('riddle','sideTitle'));
 const quick=box('quick'),article=el('article','reader'),content=box('column');
 article.append(content);
 const titleRow=box('chapterTitle',g(Lang.chapterName(ch)),g(title(ch)));
 content.append(titleRow);
 sidebar.append(quick,box('sidefoot',g('win . '+done(ch)+' . '+PY.minimum[ch]),statusBar(ch)));
 const questions={};
 for(const [kind,t,body,lesson] of BOOK[ch].blocks){
  if(kind==='q'){
   const id=ch+'.'+t;
   const q=question(id,body);questions[id]=q;content.append(q);
   const seek=()=>q.scrollIntoView({block:'center'});
   quick.append(btn(String(t),seek,data.solved[id]?'solved':data.proofs[id]?.length?'partial':'','seek-'+id));
  }else if(ch===5&&kind==='hint'&&questions['5.24']){
   const fold=el('details','fold',el('summary','',g(t)),prose(body));content.append(fold);
  }else content.append(block(kind,t,body,ch,lesson));
 }
 const next=box('ending',g(Lang.chapterName(ch)+' . end'));
 next.append(g('solve '+PY.minimum[ch]+' riddle for '+(ch<6?'unlock next chapter':'complete this chapter')));
 next.append(btn(ch<6?'next chapter':'game creator',unlocked(ch+1)?()=>ch<6?chapter(ch+1):ending():null,'primary','next'));
 content.append(next);
 root.replaceChildren(nav,box('readLayout',sidebar,article));
 if(jump&&questions[jump])questions[jump].scrollIntoView({block:'center'});
 else article.scrollTop=data.scroll[ch]||0;
 watchScroll(article,()=>{data.scroll[ch]=Math.max(0,Math.round(article.scrollTop))});
}
globalThis.App={root,data,home,chapter,goal,top,save,toast,manual,modal,visit,watchScroll};
function restore(view){
 if(Saves.level(view)&&unlocked(PY.levels[view].chapter)){
  if(Game.play(view)!==false)return;
 }else if(Saves.chapter(view)&&unlocked(view))return chapter(view);
 home();
}
// An older preview always forced level 1.3 and never recorded the visible page.
// Seed the independent slot once. Later visits keep edits, including an undo.
if(debug==='solved'&&!data.previewReady){
 try{
  if(!await loadScript('debug/proofs.js')||!globalThis.DEBUG_PROOFS)
   throw Error('Could not load example proofs');
  const proofs=globalThis.DEBUG_PROOFS,solved={};
  for(const [id,commands] of Object.entries(proofs)){
   if(!PY.create(id,commands).won)throw Error('Invalid replay '+id);
   solved[id]=true;
  }
  if(Object.keys(solved).length!==73)throw Error('Incomplete replay');
  data.proofs=proofs;data.solved=solved;data.previewReady=true;
  data.view='home';
  if(data.last==='1.3')delete data.last;
  delete data.seeded;
 }catch(error){
  document.getElementById('boot')?.remove();
  console.error(error);
  root.replaceChildren(box('ending',g(LIB.errors.data),btn('again',()=>location.reload(),'outline','retry')));
  return;
 }
}
const initial=debug&&params.has('level')?params.get('level'):debug==='solved'?data.view:'home';
restore(initial);
if(offline)toast(LIB.errors.data);
document.getElementById('boot')?.remove();
})();
