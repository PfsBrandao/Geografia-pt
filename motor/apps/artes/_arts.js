// ================= DADOS =================
const D=ART;
const two=a=>({pt:a[0],en:a[1]});
const PN=id=>{const p=D.P[id];return p?(LANG==='en'?p.n[1]:p.n[0])||p.n[0]:''};
const MOVN=i=>i>=0&&D.MOV[i]?(LANG==='en'?D.MOV[i][1]:D.MOV[i][0]):'';
const STYN=i=>i>=0&&D.STY[i]?(LANG==='en'?D.STY[i][1]:D.STY[i][0]):'';
const CITYN=id=>D.CITY[id]?(LANG==='en'?D.CITY[id][1]:D.CITY[id][0]):'';
const MUSN=id=>D.MUS[id]?(LANG==='en'?D.MUS[id].n[1]:D.MUS[id].n[0]):'';
const CTN=id=>D.CTRY[id]?(LANG==='en'?D.CTRY[id][1]:D.CTRY[id][0]):'';
const img=(k,id)=>`img/${k}/${id}.webp`;
const Q=t=>'«'+t+'»';
// quadros
const QD=D.QD.map(r=>({id:r[0],n:{pt:r[1],en:r[2]},tpt:r[3],a:r[4],y:r[5],mv:r[6],mu:r[7],pt:r[8]}));
const byQ={};QD.forEach(q=>{byQ[q.id]=q});
const PAINTERS=uniq(QD.map(q=>q.a));
const paintsOf={};QD.forEach(q=>{(paintsOf[q.a]=paintsOf[q.a]||[]).push(q)});
const SC=D.SC.map(r=>({id:r[0],n:{pt:r[1],en:r[2]},a:r[3],c:r[4],y:r[5]}));
const ED=D.ED.map(r=>({id:r[0],n:{pt:r[1],en:r[2]},ar:r[3],st:r[4],c:r[5],y:r[6],pt:r[7]}));
const BK=D.BK.map(r=>({id:r[0],n:{pt:r[1],en:r[2]},a:r[3],y:r[4],pt:r[5]}));
const byB={};BK.forEach(b=>{byB[b.id]=b});
const MS=D.MS.map(r=>({id:r[0],n:{pt:r[1],en:r[2]},cm:r[3],y:r[4],g:r[5],b:r[6]}));
const OP=D.OP.map(r=>({id:r[0],n:{pt:r[1],en:r[2]},cm:r[3],y:r[4],k:r[5]}));
const PL=D.PL.map(r=>({id:r[0],n:{pt:r[1],en:r[2]},a:r[3],y:r[4]}));
const PHO=D.PH.map(r=>({id:r[0],n:{pt:r[1],en:r[2]},a:r[3],y:r[4]}));
const MZ=D.MZ.map(r=>({id:r[0],n:{pt:r[1],en:r[2]},c:r[3],pt:r[4]}));
const CPE={};D.CP.forEach(([c,e])=>{CPE[c]=e});
const COMPOSERS=D.CP.map(([c])=>({id:c,n:{pt:D.P[c].n[0],en:D.P[c].n[1]}}));
// literatura portuguesa: obras e personagens escolhidas à mão
const LPW=[];D.LP.forEach(([a,ws])=>ws.forEach(w=>LPW.push({id:'lp'+LPW.length,n:{pt:w,en:w},au:a})));
const LPC=D.LPC.map(([c,w],i)=>({id:'lc'+i,n:{pt:c,en:c},w,ch:1}));
const LPAUT=uniq(D.LP.map(x=>x[0]));
const FR=D.FR.map((f,i)=>({id:'fr'+i,n:{pt:f[2],en:f[3]},l:{pt:f[0],en:f[1]},au:f[4]}));
// personagens dos livros (Wikidata)
const CH=D.CH.map((c,i)=>({id:'ch'+i,n:{pt:c[0],en:c[1]},b:c[2]})).filter(c=>byB[c.b]);
const NB=D.NB.map(([a,y])=>({id:'nb'+a+y,a,y,n:{pt:D.P[a].n[0],en:D.P[a].n[1]}}));
const AUT=uniq(BK.map(b=>b.a)).filter(a=>D.AUC[a]).map(a=>({id:a,n:{pt:D.P[a].n[0],en:D.P[a].n[1]},c:D.AUC[a]}));
const FIGL=Object.keys(D.FIG);
const MY=D.MY.filter(([p])=>byQ[p]).map(([p,f])=>({id:'my'+p,p,f,n:byQ[p].n}));
// compatibilidade com o código comum: "pintores" fazem o papel dos países (perfil, bónus, memória)
const RANK=PAINTERS.map(a=>({id:a,n:{pt:D.P[a].n[0],en:D.P[a].n[1]},con:(()=>{const p=D.PNT.find(x=>x[0]===a);return p?two(D.MOV[p[1]]):{pt:'',en:''}})()}));
const CN=()=>RANK.map(nm);
const byId={};RANK.forEach(r=>{byId[r.id]=r});
const byName={};RANK.forEach(r=>{byName[r.n.pt]=r;byName[r.n.en]=r});
const hasImg=(m,k)=>!!(paintsOf[m.id]&&paintsOf[m.id][k==='c'?1:0]);
const cleanImg=(id,k)=>{const p=paintsOf[id]&&paintsOf[id][k==='c'?1:0];return p?img('pa',p.id):null};
const imgUrl=cleanImg;
const cleanTag=(id,k)=>{const u=cleanImg(id,k);return u?`<img src="${u}" alt="" onerror="this.outerHTML='<div class=imgmiss>—</div>'">`:'<div class="imgmiss">—</div>'};
const imgTag=cleanTag;
// puzzle: quadros famosos
const photoUrl=id=>img('pa',id);
const PHOTOS=QD.slice(0,400).map(q=>({id:q.id,n:q.n,cat:'pa',get mn(){return PN(q.a)},get d(){return [q.y,MUSN(q.mu)].filter(Boolean).join(' · ')},au:'',li:''}));
const PH={};PHOTOS.forEach(p=>{PH[p.id]=p});
const RG={};async function loadRG(){}
function setupZoom(){}
const imgV=u=>`<img src="${u}" alt="" onerror="this.outerHTML='<div class=imgmiss>${TT('Imagem indisponível','Image unavailable')}</div>'">`;
function drawVis(v){if(!v)return'';if(v.t==='img')return imgV(v.u);if(v.t==='photo')return imgV(photoUrl(v.id));return''}
