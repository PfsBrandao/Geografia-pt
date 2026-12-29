// ================= DESENHO (mapas do mundo) =================
// coordenadas guardadas em graus: x = longitude, y = -latitude; a escala horizontal usa o cosseno da latitude do centro
const STY=`<style>.nm{--land:#ece6d6;--sea:#cfe6f2;--hi:#e23b3b;--bg:#b9b09c;--ink:#6b6250;--river:#86b6d3;--bad:#e23b3b;--mute:#222;--pri:#e23b3b;--line:#222}.nm .lb{fill:#e3f1f8;stroke:#222;stroke-width:1.3px;vector-effect:non-scaling-stroke}.nm .rc{fill:#fbf8ef}.nm .lo{fill-opacity:1}.nm .h{stroke:#fff}.l{fill:var(--land);stroke:var(--bg);stroke-width:.6px;vector-effect:non-scaling-stroke}.h{fill:var(--hi);stroke:#fff;stroke-width:.8px;vector-effect:non-scaling-stroke}.ht{stroke:var(--hi);stroke-width:5px;stroke-linejoin:round}.lo{fill:var(--land);fill-opacity:.35;stroke:var(--bg);stroke-width:.6px;vector-effect:non-scaling-stroke}.rc{fill:var(--land);stroke:var(--ink);stroke-width:.5px;stroke-opacity:.5;vector-effect:non-scaling-stroke}.co{fill:none;stroke:var(--ink);stroke-width:1.8px;vector-effect:non-scaling-stroke;stroke-linejoin:round}.hs{fill:var(--hi);fill-opacity:.55;stroke:var(--hi);stroke-width:1.5px;vector-effect:non-scaling-stroke}.s{fill:var(--pri)}.sea{fill:var(--sea)}.lb{fill:var(--bg);stroke:var(--line)}.dot{fill:var(--bad);stroke:#fff}.ring{fill:none;stroke:var(--bad)}.rv{fill:none;stroke:var(--river);stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}.rg{fill:var(--land);stroke:var(--ink);stroke-width:.6px;vector-effect:non-scaling-stroke;stroke-opacity:.45}.lk{fill:var(--sea);stroke:none}.lkh{fill:var(--river);fill-opacity:.9;stroke:var(--hi);stroke-width:2.5px;vector-effect:non-scaling-stroke;stroke-linejoin:round}</style>`;
const kOf=lat=>Math.max(.25,Math.cos(Math.max(-75,Math.min(75,lat))*Math.PI/180));
function viewFor(b,minSpan,pad,aspect){
  // b=[x,y,w,h] em graus; devolve a janela em graus (antes da escala horizontal)
  const cx=b[0]+b[2]/2,cy=b[1]+b[3]/2,k=kOf(-cy);
  let w=Math.max(b[2]*pad,minSpan/k*.9),h=Math.max(b[3]*pad,minSpan*.75);
  if(w*k/h<aspect)w=h*aspect/k;else h=w*k/aspect;
  h=Math.min(h,170);return{x:cx-w/2,y:cy-h/2,w,h,k,cx,cy};
}
const PATHB=id=>GEO[id]&&GEO[id].b;
function basemap(V,skip,cls){cls=cls||'l';
  // países cujo retângulo toca a janela (e cópias a ±360° perto da linha de data)
  let out='';
  for(const off of [0,360,-360]){
    if(off&&!(V.x+V.w>180&&off===360)&&!(V.x<-180&&off===-360))continue;
    for(const id in GEO){const b=GEO[id].b;if(id===skip)continue;
      if(b[0]+off>V.x+V.w||b[0]+b[2]+off<V.x||b[1]>V.y+V.h||b[1]+b[3]<V.y)continue;
      out+=`<path d="${GEO[id].p}" class="${cls}"${off?` transform="translate(${off} 0)"`:''}/>`}
  }
  for(const x of DISP){const b=x.b;if(b[0]>V.x+V.w||b[0]+b[2]<V.x||b[1]>V.y+V.h||b[1]+b[3]<V.y)continue;out+=`<path d="${x.p}" class="${cls}"/>`}
  return out;
}
function locator(V,lon,lat,boxW){
  // mapa-mundo pequeno no canto, com o ponto ou a janela assinalados
  const W=V.w*V.k,iw=W*.34,ih=iw/2,x0=V.x*V.k+W-iw-W*.02,y0=V.y+W*.02/1;
  const mark=lon!=null?`<circle cx="${lon+180}" cy="${90-lat}" r="7" class="dot" stroke-width="2"/>`:`<rect x="${V.x+180}" y="${90-(-V.y)}" width="${V.w}" height="${V.h}" fill="none" stroke="var(--bad)" stroke-width="3"/>`;
  return `<rect x="${x0-W*.006}" y="${y0-W*.006}" width="${iw+W*.012}" height="${ih+W*.012}" rx="${W*.01}" class="lb"/><svg x="${x0}" y="${y0}" width="${iw}" height="${ih}" viewBox="0 0 360 180" preserveAspectRatio="none"><path d="${WORLD.WP}" fill="var(--land)" stroke="var(--mute)" stroke-width=".6"/>${mark}</svg>`;
}
function svgWrap(V,inner,over,cxy){
  const dz=dzLayer(V);
  const vb=[V.x*V.k,V.y,V.w*V.k,V.h];
  return `<svg class="nm" viewBox="${vb.join(' ')}" data-c="${cxy?cxy.join(' '):(V.cx*V.k)+' '+V.cy}" role="img" aria-label="${TT('Mapa','Map')}">${STY}<rect x="${vb[0]-vb[2]}" y="${vb[1]-vb[3]}" width="${vb[2]*3}" height="${vb[3]*3}" class="sea"/><g transform="scale(${V.k} 1)">${inner}${dz}</g>${over||''}${dz?dzLegend(V):''}</svg>`;
}
let DZN=0;const DZL=()=>DISP.concat(DISPC.filter(i=>GEO[i]).map(i=>({b:GEO[i].b,p:GEO[i].p})));
function dzLayer(V){
  // riscas nos territórios disputados que tocam a janela; o padrão é medido pela janela (cada mapa tem a sua escala)
  const hit=DZL().filter(x=>!(x.b[0]>V.x+V.w||x.b[0]+x.b[2]<V.x||x.b[1]>V.y+V.h||x.b[1]+x.b[3]<V.y));if(!hit.length)return'';
  const id='dz'+(++DZN),st=V.w*.016;
  return `<pattern id="${id}" patternUnits="userSpaceOnUse" width="${st}" height="${st}" patternTransform="rotate(45)"><rect width="${st*.3}" height="${st}" fill="#000" fill-opacity=".38"/><rect x="${st*.3}" width="${st*.2}" height="${st}" fill="#fff" fill-opacity=".45"/></pattern>`+hit.map(x=>`<path d="${x.p}" fill="url(#${id})" stroke="var(--ink)" stroke-opacity=".7" stroke-width="1" stroke-dasharray="3 2" vector-effect="non-scaling-stroke"/>`).join('');
}
function dzLegend(V){
  const W=V.w*V.k,H=V.h,fs=W*.032,t=TT('Território disputado','Disputed territory'),tw=t.length*fs*.56,sw=fs*1.3,pad=fs*.45;
  const bw=sw+pad*3+tw,bh=fs*1.9,x=V.x*V.k+W-bw-W*.02,y=V.y+H-bh-W*.02,st=sw/4;
  return `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="${fs*.4}" class="lb" fill-opacity=".9"/><pattern id="dzl${DZN}" patternUnits="userSpaceOnUse" width="${st}" height="${st}" patternTransform="rotate(45)"><rect width="${st*.3}" height="${st}" fill="#000" fill-opacity=".38"/><rect x="${st*.3}" width="${st*.2}" height="${st}" fill="#fff" fill-opacity=".45"/></pattern><rect x="${x+pad}" y="${y+(bh-fs)/2}" width="${sw}" height="${fs}" fill="var(--land)"/><rect x="${x+pad}" y="${y+(bh-fs)/2}" width="${sw}" height="${fs}" fill="url(#dzl${DZN})" stroke="var(--ink)" stroke-opacity=".7" stroke-width="${fs*.06}" stroke-dasharray="${fs*.18} ${fs*.12}"/><text x="${x+pad*2+sw}" y="${y+bh/2}" dominant-baseline="central" font-size="${fs}" fill="var(--ink)" font-family="Nunito,system-ui,sans-serif">${t}</text>`;
}
function zoomBox(V,id,B,cls){
  // caixa ampliada no canto inferior esquerdo, para lugares que no mapa seriam só um ponto (ex.: São Martinho, dividido em dois)
  const g=GEO[id],z=ZG[id];const W=V.w*V.k,H=V.h,k=kOf(-(B[1]+B[3]/2));
  if(z&&z.c)return''; // o Vaticano é pequeno demais até para a caixa: fica só o círculo
  const bp=!z&&g&&bigPoly(g.p);if(bp&&Math.max(B[2],B[3])>5*Math.max(bp[2],bp[3],.02))B=bp;
  const IV=z?{x:z.v[0],y:z.v[1],w:z.v[2],h:z.v[3],k:kOf(-(z.v[1]+z.v[3]/2))}:viewFor(B,Math.max(B[2]*k,B[3])*4+.12,1,1.15);
  const body=z?z.f.map(f=>`<path d="${f[1]}" class="${f[0]?(cls||'h'):'l'}"/>`).join(''):basemap(IV,id)+`<path d="${g.p}" class="${cls||'h'}"/>`+lakes(IV);
  const bw=W*.4,bh=bw/1.15,x=V.x*V.k+W*.02,y=V.y+H-bh-W*.02;const vx=IV.x*IV.k,vw=IV.w*IV.k;
  return `<rect x="${x-W*.004}" y="${y-W*.004}" width="${bw+W*.008}" height="${bh+W*.008}" rx="${W*.01}" fill="var(--bad)"/><svg x="${x}" y="${y}" width="${bw}" height="${bh}" viewBox="${vx} ${IV.y} ${vw} ${IV.h}" preserveAspectRatio="xMidYMid slice"><rect x="${vx-vw}" y="${IV.y-IV.h}" width="${vw*3}" height="${IV.h*3}" class="sea"/><g transform="scale(${IV.k} 1)">${body}${dzLayer(IV)}</g></svg>`;
}
// lagos grandes a azul por cima do mapa (ex.: Grandes Lagos sobre o Michigan)
const lakes=(V,skip)=>(NAT.lak||[]).filter(x=>x.id!==skip&&!(x.b[0]>V.x+V.w||x.b[0]+x.b[2]<V.x||x.b[1]>V.y+V.h||x.b[1]+x.b[3]<V.y)).map(x=>`<path d="${x.p}" class="lk"/>`).join('');
const ringAt=(V,lon,lat,r)=>`<circle cx="${lon*V.k}" cy="${-lat}" r="${r}" class="ring" stroke-width="${r/7}"/>`;
function drawCMap(id,L){
  const g=GEO[id];if(!g)return'';const c=byC[id];
  const span=[48,32,22,18][(L||1)-1]||30;
  // países que atravessam os 180° (Rússia, Fiji…): usar a parte principal, senão o mapa mostra o mundo inteiro
  const B0=g.m||g.b,B=B0[2]>300?mainBox(id):B0;
  // países enormes: pouca folga, para o país ficar grande e centrado
  const big=B[2]*kOf(-(B[1]+B[3]/2))>45;
  const V=viewFor(B,span,c&&c.tiny?1:big?1.12:[2.6,2,1.6,1.5][(L||1)-1],1.15);const bp=bigPoly(g.p)||B;const small=Math.max(B[2]*V.k,B[3])<V.w*V.k*.06||Math.max(bp[2]*V.k,bp[3])<V.w*V.k*.012;
  const spread=Math.max(B[2],B[3])>5*Math.max(bp[2],bp[3],.02),R=spread?bp:B;
  const cx=B[0]+B[2]/2,cy=B[1]+B[3]/2,rx=R[0]+R[2]/2,ry=R[1]+R[3]/2;
  const over=(small?ringAt(V,rx,-ry,Math.min(V.w*V.k*.3,Math.max(V.w*V.k*.06,Math.hypot(R[2]*V.k,R[3])/2*1.3)))+zoomBox(V,id,B):'')+locator(V,cx,-cy);
  return svgWrap(V,basemap(V,id)+`<path d="${g.p}" class="h"/>`+lakes(V),over,[cx*V.k,cy]);
}
function drawShape(id){
  const g=GEO[id];if(!g)return'';const B=g.m||g.b;const k=kOf(-(B[1]+B[3]/2));const p=Math.max(B[2]*k,B[3])*.08;
  return `<svg viewBox="${B[0]*k-p} ${B[1]-p} ${B[2]*k+2*p} ${B[3]+2*p}" overflow="hidden" role="img" aria-label="${TT('Contorno','Outline')}">${STY}<rect x="${B[0]*k-p}" y="${B[1]-p}" width="${B[2]*k+2*p}" height="${B[3]+2*p}" rx="${Math.max(B[2]*k,B[3])*.04}" fill="#0b0b0b"/><g transform="scale(${k} 1)"><path d="${g.s||g.p}" style="fill:#7fd69b"/></g></svg>`;
}
function drawPoint(lon,lat,L){
  const span=[70,40,24,16][(L||1)-1]||40;const V=viewFor([lon,-lat,0,0],span,1,1.15);
  const r=V.w*V.k*.045;
  return svgWrap(V,basemap(V)+lakes(V),ringAt(V,lon,lat,r)+`<circle cx="${lon*V.k}" cy="${-lat}" r="${r*.3}" class="dot" stroke-width="${r*.08}"/>`+locator(V,lon,lat),[lon*V.k,-lat]);
}
const natOf=(k,id)=>(NAT[k]||[]).find(x=>x.id===id)||(NAT.isl||[]).concat(NAT.arc||[],NAT.pen||[],NAT.sea||[],NAT.gul||[],NAT.str||[]).find(x=>x.id===id);
function drawPoly(k,id){
  const f=natOf(k,id);if(!f)return'';
  const V=viewFor(f.b,k==='sea'||k==='gul'?30:12,1.8,1.15);
  const small=Math.max(f.b[2]*V.k,f.b[3])<V.w*V.k*.06;const cx=f.b[0]+f.b[2]/2,cy=f.b[1]+f.b[3]/2;
  const isLak=(NAT.lak||[]).includes(f);
  const riv=isLak?(NAT.riv||[]).filter(x=>!(x.b[0]>V.x+V.w||x.b[0]+x.b[2]<V.x||x.b[1]>V.y+V.h||x.b[1]+x.b[3]<V.y)).map(x=>`<path d="${x.p}" class="rv" stroke-width="1.2" stroke-opacity=".6"/>`).join(''):'';
  return svgWrap(V,basemap(V)+riv+lakes(V,f.id)+`<path d="${f.p}" class="${isLak?'lkh':'hs'}"/>`,(small?ringAt(V,cx,-cy,V.w*V.k*.06):'')+locator(V,cx,-cy),[cx*V.k,cy]);
}
function drawLine(k,id){
  const f=(NAT[k]||[]).find(x=>x.id===id);if(!f)return'';
  const V=viewFor(f.b,14,1.4,1.15);const cx=f.b[0]+f.b[2]/2,cy=f.b[1]+f.b[3]/2;
  const others=(NAT.riv||[]).filter(x=>x!==f&&!(x.b[0]>V.x+V.w||x.b[0]+x.b[2]<V.x||x.b[1]>V.y+V.h||x.b[1]+x.b[3]<V.y)).map(x=>`<path d="${x.p}" class="rv" stroke-width="1" stroke-opacity=".45"/>`).join('');
  return svgWrap(V,basemap(V)+lakes(V)+others+`<path d="${f.p}" class="rv" stroke-width="4"/>`,locator(V,cx,-cy),[cx*V.k,cy]);
}
// maior polígono do país (ex.: EUA sem Alasca e Havai), para centrar os mapas de regiões
function bigPoly(p){let best=null,ba=-1;
  for(const sp of (p||'').split('M').slice(1)){const n=(sp.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number);if(n.length<6)continue;let a=0,x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
    for(let i=0;i+1<n.length;i+=2){const x=n[i],y=n[i+1],j=(i+2)%n.length;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);a+=x*n[j+1]-n[j]*y}
    a=Math.abs(a)/2*kOf(-(y0+y1)/2);if(a>ba){ba=a;best=[x0,y0,x1-x0,y1-y0]}}
  return best}
