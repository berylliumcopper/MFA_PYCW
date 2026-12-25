(() => {
'use strict';
// Letter strokes are part of the document. No external mask or font is needed.
// The adaptation signature alone uses the author's MFATextBoard Be sign.
// Keep it separate from the 1,408 original game glyphs and from lowercase be.
const signatureBe='M25.078 65.078 10.0 65.078M17.539 65.078 25.078 57.539 10.0 42.461 17.539 34.922M47.843 52.01 47.843 34.922M47.843 43.466 30.755 43.466 30.755 52.01M30.755 65.078 47.843 65.078 47.843 56.534 30.755 56.534 30.755 65.078M59.843 65.078 90.0 65.078 90.0 50.0 59.843 50.0 59.843 65.078M59.843 50.0 74.922 34.922 90.0 50.0';
const art=new Map();
function letter(id){
 let svg=art.get(id);
 if(!svg){
  const ns='http://www.w3.org/2000/svg';
  svg=document.createElementNS(ns,'svg');
  svg.setAttribute('viewBox','0 0 100 100');
  svg.setAttribute('aria-hidden','true');
  const path=document.createElementNS(ns,'path');
  path.setAttribute('d',id==='Be'?signatureBe:MFA_PATHS[id]);
  svg.append(path);
  art.set(id,svg);
 }
 return svg.cloneNode(true);
}
const el=(tag, cls='', ...children)=>{
 const node=document.createElement(tag);node.className=cls;
 for(const child of children.flat())if(child)node.append(child);
 return node;
};
const box=(cls,...kids)=>el('div',cls,...kids);
// Keep captions inside one column and the optional 0.42-em band beneath it.
const labels=new Map(),metrics=document.createElement('canvas').getContext('2d');
metrics.font='100px Arial, sans-serif';
const widthOf=s=>metrics.measureText(s).width/100;
function caption(id){
 if(labels.has(id))return labels.get(id);
 let text=id,width=widthOf(id),size=.285;
 if(width>3.65){
  // Break at the most evenly balanced pair of lines, without truncation.
  for(let i=1;i<id.length;i++){
   const a=id.slice(0,i),b=id.slice(i),w=Math.max(widthOf(a),widthOf(b));
   if(w<width){width=w;text=a+'\n'+b}
  }
  size=.21;
 }
 const label={text,size:Math.min(size,.94/width)+'em'};
 labels.set(id,label);
 return label;
}
function glyphs(str,cls=''){
 const line=el('span','glyphs '+cls);
 const words=String(str).trim().split(/\s+/);
 for(let pos=0;pos<words.length;pos++){
  const word=words[pos];
  if(!word)continue;
  if(word==='.'){line.append(el('i','space'));continue}
  if(cls==='sentence'){
   const head=word==='single'&&words[pos+1]==='key'?'sk':word;
   const n=pos+(head==='sk'?2:1);
   if(numbered(head)&&/^\d+$/.test(words[n])){
    line.append(numberedWord(head,words[n]));
    pos=n;continue;
   }
  }
  const pieces=/^\d+$/.test(word)?MFA.number(Number(word)).split(' '):[word];
  const atom=pieces.length>1?el('span','numeral'):line;
  for(const id of pieces){
   if(!Object.hasOwn(MFA_PATHS,id)&&!(cls==='authorName'&&id==='Be'))throw Error('No MFA glyph: '+id+' / '+str);
   const g=el('i','glyph');
   g.dataset.g=id;
   const label=caption(id);
   g.dataset.label=label.text;
   g.style.setProperty('--label-size',label.size);
   g.append(letter(id));
   atom.append(g);
  }
  if(atom!==line)line.append(atom);
 }
 return line;
}
function btn(label,fn,cls='',action=''){
 const b=el('button',cls,typeof label==='string'?glyphs(label):label);
 if(fn)b.addEventListener('click',fn);else b.disabled=true;
 if(action)b.dataset.action=action;
 return b;
}
const num=i=>glyphs(String(i),'num');
function tokenColor(k){
 if(Lang.specs[k])return 'rule';
 if(k==='lock')return 'lockWord';
 if(k==='key'||k==='sk')return 'keyWord';
 if(k==='on'||k==='item')return 'tag';
 if(k==='or')return 'disjunction';
 if(k==='imp'||k==='then')return 'condition';
 if(['and','not','any','exist','in','out','bt','ubt','p'].includes(k))return 'logical';
 if(['seq','group','var','op','scope','goal','ref','last','slot'].includes(k))return 'tag';
 if(Lang.variables.includes(k))return 'var';
 return '';
}
const tk=(k,word)=>glyphs(word||Lang.name(k),'token '+tokenColor(k));
const numbered=k=>k==='lock'||k==='key'||k==='sk';
const numberedWord=(k,n)=>glyphs(Lang.name(k)+' '+n,'token numbered '+tokenColor(k));
// These are single words for wrapping and spacing, but the editor must
// still be able to select their components independently.
function wordEnd(tokens,i){
 if(numbered(tokens[i])){
  let j=i+1;
  while(tokens[j]==='gap')j++;
  if(/^\d+$/.test(tokens[j]))return j+1;
 }
 return i+1;
}
function readWord(tokens,i,word){
 const end=wordEnd(tokens,i);
 return {end,node:end>i+1?numberedWord(tokens[i],tokens[end-1]):tk(tokens[i],word)};
}
// Keep source offsets for copying, even when the connective follows its
// first operand. Generated list conjunctions do not introduce formulas.
function expression(code,pick,replaceVertex){
 const model=Lang.fromCode(code),{ranges}=model;
 const words=Lang.written(model),keys=words.map(w=>w.k);
 const root=box('expression');
 const headers=new Map();
 for(const r of ranges){
  const anchor=r.start;
  if(r.end>r.start&&headers.get(anchor)?.kind!=='formula')headers.set(anchor,r);
 }
 let line=box('phrase');root.append(line);
 for(let j=0;j<words.length;){
  const {i,k,word,auto}=words[j];
  if(k==='br'){line=box('phrase');root.append(line);j++;continue}
  const r=auto&&k==='group'?null:headers.get(i);
  if(replaceVertex&&r?.kind==='vertex'){
   const replacement=replaceVertex(r);
   if(replacement){line.append(replacement);j+=r.end-i;continue}
  }
  const {node,end}=readWord(keys,j,word);
  let atom=node;
  if(pick&&r){
   atom=btn(atom,()=>pick(r,model),'object','copy-'+r.kind);
   atom.onmouseenter=()=>{for(const a of root.querySelectorAll('[data-at]'))a.classList.toggle('lit',+a.dataset.at>=r.start && +a.dataset.at<r.end)};
   atom.onmouseleave=()=>root.querySelectorAll('.lit').forEach(a=>a.classList.remove('lit'));
  }
  atom.dataset.at=i;
  line.append(atom);j=end;
 }
 return root;
}
function prose(body){
 const block=box('prose');
 for(let line of (body||'').split('\n')){
  line=line.trim();
  if(line.startsWith('@'))block.append(expression(line.slice(1)));
  else if(line)block.append(glyphs(line,'sentence'));
  else block.append(box('breath'));
 }
 return block;
}
function signature(k,field=-1,ch=0){
 const sig=box('signature');
 Lang.specs[k].split(' ').forEach((type,i)=>{
  if(k==='a1'&&ch===1&&type==='m?')return;
  const optional=/[?*]/.test(type);
  const t=type==='l'&&['r22','r33'].includes(k)?'key de number':Lang.types[type.replace(/[+?*]/,'')];
  const prefix=type.endsWith('+')?'1 or more ':type.endsWith('*')?'0 or more ':'';
  sig.append(glyphs(prefix+t,(optional?'optional ':'')+(field===i?'expected':'')));
 });
 return sig;
}
// All nodes are labelled using the original script, including the goal.
function diagram(mode){
 const big=mode==='cover';
 const pts=big?[[13,60,'startpoint'],[36,70,'1'],[48,40,'2'],[72,51,'3'],[88,24,'endpoint'],[33,15,'4'],[61,84,'5']]:
  mode==='fork'?[[7,51,'startpoint'],[27,51,'2'],[48,51,'1'],[70,51,'6'],[92,51,'3'],[27,85,'4'],[48,15,'endpoint'],[70,85,'5']]:
  [[9,48,'startpoint'],[32,48,'1'],[67,48,'2'],[91,48,'endpoint']];
 const links=big?[[0,1],[1,2],[2,3],[3,4],[0,5],[5,2],[3,6],[6,1]]:
  mode==='fork'?[[0,1],[1,2],[2,6],[2,3],[3,4],[1,5],[3,7]]:[[0,1],[1,2],[2,3]];
 const area=box('diagram '+mode);
 const grid=big?'<g class="orbits"><circle cx="50" cy="50" r="44"/><circle cx="50" cy="50" r="32"/><circle cx="50" cy="50" r="23"/><path d="M0 50H100 M50 0V100"/><ellipse cx="50" cy="50" rx="47" ry="25" transform="rotate(-32 50 50)"/></g>':'';
 area.innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none">'+grid+links.map(([a,b],i)=>
  '<path class="'+(i<(big?4:3)?'route':'branch')+'" d="M'+pts[a][0]+' '+pts[a][1]+'L'+pts[b][0]+' '+pts[b][1]+'"/>').join('')+'</svg>';
 pts.forEach(([x,y,g],i)=>{
  const n=box('node '+(g==='endpoint'?'finish':i===0?'begin':i>(big?4:2)?'minor':''),glyphs(g));
  n.style.left=x+'%';n.style.top=y+'%';area.append(n);
 });
 if(mode==='key'){
  area.append(glyphs('lock 0','edgeLock'),glyphs('key 0','pointKey'));
 }
 return area;
}
globalThis.View={el,box,btn,num,glyphs,tk,wordEnd,readWord,tokenColor,expression,signature,diagram,prose};
})();
