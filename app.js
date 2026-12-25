{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=rnd(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const clone=o=>JSON.parse(JSON.stringify(o)),framed=(()=>{try{return self!==top}catch{return true}})(),NA=window.MojeSkolaApp,standalone=!!NA||matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches;
const L=i=>'abcdefgh'[i];
// ---------- uložení ----------
const KEY='sborovna-1';
let db={own:[],topics:[],arch:[],tpl:[],scale:'90,75,45,25'};
try{db={...db,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch{toast('Prohlížeč nedovolil uložení. Stáhni si zálohu v Uložených.')}};
let tt;const toast=m=>{$('#toast').textContent=m;clearTimeout(tt);tt=setTimeout(()=>$('#toast').textContent='',3500)};
// ---------- banka ----------
const parseQ=(l,i,t)=>{const[f,q,a,...w]=l.split('|').map(x=>x.trim());return{id:t+'-'+i,t,d:+f[0]||1,fl:f.slice(1),q,a,w}};
const topics=()=>[...BANK,...db.topics];
const Q=()=>[...BANK.flatMap(t=>t.q.trim().split('\n').map((l,i)=>parseQ(l,i,t.id))),...db.own];
const gapRe=/_+/;
const fillQ=(q,a)=>q.replace(gapRe,a).replace(/ \([^)]*\)/,'');
const KN={choice:'výběr a) b) c)',pick:'zakroužkuj správné',gap:'doplňování',an:'správně × špatně',cipher:'tajná šifra',match:'spojování',open:'vlastní psaní'};
const INS={cj:{choice:'Vyber správnou odpověď.',pick:'Zakroužkuj správnou možnost.',gap:'Doplň.',an:'Je to správně? Zakroužkuj A (ano), nebo N (ne).',cipher:'U každé věty najdi správnou odpověď a její písmeno napiš do políčka vpravo.',match:'Spoj, co k sobě patří. Písmeno napiš k číslu.',open:'Napiš odpověď.'},
aj:{choice:'Choose the correct answer.',pick:'Circle the correct word.',gap:'Complete the sentences.',an:'Is it correct? Circle T (true) or F (false).',cipher:'Find the correct answer and write its letter in the box on the right.',match:'Match. Write the letter next to the number.',open:'Write your answer.'}};
// všechna cvičení pro předmět
const allSets=(s,g)=>{const qs=Q();const out=[];
 for(const x of SETS)if(x.s===s&&(!g||x.g.includes(g)))out.push({id:x.id,name:x.name,n:x.n,grp:'Hotová cvičení'});
 for(const t of topics())if(t.s===s&&(!g||t.g.includes(g))){const q=qs.filter(x=>x.t===t.id);
  for(const k of Object.keys(KN)){const c=k==='match'?(t.m||[]).length:k==='open'?(t.o||[]).length:q.filter(x=>okFor(x,k)).length;
   if(c>=(k==='open'?1:3))out.push({id:t.id+':'+k,name:t.n+' – '+KN[k],n:k==='open'?1:Math.min(6,c),grp:t.n})}}
 return out};
const okFor=(x,k)=>k==='gap'?gapRe.test(x.q)&&!x.fl:k==='pick'?gapRe.test(x.q)&&x.w.length:k==='an'?gapRe.test(x.q)&&x.w.length:k==='cipher'?x.w.length>=2:x.w.length>0;
const setName=id=>{const[a,k]=id.split(':');return k?(topics().find(t=>t.id===a)?.n||'?')+' – '+KN[k]:SETS.find(s=>s.id===a)?.name||'?'};
// ---------- losování ----------
// used = už padlo v testu (třeba ve skupině A), now = už je v téhle skupině; to se opakuje až jako poslední možnost
const pickQs=(arr,n,used,now=new Set())=>{const t=x=>now.has(x.id)?2:used.has(x.id)?1:0,m=mix(arr),r=[0,1,2].flatMap(k=>m.filter(x=>t(x)===k)).slice(0,n);r.forEach(x=>{used.add(x.id);now.add(x.id)});return r};
function draw(id,n,o){ // o:{s,d,no,th,used}
 const[a,k0]=id.split(':');n=Math.max(1,n|0);
 if(!k0){const S=SETS.find(s=>s.id===a);if(!S)return null;let p=S.p.map((x,i)=>{const[q,...r]=x.split('|');return{id:a+i,q,a:r[0],r}});
  let it;
  if(S.uniq){const seen=new Set();it=[];for(const x of pickQs(p,99,new Set(o.used)))if(!seen.has(x.a)&&it.length<n){seen.add(x.a);it.push(x);o.used.add(x.id)}}
  else if(S.k==='sort'){const cols=[...new Set(p.map(x=>x.a))];it=[];cols.forEach((c,i)=>it.push(...pickQs(p.filter(x=>x.a===c),Math.floor(n/cols.length)+(i<n%cols.length?1:0),o.used)));it=mix(it)}
  else if(S.k==='text')it=pickQs(p,n,o.used).sort((x,y)=>x.id.localeCompare(y.id,'cs',{numeric:true}));
  else it=pickQs(p,n,o.used);
  const e={id,n,k:S.k,ins:S.ins,it:it.map(x=>({q:x.q,a:x.a}))};
  if(S.k==='cats')e.it=it.map(x=>({q:x.q,c:x.r.map(c=>c.split('='))}));
  if(S.k==='match')shufMatch(e);
  if(S.k==='sort')e.cols=[...new Set(p.map(x=>x.a))];
  if(S.k==='text')Object.assign(e,{t:S.t,b:S.b});
  if(S.k==='word')e.grid=grid(e.it.map(x=>x.q),o.s);
  if(S.c1)e.c1=1;
  e.p=pts(e,S.w);return e}
 const T=topics().find(t=>t.id===a);if(!T)return null;
 const e={id,n,k:k0,ins:INS[o.s][k0],it:[]};
 if(k0==='match'){e.it=mix(T.m||[]).slice(0,n).map(x=>{const[q,b]=x.split('=');return{q,a:b}});shufMatch(e)}
 else if(k0==='open')e.it=mix(T.o||[]).slice(0,n).map(q=>({q,a:o.s==='cj'?'podle uvážení':'individuální odpověď'}));
 else{let p=Q().filter(x=>x.t===a&&okFor(x,k0));const now=o.now||new Set(),pd=p.filter(x=>x.d<=o.d),want=k0==='cipher'?6:n;if(pd.filter(x=>!now.has(x.id)).length>=Math.min(want,p.filter(x=>!now.has(x.id)).length))p=pd;
  let word;if(k0==='cipher'){const w=THEMES[o.th].w[o.s].filter(w=>w.length<=p.length);word=pick(w.length?w:THEMES[o.th].w[o.s]).slice(0,p.length);n=e.n=word.length}
  const got=pickQs(p,n,o.used,now);
  e.it=got.map((x,i)=>{
   if(k0==='gap')return{q:x.q,a:x.a};
   if(k0==='pick')return{q:x.q,a:x.a,o:mix([x.a,x.w[0]])};
   if(k0==='an'){const y=rnd(2),v=y?x.a:x.w[0],T=o.s==='cj'?'AN':'TF';return{q:fillQ(x.q,v),a:T[y?0:1],fix:y?'':fillQ(x.q,x.a)}}
   const op=mix([x.a,...mix(x.w).slice(0,(k0==='cipher'?Math.max(3,o.no):o.no)-1)]);
   if(k0==='choice')return{q:x.q,a:x.a,o:op};
   const pool=mix([...(o.s==='cj'?'AEIOKLMNPRSTVZ':'AEIOBCDGHLMNRSTU')].filter(c=>c!==word[i]));
   return{q:x.q,a:x.a,o:op,l:op.map(v=>v===x.a?word[i]:pool.pop())}});
  got.forEach((x,i)=>e.it[i].id=x.id);if(word)e.word=word}
 e.p=pts(e);return e}
const shufMatch=e=>{const r=mix(e.it.map(x=>x.a));e.r=r};
const pts=(e,w=1)=>e.k==='cats'?e.it.reduce((a,x)=>a+x.c.length,0):e.k==='open'?e.it.length*4:e.it.length*w;
function grid(ws,s){const N=12,D=[[0,1],[1,0],[1,1],[-1,1]];
 for(let t=0;t<200;t++){const g=Array.from({length:N},()=>Array(N).fill(''));let ok=true;
  for(const w of [...ws].sort((a,b)=>b.length-a.length)){let done=false;for(let i=0;i<150&&!done;i++){const[dy,dx]=pick(D),y=rnd(N),x=rnd(N),ey=y+dy*(w.length-1),ex=x+dx*(w.length-1);if(ey<0||ey>=N||ex>=N)continue;
    if([...w].every((c,j)=>['',c].includes(g[y+dy*j][x+dx*j]))){[...w].forEach((c,j)=>g[y+dy*j][x+dx*j]=c);done=true}}if(!done){ok=false;break}}
  if(ok){const al=s==='cj'?'AEIOUKLMNPRSTVZDBHJ':'AEIOUKLMNPRSTWDBHGF';return g.map(r=>r.map(c=>c||pick(al)))}}
 return[]}
// ---------- vykreslení ----------
const bold=s=>esc(s).replace(/\*([^*]+)\*/g,'<b>$1</b>');
const gapH=(q,k)=>{const inw=/[^\s,(]_|_[^\s?.,!)]/.test(q);return bold(q).replace(gapRe,`<span class="gap${inw?'':' w'}"></span>`)};
function exBody(e,s,ed,ei){
 const E=i=>ed?`<button data-ed="${ei},${i}">upravit</button>`:'',li=(x,i,h)=>`<li class="it">${h}${E(i)}</li>`,m=f=>e.it.map(f).join('');
 switch(e.k){
 case'choice':return`<ol class="g2">${m((x,i)=>li(x,i,`${i+1}. ${gapH(x.q)}<div class="opt">${x.o.map((v,j)=>`<span>${L(j)}) ${esc(v)}</span>`).join('')}</div>`))}</ol>`;
 case'cipher':return`<ol class="cip">${m((x,i)=>li(x,i,`<span>${i+1}. ${gapH(x.q)}</span><span class="opt">${x.o.map((v,j)=>`<span><b>${esc(x.l[j])}</b> = ${esc(v)}</span>`).join('')}</span><i></i>`))}</ol><p class="cry">${s==='cj'?'Tajné slovo přečteš v políčkách shora dolů.':'Read the secret word in the boxes from top to bottom.'}</p>`;
 case'pick':return`<ol class="g2">${m((x,i)=>li(x,i,`${i+1}. ${bold(x.q).replace(gapRe,`<span class="pk">${x.o.map(esc).join(' / ')}</span>`)}`))}</ol>`;
 case'gap':return`<ol class="g2">${m((x,i)=>li(x,i,`${i+1}. ${gapH(x.q)}`))}</ol>`;
 case'mark':return`<ol class="${e.c1?'':'g3'}">${m((x,i)=>li(x,i,`${i+1}. ${bold(x.q)}`))}</ol>`;
 case'line':return`<ol class="g2">${m((x,i)=>li(x,i,`${i+1}. ${bold(x.q)} <span class="gap w" style="min-width:70px"></span>`))}</ol>`;
 case'tab':return`<table>${pair(e.it).map(r=>`<tr>${r.map(x=>`<th style="width:22%">${esc(x.q)}</th><td style="width:28%"></td>`).join('')}</tr>`).join('')}</table>${ed?`<ol class="g3" style="margin-top:12px">${m((x,i)=>li(x,i,esc(x.q)))}</ol>`:''}`;
 case'cats':return m((x,i)=>`<div class="it" style="margin-bottom:10px"><b>${esc(x.q)}</b><table><tr>${x.c.map(c=>`<th>${esc(c[0])}</th>`).join('')}</tr><tr>${x.c.map(()=>'<td>&nbsp;</td>').join('')}</tr></table></div>`);
 case'match':return`<table>${m((x,i)=>`<tr><td style="width:78px;white-space:nowrap">${i+1}&nbsp;=&nbsp;____</td><td>${esc(x.q)}</td><td><b>${'ABCDEFGHIJKL'[i]}</b> ${esc(e.r[i])}</td></tr>`)}</table>`;
 case'sort':return`<p class="wb">${m((x,i)=>(i?' · ':'')+esc(x.q))}</p><table><tr>${e.cols.map(c=>`<th>${esc(c)}</th>`).join('')}</tr><tr>${e.cols.map(()=>`<td style="height:110px"></td>`).join('')}</tr></table>`;
 case'text':{const T=s==='cj'?['A','N']:['T','F'];return`<div class="stext"><b>${esc(e.t)}</b>\n${esc(e.b)}</div><ol>${m((x,i)=>`<li class="it an"><span>${i+1}. ${esc(x.q)}</span><b>${T.join('')}</b></li>`)}</ol>`}
 case'an':{const T=s==='cj'?['A','N']:['T','F'];return`<ol>${m((x,i)=>`<li class="it an"><span>${i+1}. ${esc(x.q)}</span><b>${T.join('')}</b></li>`)}</ol>`}
 case'open1':return`<ol>${m((x,i)=>li(x,i,`${i+1}. ${bold(x.q)}<div class="dots"></div>`))}</ol>`;
 case'open':return`<ol>${m((x,i)=>li(x,i,`${esc(x.q)}${'<div class="dots"></div>'.repeat(5)}`))}</ol>`;
 case'word':return`<div class="wsw"><div class="ws" style="grid-template-columns:repeat(${e.grid[0]?.length||1},auto)">${e.grid.flat().map(c=>`<span>${c}</span>`).join('')}</div><ol>${m((x,i)=>`<li>${i+1}. <span class="gap" style="min-width:75%"></span></li>`)}</ol></div>`;
 }return''}
const pair=a=>{const r=[];for(let i=0;i<a.length;i+=2)r.push(a.slice(i,i+2));return r};
const exKey=e=>e.k==='match'?e.it.map((x,i)=>`${i+1}${'ABCDEFGHIJKL'[e.r.indexOf(x.a)]}`).join(', ')
 :e.k==='sort'?e.cols.map(c=>`${c}: ${e.it.filter(x=>x.a===c).map(x=>x.q).join(', ')}`).join('; ')
 :e.k==='cats'?e.it.map(x=>`${x.q}: ${x.c.map(c=>c[1]).join(', ')}`).join('; ')
 :e.k==='word'?e.it.map(x=>x.q).join(', ')
 :(e.k==='cipher'?`${e.word}. `:'')+e.it.map((x,i)=>`${i+1}. ${x.o&&e.k==='choice'?L(x.o.indexOf(x.a))+') ':''}${e.k==='tab'||e.k==='mark'?x.q+' → ':''}${x.a}${x.fix?` (${x.fix})`:''}`).join('; ');
const total=v=>v.reduce((a,e)=>a+(+e.p||0),0);
const scale=t=>{const p=db.scale.split(',').map(Number),m=p.map(x=>Math.ceil(t*x/100-1e-9)),r=[];let hi=t;for(let i=0;i<4;i++){r.push([i+1,m[i],hi]);hi=m[i]-1}r.push([5,0,hi]);return r.filter(x=>x[2]>=x[1]).map(x=>`${x[0]}: ${x[1]===x[2]?x[1]:x[1]+'–'+x[2]} b`).join('   ')};
const artOf=k=>THEMES[k].art?`<svg viewBox="0 0 800 150" aria-hidden="true">${THEMES[k].art}</svg>`:'';
const heads=(v,X)=>{const seen=new Set(),ex=[...(X.x||[])];return v.map(e=>{let h=e.h||X.k[e.k];if(!h||(seen.has(h)&&!e.h))h=(X.h&&ex.shift())||setName(e.id).split(' – ')[0];seen.add(h);return h})};
function sheet(t,vi,ed){const T=THEMES[t.th],X={...T[t.s],x:T.x[t.s]},v=t.v[vi],n=v.length,g=t.v.length>1?(vi?'B':'A'):'';
 return`<article class="sheet${T.big?' big':''}" style="--c:${T.c};--f:${T.f.replace(/"/g,"'")}"><div class="art">${artOf(t.th)}</div><div class="in">
 ${X.h?`<p class="sub">${esc(X.h.replace('{x}',t.no+(g?'/'+g:'')))}</p>`:g?`<p class="sub">${t.s==='cj'?'Skupina':'Group'} ${g}</p>`:''}<h1>${esc(t.title)}</h1>
 <div class="who"><span style="flex-grow:3">${t.s==='cj'?'Jméno':'Name'}:</span><span>${t.s==='cj'?'Třída':'Class'}:</span><span>${t.s==='cj'?'Body':'Mark'}: &emsp;&emsp;/ ${total(v)}</span></div>
 ${X.intro?`<p class="intro">${esc(X.intro.replace('{n}',n).replace(/(\d+) (stop|zastávek|zátok|zámků)/,(m,a,b)=>+a<5?`${a} ${({stop:'stopy',zastávek:'zastávky',zátok:'zátoky',zámků:'zámky'})[b]||b}`:m))}</p>`:''}
 ${v.map((e,i)=>`<section class="ex${['text','open','match','cats'].includes(e.k)||e.it.length>9?' long':''}"><div class="exh"><span class="num">${i+1}</span><div><h3>${esc(heads(v,X)[i])}</h3><p>${esc(e.ins)}</p></div><span class="pts">/ ${e.p} ${t.s==='cj'?'b':'p'}</span></div>
 ${ed?`<div class="tools"><button class="sm" data-re="${i}">Vylosovat jiné</button><button class="sm" data-ex="${i}">Upravit cvičení</button><button class="sm" data-up="${i}" aria-label="Posunout nahoru">↑</button><button class="sm" data-dn="${i}" aria-label="Posunout dolů">↓</button><button class="sm" data-rm="${i}">Smazat</button></div>`:''}${exBody(e,t.s,ed,i)}</section>`).join('')}
 <div class="end"><span>${esc(X.end||(t.s==='cj'?'Hodně štěstí!':'Good luck!'))}</span></div></div></article>`}
const keySheet=t=>`<article class="sheet" style="--c:#c8321a;--f:'Baloo 2'"><div class="in"><p class="sub">Řešení pro učitele</p><h1>${esc(t.title)}</h1>${t.v.map((v,i)=>`${t.v.length>1?`<h3 style="margin-top:16px">Skupina ${'AB'[i]}</h3>`:''}<ol class="key">${v.map((e,j)=>`<li><b>${j+1}.</b> ${esc(exKey(e))} <span style="color:#555">(${e.p} b)</span></li>`).join('')}</ol><p><b>Známky:</b> ${esc(scale(total(v)))}</p>`).join('')}</div></article>`;
// ---------- stav ----------
let shown=0,edit=false,Tprev=null,sel=[],size=2,game='kviz';
let B={s:'cj',g:6,tpl:'t6',title:'Velké opakování',th:'detektiv',d:3,no:3,ab:true,e:clone(TPL[0].e)},T=null;
let P={s:'cj',g:6,t:'c-shoda',st:'hra',r:null},G={s:'cj',g:6,t:[],n:10,sec:30,teams:4,lk:4,th:'hrad'};
try{const d=JSON.parse(localStorage.getItem(KEY+'-d')||'null');if(d){B={...B,...d.B};T=d.T;P={...P,...d.P};G={...G,...d.G}}}catch{}
const keep=()=>{try{localStorage.setItem(KEY+'-d',JSON.stringify({B,T,P,G}))}catch{}};
function make(){if(!B.e.length)return toast('Přidej aspoň jedno cvičení.');const used=new Set(),vs=[];Tprev=T;
 for(let i=0;i<(B.ab?2:1);i++){const now=new Set();vs.push(B.e.map(([id,n])=>draw(id,n,{...B,used,now})).filter(e=>e&&e.it.length))}
 T={title:B.title,s:B.s,g:B.g,th:B.th,d:B.d,opt:B.no,v:vs,no:rnd(900)+100};if(shown!=='k')shown=0;keep()}
const optsOf=()=>({s:T.s,d:T.d,no:T.opt||3,th:T.th,used:new Set()});
// ---------- témata jako dlaždice ----------
const VT=[
{id:'v-stavba',s:'cj',n:'Stavba a tvoření slov',ic:'pod|zem',p:['s-stavba','s-pribuz','s-pridj','s-vznik']},
{id:'v-chyby',s:'cj',n:'Hon na chyby',ic:'ch_ba',p:['s-chyby','s-iy']},
{id:'v-jmena',s:'cj',n:'Druhy podstatných jmen',ic:'nůžky',p:['s-pomn','s-abstr']},
{id:'v-slovesa',s:'cj',n:'Slovesa a jejich tvary',ic:'dělat',p:['s-vid','s-kat9','s-kat']},
{id:'v-souveti',s:'cj',n:'Věta a souvětí',ic:'a, ale',p:['s-souveti','s-soupod','s-pomery']},
{id:'v-cteni',s:'cj',n:'Čtení s porozuměním',ic:'text',p:['s-t1','s-t2','s-t3','s-t4']},
{id:'v-read',s:'aj',n:'Reading',ic:'text',p:['e-t1','e-t2']},
{id:'v-order',s:'aj',n:'Word order',ic:'1 2 3',p:['e-order1','e-order2']},
{id:'v-coll',s:'aj',n:'Collocations',ic:'make',p:['e-coll']}];
const PLUS={'c-vyjm':['s-iy','s-osmi'],'c-druhy':['s-druhy'],'c-pady':['s-mnoz','s-pad2'],'c-cleny':['s-zsd','s-cleny','s-privl'],'c-vv':['s-vv','s-soupod'],'a-past':['e-word']};
const IC={'c-shoda':'-li -ly','c-vyjm':'i / y','c-mne':'mě','c-predpony':'s- z-','c-druhy':'1–10','c-pady':'3. pád','c-cleny':'Po Př','c-vv':', že','c-velka':'Aa','c-lit':'Máj','a-pres':'-ing','a-past':'went','a-perf':'have','a-comp':'-er','a-mod':'must','a-quant':'some','a-prep':'in, on','a-fut':'will','a-cond':'if','a-pass':'by','a-voc':'words','a-do':'do?','a-tag':"isn't it?",'a-dis':'storm'};
const tiles=(s,g,virt)=>[...topics().filter(t=>t.s===s&&t.g.includes(g)).map(t=>({id:t.id,n:t.n,ic:IC[t.id]||t.n.slice(0,5)})),...(virt?VT.filter(v=>v.s===s&&v.p.some(i=>SETS.find(x=>x.id===i).g.includes(g))):[])];
const SIZES={1:['Pětiminutovka',1],2:['Kratší test',3],3:['Velká písemka',6]};
function recipe(ids,sz){const all=allSets(B.s,B.g),has=id=>all.find(x=>x.id===id),kind=id=>id.split(':')[1]||SETS.find(s=>s.id===id).k,want=SIZES[sz][1];
 const c=ids.map(id=>{const v=VT.find(x=>x.id===id),k=v?v.p:[...mix([id+':gap',id+':choice']),...(PLUS[id]||[]),id+':cipher',id+':pick',id+':match',id+':an',id+':open'];return k.filter(has)});
 const out=[];for(let r=0;out.length<want&&r<20;r++)for(const l of c){if(out.length>=want||!l.length)continue;const ks=out.map(x=>kind(x[0]));let i=l.findIndex(x=>!ks.includes(kind(x)));if(i<0)i=0;const id=l.splice(i,1)[0];out.push([id,sz===1&&/:(gap|choice)$/.test(id)?8:has(id).n])}
 // jedna věta v testu jen jednou: počty se vejdou do zásoby otázek tématu
 for(const id of ids){const cap=Q().filter(x=>x.t===id).length,mine=()=>out.filter(x=>x[0].startsWith(id+':')&&['gap','choice','cipher','pick','an'].includes(kind(x[0]))),sum=()=>mine().reduce((a,x)=>a+x[1],0);while(sum()>cap){const t=mine().filter(x=>kind(x[0])!=='cipher'),b=t.sort((a,b)=>b[1]-a[1])[0];if(!b)break;if(b[1]>4)b[1]--;else out.splice(out.indexOf(t.at(-1)),1)}}
 return out.sort((a,b)=>(kind(a[0])==='text')-(kind(b[0])==='text'))}
// ---------- obrázky ----------
const svg=(b,i,c='')=>`<svg viewBox="${b}" class="${c}" aria-hidden="true">${i}</svg>`;
const ICON={home:'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',test:'<path d="M6 3h9l4 4v14H6z"/><path d="M9 11h7M9 15h7" stroke="var(--ib)" stroke-width="2"/>',plan:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2" stroke="var(--ib)" stroke-width="2.2" fill="none"/>',hry:'<path d="M7 3h10v7a5 5 0 0 1-10 0zM11 15h2v3h3v3H8v-3h3z"/><path d="M7 5H4v2a4 4 0 0 0 4 4M17 5h3v2a4 4 0 0 1-4 4" fill="none" stroke="currentColor" stroke-width="2"/>',arch:'<path d="M6 3h12v18l-6-5-6 5z"/>',banka:'<path d="M3 5h18v12H11l-5 4v-4H3z"/><path d="M7 9.500h10M7 13h6" stroke="var(--ib)" stroke-width="2"/>'};
const ico=k=>svg('0 0 24 24',ICON[k],'ico');
const poppy=(x,y,s=1,c='#e8462a')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0q-4 40 3 90" stroke="#2f7a4b" stroke-width="5" fill="none"/><path d="M2 60q-26-4-30-24 26 0 30 24z" fill="#2f7a4b"/><path d="M-34-8q-4-34 28-30Q0-48 10-38q30-2 26 28-2 24-36 24T-34-8z" fill="${c}"/><path d="M-26-4Q-10-22 2-6 14-22 30-6 24 14 0 14T-26-4z" fill="#b72f17"/><circle cy="-4" r="8" fill="#2c2350"/></g>`;
const SCENE=svg('0 0 1200 330" preserveAspectRatio="xMaxYMax slice',`<rect width="1200" height="330" fill="#ffd9a0"/><circle cx="1010" cy="92" r="58" fill="#fff1c9"/><path d="M0 200q150-60 330-20t330-10 300 0 240-20v180H0z" fill="#f2b36d"/><g transform="translate(700 74)"><path d="M-20 62h330v150H-20z" fill="#fff6e6"/><path d="M-34 66L0 26h290l34 40z" fill="#a83a22"/><path d="M96 212V12l49-42 49 42v200z" fill="#fffdf6"/><path d="M84 16l61-56 61 56z" fill="#c8482c"/><path d="M143-74h5v36h-5zM148-74h32l-9 10 9 10h-32z" fill="#33307c"/><circle cx="145" cy="34" r="21" fill="#33307c"/><circle cx="145" cy="34" r="16" fill="#fff"/><path d="M145 24v10l8 5" stroke="#33307c" stroke-width="3.500" fill="none"/><path d="M122 212v-58a23 23 0 0 1 46 0v58z" fill="#33307c"/><circle cx="160" cy="182" r="3" fill="#ffd9a0"/><g fill="#7fb4cf"><path d="M2 88h28v36H2zM46 88h28v36H46zM216 88h28v36h-28zM260 88h28v36h-28zM2 146h28v36H2zM46 146h28v36H46zM216 146h28v36h-28zM260 146h28v36h-28zM112 76h26v34h-26zM152 76h26v34h-26z"/></g></g><path d="M0 268q200-40 420-14t420-4 360-4v84H0z" fill="#5c9d5e"/><path d="M0 300q260-30 560-10t640-10v50H0z" fill="#3f8450"/>${poppy(620,244,.72)}${poppy(676,268,.52,'#f0634a')}${poppy(1080,236,.8)}${poppy(1140,262,.6,'#f0634a')}${poppy(566,270,.5)}${poppy(1030,276,.5)}`,'scene');
const PIC={
test:svg('0 0 200 150','<path d="M58 14h84l16 16v112H58z" fill="#7d1c0c" opacity=".35" transform="translate(7 6)"/><g transform="rotate(-5 100 75)"><path d="M52 12h78l18 18v110H52z" fill="#fff"/><path d="M130 12l18 18h-18z" fill="#f3c9bd"/><g stroke="#d8d2e6" stroke-width="5" stroke-linecap="round"><path d="M84 44h48M84 68h48M84 92h48M84 116h28"/></g><g fill="none" stroke="#1f8a55" stroke-width="5.500" stroke-linecap="round" stroke-linejoin="round"><path d="M62 43l5 6 9-12M62 67l5 6 9-12M62 91l5 6 9-12"/></g></g><g transform="translate(158 106) rotate(35)"><path d="M-8-62H8v80L0 34l-8-16z" fill="#ffd166"/><path d="M-8 18L0 34l8-16z" fill="#ffeccb"/><path d="M-3 28l3 6 3-6z" fill="#2c2350"/><path d="M-8-62H8v-12H-8z" fill="#ff9d8a"/></g>'),
plan:svg('0 0 200 150','<path d="M22 16h156v96H22z" fill="#8a5a33"/><path d="M30 24h140v80H30z" fill="#235c48"/><g fill="none" stroke="#e9f5ec" stroke-width="4.500" stroke-linecap="round"><path d="M44 44h46M44 60h34M44 76h40"/></g><circle cx="132" cy="64" r="30" fill="#fff"/><path d="M132 64V38a26 26 0 0 1 22 39z" fill="#ffd166"/><path d="M132 64V44M132 64l14 8" stroke="#2c2350" stroke-width="5" stroke-linecap="round"/><path d="M50 112l-16 32M150 112l16 32M100 112v28" stroke="#8a5a33" stroke-width="8" stroke-linecap="round"/><path d="M82 104h30v6H82z" fill="#fff"/>'),
kviz:svg('0 0 200 150','<path d="M66 18h68v44q0 34-34 34T66 62z" fill="#ffd166"/><path d="M66 28H42q0 34 30 38M134 28h24q0 34-30 38" fill="none" stroke="#ffd166" stroke-width="9"/><path d="M110 18h24v44q0 30-26 34 6-14 2-78z" fill="#eaa93b"/><path d="M92 94h16v18H92z" fill="#eaa93b"/><path d="M72 112h56v20H72z" fill="#fff"/><path d="M100 34l6 13 14 2-10 10 2 14-12-7-12 7 2-14-10-10 14-2z" fill="#fff"/><g font-family="Baloo 2,sans-serif" font-weight="800" font-size="24" fill="#fff" text-anchor="middle"><g transform="rotate(-14 26 104)"><path d="M10 84h32v40H10z" fill="#e8462a"/><text x="26" y="112">A</text></g><g transform="rotate(12 174 104)"><path d="M158 84h32v40h-32z" fill="#2f86d6"/><text x="174" y="112">B</text></g></g>'),
unik:svg('0 0 200 150','<path d="M64 66V46a36 36 0 0 1 72 0v20" fill="none" stroke="#d9d3f2" stroke-width="14"/><path d="M44 64h112v72q0 8-8 8H52q-8 0-8-8z" fill="#ffd166"/><path d="M118 64h38v72q0 8-8 8h-30z" fill="#eaa93b"/><circle cx="100" cy="96" r="12" fill="#2c2350"/><path d="M95 98h10l5 28H90z" fill="#2c2350"/><g fill="#fff"><circle cx="24" cy="36" r="4"/><circle cx="178" cy="50" r="5"/><circle cx="30" cy="110" r="5"/></g>'),
cj:svg('0 0 200 110','<text x="100" y="88" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="96" fill="#fff">Řř</text>'),
aj:svg('0 0 200 110','<text x="100" y="88" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="96" fill="#fff">Aa</text>')};
PIC.hry=PIC.kviz;
const STY={hra:['Hra a soutěž','Týmy, body, pohyb',PIC.kviz],unik:['Úniková hra','Zámky, šifry, obálky',PIC.unik],skup:['Skupinová práce','Učí se od sebe',svg('0 0 200 150','<g><circle cx="58" cy="58" r="22" fill="#ffd166"/><path d="M24 140q0-52 34-52t34 52z" fill="#e8462a"/><circle cx="142" cy="58" r="22" fill="#ffc9a8"/><path d="M108 140q0-52 34-52t34 52z" fill="#2f86d6"/><circle cx="100" cy="44" r="24" fill="#c98a5b"/><path d="M62 140q0-62 38-62t38 62z" fill="#fff"/></g>')],drama:['Divadlo a debata','Mluví, hrají, obhajují',svg('0 0 200 150','<path d="M30 26q36 14 70 0v44q0 42-35 50-35-8-35-50z" fill="#ffd166"/><path d="M46 56q8-8 16 0M72 56q8-8 16 0M50 80q16 18 32 0" fill="none" stroke="#2c2350" stroke-width="6" stroke-linecap="round"/><path d="M104 44q34 12 66-4v44q0 42-33 52-33-8-33-50z" fill="#fff"/><path d="M118 76q8 8 16 0M144 74q8 8 16 0M124 112q14-18 28-2" fill="none" stroke="#2c2350" stroke-width="6" stroke-linecap="round"/>')],klas:['Klasická hodina','Výklad a procvičení',PIC.plan]};
// ---------- cesta: #test-2 = druhý krok testu ----------
const route=()=>{const[v,s]=location.hash.slice(1).split('-');return[V[v]?v:'home',+s||1]};
const go=h=>{if(location.hash.slice(1)===h){render();scrollTo(0,0)}else location.hash=h};
const TABS={home:'Domů',test:'Test',plan:'Hodina',hry:'Hra',arch:'Uložené',banka:'Otázky'};
const opt=(v,n,c)=>`<option value="${esc(v)}"${String(v)===String(c)?' selected':''}>${esc(n)}</option>`;
function render(){const[v,s]=route();$('#tabs').innerHTML=Object.entries(TABS).map(([k,n])=>`<button data-go="${k}" ${k===v?'aria-current="page"':''}>${ico(k)}<span>${n}</span></button>`).join('');$('#main').className=v;$('#main').innerHTML=V[v](s);if(v==='banka')bankUI();keep()}
const wiz=(v,s,names,q,body,hint='')=>`<div class="wiz"><ol class="steps">${names.map((n,i)=>`<li class="${i+1<s?'was':i+1===s?'now':''}">${i+1<s?`<button data-go="${v}-${i+1}">${n}</button>`:`<span>${n}</span>`}</li>`).join('')}</ol><h1>${q}</h1>${hint?`<p class="lead">${hint}</p>`:''}${body}</div>`;
const who=(X,v,next)=>`<div class="two">${[['cj','Čeština'],['aj','Angličtina']].map(([k,n])=>`<button class="pic ${k}" data-subj="${v},${k}" aria-pressed="${X.s===k}">${PIC[k]}<b>${n}</b></button>`).join('')}</div><h2>A která třída?</h2><div class="grades">${[6,7,8,9].map(g=>`<button data-grade="${v},${g},${next}"><b>${g}.</b><span>třída</span></button>`).join('')}</div>`;
const tileBtn=(t,on,attr)=>`<button class="tile" ${attr}="${t.id}" aria-pressed="${on}"><b>${esc(t.ic)}</b><span>${esc(t.n)}</span></button>`;
const sub=X=>`${X.s==='cj'?'Čeština':'Angličtina'}, ${X.g}. třída`;
const V={
home(){const last=db.arch.slice(0,3);return`<section class="hero">${innerWidth<760?SCENE.replace("slice","meet"):SCENE}<h1>Co dnes připravíme?</h1></section><div class="doors">
 <button class="door d1" data-go="test">${PIC.test}<b>Test</b><span>Písemka i s řešením, hned k tisku</span></button>
 <button class="door d2" data-go="plan">${PIC.plan}<b>Hodina</b><span>Plán na 45 minut, co a jak dělat</span></button>
 <button class="door d3" data-go="hry">${PIC.kviz}<b>Hra</b><span>Kvíz nebo úniková hra na projektor</span></button></div>
 <section class="lastb"><div class="hd2"><h2>${last.length?'Naposledy uložené':'Ještě nic uloženého'}</h2>${last.length?'<button data-go="arch">Ukázat všechno</button>':''}</div>${last.length?`<div class="saved">${last.map((a,i)=>savedCard(a,i)).join('')}</div>`:`<p class="lead">Hotové testy a hodiny si uložíš a příště je tady najdeš.</p>`}${getApp()}</section>`},
test(s){const N=['Pro koho','Co v něm bude','Vzhled'];
 if(s===1)return wiz('test',1,N,'Pro koho test bude?',who(B,'B','test-2'));
 if(s===2){const tp=TPL.find(t=>t.s===B.s&&t.g===B.g),own=db.tpl.filter(t=>t.s===B.s);sel=sel.filter(i=>tiles(B.s,B.g,1).some(t=>t.id===i));
  return wiz('test',2,N,'Co v něm bude?',`<button class="wide" data-tpl="${tp.id}">${artOf(tp.th)}<span><b>Velké opakování</b>Ode všeho něco: ${tp.e.length} různých cvičení pro ${B.g}. třídu. Nejrychlejší volba.</span></button>${own.length?`<h2>Tvoje šablony</h2><div class="tiles">${own.map(t=>`<span class="own"><button class="tile" data-tpl="${t.id}"><b>★</b><span>${esc(t.n)}</span></button><button class="sm" data-tpldel="${t.id}">Smazat</button></span>`).join('')}</div>`:''}<h2>Nebo jen vybraná témata</h2><div class="tiles">${tiles(B.s,B.g,1).map(t=>tileBtn(t,sel.includes(t.id),'data-top')).join('')}</div>
  <div class="dock" ${sel.length?'':'hidden'}><div class="seg">${Object.entries(SIZES).map(([k,[n,c]])=>`<button data-size="${k}" aria-pressed="${+k===size}">${n}<small>${c===1?'1 cvičení':'až '+c+' cvičení'}</small></button>`).join('')}</div><button class="go" data-topgo>Pokračovat</button></div>`,sub(B)+'. Klepni na to, co chceš.')}
 if(s===3)return wiz('test',3,N,'Jak má vypadat?',`<div class="looks">${Object.entries(THEMES).map(([k,t])=>`<button data-look="${k}">${t.art?artOf(k):`<svg viewBox="0 0 800 150" aria-hidden="true"><rect width="800" height="150" fill="#fff"/><path d="M60 50h300M60 85h560M60 115h460" stroke="#c9c4d8" stroke-width="12" stroke-linecap="round"/></svg>`}<b>${t.n}</b></button>`).join('')}</div>`,'Klepni na obrázek a test je hotový.');
 if(!T)return V.test(1);
 return`<div class="done"><aside class="side"><h1>Test je hotový</h1><p class="lead">${sub(T)}</p>
 <button class="go big" id="tprint">Vytisknout</button><button class="big" id="treroll">Vylosovat jiné úkoly</button>${Tprev?'<button id="tback">Vrátit předchozí</button>':''}<button class="big" id="tedit" aria-pressed="${edit}">${edit?'Konec úprav':'Upravit'}</button><button class="big" id="tsave">Uložit</button>
 <details id="more"><summary>Další možnosti</summary><div class="morein"><label>Název na papíře<input id="btitle" value="${esc(T.title)}"></label><label>Vzhled<select id="bth">${Object.entries(THEMES).map(([k,t])=>opt(k,t.n,T.th)).join('')}</select></label><label>Možností u otázky<select id="bno">${[2,3,4].map(n=>opt(n,n,B.no)).join('')}</select></label><label>Obtížnost<select id="bd">${opt(1,'jen lehké',B.d)}${opt(2,'do střední',B.d)}${opt(3,'všechny',B.d)}</select></label><label class="chk"><input type="checkbox" id="bab" ${B.ab?'checked':''}>Skupiny A a B</label><button id="skl">Změnit skladbu cvičení</button><button id="town">Přidat vlastní cvičení</button><button id="tword">Stáhnout pro Word</button><button id="btplsave">Uložit jako šablonu</button></div></details></aside>
 <section><div class="seg" style="margin:0 auto 14px">${T.v.length>1?`<button data-sh="0" aria-pressed="${shown===0}">Skupina A</button><button data-sh="1" aria-pressed="${shown===1}">Skupina B</button>`:`<button data-sh="0" aria-pressed="${shown===0}">Test</button>`}<button data-sh="k" aria-pressed="${shown==='k'}">Řešení</button></div>${shown==='k'?keySheet(T):sheet(T,shown,edit)}</section></div>`},
plan(s){const N=['Pro koho','Téma','Styl'];
 if(s===1)return wiz('plan',1,N,'Pro koho hodina bude?',who(P,'P','plan-2'));
 if(s===2)return wiz('plan',2,N,'Co se bude učit?',`<div class="tiles">${tiles(P.s,P.g).map(t=>tileBtn(t,false,'data-ptop')).join('')}</div>`,sub(P));
 if(s===3)return wiz('plan',3,N,'Jaká má hodina být?',`<div class="styles">${Object.entries(STY).map(([k,[n,d,p]],i)=>`<button class="door d${i%4+1}" data-pst="${k}">${p}<b>${n}</b><span>${d}</span></button>`).join('')}</div>`,'Klepni a plán je hotový. Mobily děti nepotřebují.');
 if(!P.r)return V.plan(1);
 return`<div class="done"><aside class="side"><h1>Hodina je hotová</h1><p class="lead">Každý text můžeš rovnou přepsat.</p><button class="go big" id="pprint">Vytisknout</button><button class="big" id="pmake">Navrhnout jinak</button><button class="big" id="psave">Uložit</button><button id="pword">Stáhnout pro Word</button></aside>
 <section class="plan"><textarea id="ptitle" class="ttl" aria-label="Název">${esc(P.r.title)}</textarea><div class="tl">${P.r.a.map((a,i)=>`<a href="#" data-jump="${i}" class="c${i}" style="flex:${a.min}"><b>${a.min}′</b><span>${esc(a.ph)}</span></a>`).join('')}</div><label class="goal">Cíl hodiny<textarea id="pgoal">${esc(P.r.goal)}</textarea></label>${P.r.a.map((a,i)=>`<article class="ph" id="ph${i}"><div class="mn c${i}"><b>${a.min}</b>minut</div><div><p class="lead">${esc(a.ph)}</p><h2>${esc(a.n)}</h2><textarea data-px="${i}" aria-label="Popis aktivity">${esc(a.x)}</textarea>${a.m&&a.m!=='nic'?`<p class="need"><b>Připrav si:</b> ${esc(a.m)}</p>`:''}<button class="sm" data-pa="${i}">Jiná aktivita</button></div></article>`).join('')}<label class="goal">Domácí úkol<textarea id="phw">${esc(P.r.hw)}</textarea></label></section></div>`},
hry(s){const N=['Která hra','Pro koho','Témata'];
 if(s===1)return wiz('hry',1,N,'Co si zahrajete?',`<div class="styles two2"><button class="door d3" data-game="kviz">${PIC.kviz}<b>Kvízová show</b><span>Jako Kahoot, ale bez mobilů. Týmy zvedají kartičky, body a žebříček počítá appka.</span></button><button class="door d2" data-game="unik">${PIC.unik}<b>Úniková hra</b><span>Skupiny řeší úkoly na papíře. Výsledek je kód, který odemkne zámek na plátně.</span></button></div>`,'Děti nepotřebují mobil. Stačí projektor.');
 if(s===2)return wiz('hry',2,N,'Pro koho hra bude?',who(G,'G','hry-3'));
 const ts=tiles(G.s,G.g);G.t=G.t.filter(i=>ts.some(t=>t.id===i));
 if(s===3)return wiz('hry',3,N,'Z čeho budou otázky?',`<div class="tiles">${ts.map(t=>tileBtn(t,G.t.includes(t.id),'data-gt')).join('')}</div><div class="dock" ${G.t.length?'':'hidden'}><span>Vybráno témat: ${G.t.length}</span><button class="go" data-ggo>Pokračovat</button></div>`,sub(G)+'. Vyber jedno nebo víc témat.');
 const num=(id,n,v,a,b)=>`<label>${n}<input type="number" id="${id}" min="${a}" max="${b}" value="${v}"></label>`,U=game==='unik';
 if(U?!G.esc:!G.qs?.length&&!G.t.length)return V.hry(1);if(!U&&!G.qs?.length)G.qs=showQs(G.n);
 return`<div class="ready ${U?'d2':'d3'}">${U?PIC.unik:PIC.kviz}<div><h1>${U?'Úniková hra je připravená':'Kvízová show je připravená'}</h1><ol class="how">${(U?['Vytiskni zadání pro skupiny.','Pusť hru na projektor.','Skupiny řeší a zadávají kódy do počítače.']:['Vytiskni kartičky A–D, sada pro každý tým.','Pusť show na projektor. Po odpočtu týmy zvednou kartičku.','Naklikni, co který tým ukázal. Zbytek spočítá appka.']).map(x=>`<li>${x}</li>`).join('')}</ol><div class="row"><button class="go big" id="${U?'gplay':'gquiz'}">Spustit hru</button><button class="big" id="${U?'gprint':'gcards'}">${U?'Vytisknout zadání':'Vytisknout kartičky'}</button></div><div class="row set">${U?`<label>Příběh<select id="gth">${['hrad','detektiv','pirati','vesmir'].map(k=>opt(k,THEMES[k].n,G.th)).join('')}</select></label><label>Zámků<select id="glk">${[3,4,5].map(n=>opt(n,n,G.lk)).join('')}</select></label><button id="gnew">Jiné otázky</button>`:num('gn','Otázek',G.n,3,30)+num('gsec','Sekund na otázku',G.sec,5,120)+`<label>Týmů<select id="gteams">${[2,3,4,5,6].map(n=>opt(n,n,G.teams)).join('')}</select></label>`}</div>${U?'':`<div class="row" style="margin-top:14px"><button id="gnewq">Vylosovat jiné otázky</button><button id="gsave">Uložit kvíz</button></div><details id="qd"><summary>Zkontrolovat otázky (${(G.qs||[]).length})</summary><ol class="qlist">${(G.qs||[]).map((q,i)=>`<li><span>${i+1}. ${esc(q.q)} <b>${esc(q.o[q.k])}</b></span><button class="sm" data-qx="${i}">Vyměnit</button></li>`).join('')}</ol></details><div class="kah"><b>Chceš radši Kahoot na tabletech?</b><p>Vezmi si stejné otázky jako tabulku pro import do Kahootu, nebo jako text k opsání.</p><div class="row"><button id="gkah">Tabulka pro Kahoot</button><button id="gcopy">Zkopírovat otázky</button></div></div>`}</div></div>`},
arch(){return`<div class="wiz"><h1>Uložené</h1>${db.arch.length?`<div class="saved">${db.arch.map((a,i)=>savedCard(a,i,1)).join('')}</div>`:`<p class="lead">Zatím tu nic není. Hotový test nebo hodinu sem dáš tlačítkem Uložit.</p><div class="row"><button class="go big" data-go="test">Vytvořit test</button></div>`}
 <details class="box"><summary>Záloha a známkování</summary><p>Všechno se ukládá jen ${standalone?'do téhle appky v tomhle zařízení':'do tohoto prohlížeče'}. Zálohou to přeneseš třeba z počítače do mobilu.</p><div class="row"><button id="xexp">Stáhnout zálohu</button><button id="ximp">Nahrát zálohu</button><input type="file" id="xf" accept=".json,application/json" hidden></div><label style="max-width:340px;margin-top:12px">Od kolika procent je jednička, dvojka, trojka, čtyřka<input id="xs" value="${esc(db.scale)}"></label></details></div>`},
banka(){return`<div class="wiz"><h1>Otázky</h1><p class="lead">Z téhle zásoby se losují testy a hry. Přidej svoje a budou se losovat taky.</p><div class="two qs"><section class="box"><h2>Přidat vlastní</h2><div class="row"><label>Předmět<select id="os">${opt('cj','Čeština',B.s)}${opt('aj','Angličtina',B.s)}</select></label><label>Téma<select id="ot"></select></label></div><label id="onl" hidden>Název nového tématu<input id="on"></label><label>Otázka<input id="q1" placeholder="Psi štěkal_ celou noc."></label><label>Správná odpověď<input id="q2" placeholder="i"></label><label>Špatné odpovědi, oddělené čárkou<input id="q3" placeholder="y, a"></label><p class="lead">Podtržítko _ je místo k doplnění.</p><button class="go" id="oadd1">Přidat otázku</button><details><summary>Přidat víc otázek najednou</summary><label>Každá na nový řádek: otázka | správně | špatně | špatně<textarea id="oq" style="min-height:150px" placeholder="Psi štěkal_ celou noc. | i | y | a"></textarea></label><button id="oadd" style="margin-top:8px">Přidat všechny</button></details></section>
 <section class="box"><h2>Všechny otázky</h2><label>Hledat<input id="bq" type="search" placeholder="třeba vyjmenovaná nebo went"></label><div id="bl"></div></section></div></div>`}
};
const savedCard=(a,i,del)=>`<div class="sv">${`<button data-ao="${i}">${a.T?(THEMES[a.T.th].art?artOf(a.T.th):`<span class="svp">${PIC.test}</span>`):a.K?`<span class="svp svk">${PIC.kviz}</span>`:`<span class="svp">${PIC.plan}</span>`}<b>${esc((a.T||a.P||a.K).title)}</b><span>${a.T?'Test, '+a.T.g+'. třída':a.K?'Kvízová show':'Hodina'} · ${new Date(a.d).toLocaleDateString('cs')}</span></button>`}${del?`<button class="sm" data-ad="${i}">Smazat</button>`:''}</div>`;
function bankUI(){const f=()=>{$('#ot').innerHTML=topics().filter(t=>t.s===$('#os').value).map(t=>opt(t.id,t.n,'')).join('')+opt('+','+ Nové téma','');$('#onl').hidden=true};f();$('#os').onchange=f;$('#ot').onchange=()=>$('#onl').hidden=$('#ot').value!=='+';
 const list=()=>{const w=$('#bq').value.trim().toLowerCase(),qs=Q();$('#bl').innerHTML=topics().map(t=>{const m=qs.filter(x=>x.t===t.id&&(!w||(t.n+' '+x.q+' '+x.a).toLowerCase().includes(w)));return m.length?`<details ${w?'open':''}><summary>${esc(t.n)} (${m.length})</summary>${m.map(x=>`<div class="qr"><span>${esc(x.q)} <b>${esc(x.a)}</b> <small>${esc(x.w.join(', '))}</small></span>${x.id.startsWith('own')?`<button class="sm" data-od="${x.id}">Smazat</button>`:''}</div>`).join('')}</details>`:''}).join('')||'<p>Nic jsme nenašli. Zkus jiné slovo.</p>'};list();$('#bq').oninput=list}
function addQs(L){if(!L.length||L.some(x=>!x.a||!x.w.length))return toast('Chybí otázka, správná odpověď nebo aspoň jedna špatná.');let t=$('#ot').value;if(t==='+'){const n=$('#on').value.trim();if(!n)return toast('Napiš název tématu.');t='own-t'+Date.now();db.topics.push({id:t,s:$('#os').value,n,g:[6,7,8,9]})}const now=Date.now();db.own.push(...L.map((x,j)=>({id:`own-${now}-${j}`,t,d:1,fl:'',q:x.q,a:x.a,w:x.w})));save();render();toast(`Přidáno otázek: ${L.length}.`)}
// ---------- skladba cvičení ----------
function compose(){let e=clone(B.e);const sets=allSets(B.s,B.g),grp=[...new Set(sets.map(x=>x.grp))];
 dlg(`<h2>Skladba cvičení</h2><p class="lead">Kolik úkolů v kterém cvičení. Po uložení se test vylosuje znovu.</p><ul class="skl" id="sk"></ul><label>Přidat cvičení<select id="badd"><option value="">Vyber…</option>${grp.map(g=>`<optgroup label="${esc(g)}">${sets.filter(x=>x.grp===g).map(x=>opt(x.id,x.name,'')).join('')}</optgroup>`).join('')}</select></label>`,()=>{if(!e.length)return toast('Test musí mít aspoň jedno cvičení. Nic se nezměnilo.');B.e=e;B.tpl='';make();render()},'Uložit a vylosovat');
 const L=()=>{$('#sk').innerHTML=e.map(([id,n],i)=>`<li><span>${esc(setName(id))}</span><input type="number" min="1" max="20" value="${n}" data-i="${i}" aria-label="Počet úkolů" ${id.endsWith(':cipher')?'disabled title="Počet určuje tajné slovo"':''}><button type="button" data-i="${i}" aria-label="Odebrat">×</button></li>`).join('')};L();
 $('#sk').onclick=x=>{const b=x.target.closest('button');if(b){e.splice(b.dataset.i,1);L()}};$('#sk').oninput=x=>{e[x.target.dataset.i][1]=Math.min(20,Math.max(1,+x.target.value||1))};$('#badd').onchange=x=>{const v=x.target.value;if(v){e.push([v,sets.find(s=>s.id===v).n]);x.target.value='';L()}}}
// ---------- příprava ----------
const PH=[['Úvod',5],['Rozehřátí',7],['Hlavní část',18],['Procvičení',10],['Závěr',5]];
const act=(p,not)=>{const t=topics().find(x=>x.id===P.t),a=pick(ACTS.filter(a=>a.p===p&&(p!==2||a.st===P.st)&&a.n!==not))||ACTS.find(a=>a.p===p);return{ph:PH[p][0],min:PH[p][1],n:a.n,x:a.x.replaceAll('{t}',t.n).replaceAll('záložka Hry','záložka Hra'),m:a.m||''}};
function planMake(){const t=topics().find(x=>x.id===P.t);P.r={title:`${t.n} (${P.g}. třída)`,goal:`Žák na konci hodiny vysvětlí vlastními slovy téma „${t.n}“ a použije ho správně alespoň ve čtyřech z pěti příkladů.`,a:PH.map((_,p)=>act(p)),hw:t.o?pick(t.o):`Vymysli pět příkladů k tématu „${t.n}“ a připrav k nim řešení.`}}
const planSheet=()=>`<article class="sheet"><div class="in"><p class="sub">Příprava na hodinu</p><h1>${esc(P.r.title)}</h1><p><b>Cíl:</b> ${esc(P.r.goal)}</p><table>${P.r.a.map(a=>`<tr><th style="width:110px">${a.min} min<br>${esc(a.ph)}</th><td><b>${esc(a.n)}</b><br>${esc(a.x)}${a.m?`<br><i>Připravit: ${esc(a.m)}</i>`:''}</td></tr>`).join('')}</table><p><b>Domácí úkol:</b> ${esc(P.r.hw)}</p></div></article>`;
// ---------- tisk a Word ----------
function doPrint(h){if(framed)return toast('V náhledu tisk nejde. Otevři stažený soubor nebo web přímo v prohlížeči.');$('#print').innerHTML=h.split(/(?=<article class="sheet)/).map(x=>`<table class="pg"><thead><tr><td></td></tr></thead><tbody><tr><td>${x}</td></tr></tbody><tfoot><tr><td></td></tr></tfoot></table>`).join('');const go=()=>NA?setTimeout(()=>NA.print(document.title),150):window.print();document.fonts?.ready?document.fonts.ready.then(go):go()}
function dl(name,data,type){if(framed)return toast('V náhledu stahování nejde. Otevři stažený soubor nebo web přímo v prohlížeči.');if(NA){const f=new FileReader();f.onload=()=>NA.save(name,type,f.result.split(',')[1]);return f.readAsDataURL(new Blob([data],{type}))}const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3)}
const fname=s=>(s||'test').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\w]+/g,'-').toLowerCase();
function word(name,html){const d=document.createElement('div');d.innerHTML=html;d.querySelectorAll('svg,.tools,.it>button').forEach(x=>x.remove());
 d.querySelectorAll('.gap').forEach(x=>x.textContent=x.classList.contains('w')?'______________':'___');d.querySelectorAll('.dots').forEach(x=>x.textContent='.'.repeat(95));
 d.querySelectorAll('.opt span').forEach(x=>x.append('\u2003'));d.querySelectorAll('.cry i').forEach(x=>x.textContent=' [ '+x.textContent+' ] ');d.querySelectorAll('.an>b').forEach(x=>x.textContent='\u2003\u2003'+[...x.textContent].join('\u2003'));
 d.querySelectorAll('.stext').forEach(x=>x.innerHTML=x.innerHTML.replace(/\n/g,'<br>'));
 d.querySelectorAll('.ws').forEach(w=>{const c=[...w.children].map(x=>x.textContent),n=12;let t='<table class="g">';for(let i=0;i<c.length;i+=n)t+='<tr>'+c.slice(i,i+n).map(x=>`<td>${x}</td>`).join('')+'</tr>';w.outerHTML=t+'</table>'});
 d.querySelectorAll('.exh').forEach(x=>{const p=document.createElement('div');p.innerHTML=`<h3>${x.querySelector('.num').textContent}. ${x.querySelector('h3').innerHTML}</h3><p><b>${x.querySelector('p').innerHTML}</b> &emsp; <b>____ ${x.querySelector('.pts').innerHTML}</b></p>`;x.replaceWith(p)});
 d.querySelectorAll('table:not(.g)').forEach(x=>x.setAttribute('width','100%'));d.querySelectorAll('.who span').forEach(x=>x.append(' ______________\u2003'));d.querySelectorAll('ol,ul').forEach(o=>{const v=document.createElement('div');[...o.children].forEach(l=>{const p=document.createElement('p');p.innerHTML=l.innerHTML;v.append(p)});o.replaceWith(v)});
 d.querySelectorAll('article+article').forEach(x=>x.insertAdjacentHTML('beforebegin','<br style="page-break-before:always">'));
 dl(fname(name)+'.doc','\ufeff<html xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><style>body{font:11.5pt Calibri}h1{font-size:22pt;color:#a32411}h3{font-size:14pt;color:#a32411;margin-bottom:0}p{margin:3pt 0}table{border-collapse:collapse;width:100%}td,th{border:1px solid #444;padding:4pt;text-align:left}table.g{width:auto}table.g td{text-align:center;width:18pt}</style></head><body>'+d.innerHTML+'</body></html>','application/msword')}
const testHtml=()=>T.v.map((_,i)=>sheet(T,i)).join('')+keySheet(T);
// ---------- dialogy ----------
const dlg=(h,ok,lab='Uložit')=>{const d=$('#dlg');d.innerHTML=`<form method="dialog">${h}<div class="row"><button class="go" value="ok">${lab}</button><button value="no" formnovalidate>Zrušit</button></div></form>`;d.returnValue='';d.onclose=()=>{if(d.returnValue==='ok')ok()};d.showModal()};
function editItem(ei,i){const e=T.v[shown][ei],x=e.it[i];dlg(`<h2>Upravit úkol</h2><label>Zadání<textarea id="xq">${esc(x.q)}</textarea></label>${x.o?`<label>Možnosti, každá na řádek<textarea id="xo" style="min-height:110px">${esc(x.o.join('\n'))}</textarea></label>`:''}<label>Správná odpověď<input id="xa" value="${esc(x.a)}"></label>`,()=>{const a=$('#xa').value.trim();if(x.o){const o=$('#xo').value.split('\n').map(s=>s.trim()).filter(Boolean);if(!o.includes(a))return toast('Správná odpověď musí být mezi možnostmi. Nic se nezměnilo.');if(e.k==='cipher'){if(o.length!==x.o.length)return toast('U šifry nech stejný počet možností. Nic se nezměnilo.');const c=e.word[i],r=x.l.filter(l=>l!==c);x.l=o.map(v=>v===a?c:r.pop())}x.o=o}x.q=$('#xq').value.trim();x.a=a;render()})}
function editEx(i){const e=T.v[shown][i],H=THEMES[T.th],h0=heads(T.v[shown],{...H[T.s],x:H.x[T.s]})[i];dlg(`<h2>Upravit cvičení</h2><label>Nadpis<input id="xh" value="${esc(h0)}"></label><label>Zadání<textarea id="xi">${esc(e.ins)}</textarea></label><label>Body<input id="xp" type="number" min="0" value="${e.p}"></label>${e.k==='text'||e.k==='an'?`${e.k==='text'?`<label>Text<textarea id="xb" style="min-height:160px">${esc(e.b)}</textarea></label>`:''}<label>Tvrzení | odpověď<textarea id="xl" style="min-height:130px">${esc(e.it.map(x=>x.q+' | '+x.a).join('\n'))}</textarea></label>`:''}`,()=>{if($('#xh').value.trim()!==h0)e.h=$('#xh').value.trim();e.ins=$('#xi').value.trim();e.p=+$('#xp').value||0;if($('#xb'))e.b=$('#xb').value;if($('#xl'))e.it=lines($('#xl').value);render()})}
const lines=v=>v.split('\n').map(l=>l.split('|').map(s=>s.trim())).filter(l=>l[0]).map(([q,a,...w])=>({q,a:a||'',w}));
function ownEx(){dlg(`<h2>Vlastní cvičení</h2><label>Typ<select id="yk">${opt('gap','Doplňování','')}${opt('choice','Výběr z možností','')}${opt('open1','Odpověď na řádek','')}${opt('match','Spojování dvojic','')}${opt('text','Text s tvrzeními ano/ne','')}</select></label><label>Nadpis<input id="yh"></label><label>Zadání<input id="yi" required></label><label>Text ke čtení (jen u textu)<textarea id="yb"></textarea></label><label>Úkoly: zadání | odpověď | špatná možnost…<textarea id="yl" style="min-height:140px" required placeholder="Vlk v_l na měsíc. | y"></textarea></label><p class="muted">Přidá se do obou skupin.</p>`,()=>{const k=$('#yk').value,it=lines($('#yl').value);if(!it.length)return toast('Chybí úkoly.');T.v.forEach(v=>{const e={id:'own',n:it.length,k,h:$('#yh').value.trim()||undefined,ins:$('#yi').value.trim(),it:it.map(x=>k==='choice'?{q:x.q,a:x.a,o:mix([x.a,...x.w])}:{q:x.q,a:x.a}),t:$('#yh').value.trim(),b:$('#yb').value.trim()};if(k==='match')shufMatch(e);e.p=pts(e);v.push(e)});render()})}
// ---------- hry ----------
const gameQs=n=>{const p=Q().filter(x=>G.t.includes(x.t)&&x.w.length);return pickQs(p,n,new Set()).map(x=>({q:x.q,a:x.a,o:mix([x.a,...mix(x.w).slice(0,3)])}))};
let timer;const full=h=>{$('#toast').textContent='';const f=$('#full');f.hidden=false;f.className='full';f.innerHTML=h;document.body.style.overflow='hidden'};
const closeFull=()=>{clearInterval(timer);$('#full').hidden=true;$('#full').className='';$('#full').innerHTML='';document.body.style.overflow='';if(NA)NA.fullscreen(false);if(document.fullscreenElement)document.exitFullscreen()};
const goFs=()=>NA?NA.fullscreen(true):document.documentElement.requestFullscreen?.().catch(()=>{});
const clock=(s,cb)=>{clearInterval(timer);const end=Date.now()+s*1e3,f=()=>{const r=Math.max(0,Math.ceil((end-Date.now())/1e3)),c=$('#clk');if(c)c.textContent=r>90?`${Math.floor(r/60)}:${String(r%60).padStart(2,'0')}`:r;if(!r){clearInterval(timer);cb()}};f();timer=setInterval(f,250)};
// ---------- EXPORT PRO KAHOOT ----------
const crc=u=>{let c=-1;for(const b of u){c^=b;for(let k=0;k<8;k++)c=c>>>1^(c&1?0xEDB88320:0)}return~c>>>0};
function zip(files){const E=new TextEncoder(),out=[],cd=[];let off=0,cl=0;const h=(sig,f)=>{const v=new DataView(new ArrayBuffer(f.reduce((a,x)=>a+x[0],4)));v.setUint32(0,sig,true);let p=4;for(const[n,x]of f){n===2?v.setUint16(p,x,true):v.setUint32(p,x,true);p+=n}return new Uint8Array(v.buffer)};
 for(const[n,t]of files){const N=E.encode(n),D=E.encode(t),c=[[2,20],[2,0x800],[2,0],[2,0],[2,33],[4,crc(D)],[4,D.length],[4,D.length],[2,N.length],[2,0]],l=h(0x04034b50,c),z=h(0x02014b50,[[2,20],...c,[2,0],[2,0],[2,0],[4,0],[4,off]]);out.push(l,N,D);cd.push(z,N);off+=l.length+N.length+D.length;cl+=z.length+N.length}
 return new Blob([...out,...cd,h(0x06054b50,[[2,0],[2,0],[2,files.length],[2,files.length],[4,cl],[4,off],[2,0]])],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}
const kahQ=q=>((q.tf?(G.s==='cj'?'Je to správně? ':'Is it correct? '):'')+q.q).replace(/_+/g,'___');
const kahT=()=>[5,10,20,30,60,90,120].reduce((a,b)=>Math.abs(b-G.sec)<Math.abs(a-G.sec)?b:a);
function kahXlsx(){const R=[['Question','Answer 1','Answer 2','Answer 3','Answer 4','Time limit','Correct answer(s)'],...G.qs.map(q=>[kahQ(q),...[0,1,2,3].map(i=>q.o[i]||''),kahT(),q.k+1])],X='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',M='http://schemas.openxmlformats.org/',W=M+'spreadsheetml/2006/main',O=M+'officeDocument/2006/relationships',C='application/vnd.openxmlformats-officedocument.spreadsheetml.';
 const rows=R.map((c,i)=>`<row r="${i+1}">${c.map((v,j)=>{const a='ABCDEFG'[j]+(i+1);return v===''?'':typeof v==='number'?`<c r="${a}"><v>${v}</v></c>`:`<c r="${a}" t="inlineStr"><is><t xml:space="preserve">${esc(v)}</t></is></c>`}).join('')}</row>`).join('');
 return zip([['[Content_Types].xml',`${X}<Types xmlns="${M}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${C}sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="${C}worksheet+xml"/></Types>`],['_rels/.rels',`${X}<Relationships xmlns="${M}package/2006/relationships"><Relationship Id="rId1" Type="${O}/officeDocument" Target="xl/workbook.xml"/></Relationships>`],['xl/workbook.xml',`${X}<workbook xmlns="${W}" xmlns:r="${O}"><sheets><sheet name="Sheet1" sheetId="1" r:id="rId1"/></sheets></workbook>`],['xl/_rels/workbook.xml.rels',`${X}<Relationships xmlns="${M}package/2006/relationships"><Relationship Id="rId1" Type="${O}/worksheet" Target="worksheets/sheet1.xml"/></Relationships>`],['xl/worksheets/sheet1.xml',`${X}<worksheet xmlns="${W}"><cols><col min="1" max="1" width="70" customWidth="1"/><col min="2" max="7" width="22" customWidth="1"/></cols><sheetData>${rows}</sheetData></worksheet>`]])}
const kahText=()=>G.qs.map((q,i)=>`${i+1}. ${kahQ(q)}\n${q.o.map((o,j)=>`${j===q.k?'✓':'   '} ${'ABCD'[j]}) ${o}`).join('\n')}`).join('\n\n')+`\n\nČas na otázku: ${kahT()} s. Správná odpověď má ✓.`;
async function copyT(t){let ok=false;if(NA){NA.copy(t);return toast('Zkopírováno. Vlož to, kam potřebuješ.')}try{await navigator.clipboard.writeText(t);ok=true}catch{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();try{ok=document.execCommand('copy')}catch{}a.remove()}toast(ok?'Zkopírováno. Vlož to, kam potřebuješ.':'Kopírování tady nejde. Stáhni si tabulku.')}
// ---------- KVÍZOVÁ SHOW (na projektor, bez mobilů) ----------
const SYM=['<path d="M12 1.500l3.200 6.700 7.300 1-5.300 5.100 1.300 7.300L12 18l-6.500 3.600 1.300-7.300L1.500 9.200l7.300-1z"/>','<path d="M15.500 1.500A10.500 10.500 0 1 0 22.500 17 9 9 0 0 1 15.500 1.500z"/>','<path d="M14 1L4 13.500h6L8.500 23 20 9.500h-7z"/>','<path d="M12 22S1.500 15.500 1.500 8.300C1.500 2 9 .5 12 6c3-5.500 10.500-4 10.500 2.300C22.500 15.500 12 22 12 22z"/>'];
const sym=j=>svg('0 0 24 24',SYM[j],'sym');
const face=(ear,c,l,x='')=>`${ear}<circle cx="50" cy="56" r="36" fill="${c}"/>${l}<g fill="#1f1b2e"><circle cx="37" cy="52" r="5.500"/><circle cx="63" cy="52" r="5.500"/></g><g fill="#fff"><circle cx="39" cy="50" r="1.800"/><circle cx="65" cy="50" r="1.800"/></g>${x}`;
const nose='<path d="M43 66h14l-7 8z" fill="#1f1b2e"/>';
const MASC=[
['Lišky',face('<path d="M16 44L18 8l28 18zM84 44L82 8 54 26z" fill="#d9601f"/><path d="M22 32l1-14 13 9zM78 32l-1-14-13 9z" fill="#5a2410"/>','#f07a2e','<path d="M14 58q22-4 36 16 14-20 36-16-3 34-36 34T14 58z" fill="#fff"/>',nose)],
['Sovy',face('<path d="M18 40L16 12l24 12zM82 40l2-28-24 12z" fill="#6d4aa8"/>','#8a63c9','<circle cx="37" cy="52" r="15" fill="#fff"/><circle cx="63" cy="52" r="15" fill="#fff"/><path d="M34 80q16 10 32 0" stroke="#6d4aa8" stroke-width="4" fill="none"/>','<path d="M44 60h12l-6 13z" fill="#ffc34d"/>')],
['Žraloci',face('<path d="M50 2q22 12 22 30H34Q46 20 50 2z" fill="#3f7fa8"/>','#5aa0c8','<path d="M18 70q32-14 64 0-8 22-32 22T18 70z" fill="#fff"/>','<path d="M28 71q22-8 44 0l-5 7-6-6-5 7-6-7-6 7-5-7-6 6z" fill="#1f1b2e"/>')],
['Draci',face('<path d="M26 32L22 4l18 18zM74 32l4-28-18 18z" fill="#ffd166"/>','#3fae74','<ellipse cx="50" cy="74" rx="23" ry="14" fill="#9fe0a8"/>','<circle cx="43" cy="71" r="2.800" fill="#17432f"/><circle cx="57" cy="71" r="2.800" fill="#17432f"/><path d="M38 80q12 7 24 0" stroke="#17432f" stroke-width="3" fill="none"/>')],
['Medvědi',face('<circle cx="22" cy="28" r="14" fill="#8a5a33"/><circle cx="78" cy="28" r="14" fill="#8a5a33"/><circle cx="22" cy="28" r="7" fill="#e3b98d"/><circle cx="78" cy="28" r="7" fill="#e3b98d"/>','#a9713f','<ellipse cx="50" cy="74" rx="17" ry="13" fill="#f0d3ae"/>',nose)],
['Žáby',face('<circle cx="30" cy="24" r="14" fill="#79b82e"/><circle cx="70" cy="24" r="14" fill="#79b82e"/><circle cx="30" cy="22" r="8" fill="#fff"/><circle cx="70" cy="22" r="8" fill="#fff"/><circle cx="31" cy="23" r="4" fill="#1f1b2e"/><circle cx="69" cy="23" r="4" fill="#1f1b2e"/>','#8fce3f','','<path d="M26 68q24 20 48 0" stroke="#2f5a12" stroke-width="5" fill="none" stroke-linecap="round"/>')]];
const masc=i=>svg('0 0 100 96',MASC[i][1],'masc');
// zvuk se skládá přímo v prohlížeči
let AC,loop;const note=(f,d=.12,t=0,type='triangle',v=.12)=>{if(G.mute)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume();const o=AC.createOscillator(),g=AC.createGain(),s=AC.currentTime+t;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(AC.destination);o.start(s);o.stop(s+d)}catch{}};
const stopMusic=()=>clearInterval(loop),music=()=>{stopMusic();let i=0;const b=[131,0,196,131,156,0,196,233],m=[523,0,622,784,0,698,622,0,523,622,0,784,932,784,698,622];loop=setInterval(()=>{if(b[i%8])note(b[i%8],.18,0,'square',.035);if(m[i%16])note(m[i%16],.14,0,'triangle',.06);i++},210)};
const snd={ok:()=>[523,659,784,1047].forEach((f,i)=>note(f,.22,i*.09)),end:()=>[392,311].forEach((f,i)=>note(f,.3,i*.18,'sawtooth',.07)),tick:()=>note(880,.06,0,'square',.05),win:()=>[523,523,523,698,880,784,880,1047].forEach((f,i)=>note(f,.3,i*.15))};
// otázky do show: hlavně výběr, občas pravda × lež
function showQs(n){const p=pickQs(Q().filter(x=>G.t.includes(x.t)&&x.w.length),n,new Set());return p.map((x,i)=>showQ(x,i%4===2&&gapRe.test(x.q)))}
function showQ(x,tf){const cz=G.s==='cj';if(tf){const y=rnd(2);return{id:x.id,tf:1,q:fillQ(x.q,y?x.a:x.w[0]),o:cz?['Správně','Špatně']:['True','False'],k:y?0:1,fix:y?'':fillQ(x.q,x.a)}}
 const o=mix([x.a,...mix(x.w).slice(0,3)]);return{id:x.id,q:x.q,o,k:o.indexOf(x.a),fix:gapRe.test(x.q)?fillQ(x.q,x.a):''}}
const gold=(i,n)=>n>3&&(i%5===4||i===n-1);
let K=null;
function show(){const qs=clone(G.qs||[]);if(!qs.length)return toast('Vyber aspoň jedno téma.');
 K={qs,i:0,t:Array.from({length:G.teams},(_,j)=>({n:G.names?.[j]||MASC[j][0],m:j,p:0,s:0,jok:true,d:0,r:j}))};goFs();lobby()}
const kHead=(l,r)=>`<div class="khd"><b>${l}</b><span></span><button data-mute aria-label="Zvuk">${G.mute?'Zapnout zvuk':'Vypnout zvuk'}</button>${r||''}<button data-end>Konec</button></div>`;
const kAct=fn=>{const f=$('#full');f.classList.add('ks');let sure=false;f.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(e.detail)b.blur();const d=b.dataset;if('mute'in d){G.mute=!G.mute;keep();b.textContent=G.mute?'Zapnout zvuk':'Vypnout zvuk';return}if('end'in d){if(!sure&&K.ph!=='end'){sure=true;b.textContent='Opravdu skončit?';return}stopMusic();K=null;return closeFull()}fn(d,b)}};
const kGo=()=>$('#full [data-go2]');
document.addEventListener('keydown',e=>{if(K&&(e.key===' '||e.key==='Enter')&&!e.target.closest('button,input')){const b=kGo();if(b){e.preventDefault();b.click()}}});
function lobby(){K.ph='lobby';full(`${kHead('Kvízová show')}<div class="kmid"><div class="kbig">Připravte kartičky!</div><div class="klob">${K.t.map((t,j)=>`<label style="--d:${j*.08}s">${masc(t.m)}<input data-nm="${j}" maxlength="16" value="${esc(t.n)}" aria-label="Název týmu ${j+1}"></label>`).join('')}</div><p class="khint">Název týmu můžete přepsat. Každý tým má jednoho žolíka, který zdvojnásobí body.</p></div><div class="kft"><button class="go" data-go2>Začít hru</button></div>`);
 kAct(d=>{if('go2'in d){$$('[data-nm]').forEach((x,j)=>K.t[j].n=x.value.trim()||MASC[j][0]);G.names=K.t.map(t=>t.n);keep();read()}})}
function read(){const q=K.qs[K.i],g=gold(K.i,K.qs.length);K.ph='read';K.a=K.t.map(()=>null);K.j=K.t.map(()=>false);let n=4;
 full(`${kHead(`Otázka ${K.i+1} z ${K.qs.length}`)}<div class="kmid ${g?'gold':''}">${g?'<div class="ktag">Zlatá otázka: dvojnásobek bodů!</div>':''}${q.tf?`<div class="ktag">${G.s==='cj'?'Je to správně?':'Is it correct?'}</div>`:''}<div class="kbig">${gapH(q.q)}</div><div class="kcount" id="kc">${n}</div></div><div class="kft"><button data-go2>Přeskočit čtení</button></div>`);
 snd.tick();clearInterval(timer);timer=setInterval(()=>{if(!--n){clearInterval(timer);return play()}$('#kc').textContent=n;snd.tick()},1000);kAct(d=>{if('go2'in d){clearInterval(timer);play()}})}
const opts=(q,cls='')=>`<div class="kop ${cls} ${q.tf?'tf':''}">${q.o.map((o,j)=>`<div class="k${j} ${j===q.k?'ok':''}">${sym(j)}<b>${'ABCD'[j]}</b><span>${esc(o)}</span></div>`).join('')}</div>`;
function play(){const q=K.qs[K.i],S=G.sec;K.ph='play';let left=S,run=true,last=performance.now();
 full(`${kHead(`Otázka ${K.i+1} z ${K.qs.length}`)}<div class="kmid"><div class="kq"><div class="kring" id="kr"><span>${S}</span></div><div class="kbig">${gapH(q.q)}</div></div>${opts(q)}</div><div class="kent"><div class="ktm">${K.t.map((t,j)=>`<div class="kt" data-t="${j}">${masc(t.m)}<b>${esc(t.n)}</b><div>${q.o.map((_,o)=>`<button class="k${o}" data-a="${j},${o}" aria-label="${esc(t.n)}: ${'ABCD'[o]}" aria-pressed="false">${'ABCD'[o]}</button>`).join('')}<button class="kj" data-j="${j}" aria-pressed="false" ${t.jok?'':'disabled'} aria-label="Žolík týmu ${esc(t.n)}">2×</button></div></div>`).join('')}</div><button class="go" data-go2>Stop!</button></div>`);
 music();clearInterval(timer);
 const stop=()=>{if(!run)return;run=false;clearInterval(timer);stopMusic();snd.end();$('#kr').classList.add('off');$('#kr span').textContent='Stop';$('#full').classList.add('up');chk()};
 const chk=()=>{const b=kGo();if(!run)b.textContent=K.a.every(x=>x!==null)?'Vyhodnotit':'Vyhodnotit i tak'};let beep=S;
 timer=setInterval(()=>{const t=performance.now();left-=(t-last)/1e3;last=t;const c=Math.max(0,Math.ceil(left));$('#kr').style.setProperty('--p',Math.max(0,left/S));$('#kr span').textContent=c;if(c<beep&&c<=5&&c){snd.tick()}beep=c;if(left<=0)stop()},100);
 kAct((d,b)=>{if(d.a){const[j,o]=d.a.split(',').map(Number);K.a[j]=K.a[j]===o?null:o;$$(`[data-t="${j}"] [data-a]`).forEach((x,i)=>x.setAttribute('aria-pressed',i===K.a[j]));$(`[data-t="${j}"]`).classList.toggle('in',K.a[j]!==null);chk()}else if(d.j){const j=+d.j;K.j[j]=!K.j[j];b.setAttribute('aria-pressed',K.j[j])}else if('go2'in d){if(run)stop();else reveal()}})}
function reveal(){const q=K.qs[K.i],g=gold(K.i,K.qs.length)?2:1;K.ph='rev';const old=[...K.t].sort((a,b)=>b.p-a.p||a.m-b.m);old.forEach((t,i)=>t.r=i);
 K.t.forEach((t,j)=>{const ok=K.a[j]===q.k;t.s=ok?t.s+1:0;t.d=ok?(100+(t.s>=3?50:0))*g*(K.j[j]?2:1):0;t.p+=t.d;if(K.j[j])t.jok=false});
 const any=K.t.some(t=>t.d);any?snd.ok():snd.end();
 full(`${kHead(`Otázka ${K.i+1} z ${K.qs.length}`)}<div class="kmid"><div class="kbig">${q.fix?esc(q.fix):gapH(q.q)}</div>${opts(q,'done')}<div class="kres">${K.t.map((t,j)=>`<div class="${t.d?'yes':'no'}" style="--d:${j*.12}s">${masc(t.m)}<b>${esc(t.n)}</b><strong>${t.d?'+'+t.d:'0'}</strong>${t.s>=3?`<small>${t.s}× v řadě!</small>`:K.j[j]?'<small>Žolík</small>':''}</div>`).join('')}</div></div><div class="kft"><button class="go" data-go2>${K.i+1<K.qs.length?'Žebříček':'Stupně vítězů'}</button></div>`);
 kAct(d=>{if('go2'in d)K.i+1<K.qs.length?board():podium()})}
function board(){K.ph='board';const s=[...K.t].sort((a,b)=>b.p-a.p||a.m-b.m),mx=Math.max(1,s[0].p);
 full(`${kHead('Žebříček')}<div class="kmid"><ol class="kbd">${s.map((t,i)=>`<li style="--f:${t.r-i}">${masc(t.m)}<b>${esc(t.n)}</b><div><i style="width:${t.p/mx*100}%"></i></div><strong>${t.p}</strong></li>`).join('')}</ol></div><div class="kft"><button class="go" data-go2>Další otázka</button></div>`);
 kAct(d=>{if('go2'in d){K.i++;read()}})}
function podium(){K.ph='end';const s=[...K.t].sort((a,b)=>b.p-a.p||a.m-b.m),rk=t=>s.filter(x=>x.p>t.p).length+1,top=s.slice(0,3),ord=[top[1],top[0],top[2]].filter(Boolean),w=s.filter(t=>rk(t)===1);snd.win();
 full(`${kHead('Konec hry')}<div class="conf" aria-hidden="true">${Array.from({length:70},()=>`<i style="left:${rnd(100)}%;background:${pick(['#ffd166','#ff6b4a','#5ac8fa','#7be0a5','#fff'])};animation-delay:${rnd(30)/10}s;animation-duration:${3+rnd(30)/10}s"></i>`).join('')}</div><div class="kmid"><div class="kbig">${w.length>1?'Remíza: '+w.map(t=>esc(t.n)).join(' a '):`Vyhrávají ${esc(w[0].n)}!`}</div><div class="pod">${ord.map(t=>`<div class="p${rk(t)}">${masc(t.m)}<b>${esc(t.n)}</b><div><strong>${rk(t)}.</strong>${t.p} bodů</div></div>`).join('')}</div>${s.length>3?`<p class="khint">${s.slice(3).map(t=>`${rk(t)}. ${esc(t.n)} (${t.p})`).join(' &emsp; ')}</p>`:''}</div><div class="kft"><button class="go" data-go2>Hrát znovu s novými otázkami</button></div>`);
 kAct(d=>{if('go2'in d){const n=showQs(G.n);if(n.length)G.qs=n;keep();show()}})}
const showCards=()=>['#c8321a','#1f6fb5','#a35a00','#1f7a4d'].map((c,j)=>`<article class="sheet"><div style="height:250mm;display:grid;place-items:center;align-content:center;gap:4mm;font:800 120mm/1 'Baloo 2',sans-serif;color:${c}">${svg('0 0 24 24',SYM[j]).replace('<svg','<svg width="300" height="300" fill="'+c+'"')}${'ABCD'[j]}</div></article>`).join('');
const code=l=>l.map(q=>q.o.indexOf(q.a)+1).join('');
function escNew(){const need=G.lk*4,qs=gameQs(need);if(qs.length<need){toast(`Na ${G.lk} ${G.lk<5?'zámky':'zámků'} je potřeba ${need} otázek, vybraná témata mají ${qs.length}. Přidej další téma.`);return false};G.esc={th:G.th,s:G.s,locks:Array.from({length:G.lk},(_,i)=>qs.slice(i*4,i*4+4))};render();return true}
const escSheets=()=>{const Z=G.esc,t=THEMES[Z.th];return Z.locks.map((l,i)=>`<article class="sheet${t.big?' big':''}" style="--c:${t.c};--f:${t.f}"><div class="art">${artOf(Z.th)}</div><div class="in"><p class="sub">Úniková hra</p><h1>${i+1}. zámek</h1><p class="intro">Vyřešte otázky a písmena převeďte na čísla: A = 1, B = 2, C = 3, D = 4. Kód zadejte do počítače.</p>${l.map((q,j)=>`<div class="it" style="margin:20px 0;font-size:1.15em"><b>${j+1}.</b> ${gapH(q.q)}<div class="opt">${q.o.map((o,k)=>`<span><b>${'ABCD'[k]}</b> ${esc(o)}</span>`).join('')}</div></div>`).join('')}<div class="cry"><b>Kód:</b>${l.map((_,j)=>`<i>${j+1}</i>`).join('')}</div></div></article>`).join('')+`<article class="sheet"><div class="in"><p class="sub">Jen pro učitele</p><h1>Kódy zámků</h1>${Z.locks.map((l,i)=>`<p><b>${i+1}. zámek: ${code(l)}</b><br>${l.map(q=>esc(q.a)).join('; ')}</p>`).join('')}</div></article>`};
const STORY={hrad:['Drak spí a knihovna je zamčená','Knihovna je otevřená a drak nic neslyšel!'],detektiv:['Pachatel zamkl důkazy do trezoru','Trezor je otevřený a případ uzavřený!'],pirati:['Truhla je pevně zamčená','Truhla je otevřená. Poklad je váš!'],vesmir:['Přechodová komora je zablokovaná','Komora je otevřená. Můžete přistát!']};
function escPlay(){const Z=G.esc;let i=0,late=false;goFs();const lock=o=>`<svg viewBox="0 0 60 70" aria-hidden="true"><path d="M16 32V20a14 14 0 0 1 28 0v${o?'4':'12'}" fill="none" stroke="${o?'#7be0a5':'#cfcbe8'}" stroke-width="7" stroke-linecap="round"/><rect x="8" y="32" width="44" height="34" rx="7" fill="${o?'#7be0a5':'#ffd166'}"/><circle cx="30" cy="46" r="5" fill="#1d1650"/><path d="M28 47h4l2 11h-8z" fill="#1d1650"/></svg>`;
 const show=(m='')=>{const end=i>=Z.locks.length;if(end)clearInterval(timer);full(`<div class="hd"><b>${THEMES[Z.th].n}</b><span class="q" id="clk" style="font-size:44px">${end?'':$('#clk')?.textContent||''}</span><button data-x>Konec</button></div><div class="mid"><div class="q">${end?STORY[Z.th][1]:STORY[Z.th][0]}</div><div class="locks">${Z.locks.map((_,j)=>lock(j<i)).join('')}</div>${end?'':`<form class="code"><input id="cd" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="Kód ${i+1}. zámku" placeholder="${i+1}. kód"><button class="go" style="font-size:24px;padding:0 28px">Odemknout</button></form>`}<p role="status" style="text-align:center;font-size:24px;margin:0;min-height:36px">${m||(late?'Čas vypršel, ale dohrát můžete.':'')}</p></div><div></div>`);
  $('#full').onclick=e=>{if(e.target.closest('[data-x]'))closeFull()};const f=$('#full form');if(f){$('#cd').focus();f.onsubmit=e=>{e.preventDefault();if($('#cd').value.trim()===code(Z.locks[i])){i++;show(i<Z.locks.length?'Zámek povolil! Pokračujte dalším.':'')}else show('Kód nesedí. Zkontrolujte odpovědi.')}}};
 show();clock(20*60,()=>{late=true;const p=$('#full [role=status]');if(p)p.textContent='Čas vypršel, ale dohrát můžete.'})}
// ---------- události ----------
document.addEventListener('change',e=>{const i=e.target.id,v=e.target.value,d=e.target.dataset;if(e.target.closest('dialog'))return;
 const re=()=>{const o=$('#more')?.open;make();render();if($('#more'))$('#more').open=o};
 if(i==='btitle'){T.title=B.title=v}else if(i==='bth'){T.th=B.th=v;const o=$('#more').open;render();$('#more').open=o;return}else if(i==='bno'){B.no=+v;return re()}else if(i==='bd'){B.d=+v;return re()}else if(i==='bab'){B.ab=e.target.checked;if(shown===1)shown=0;return re()}
 else if(i==='ptitle')P.r.title=v;else if(i==='pgoal')P.r.goal=v;else if(i==='phw')P.r.hw=v;else if(d.px)P.r.a[d.px].x=v;
 else if(i==='gn'){G.n=Math.min(30,Math.max(3,Math.round(+v)||10));G.qs=showQs(G.n);render()}else if(i==='gsec')G.sec=Math.max(5,+v||30);else if(i==='gteams')G.teams=+v;else if(i==='gth'){G.th=v;if(G.esc)G.esc.th=v}else if(i==='glk'){const old=G.lk;G.lk=+v;if(!escNew()){G.lk=old;render()}}
 else if(i==='xs'){const p=v.split(',').map(Number);if(p.length===4&&p.every((x,j)=>x>0&&x<=100&&(!j||x<p[j-1]))){db.scale=p.join(',');save();toast('Známkování uloženo.')}else toast('Zadej čtyři klesající čísla, třeba 90,75,45,25.')}
 else if(i==='xf'){e.target.files[0]?.text().then(t=>{const n=JSON.parse(t);if(!Array.isArray(n.arch)||!Array.isArray(n.own))throw 0;const add=(a,b,k)=>[...a,...(b||[]).filter(x=>!a.some(y=>y[k]===x[k]))];db.own=add(db.own,n.own,'id');db.topics=add(db.topics,n.topics,'id');db.tpl=add(db.tpl,n.tpl,'id');db.arch=add(db.arch,n.arch,'d');if(/^\d+(,\d+){3}$/.test(n.scale))db.scale=n.scale;save();render();toast('Záloha nahrána.')}).catch(()=>toast('Tenhle soubor není záloha z appky Moje škola.'));return}
 keep()});
const soft=()=>{const y=scrollY;render();scrollTo(0,y)};
document.addEventListener('click',e=>{const j=e.target.closest('[data-jump]');if(j){e.preventDefault();$('#ph'+j.dataset.jump).scrollIntoView({block:'start'});return}
 const b=e.target.closest('button');if(!b||b.closest('#full')||b.closest('dialog'))return;const d=b.dataset,i=b.id,v=T?.v[shown];
 if(d.go)return go(d.go);
 if(d.subj){const[x,s]=d.subj.split(',');({B,P,G})[x].s=s;return soft()}
 if(d.grade){const[x,g,n]=d.grade.split(',');({B,P,G})[x].g=+g;return go(n)}
 if(d.tpl){const t=[...TPL,...db.tpl].find(x=>x.id===d.tpl);B.e=clone(t.e);B.title=t.title||(B.s==='cj'?'Velké opakování':'Big test');return go('test-3')}
 if(d.tpldel)return dlg('<h2>Smazat šablonu?</h2>',()=>{db.tpl=db.tpl.filter(t=>t.id!==d.tpldel);save();render()},'Smazat');
 if(d.top){sel=sel.includes(d.top)?sel.filter(x=>x!==d.top):[...sel,d.top];return soft()}
 if(d.size){size=+d.size;return soft()}
 if('topgo'in d){B.e=recipe(sel,size);B.title=sel.length===1?tiles(B.s,B.g,1).find(t=>t.id===sel[0]).n:B.s==='cj'?'Opakování':'Revision';return go('test-3')}
 if(d.look){B.th=d.look;edit=false;shown=0;make();Tprev=null;return go('test-4')}
 if(d.ptop){P.t=d.ptop;return go('plan-3')}if(d.pst){P.st=d.pst;planMake();return go('plan-4')}
 if(d.game){game=d.game;return go('hry-2')}if(d.gt){G.t=G.t.includes(d.gt)?G.t.filter(x=>x!==d.gt):[...G.t,d.gt];return soft()}
 if('ggo'in d){if(game==='unik'){if(!escNew())return}else G.qs=showQs(G.n);return go('hry-4')}
 if(d.sh)shown=d.sh==='k'?'k':+d.sh;else if(i==='tedit'){edit=!edit;if(shown==='k')shown=0}else if(i==='treroll'){make();toast('Nové úkoly jsou vylosované.')}else if(i==='tback'){T=Tprev;Tprev=null}else if(i==='skl')return compose();
 else if(i==='btplsave')return dlg(`<h2>Uložit jako šablonu</h2><p class="lead">Příště ji najdeš v kroku Co v něm bude.</p><label>Název<input id="zn" required value="${esc(T.title)}"></label>`,()=>{db.tpl.push({id:'u'+Date.now(),s:T.s,g:T.g,n:$('#zn').value.trim(),title:T.title,th:T.th,e:clone(B.e)});save();toast('Šablona uložena.')});
 else if(d.re){const o=v[d.re];if(o.id==='own')return toast('Vlastní cvičení nejde vylosovat, uprav ho ručně.');v[d.re]=draw(o.id,o.n,{...optsOf(),now:new Set(v.flatMap(e=>e.it.map(x=>x.id)))});if(o.h)v[d.re].h=o.h}
 else if(d.up){const j=+d.up;if(j)T.v.forEach(v=>v[j]&&([v[j-1],v[j]]=[v[j],v[j-1]]))}else if(d.dn){const j=+d.dn;T.v.forEach(v=>v[j+1]&&([v[j+1],v[j]]=[v[j],v[j+1]]))}
 else if(d.rm){if(T.v[0].length<2)return toast('Poslední cvičení smazat nejde.');T.v.forEach(v=>v.splice(d.rm,1))}
 else if(d.ed)return editItem(...d.ed.split(',').map(Number));else if(d.ex)return editEx(+d.ex);else if(i==='town')return ownEx();
 else if(i==='tprint')return doPrint(testHtml());else if(i==='tword')return word(T.title,testHtml());
 else if(i==='tsave'){db.arch.unshift({d:Date.now(),T:clone(T)});save();return toast('Uloženo. Najdeš to v Uložených.')}
 else if(i==='pmake')planMake();else if(d.pa)P.r.a[d.pa]=act(+d.pa,P.r.a[d.pa].n);else if(i==='pprint')return doPrint(planSheet());else if(i==='pword')return word(P.r.title,planSheet());
 else if(i==='psave'){db.arch.unshift({d:Date.now(),P:clone(P.r)});save();return toast('Uloženo. Najdeš to v Uložených.')}
 else if(i==='gquiz'){if(!G.qs?.length)G.qs=showQs(G.n);return show()}else if(i==='gnew')return escNew();else if(i==='gprint')return doPrint(escSheets());else if(i==='gplay')return escPlay();
 else if(i==='gcards')return doPrint(showCards());
 else if(i==='gnewq')G.qs=showQs(G.n);else if(i==='gkah')return dl('kahoot.xlsx',kahXlsx(),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');else if(i==='gcopy')return copyT(kahText());else if(d.qx){const k=+d.qx,has=new Set(G.qs.map(q=>q.id)),x=pick(Q().filter(x=>G.t.includes(x.t)&&x.w.length&&!has.has(x.id)));if(!x)return toast('Další otázky k těmto tématům už nejsou. Přidej téma.');G.qs[k]=showQ(x,false)}
 else if(i==='gsave'){db.arch.unshift({d:Date.now(),K:{title:'Kvíz: '+(G.t.length===1?topics().find(t=>t.id===G.t[0])?.n:sub(G)),s:G.s,g:G.g,t:[...G.t],qs:clone(G.qs)}});save();return toast('Uloženo. Najdeš to v Uložených.')}
 else if(i==='oadd1')return addQs([{q:$('#q1').value.trim(),a:$('#q2').value.trim(),w:$('#q3').value.split(',').map(s=>s.trim()).filter(Boolean)}].map(x=>x.q?x:{...x,a:''}));
 else if(i==='oadd')return addQs(lines($('#oq').value));
 else if(d.od){db.own=db.own.filter(x=>x.id!==d.od);save()}
 else if(d.ao){const a=clone(db.arch[d.ao]);if(a.T){T=a.T;Tprev=null;Object.assign(B,{s:T.s,g:T.g,th:T.th,title:T.title,ab:T.v.length>1,e:T.v[0].filter(e=>e.id!=='own').map(e=>[e.id,e.n])});shown=0;edit=false;return go('test-4')}if(a.K){Object.assign(G,{s:a.K.s,g:a.K.g,t:a.K.t,qs:a.K.qs});game='kviz';return go('hry-4')}P.r=a.P;return go('plan-4')}
 else if(d.ad){const n=+d.ad;return dlg('<h2>Smazat uloženou věc?</h2><p>Zpátky už to nepůjde.</p>',()=>{db.arch.splice(n,1);save();render()},'Smazat')}
 else if(i==='xexp')return dl('moje-skola-zaloha.json',JSON.stringify(db),'application/json');else if(i==='ximp')return $('#xf').click();
 else return;const o=$('#more')?.open,o2=$('#qd')?.open;soft();if(o&&$('#more'))$('#more').open=true;if(o2&&$('#qd'))$('#qd').open=true});
addEventListener('hashchange',()=>{$('#toast').textContent='';render();scrollTo(0,0)});
// ---------- CHOVÁ SE JAKO APPKA ----------
let inst=null;const android=/Android/i.test(navigator.userAgent);
const canGet=()=>!standalone&&!framed&&location.protocol!=='file:';
const SHELL=2,oldApk=()=>NA&&(NA.shell?NA.shell():1)<SHELL;
const getApp=()=>oldApk()?`<div class="getapp"><div><b>Je tu nová verze appky</b><p>Stáhni ji a nainstaluj přes tuhle. Uložené věci zůstanou.</p></div><a class="btn go" href="https://github.com/Karlik94/moje-skola/raw/main/docs/moje-skola.apk">Stáhnout</a></div>`:!canGet()?'':android?`<div class="getapp"><div><b>Dej si to do mobilu jako appku</b><p>Stáhni, otevři stažený soubor a povol instalaci.</p></div><a class="btn go" href="moje-skola.apk" download>Stáhnout pro Android</a></div>`:`<div class="getapp"><div><b>Dej si to do počítače jako program</b><p>Vlastní okno a ikona na ploše, funguje i bez internetu.</p></div><button class="go" id="inst">Nainstalovat</button></div>`;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();inst=e});
addEventListener('appinstalled',()=>{inst=null;$('.getapp')?.remove();toast('Hotovo. Najdeš ji mezi programy jako Moje škola.')});
document.addEventListener('click',e=>{if(!e.target.closest('#inst'))return;if(inst){inst.prompt();inst=null}else{const d=$('#dlg');d.innerHTML='<h2>Instalace do počítače</h2><p style="margin:12px 0">Otevři tuhle stránku v prohlížeči <b>Edge</b> nebo <b>Chrome</b>. Vpravo v řádku s adresou klikni na ikonu instalace, nebo v menu vyber „Nainstalovat Moje škola“.</p><form method="dialog"><button class="go">Rozumím</button></form>';d.showModal()}});
// žádné přibližování ani menu prohlížeče
addEventListener('wheel',e=>{if(e.ctrlKey)e.preventDefault()},{passive:false});
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&['+','-','=','0'].includes(e.key)||(e.ctrlKey||e.metaKey)&&/^Numpad(Add|Subtract|0)$/.test(e.code))e.preventDefault()});
for(const n of['gesturestart','gesturechange'])addEventListener(n,e=>e.preventDefault());
addEventListener('touchmove',e=>{if(e.touches.length>1)e.preventDefault()},{passive:false});
addEventListener('contextmenu',e=>{if(!e.target.closest('input,textarea'))e.preventDefault()});
addEventListener('dragstart',e=>e.preventDefault());
// tlačítko Zpět v Androidu: true = vyřízeno, false = zavřít appku
window.appBack=()=>{const d=$('#dlg');if(d.open)d.close();else if(!$('#full').hidden){const b=$('#full [data-end]')||$('#full [data-x]');b?b.click():closeFull()}else if(!location.hash||location.hash==='#home')return false;else{const m=location.hash.match(/^#(\w+)-(\d)$/);location.hash=m&&+m[2]>1?`${m[1]}-${m[2]-1}`:'home'}return true};
window.appSaved=ok=>toast(ok?'Uloženo.':'Soubor se nepodařilo uložit.');
if(standalone)document.documentElement.classList.add('app');
// ---------- SAMA SE AKTUALIZUJE ----------
// Novou verzi zapne jen na úvodní obrazovce, nikdy uprostřed testu nebo hry. Každou zkusí jednou, ať se netočí dokola.
const MY=+document.querySelector('meta[name=build]')?.content||0,ses=(k,v)=>{try{return v===undefined?sessionStorage.getItem(k):sessionStorage.setItem(k,v)}catch{return'x'}};let fresh=0,lastC=0;
const applyUpd=()=>{if(fresh<=MY||(location.hash&&location.hash!=='#home')||$('#dlg').open||!$('#full').hidden||ses('upd')===String(fresh)||ses('upd')==='x')return;ses('upd',String(fresh));location.reload()};
window.appUpdated=v=>{fresh=+v||0;applyUpd()};
const checkUpd=async()=>{if(framed||Date.now()-lastC<3e5)return;lastC=Date.now();if(NA)return NA.check?.();if(location.protocol==='file:')return;try{const t=await(await fetch('./?u='+Date.now(),{cache:'no-store'})).text(),m=t.match(/<meta name="build" content="(\d+)">/);if(m&&t.trim().endsWith('</html>'))appUpdated(m[1])}catch{}};
addEventListener('hashchange',()=>setTimeout(applyUpd,0));document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkUpd()});addEventListener('online',checkUpd);setInterval(checkUpd,6e5);checkUpd();
render();
if('serviceWorker'in navigator&&location.protocol==='https:'&&!framed&&!NA)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
