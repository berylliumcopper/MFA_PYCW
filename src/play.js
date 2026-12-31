(() => {
'use strict';
const {box,btn,glyphs:g,tk,wordEnd,tokenColor,expression,signature,prose}=View;
// Row-major order doubles as the focus order. No key moves when unlocked.
const rules=['r11','r12','r13','r21','r22','r23','r31','r32','r33',
 'r41','r42','r43','r44','r51','r52','r53','r54','r55','r56','r61'];
const palette=[
 ['stageKeys',['startpoint','w0','seq','lock','key','sk','on']],
 ['variableKeys',Lang.variables],
 ['setKeys',['var','group','slot','in','out','bt','ubt']],
 ['logicKeys',['not','and','or','imp','then','any','exist']],
 ['referenceKeys',['yes','no','p','op','goal','ref','last']]
];
const min={on:201,lock:201,key:201,sk:205,bt:303,ubt:303,yes:306,no:306,
 x:401,y:401,z:401,w:401,var:401,group:401,in:401,out:401,
 and:501,or:501,not:501,imp:501,then:501,p:501,any:515,exist:515,goal:303,ref:303};
function play(id){
 const {root,data,save,chapter,top,manual,goal,modal,toast}=App;
 const level=PY.levels[id],ch=level.chapter,pos=ch*100+level.level;
 let state;
 try {state=PY.create(id,data.proofs[id]||[])}
 catch{toast(LIB.errors.data);return false}
 const available=PY.available(id),undoEdits=[],redoSteps=(data.redo[id]||[]).slice();
 let draft=(data.drafts[id]||[]).slice(),at=draft.length,replace=false;
 if(draft.includes('item')){
  const parsed=Lang.compile(draft);
  if(parsed.ok){draft=Lang.fromCode(parsed.code).tokens;at=draft.length}
 }
 const history=box('history'),paper=box('paper'),feedback=box('feedback'),actions=box('editActions');
 const stateTools=box('stateTools'),input=box('input',paper,feedback);
 const keyButtons=new Map();
 let nodes=new Map(),tail=null;
 const cursor=data.positions[id];
 if(Number.isInteger(cursor)&&cursor>=0&&cursor<=draft.length){
  at=cursor;replace=!!data.selected[id]&&at<draft.length;
  tail=data.tails[id]??null;
 }else if(draft.some(Lang.blank))at=Lang.nextSlot(draft);
 function saveCursor(){
  data.positions[id]=at;data.selected[id]=replace;
  if(tail===null)delete data.tails[id];else data.tails[id]=tail;
 }
 function remember(){
  data.drafts[id]=draft;data.redo[id]=redoSteps;saveCursor();
  data.proofs[id]=state.steps.filter(s=>!s.premise).map(s=>s.command);
  save();
 }
 function failed(r){
  const atError=paper.querySelector('[data-pos="'+r.at+'"]')||paper.querySelector('.pending.current,.caret');
  if(atError)atError.classList.add('bad');
  const error=box('warning',g(r.expected?'write . '+r.expected:LIB.errors[r.code]||LIB.errors.syntax));
  if(r.counterexample)for(const [k,v] of Object.entries(r.counterexample))error.append(g('sentence '+k+' . '+(v?'yes':'no')));
  feedback.replaceChildren(error);
  if(atError)atError.scrollIntoView({block:'nearest'});
 }
 // For an equality and a second reference, let the player choose individual
 // occurrences in the original order. The checker still verifies the result.
 function partialTool(args){
  const line=n=>state.steps[+n<0?state.steps.length+(+n):+n-1]?.statement;
  const source=line(args[1]),eq=line(args[0]);
  const m=eq?.match(/^in\((w|\d+|x\(\d+\)),\{(w|\d+|x\(\d+\))\}\)$/);
  if(!m||!source||! /^(in|out|beatable|unbeatable)\(/.test(source))return;
  const model=Lang.fromCode(source),to=Lang.fromCode(m[2]).tokens;
  const edits=new Map(model.ranges.filter(r=>r.kind==='vertex'&&r.raw===m[1]).map(r=>[r.start,r.end]));
  if(!edits.size)return;
  feedback.append(btn('replace',()=>{
   const {body,close}=modal('replace');
   const selected=new Set(),view=box('expression');
   body.append(expression(eq),prose('click dot for replace this dot\nagain click this dot for anti prev modify ness'),view,btn('write',()=>{
    const result=model.tokens.slice();
    for(const i of [...selected].sort((a,b)=>b-a))result.splice(i,edits.get(i)-i,...to);
    close();at=draft.length;replace=false;insert(['br',...result]);
   },'primary','write-selection'));
   function draw(){
    view.replaceChildren(expression(source,null,({start:idx,end})=>{
     if(!edits.has(idx))return;
     const on=selected.has(idx);
     return btn((on?to:model.tokens.slice(idx,end)).map(k=>tk(k)),()=>{
      if(on)selected.delete(idx);else selected.add(idx);draw();
     },'cell '+(on?'changed':'choice'),'select-occurrence');
    }));
   }
   draw();
  },'pill','choose-occurrences'));
 }
 function renderInput(){
  paper.replaceChildren();feedback.replaceChildren();
  const ranges=[],zeroVertices=new Set(),parsed=Lang.compile(draft,zeroVertices,ranges);
  nodes=new Map(ranges.filter(r=>r.start<r.end).map(r=>[r.start,r]));
  const words=Lang.written({tokens:draft,ranges}),keys=words.map(w=>w.k);
  const holes=words.filter(w=>w.pending);
  const selection=replace?nodes.get(at):null;
  let row=box('inputline');paper.append(row);
  let caret;
  function focus(i,select=false){
   at=i;replace=select;tail=null;
   saveCursor();save();renderInput();
  }
  function move(dir){
   const index=holes.findIndex(w=>w.i===at);
   focus(holes[index<0?(dir>0?0:holes.length-1):(index+dir+holes.length)%holes.length].i);
  }
  function highlight(range){
   for(const cell of paper.querySelectorAll('[data-source]')){
    const i=+cell.dataset.source;
    cell.classList.toggle('hoverPart',!!range&&i>=range.start&&i<range.end);
   }
  }
  function addCell(parent,part){
   const {i,word,auto,pending}=part;
   const k=!auto&&zeroVertices.has(i)?'startpoint':part.k;
   const selected=selection&&i>=selection.start&&i<selection.end;
   let cell;
   if(pending){
    const active=!replace&&at===i;
    cell=btn(null,e=>{e.stopPropagation();focus(i)},'pending'+(active?' current':''),'slot-'+i);
    cell.setAttribute('aria-pressed',String(active));
    cell.dataset.slot=draft[i]||'?f';
    if(active)caret=cell;
   }else if(auto&&k==='group'){
    cell=tk(k,word);
   }else{
    if(!auto&&i===at&&!replace){caret=box('caret');parent.append(caret)}
    const sep=k==='br'||k==='gap';
    cell=btn(sep?box('sepspace'):tk(k,word),e=>{
     e.stopPropagation();
     const node=nodes.get(i);
     if(at===i&&replace&&node?.kind==='group'){
      focus(node.end);
     }else focus(i,!(at===i&&replace));
    },'cell'+(i===at&&replace?' selected':''));
    const node=nodes.get(i);
    if(node?.kind==='formula'||node?.kind==='group'){
     cell.onmouseenter=()=>highlight(node);
     cell.onmouseleave=()=>highlight(null);
    }
    if(!auto&&i===at&&replace)caret=cell;
   }
   if(!auto)cell.dataset.pos=i;
   cell.dataset.source=i;
   if(selected)cell.classList.add('inSelection');
   parent.append(cell);return cell;
  }
  for(let i=0;i<words.length;){
   const k=keys[i],end=wordEnd(keys,i);
   if(k==='br'&&words[i].auto){row=box('inputline');paper.append(row);i=end;continue}
   let unit;
   if(end>i+1){
    unit=box('numbered '+tokenColor(k));row.append(unit);
    for(let j=i;j<end;j++)addCell(unit,words[j]);
   }else unit=addCell(row,words[i]);
   if(k!=='br'&&k!=='gap'&&i&&keys[i-1]!=='gap'&&keys[i-1]!=='br')unit.classList.add('separate');
   if(k==='br'){row=box('inputline');paper.append(row)}
   i=end;
  }
  if(at===draft.length&&!caret){caret=box('caret');row.append(caret)}
  const current=draft.find(k=>!['br','gap'].includes(k));
  if(Lang.specs[current])feedback.append(btn(g(Lang.name(current)),()=>manual(id,'rule',current),'miniRule','rule-help'));
  if(selection?.kind==='formula'||selection?.kind==='group'){
   feedback.append(g(selection.kind==='formula'?'clause':'group','selectionName'),
    btn('erase',erase,'removePart','erase-part'));
  }else if(holes.length){
   const active=holes.find(w=>w.i===at);
   if(active)feedback.append(g(Lang.slotName[active.k]||'sentence','slotName'));
   if(holes.length>1||!active)feedback.append(box('slotNav',
    btn('prev',()=>move(-1),'','slot-prev'),btn('next',()=>move(1),'','slot-next')));
  }else if(Lang.specs[current]){
   feedback.append(signature(current,parsed.field,ch));
   if(current==='r43'&&parsed.ok&&parsed.args.length===2)partialTool(parsed.args);
  }else feedback.append(g(draft.length?'first choose rule':'choose rule . write . answer'));
  if(caret)caret.scrollIntoView({block:'nearest',inline:'nearest'});
  for(const [key,b] of keyButtons)b.classList.toggle('active',key===current);
  actions.replaceChildren(
   btn('anti',undoEdits.length?undoInput:null,'','anti'),
   btn('erase',draft.length?erase:null,'','erase'),
   btn('destroy',draft.length?clear:null,'','clear'),
   btn('empty word',()=>insert(['gap']),'','gap'),
   btn('new wordline',()=>insert(['br']),'','newline'),
   btn('answer',draft.length?submit:null,'answer','submit'));
 }
 paper.onclick=()=>{at=Lang.nextSlot(draft);replace=false;tail=null;saveCursor();save();renderInput()};
 function snapshot(){
  undoEdits.push({draft:draft.slice(),at,replace,tail});
  if(undoEdits.length>100)undoEdits.shift();
 }
 function changed(){remember();renderInput()}
 function undoInput(){
  const s=undoEdits.pop();if(!s)return;
  draft=s.draft;at=s.at;replace=s.replace;tail=s.tail;changed();
 }
 function erase(){
  if(!replace&&at===0)return;
  let i=replace?at:at-1;
  if(!replace&&Lang.blank(draft[at])){
   // Backspace in an untouched template cancels just this constructor.
   const parent=[...nodes.values()].reverse().find(r=>r.start<at&&at<r.end&&
    draft.slice(r.start+1,r.end).every(Lang.blank));
   if(!parent)return;
   i=parent.start;
  }
  snapshot();
  const r=nodes.get(i),k=draft[i],prior=draft[i-1];
  let hole;
  if(r?.kind==='formula')hole='?f';
  else if(r?.kind==='group')hole='?g';
  else if(['p','op','var','ref','key','sk','lock'].includes(prior))hole='?n';
  else if(['any','exist'].includes(prior))hole='?x';
  else if(['in','out','on'].includes(prior))hole='?v';
  else if(prior==='group'&&nodes.get(i-1)?.end===(r?.end??i+1))hole='?m';
  const end=r?.end??i+1;
  draft.splice(i,end-i,...(hole?[hole]:[]));
  at=hole?i:Math.min(i,draft.length);replace=false;tail=null;
  if(!hole&&draft.some(Lang.blank))at=Lang.nextSlot(draft,i);
  changed();
 }
 function clear(){snapshot();draft=[];at=0;replace=false;tail=null;changed()}
 const isNumber=k=>/^\d+$/.test(k);
 const vertex=k=>isNumber(k)||Lang.variables.includes(k)||['var','startpoint','w0'].includes(k);
 const compatible=(k,t)=>k===t||[['and','or','imp'],['in','out'],['any','exist'],['bt','ubt']]
  .some(group=>group.includes(k)&&group.includes(t));
 function insert(parts,fromKey=false){
  if(!parts.length)return;
  let key=parts[0];
  if(fromKey){
   if(key==='as'&&at>0&&pos>=501&&['as','a4','r43'].includes(draft[0]))key='imp';
   if(key==='no'&&draft[0]!=='r33')key='not';
   if(key==='not'&&draft[0]==='r33')key='no';
   parts=[key];
  }
  if(Lang.specs[key]){
   snapshot();
   if(Lang.specs[draft[0]])draft[0]=key;
   else draft.unshift(key);
   if(draft.length===1&&['as','a4'].includes(key))draft.push('?f');
   if(draft.length===1&&key==='a3')draft.push('?v','?g');
   at=Lang.nextSlot(draft);replace=false;tail=null;changed();return;
  }
  const r=replace?nodes.get(at):null;
  if(fromKey&&r&&compatible(key,draft[at])&&['formula','group'].includes(r.kind)){
   snapshot();draft[at]=key;
   if(key!=='imp'&&['and','or'].includes(key)){
    const sep=[...nodes.values()].find(c=>c.kind==='formula'&&c.start===at+1)?.end;
    if(draft[sep]==='then')draft.splice(sep,1);
   }
   at=Lang.nextSlot(draft,at);replace=false;tail=null;changed();return;
  }
  let i=at,slot=draft[i],count=replace?(r?r.end-i:1):Number(Lang.blank(slot));
  // Extra members, digits and stage data extend the just-written object,
  // even if focus has already advanced to the next logical argument.
  const continuation=tail!==null&&!replace&&(slot==='?f'||at===draft.length)&&
    (vertex(key)||['lock','key','sk','seq','on','slot','gap','br'].includes(key));
  if(continuation){i=tail;count=0;slot=null}
  if(key==='gap'||key==='br'||key==='then')count=0;
  if(fromKey&&!replace&&isNumber(key)&&isNumber(draft[i-1])&&!count){
   const x=+draft[i-1],y=+key;let place=1;
   if(x>0)while(x%(place*7)===0)place*=7;
   if(y>0&&y<place){snapshot();draft[i-1]=String(x+y);changed();return}
  }
  if(!replace&&count&&Lang.blank(slot)){
   const logic=draft[0]==='a4'&&Lang.compile(draft.slice(0,i)).field===0;
   const valid=slot==='?f'?logic?['and','or','imp','not','p'].includes(key):
    Object.hasOwn(Lang.slots,key)&&!['var','group'].includes(key)||key==='goal':
    slot==='?v'?vertex(key):slot==='?n'?isNumber(key)||key==='last':
    slot==='?x'?vertex(key):slot==='?g'?key==='group'||vertex(key)||key==='slot':
    slot==='?m'?vertex(key)||key==='slot':slot==='?s'?vertex(key)||key==='slot'||key==='seq':true;
   if(!valid){failed({at,expected:Lang.slotName[slot]});return}
  }
  snapshot();
  if(fromKey){
   parts=Lang.template(key);
   if(key==='seq'&&slot==='?s')parts.push('?v');
   if(continuation&&key==='lock')parts.push('?n','?v');
   if(continuation&&['key','sk'].includes(key))parts.push('?n');
   if(continuation&&['seq','on'].includes(key))parts.push('?v');
   if(key==='last'&&slot==='?n')parts.push('?n');
  }
  if(slot==='?g'&&key!=='group'&&count)parts.unshift('group');
  draft.splice(i,count,...parts);
  const end=i+parts.length;
  replace=false;
  at=draft.some(Lang.blank)?Lang.nextSlot(draft,i):count||continuation?draft.length:end;
  tail=!parts.some(Lang.blank)&&(draft[at]==='?f'||(at===draft.length&&end<at&&
   (continuation||slot==='?m'||slot==='?s'||slot==='?n'||slot==='?v')))?end:null;
  changed();
 }
 function pick(r,{tokens}){
  let copied=tokens.slice(r.start,r.end);
  const spec=Lang.specs[draft[0]];
  const parsed=Lang.compile(draft.slice(0,at));
  const next=spec?.split(' ')[parsed.field];
  if(next==='cN'&&r.kind==='chain'&&r.index)copied=[String(r.index)];
  else if(next==='eN'&&r.kind==='vertex'&&r.index>1)copied=[String(r.index-1)];
  else if(r.kind==='formula'){
   if(['ubt','bt'].includes(copied[0])&&(next==='s'||next==='c'))copied.shift();
   if(draft[0]==='a3'&&next==='v'&&['in','out'].includes(copied[0])){
    snapshot();draft=['a3',...copied.slice(1)];at=draft.length;replace=false;tail=null;changed();return;
   }
  }
  insert(copied);
 }
 function detail(s,i){
  const {body,close}=modal('wordline '+i);
  if(s.command){
   body.append(box('block rulebox',expression(s.command)),btn('copy',()=>{
    close();snapshot();draft=Lang.fromCode(s.command).tokens;at=draft.length;replace=false;changed()
   },'outline','copy-command'));
  }
  body.append(box('block def',expression(s.statement)),btn('copy sentence',()=>{
   close();insert(Lang.fromCode(s.statement).tokens);
  },'outline','copy-statement'));
  for(const n of new Set(s.refs)){
   const source=state.steps[n-1];
   if(source)body.append(box('block hint',g('wordline '+n),expression(source.statement)));
  }
 }
 function appendStep(s,i){
  const ref=btn(String(i),()=>insert([String(i)]),'lineNumber','ref-'+i);
  const meta=box('stepMeta',ref,btn(s.premise?'riddle':Lang.name(s.reason),()=>detail(s,i),'reason','show-'+i));
  const row=box('step'+(s.assumption?' assumption':'')+(s.solved?' solved':''),meta,expression(s.statement,pick));
  row.dataset.line=i;row.dataset.depth=s.depth;
  if(s.depth){
   // As in proof_step_zone.gd, the innermost line starts halfway down
   // the assumption row. The enclosing lines continue through that row.
   const marks=box('depthMarks');
   marks.setAttribute('aria-hidden','true');
   for(let d=0;d<s.depth;d++)marks.append(View.el('i','depthLine'));
   row.prepend(marks);
   row.style.setProperty('--depth',s.depth);
  }
  history.append(row);
 }
 function updateSteps(){
  while(history.children.length>state.steps.length)history.lastChild.remove();
  if(!state.steps.length){
   history.replaceChildren(box('starter',g('write prove ness'),g('click rule . click word . click answer'),
    btn('tutorial',()=>manual(id,'write'),'outline','learn')));
  }else{
   history.querySelector('.starter')?.remove();
   for(let i=history.children.length;i<state.steps.length;i++)appendStep(state.steps[i],i+1);
   [...history.children].forEach((el,i)=>{
    const active=PY.canRefer(state,i+1);
    el.classList.toggle('inactive',!active);el.querySelector('.lineNumber').disabled=!active;
   });
  }
  stateTools.replaceChildren(g('wordline . '+state.steps.length),
   btn('erase wordline',state.steps.length>level.premises.length?undo:null,'','undo'),
   btn('again',redoSteps.length?redo:null,'','redo'));
  if(state.won){
   data.solved[id]=true;
   stateTools.append(btn('complete . continue',()=>chapter(ch,id),'success','complete'));
  }
  // Undo can reopen the proof without erasing the recorded win.
  question.classList.toggle('cleared',!!data.solved[id]);
  history.scrollTop=history.scrollHeight;remember();
 }
 function undo(){
  const cmd=state.steps.at(-1)?.command;
  if(PY.undo(state)){redoSteps.push(cmd);updateSteps()}
 }
 function redo(){
  const cmd=redoSteps.pop();
  if(cmd){const result=PY.submit(state,cmd);if(!result.ok)failed(result);updateSteps()}
 }
 function submit(){
  const parsed=Lang.compile(draft);
  if(!parsed.ok){failed(parsed);return}
  const r=PY.submit(state,parsed.code);
  if(!r.ok){failed(r);return}
  draft=[];replace=false;at=0;tail=null;undoEdits.length=0;redoSteps.length=0;
  renderInput();updateSteps();
 }
 function key(k){
  const enabled=Lang.specs[k]?available.includes(k):(!min[k]||pos>=min[k])&&!(id==='2.8'&&k==='goal');
  const b=btn(tk(k),enabled?()=>insert([k],true):null,'key','key-'+k);
  b.dataset.key=k;keyButtons.set(k,b);return b;
 }
 const basics=box('basics',['a1','a2','a3','a4','a5'].map(key));
 const ruleGrid=box('ruleGrid',rules.map(key));
 const numbers=box('numbers',key('0'));
 for(let i=0;i<=5;i++)for(let j=1;j<=6;j++)numbers.append(key(String(j*7**i)));
 const helpers=box('helpers',key('as'),key('scope'),
  btn('tutorial',()=>manual(id),'learnkey','tutorial-rules'),
  btn('write',()=>manual(id,'write'),'learnkey','tutorial-write'));
 const symbols=box('symbols',palette.map(([cls,words])=>box(cls,words.map(key))),helpers);
 for(const word of ['x5','x6','x7','op','scope'])keyButtons.get(word).disabled=pos<({op:501,scope:515}[word]||401);
 const keyboard=box('keyboard',basics,ruleGrid,box('lowerGrid',numbers,symbols));
 const question=box('target',box('targetTitle',g('riddle '+ch+' . '+level.level),g(level.open?'you whether can prove this':'prove')),
  goal(id,pick,false));
 const note=BOOK[ch].blocks.find(b=>b[0]==='q'&&b[1]===level.level)?.[2];
 if(note)question.append(prose(note));
 const header=top(Lang.chapterName(ch),()=>chapter(ch,id),btn('tutorial',()=>manual(id),'quiet','tutorial'));
 const left=box('proofArea',question,history,stateTools);
 const board=box('board',input,keyboard,actions);
 App.visit(id);
 document.body.dataset.screen='play';
 root.replaceChildren(header,box('workspace',left,board));
 updateSteps();renderInput();
 if(data.proofScroll[id]!==undefined)history.scrollTop=data.proofScroll[id];
 App.watchScroll(history,()=>{
  if(history.scrollHeight-history.clientHeight-history.scrollTop<2)delete data.proofScroll[id];
  else data.proofScroll[id]=Math.max(0,Math.round(history.scrollTop));
 });
}
globalThis.Game={play};
})();
