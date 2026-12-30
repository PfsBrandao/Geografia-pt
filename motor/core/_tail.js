// conjuntos maiores (40 perguntas); o progresso dos conjuntos antigos passa para os novos
T.forEach(t=>{if(t.size&&!t.groupsFn){t.size0=t.size;t.size=Math.max(t.size,40)}});
function regroupSets(){if(!S.sets||S.gv>=2){S.gv=2;return}
  const ns={};let refund=0;
  const put=(k,st)=>{const a=ns[k];if(!a){ns[k]=Object.assign({},st);return}refund+=Math.min(a.lv||1,st.lv||1);const sel=(a.sel||st.sel)?Math.max(a.sel||0,st.sel||0):0;a.lv=Math.max(a.lv||1,st.lv||1);a.sel=sel};
  for(const k in S.sets){const p=k.split('|');const t=p[0],g=+p[1];const tp=TP[t];
    if(!tp||!tp.size0||tp.size0===tp.size||isNaN(g)){put(k,S.sets[k]);continue}
    let old;try{old=chunk(tp.items(),tp.size0)}catch(e){put(k,S.sets[k]);continue}
    if(!old[g]){put(k,S.sets[k]);continue}
    let idx=0;for(let i=0;i<g;i++)idx+=old[i].length;
    const G=groups(tp);let ng=0,acc=0;for(let i=0;i<G.length;i++){if(idx<acc+G[i].length){ng=i;break}acc+=G[i].length;ng=i}
    put(t+'|'+ng,S.sets[k])}
  S.sets=ns;S.unl=(S.unl||0)+refund;S.gv=2}
const TP={};T.forEach(t=>{TP[t.id]=t;Object.defineProperty(t,'tt',{get(){return t.t()}})});
// conjuntos: perguntas acrescentadas mais tarde vão sempre para conjuntos extra no fim (NBRK = onde começa cada lote novo)
// conjuntos: sem itens sem nome nem repetidos dentro do mesmo conjunto (os outros itens não mudam de conjunto)
const cleanG=g=>{const s={};return g.filter(x=>{if(!x||typeof x!=='object')return true;const n=x.n&&typeof x.n==='object'?(x.n.pt||x.n.en):x.n;if('n' in x&&!n)return false;if(x.id!=null){const j=JSON.stringify(x);if(s[x.id]===j)return false;s[x.id]=j}return true})};
const groups=t=>{if(t.G)return t.G;const it=t.items(),br=(typeof NBRK!=='undefined'&&NBRK[t.id]||[]).filter(n=>n>0&&n<it.length);
  if(!br.length)return t.G=chunk(it,t.size).map(cleanG);let G=[],a=0;for(const b of br.concat([it.length])){G=G.concat(chunk(it.slice(a,b),t.size));a=b}return t.G=G.map(cleanG)};
@@SLOT _tail.js#0@@
const sk=(t,g)=>t+'|'+g;
@@SLOT _tail.js#1@@
function ensureSets(){if(S.sets)return;S.sets={};START.forEach(([t,g])=>{S.sets[sk(t,g)]={lv:1,sel:1}});S.unl=lvlInfo(S.xp).L-1}
@@SLOT _tail.js#2@@
const setLv=st=>Math.min(st.sel||st.lv,4);
const setName=key=>{const[t,g]=key.split('|');const tp=TP[t];return tp.t()+(groups(tp).length>1?' '+(+g+1):'')};
const onKeys=()=>Object.keys(S.sets).filter(k=>S.sets[k].sel>0);
function choiceOptions(){
  const nw=[];for(const t of T){const G=groups(t);let g=0;while(g<G.length&&S.sets[sk(t.id,g)])g++;if(g<G.length)nw.push({k:sk(t.id,g),up:0})}
  const up=Object.keys(S.sets).filter(k=>S.sets[k].lv<4).map(k=>({k,up:1}));
  return shuf(nw.concat(up)).slice(0,5);
}
const totalStars=()=>Object.values(S.sets||{}).reduce((a,v)=>a+v.lv,0);
function itemName(x){return nm(x)}

