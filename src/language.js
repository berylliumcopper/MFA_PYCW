/* The board stores names of existing glyphs, spacing and a few multi-glyph
   shortcuts. ASCII proof syntax only exists on the engine side of this file. */
(() => {
'use strict';
const specs = {
 a1:'c m?',a2:'c c m?',a3:'v g',a4:'p f+',a5:'s',as:'f',
 r11:'r c',r12:'r cN cN',r13:'r cN eN',
 r21:'r v l cN cN eN',r22:'r v v l cN',r23:'r v l cN cN',
 r31:'r r r',r32:'r v v l',r33:'r v l cN b?',
 r41:'r v',r42:'r r',r43:'r r f?',r44:'r r v v r*',
 r51:'r r',r52:'r r r',r53:'r',r54:'r x',r55:'r',r56:'r v',r61:'r r'
};
const types = {c:'sequence',m:'item func',p:'logic sentence',s:'stage',f:'sentence',v:'dot',g:'group',r:'wordline de number',l:'lock de number',b:'yes or no',x:'variable',cN:'sequence de number',eN:'line de number'};
const labels = {as:'if',bt:'can win',ubt:'cannot win',in:'in',out:'out',not:'no',imp:'if',then:'then',any:'each',exist:'some',p:'sentence',seq:'sequence',sk:'single key',goal:'question',ref:'wordline',var:'variable',w0:'endpoint',last:'prev',op:'clause',scope:'variable de clause',slot:'empty'};
const variables=['x','y','z','w','x5','x6','x7'];
// Chapter headings use ordinals. Rule identifiers and command tokens keep
// the same numeric labels as the writing board.
const chapterName=n=>([null,'first','second','third'][n]||n+' th')+' chapter';
const ruleName=k=> k==='as'?'assumption':k.startsWith('a')?'axiom'+k[1]:'rule'+k[1]+'.'+k[2];
function name(k){
 if(!k) return '';
 if(k==='as') return 'if';
 if(specs[k]) return k[0]==='a'?'basic rule '+k[1]:'rule '+k[1]+' . '+k[2];
 if(/^\d+$/.test(k)) return MFA.number(+k);
 return labels[k]||k;
}
function split(s){
 let start=0,d=0,a=[];
 for(let i=0;i<s.length;i++){
  if('([{<'.includes(s[i])) d++;
  if(')]}>'.includes(s[i])) d--;
  if(s[i]===',' && !d){a.push(s.slice(start,i)); start=i+1}
 }
 if(start<s.length) a.push(s.slice(start));
 return a;
}
const call=s=>s.slice(s.indexOf('(')+1,-1);
const clean=s=>s.replaceAll('ω','w').replace(/\s+/g,'').replace(/-l\(/g,'-L(').replace(/\bk(?=\*?\()/g,'K').replace(/\bW\b/g,'w').replace(/\bP(?=\()/g,'p');
const idFor=s=>s.replace(/^axiom/,'a').replace(/^rule/,'r').replace('.','').replace(/^assumption$/,'as');
function fromCode(input){
 const t=[], ranges=[];
 function wrap(kind,raw,fn,extra={}){
  const rec={kind,raw,start:t.length,...extra};
  ranges.push(rec); fn(); rec.end=t.length;
 }
 function sep(){if(t.length && t.at(-1)!=='br') t.push('br')}
 function num(n){
  if(n.startsWith('-')){t.push('last'); n=n.slice(1)}
  if(!/^\d+$/.test(n)) throw Error('number '+n);
  t.push(String(+n));
 }
 function vertex(v,i){
  wrap('vertex',v,()=>{
   if(v==='0') t.push('startpoint');
   else if(v==='w') t.push('w0');
   else if(v.startsWith('x(')){let n=+call(v); if(variables[n-1]) t.push(variables[n-1]);else {t.push('var');num(call(v))}}
   else num(v);
  },{index:i});
 }
 function chain(c,i){
  wrap('chain',c,()=>{
   t.push('seq');
   let j=0;
   for(const p of c.split(/-(L\(\d+\)|)-/)){
    if(!p)continue;
    if(p.startsWith('L(')){t.push('lock');num(call(p))}
    else vertex(p,++j);
   }
  },{index:i});
 }
 function group(g){
  wrap('group',g,()=>{
   t.push('group');
   const a=split(g.slice(1,-1));
   if(!a.length)t.push('slot');
   a.forEach((v,i)=>vertex(v,i+1));
  })
 }
 function map(m){
  if(m.length>2)sep();
  wrap('map',m,()=>{
   for(const pair of split(m.slice(1,-1))){
    const [v,items]=pair.split('~');sep();
    const keys=split(items.slice(1,-1));
    if(!keys.length) t.push('slot');
    for(const key of keys){t.push(key.startsWith('K*')?'sk':'key');num(call(key))}
    t.push('on');vertex(v);
   }
  })
 }
 function stage(s){
  wrap('stage',s,()=>{
   if(s.startsWith('['))s=s.slice(1,-1);
   const a=split(s),m=a.at(-1)?.startsWith('<')?a.pop():'';
   const chains=a[0]?.startsWith('{')?split(a[0].slice(1,-1)):a;
   if(!chains.length)t.push('slot');
   chains.forEach((c,i)=>{if(i)sep();chain(c,i+1)});
   if(m)map(m);
  })
 }
 function formula(s,depth=0){
  wrap('formula',s,()=>{
   const k=s.slice(0,s.indexOf('(')),args=split(call(s)),[a,b]=args;
   switch(k){
    case 'bt':case 'ubt':case 'beatable':case 'unbeatable':
     t.push(k[0]==='b'?'bt':'ubt');stage(call(s));break;
    case 'in':case 'out':t.push(k);vertex(a);group(b);break;
    case 'not':t.push('not');formula(a,depth+1);break;
    case 'any':case 'exist':t.push(k);vertex(a);formula(b,depth+1);break;
    case 'imp':case 'or':case 'and':
     t.push(k);formula(a,depth+1);formula(b,depth+1);break;
    case 'p':t.push('p');num(a);break;
    case 'step':t.push('ref');num(a);break;
    case 'goal':t.push('goal');break;
    case 'scope':t.push('scope');formula(a,depth+1);break;
    case 'op':case 'operand':t.push('op');num(b||'1');formula(a,depth+1);break;
    default:throw Error('formula '+s);
   }
  },{depth})
 }
 function one(type,s,i){
  switch(type){
   case 'v':vertex(s);break;
   case 'x':if(s.startsWith('x('))vertex(s);else vertex('x('+s+')');break;
   case 'c':chain(s,i);break;
   case 'g':group(s);break;
   case 'm':map(s);break;
   case 's':stage(s);break;
   case 'p':case 'f':formula(s);break;
   case 'b':t.push(['1','true','t','T'].includes(s)?'yes':'no');break;
   default:num(s);
  }
 }
 let s=clean(input), k=idFor(s.split('(')[0]);
 if(specs[k]){
  const a=k==='a5'?[call(s)]:split(call(s)), fields=specs[k].split(' ');
  t.push(k);
  a.forEach((v,i)=>{
   const type=fields[Math.min(i,fields.length-1)].replace(/[+*?]/,'');
   if(['p','f','s','c','m'].includes(type))sep();
   one(type,v,i+1);
  });
 }else if(s.startsWith('['))stage(s);
 else if(s.startsWith('<'))map(s);
 else if(s.startsWith('{')){if(s.includes('-'))stage(s);else group(s)}
 else if(/^(?:w|\d|x\()/.test(s)){if(s.includes('-'))chain(s,1);else vertex(s)}
 else formula(s);
 return {tokens:t,ranges};
}
// Slots are part of the editable draft only. Parse through them to find
// the exact boundaries of the other branches, never submit a partial tree.
const blank=k=>k?.startsWith('?');
const slots={
 and:['?f','?f'],or:['?f','?f'],imp:['?f','?f'],not:['?f'],scope:['?f'],
 in:['?v','?g'],out:['?v','?g'],any:['?x','?f'],exist:['?x','?f'],
 p:['?n'],ref:['?n'],op:['?n','?f'],bt:['?s'],ubt:['?s'],
 group:['?m'],var:['?n']
};
const slotName={'?f':'sentence','?v':'dot','?x':'variable','?g':'group','?m':'dot','?n':'number','?s':'stage'};
function template(k){return [k,...(slots[k]||[])]}
function nextSlot(tokens,start=0){
 const i=tokens.findIndex((k,j)=>j>=start&&blank(k));
 if(i>=0)return i;
 const first=tokens.findIndex(blank);
 return first<0?tokens.length:first;
}
function compile(tokens,zeroVertices,ranges,infix=false){
 let pending;
 let at=0, expected='',field=0;
 function fail(expect){throw {at,expected:expect||expected||'sentence',field}}
 const skip=()=>{while(tokens[at]==='gap'||tokens[at]==='br')at++};
 const peek=()=>{skip();return tokens[at]};
 const eat=k=>{if(peek()===k){at++;return true}return false};
 function unfilled(){
  const k=peek();
  if(!blank(k))return false;
  pending??={ok:false,at,expected:slotName[k],field};
  at++;return true;
 }
 const isNum=k=>/^\d+$/.test(k);
 const isV=k=>k==='var'||k==='startpoint'||k==='w0'||variables.includes(k)||isNum(k);
 // Keep the parsed part of an unfinished draft, including the ancestors
 // of the next missing argument. Delimiters belong between these ranges.
 function trace(kind,read){
  if(!ranges)return read;
  return (...args)=>{
   skip();
   const r={kind,start:at,complete:false};
   ranges.push(r);
   try{
    const result=read(...args);
    r.complete=true;
    return result;
   }finally{
    r.end=at;
    while(r.end>r.start&&['gap','br'].includes(tokens[r.end-1]))r.end--;
   }
  };
 }
 function n(){
  if(unfilled())return '';
  const k=peek();if(!isNum(k))fail('number');at++;return k;
 }
 const ref=()=> (eat('last')?'-':'')+n();
 function variable(){
  if(unfilled())return '';
  if(eat('var'))return 'x('+n()+')';
  if(variables.includes(peek()))return 'x('+(variables.indexOf(tokens[at++])+1)+')';
  if(isNum(peek()))return 'x('+n()+')';
  fail('variable');
 }
 const v=trace('vertex',()=>{
  if(unfilled())return '';
  if(eat('startpoint'))return '0';
  if(eat('w0'))return 'w';
  if(peek()==='0')zeroVertices?.add(at);
  if(isNum(peek()))return n();
  if(!isV(peek()))fail('dot');
  return variable();
 });
 // A subject immediately followed by in/out starts a new sentence,
 // even after a variable-length chain in the previous clause.
 function startsSubject(){
  let i=at;
  const next=()=>{while(tokens[i]==='gap'||tokens[i]==='br')i++;return tokens[i++]};
  if(next()==='var')next();
  return ['in','out'].includes(next());
 }
 function chain(){
  eat('seq');
  let s=v();
  for(;;){
   const pos=at, k=peek();
   if(tokens.slice(pos,at).includes('br'))break;
   if(k==='lock'){at++;s+='-L('+n()+')-'+v()}
   else if(isV(k)&&(!infix||!startsSubject()))s+='--'+v();
   else break;
  }
  return s;
 }
 const set=trace('group',()=>{
  if(unfilled())return '';
  if(!infix)eat('group');
  const a=[];
  if(!eat('slot')){a.push(v());while(isV(peek()))a.push(v())}
  if(infix&&!eat('group'))fail('group');
  return '{'+a.join(',')+'}';
 });
 function map(){
  const pairs=[];
  while(['key','sk','slot','item'].includes(peek())){
   // Prior versions saved unfinished drafts in the order "item, vertex,
   // keys". Accept those drafts as well as the new "keys on vertex".
   const legacy=eat('item'),keys=[];
   let dot=legacy?v():null;
   if(!eat('slot')){
    while(['sk','key'].includes(peek())){
     const k=tokens[at++];keys.push((k==='sk'?'K*':'K')+'('+n()+')')
    }
    if(!keys.length)fail('key');
   }
   if(!legacy){
    if(!eat('on'))fail('on');
    dot=v();
   }
   pairs.push(dot+'~{'+keys.join(',')+'}')
  }
  return '<'+pairs.join(',')+'>';
 }
 function stage(){
  if(unfilled())return '';
  const chains=[];
  if(!eat('slot')){
   chains.push(chain());
   while(peek()==='seq'||(isV(peek())&&(!infix||!startsSubject())))chains.push(chain());
  }
  const m=map();
  return '[{'+chains.join(',')+'}'+(m==='<>'?'':','+m)+']';
 }
 const term=trace('formula',logic=>{
  if(unfilled())return '';
  const k=peek();
  if(!k)fail(logic?'logic sentence':'sentence');
  if(infix&&!logic&&isV(k)){
   const subject=v(),link=peek();
   if(link!=='in'&&link!=='out')fail('in . out');
   at++;
   return link+'('+subject+','+set()+')';
  }
  at++;
  if(k==='p')return 'p('+n()+')';
  if(k==='not')return 'not('+term(logic)+')';
  if(k==='imp'||(!infix?['and','or']:['andN','orN']).includes(k)){
   const a=term(logic);
   if(k==='imp')eat('then');
   return k.replace(/N$/,'')+'('+a+','+term(logic)+')';
  }
  if(!logic){
   if(k==='any'||k==='exist')return k+'('+variable()+','+term(false)+')';
   if(k==='bt'||k==='ubt')return (k==='bt'?'beatable':'unbeatable')+'('+stage()+')';
   if(!infix&&(k==='in'||k==='out'))return k+'('+v()+','+set()+')';
   if(k==='goal')return 'goal()';
   if(k==='ref')return 'step('+ref()+')';
   if(k==='scope')return 'scope('+term(false)+')';
   if(k==='op'){const i=n();return 'operand('+term(false)+','+i+')'}
  }
  at--;fail(logic?'logic sentence':'sentence')
 });
 function f(logic=false){
  const left=term(logic);
  if(!infix)return left;
  const k=peek();
  if(k==='and'||k==='or'){
   at++;
   return k+'('+left+','+term(logic)+')';
  }
  return left;
 }
 function read(type){
  expected=types[type];
  switch(type){
   case 'v':return v();
   case 'r':return ref();
   case 'x':return variable();
   case 'b':return eat('yes')?'1':eat('no')?'0':n();
   case 'c':return chain();
   case 'm':return map();
   case 'g':return set();
   case 'p':return f(true);
   case 'f':return f();
   case 's':return stage();
   default:return n();
  }
 }
 try{
  const k=peek();if(!specs[k])fail('rule');at++;
  const args=[];
  for(const item of specs[k].split(' ')){
   if(/[?*]$/.test(item)&&!peek())break;
   do{
    const before=at;
    args.push(read(item.replace(/[+*?]/,'')));field++;
    if(before===at && peek())fail('item');
   }while(/[+*]$/.test(item)&&peek());
  }
  if(peek())fail('end');
  if(pending)return pending;
  return {ok:true,code:ruleName(k)+'('+args.join(',')+')',args,field};
 }catch(e){
  const error={ok:false,at:e.at??at,field:e.field??field,expected:e.expected||'sentence'};
  // A copied formula or group is readable even before choosing a rule.
  // Its display range never turns it into a valid proof command.
  if(error.expected==='rule'&&at<tokens.length){
   try{
    const end=tokens.at(-1);
    if(!infix?peek()==='group':end==='group'&&!tokens.includes('in')&&!tokens.includes('out'))set();
    else f();
   }catch(incomplete){if(!incomplete.expected)throw incomplete}
  }
  return pending||error;
 }
}
// Project the stored click sequence into reading order. Every real key has
// exactly one editable occurrence. Extra words point back to their owner.
// A complete expression and a partly typed draft share this projection.
function written({tokens,ranges}){
 const roots=[],stack=[],out=[];
 for(const r of ranges){
  if(r.end<=r.start||!['formula','vertex','group'].includes(r.kind))continue;
  while(stack.length&&stack.at(-1).end<=r.start)stack.pop();
  const node={...r,children:[]};
  (stack.at(-1)?.children??roots).push(node);
  stack.push(node);
 }
 const show=(i,word)=>out.push({i,k:tokens[i],word,pending:!!blank(tokens[i])});
 const extra=(i,k,word)=>out.push({i,k,word,auto:true});
 const hole=()=>out.push({i:tokens.length,k:'?f',pending:true,virtual:true});
 function raw(a,b){for(let i=a;i<b;i++)show(i)}
 function span(a,b,children,nested){
  let previous;
  for(const child of children){
   raw(a,child.start);
   if(!nested&&previous?.kind==='formula'&&child.kind==='formula'&&a===child.start)
    extra(child.start,'br');
   visit(child,nested);a=child.end;previous=child;
  }
  raw(a,b);
 }
 function visit({kind,start:i,end,children,complete},nested){
  const k=tokens[i], [left,right]=children;
  if(blank(k)){show(i);return}
  if(kind==='group'){
   // "1 . 2 and 3 de group". A leading group key is optional in old
   // inputs. The last and lists members and is never a logical operator.
   const explicit=k==='group';
   let pos=i+Number(explicit);
   const empty=tokens.slice(pos,end).includes('slot');
   for(const child of children){
    raw(pos,child.start);
    if(left!==child&&child===children.at(-1))extra(i,'group','and');
    visit(child,false);pos=child.end;
   }
   raw(pos,end);
   if(!empty&&!left)hole();
   const suffix=empty?'group':'de group';
   if(explicit)show(i,suffix);else extra(i,'group',suffix);
   return;
  }
  if(kind==='formula'&&['and','or','imp'].includes(k)){
   const conditional=k==='imp';
   if(conditional)show(i);
   else if(nested)show(i,k+' ness by');
   if(left){
    raw(i+1,left.start);visit(left,true);
   }else hole();
   const a=left?.end??i+1,b=right?.start??end;
   raw(a,b);
   if(conditional){
    // Previously saved commands and manual input may contain then.
    if(!tokens.slice(a,b).includes('then'))extra(i,'then','then');
   }else if(nested)extra(i,k,k);
   else show(i);
   if(right)visit(right,true);else hole();
   return;
  }
  if(kind==='formula'&&(k==='in'||k==='out')){
   if(left){raw(i+1,left.start);visit(left,false)}
   else hole();
   show(i,'be '+k);
   if(right){raw(left.end,right.start);visit(right,false)}
   else hole();
   return;
  }
  span(i,end,children,kind==='formula');
  if(complete===false&&!children.some(c=>c.complete===false))hole();
 }
 span(0,tokens.length,roots,false);
 return out;
}
function tree(ranges){
 const roots=[],stack=[],out=[];
 for(const r of ranges){
  if(r.end<=r.start||!['formula','vertex','group'].includes(r.kind))continue;
  while(stack.length&&stack.at(-1).end<=r.start)stack.pop();
  const node={...r,children:[]};
  (stack.at(-1)?.children??roots).push(node);
  stack.push(node);
 }
 return roots;
}
// Upgrade the earlier left-to-right editor once, including the completed
// branches of a draft whose last operand is still being written.
function migrate(tokens,infix){
 if(!tokens.some(k=>['and','or','in','out','group','orN','andN','imp','not','any','exist','p'].includes(k)))return tokens;
 const ranges=[],old=compile(tokens,null,ranges,infix);
 if(old.ok)return fromCode(old.code).tokens;
 const out=[];
 function span(a,b,children){
  for(let j=0;j<children.length;j++){
   const c=children[j];
   out.push(...tokens.slice(a,c.start));a=c.end;
   let next=a;
   while(['br','gap'].includes(tokens[next]))next++;
   if(next<b&&c.kind==='formula'&&['and','or'].includes(tokens[next])){
    out.push(tokens[next]);visit(c);
    const rhs=children[j+1];
    if(rhs){visit(rhs);a=rhs.end;j++}
    else{out.push('?f');a=next+1}
   }else visit(c);
  }
  out.push(...tokens.slice(a,b));
 }
 function visit({kind,start,end,children}){
  if(kind==='group'){
   const values=tokens.slice(start,end);
   if(values.at(-1)==='group')values.pop();
   out.push('group',...(values.length?values:['?m']));
  }else if(kind==='formula'&&children[0]?.kind==='vertex'&&['in','out'].includes(tokens[children[0].end])){
   out.push(tokens[children[0].end]);visit(children[0]);
   if(children[1])visit(children[1]);else out.push('?g');
  }else span(start,end,children);
 }
 if(infix)span(0,tokens.length,tree(ranges));
 else out.push(...tokens);
 for(let i=0;i<out.length;i++)if(['andN','orN'].includes(out[i]))out[i]=out[i].slice(0,-1);
 // Materialize trailing empty branches so every visible slot can be clicked.
 for(let i=0;i<tokens.length+2;i++){
  const r=[],parsed=compile(out,null,r);
  const missing=written({tokens:out,ranges:r}).some(w=>w.virtual);
  if(!missing)break;
  out.push(({number:'?n',dot:'?v',variable:'?x',group:'?g'})[parsed.expected]||'?f');
 }
 return out;
}
globalThis.Lang={specs,types,name,chapterName,variables,fromCode,compile,written,migrate,split,idFor,ruleName,blank,slots,slotName,template,nextSlot};
})();