const MBX={};function mainBox(cid){const g=GEO[cid];if(MBX[cid])return MBX[cid];let b=bigPoly(g.p);if(!b)return MBX[cid]=g.m||g.b;
  const ps=(g.p||'').split('M').slice(1).map(sp=>{const n=(sp.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number);let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let i=0;i+1<n.length;i+=2){x0=Math.min(x0,n[i]);x1=Math.max(x1,n[i]);y0=Math.min(y0,n[i+1]);y1=Math.max(y1,n[i+1])}return[x0,y0,x1,y1]});
  let B=[b[0],b[1],b[0]+b[2],b[1]+b[3]],grew=true;const gap=.3;
  while(grew){grew=false;for(const q of ps){if(q[0]>=B[0]&&q[2]<=B[2]&&q[1]>=B[1]&&q[3]<=B[3])continue;if(q[0]>B[2]+gap||q[2]<B[0]-gap||q[1]>B[3]+gap||q[3]<B[1]-gap)continue;B=[Math.min(B[0],q[0]),Math.min(B[1],q[1]),Math.max(B[2],q[2]),Math.max(B[3],q[3])];grew=true}}
  return MBX[cid]=[B[0],B[1],B[2]-B[0],B[3]-B[1]]}
// contorno dos EUA sem o Alasca e o Havai (esses ficam nas caixas)
const usMain=p=>(p||'').split('M').slice(1).filter(sp=>{const n=(sp.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number);let x0=1e9,y1=-1e9;for(let i=0;i+1<n.length;i+=2){x0=Math.min(x0,n[i]);y1=Math.max(y1,n[i+1])}return x0>-127&&y1<-24}).map(sp=>'M'+sp).join('');
function drawRMap(rid,cid){
  const rg=RG[cid];const g=GEO[cid];if(!rg||!rg[rid]||!g)return drawCMap(cid,2);
  const t=rg[rid];const mb=mainBox(cid);let cx=t.b[0]+t.b[2]/2,cy=t.b[1]+t.b[3]/2;
  // EUA: só os 48 estados no mapa, com o Alasca e o Havai em caixas no canto (como nos mapas em papel)
  const US=cid==='USA'&&rg.Q797&&rg.Q782,inBox=US&&(rid==='Q797'||rid==='Q782');
  // mostrar o país inteiro; se a região estiver longe (ultramar), mostrar a região com folga
  const inside=cx>=mb[0]-1&&cx<=mb[0]+mb[2]+1&&cy>=mb[1]-1&&cy<=mb[1]+mb[3]+1;
  // EUA: só os 48 estados (sem o pedaço do Alasca no canto), mais perto
  let V=US?viewFor([-125,-49.5,58.6,25.2],4,1.05,1.15):inside?viewFor(mb,4,1.12,1.15):null;
  // país enorme (Rússia…) e região pequena: aproximar da região
  if(!US&&V&&Math.max(t.b[2]*V.k,t.b[3])<V.w*V.k*.004)V=viewFor(t.b,Math.max(t.b[2]*kOf(-cy),t.b[3],2)*7,1.5,1.15);
  // países muito compridos (Chile, Noruega…) ou ultramar: centrar na região com folga
  if(!US&&(!V||(mb[2]*mb[3])/(V.w*V.h)<.22)){const tb=(!inside&&bigPoly(t.p))||t.b;if(tb!==t.b){cx=tb[0]+tb[2]/2;cy=tb[1]+tb[3]/2}V=viewFor(tb,Math.max(tb[2]*kOf(-cy),tb[3],2)*5,1.5,1.15)}
  const small=!inBox&&Math.max(t.b[2]*V.k,t.b[3])<V.w*V.k*.12;
  const regs=Object.entries(rg).filter(([i])=>i!==rid&&!(US&&(i==='Q797'||i==='Q782'))).map(([i,x])=>`<path d="${x.p}" class="rc"/>`).join('');
  let ins='';
  if(US){const W=V.w*V.k,H=V.h;
    const box=(id,b,x,y,w,h)=>{const k=kOf(-(b[1]+b[3]/2));const on=id===rid;return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${W*.008}" class="lb"/><svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${b[0]*k} ${b[1]} ${b[2]*k} ${b[3]}"><rect x="${b[0]*k-90}" y="${b[1]-90}" width="${b[2]*k+180}" height="${b[3]+180}" class="sea"/><g transform="scale(${k} 1)"><path d="${rg[id].p}" class="${on?'h':'rc'}"/></g></svg>`};
    const x0=V.x*V.k+W*.015,yb=V.y+H-H*.015;
    ins=box('Q797',[188,-72,43,21],x0,yb-H*.3,W*.27,H*.3)+box('Q782',[-160.6,-22.6,6.3,4],x0+W*.285,yb-H*.17,W*.17,H*.17)}
  return svgWrap(V,basemap(V,cid,'lo')+regs+`<path d="${US?usMain(g.p):g.p}" class="co"/>`+(inBox?'':`<path d="${t.p}" class="h"/>`)+lakes(V),ins+(small?ringAt(V,cx,-cy,Math.min(V.w*V.k*.3,Math.max(V.w*V.k*.055,Math.hypot(t.b[2]*V.k,t.b[3])/2*1.3))):'')+locator(V,cx>180?cx-360:cx,-cy),[cx*V.k,cy]);
}
const imgV=u=>`<img src="${u}" alt="" onerror="this.outerHTML='<div class=imgmiss>${TT('Imagem indisponível','Image unavailable')}</div>'">`;
function drawVis(v,L){
  if(!v)return'';
  if(v.t==='img')return imgV(v.u);
  if(v.t==='photo')return imgV(photoUrl(v.id));
  if(v.t==='cmap')return drawCMap(v.id,L);
  if(v.t==='shape')return drawShape(v.id);
  if(v.t==='pt')return drawPoint(v.lon,v.lat,v.z||L);
  if(v.t==='poly')return drawPoly(v.k,v.id);
  if(v.t==='line')return drawLine(v.k,v.id);
  if(v.t==='rmap')return drawRMap(v.id,v.c);
  return'';
}
function setupZoom(box){
  const svg=box.querySelector(':scope>svg');if(!svg||!svg.dataset.c)return;
  const b=svg.getAttribute('viewBox').split(' ').map(Number);const[cx,cy]=svg.dataset.c.split(' ').map(Number);let z=1;
  const set=()=>{const w=b[2]/z,h=b[3]/z;let x=Math.min(Math.max(cx-w/2,b[0]),b[0]+b[2]-w),y=Math.min(Math.max(cy-h/2,b[1]),b[1]+b[3]-h);svg.setAttribute('viewBox',`${x} ${y} ${w} ${h}`)};
  const d=document.createElement('div');d.className='zoom';d.innerHTML='<button aria-label="+">+</button><button aria-label="−">−</button>';
  const[p,m]=d.children;p.onclick=e=>{e.stopPropagation();z=Math.min(z*1.7,12);set()};m.onclick=e=>{e.stopPropagation();z=Math.max(z/1.7,1);set()};
  box.appendChild(d);
}
