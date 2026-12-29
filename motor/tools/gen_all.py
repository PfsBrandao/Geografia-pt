# Gera os mapas novos de todos os itens dos temas geográficos do Mundo (para revisão um a um)
import json,math,os,sys,io
from multiprocessing import Pool
import render as R
from shapely.strtree import STRtree
from shapely.ops import unary_union
from shapely.geometry import box
import cairosvg
from PIL import Image
D=R.D
CG=[g for _,g in R.C];CA=[a for a,_ in R.C];TREE=STRtree(CG)
def layers(win,X,Y,host,tol,rivers=True):
  s='<rect x="-2000" y="-2000" width="5000" height="5000" fill="#cfe6f2"/>';dn='';dh=''
  for i in TREE.query(win):
    g=CG[i];a=CA[i]
    if not g.intersects(win):continue
    gg=g.intersection(win).simplify(tol)
    if a in host:dh+=R.svg_path(gg,X,Y)
    else:dn+=R.svg_path(gg,X,Y)
  s+=f'<path d="{dn}" fill="#ece6d6" stroke="#b9b09c" stroke-width="1"/><path d="{dh}" fill="#fbf8ef" stroke="#6b6250" stroke-width="1.6"/>'
  dl=''.join(R.svg_path(l.intersection(win).simplify(tol),X,Y) for l in R.LK if l.intersects(win))
  s+=f'<path d="{dl}" fill="#a8d1e8" stroke="#86b6d3" stroke-width=".6"/>'
  if rivers:
    dr=''.join(R.svg_path(r.intersection(win).simplify(tol),X,Y) for sr,r in R.RV if sr<=5 and r.intersects(win))
    s+=f'<path d="{dr}" fill="none" stroke="#86b6d3" stroke-width="1.2"/>'
  return s
R.layers=layers
CFG={'dese':('desert',4.2,22),'mare':('sea',1.7,8),'lago':('lake',12,22),'ilha':('isl',2.2,5),'estr':('strait',2.5,7),'rios':('line',1.6,9),'cord':('range',2.2,10)}
SPECIAL={'Nilo Azul':4.2}
def pico_item(p):
  iso=p.get('hpOf') or (p['cs'][0] if p.get('cs') else None)
  return iso
ALIAS={'SSD':'SDS','PSE':'PSX','XKS':'KOS'};MERGE={'SOM':['SOL'],'CYP':['CYN'],'SRB':['KOS']}
def hostset(it,pt):
  h=set()
  for c in ([it['hpOf']] if it.get('hpOf') else (it.get('cs') or [])):
    c=ALIAS.get(c,c);h.add(c);h.update(MERGE.get(c,[]))
  if not any(CG[i].distance(pt)<1 for i in range(len(CA)) if CA[i] in h):
    h.update(CA[i] for i in TREE.query(pt) if CG[i].contains(pt))
  if not h:
    near=min(TREE.query(pt.buffer(1)) or [0],key=lambda i:CG[i].distance(pt));h.add(CA[near])
  return h
def polar(it):
  # Antártida vista de cima (projeção azimutal centrada no polo sul)
  ata=unary_union([g for a,g in R.C if a=='ATA'])
  def P(lon,lat):r=(90+lat)*7.2;t=math.radians(lon);return W2/2+r*math.sin(t),H2/2-r*math.cos(t)
  def path(g):
    out=''
    for p in (g.geoms if g.geom_type=='MultiPolygon' else [g]):
      pts=list(p.exterior.simplify(.15).coords)
      if len(pts)>2:out+='M'+'L'.join('%.1f,%.1f'%P(x,y) for x,y in pts)+'Z'
    return out
  s=f'<rect width="{W2}" height="{H2}" fill="#cfe6f2"/><path d="{path(ata)}" fill="#fbf8ef" stroke="#6b6250" stroke-width="1.4"/>'
  for p in D['pico']:
    if p is not it and p['lat']<-60:x,y=P(p['lon'],p['lat']);s+=R.tri(x,y,9,'#555')
  x,y=P(it['lon'],it['lat']);s+=R.tri(x,y,13,R.RED)
  return s
W2,H2=640,440
# desertos: zoom out pedido na revisão (Z=fator) ou mapa fixo da região (sempre igual)
REG={'aus':(112,-44,154,-10),'sah':(-18,14,26,38),'irn':(40.5,22.5,66.5,42),'afg':(56.5,27,78.5,41),'chn':(73,18,125,50)}
Z1,Z2=1.7,2.5
DZ={'Caatinga':Z1,'Deserto do Thar':Z1,'Deserto da Núbia':Z1,'Deserto de Atacama':Z1,'Deserto de Chalbi':Z1,'Deserto de Nefud':Z2,
 'Deserto do Grande Lago Salgado':3.2,'Big Bend Country':Z2,
 'Grande Deserto Arenoso':'aus','Grande Deserto de Vitória':'aus','Deserto de Gibson':'aus','Deserto de Simpson':'aus','Deserto de Strzelecki':'aus','Deserto de Tanami':'aus',
 'Tassili oua-n-Ahaggar':'sah','‘Erg Chech':'sah','Grande Erg Oriental':'sah',"Tassili n'Ajjer":'sah','Grand Erg Ocidental':'sah','Deserto de Murzuq':'sah','Planalto de Tinrhert':'sah','Trarza':'sah','‘Erg Iguidi':'sah','Akchâr':'sah',
 'Dasht-e Lut':'irn','Dasht-e Margoh':'afg','Dasht-e Kavir':'irn','Deserto de Registan':'afg',
 'Taklamakan':'chn','Deserto de Mu Us':'chn'}
# ajustes pedidos na revisão (só estes picos)
ZO={'Thabana Ntlenyana':1.8,'Kinyeti':1.7,'Maciço de Mulanje':1.8,'Cerro El Pital':1.8,'Monte Nyangani':1.8,'Monte Tenakourou':1.8,'Cerro Catedral':1.8,'Villingili':1.5,'Niulakita':1.6}
LENS={'Villingili'}
_WL=None
def world_loc(pt):
  # mapa-mundo pequeno no canto, com o ponto a vermelho (ilhas isoladas)
  global _WL
  if _WL is None:
    X=lambda x:8+(x+180)/360*216;Y=lambda y:8+(84-y)/150*108
    U=unary_union([g.buffer(.05) for g in CG if g.area>.3]).intersection(box(-180,-64,180,84)).simplify(.3)
    U=[g for g in (U.geoms if U.geom_type=='MultiPolygon' else [U]) if g.area>1]
    d=''.join(R.svg_path(g,X,Y) for g in U)
    _WL=(d,X,Y)
  d,X,Y=_WL
  return f'<g><rect x="4" y="4" width="224" height="116" rx="8" fill="#e3f1f8" stroke="#222" stroke-width="1.6"/><path d="{d}" fill="#e9e2cc" stroke="#222" stroke-width=".7" stroke-linejoin="round"/><circle cx="{X(pt.x):.1f}" cy="{Y(pt.y):.1f}" r="6" fill="{R.RED}" stroke="#fff" stroke-width="2"/></g>'
def pico_svg(it):
  from shapely.geometry import Point
  pt=Point(it['lon'],it['lat'])
  if it['lat']<-60:return polar(it)
  host=hostset(it,pt)
  hg=unary_union([g for a,g in R.C if a in host])
  parts=list(hg.geoms) if hg.geom_type=='MultiPolygon' else [hg]
  part=min(parts,key=lambda p:p.distance(pt))
  near=unary_union([p for p in parts if p.distance(part)<2])
  b=near.bounds;size=max(b[2]-b[0],b[3]-b[1])
  small=size<2.2
  # zoom out conforme o tamanho; centrado no país (na parte onde fica o pico)
  pbx=part.bounds;c0=((pbx[0]+pbx[2])/2,(pbx[1]+pbx[3])/2)
  span=34 if size<.6 else 24 if size<2.2 else 16 if size<6 else None
  f=ZO.get(it['n']['pt'],1);small=small or it['n']['pt'] in LENS
  if span:X,Y,win,tol,fr=R.frame((c0[0]-.01,c0[1]-.01,c0[0]+.01,c0[1]+.01),1,span*f)
  else:X,Y,win,tol,fr=R.frame(b,1.6*f,8*f)
  s=layers(win,X,Y,host,tol/2,rivers=False)
  others=[p for p in D['pico'] if p is not it and (set(ALIAS.get(c,c) for c in (p.get('cs') or []))&host) and win.contains(Point(p['lon'],p['lat'])) and math.hypot(p['lon']-it['lon'],p['lat']-it['lat'])>.05]
  for p in others[:10]:s+=R.tri(X(p['lon']),Y(p['lat']),11,'#555')
  s+=R.tri(X(it['lon']),Y(it['lat']),14,R.RED)
  try:
    other=sum(CG[i].intersection(win).area for i in TREE.query(win) if CA[i] not in host)
    if other<win.area*.04:s+=world_loc(pt)
  except Exception:pass
  if small:
    # lente com o país (ou a ilha) em grande e o pico
    px,py=X(pt.x),Y(pt.y);Rr=112
    pb=part.bounds if max(b[2]-b[0],b[3]-b[1])>4*max(part.bounds[2]-part.bounds[0],part.bounds[3]-part.bounds[1],.05) else b
    # a lente inclui sempre a ilha e o pico
    pb=(min(pb[0],pt.x),min(pb[1],pt.y),max(pb[2],pt.x),max(pb[3],pt.y))
    cx,cy=(pb[0]+pb[2])/2,(pb[1]+pb[3])/2;k=math.cos(math.radians(cy));sp=max((pb[2]-pb[0])*k,(pb[3]-pb[1]),.06)*1.6
    s2=sp/(2*Rr*.8);X2=lambda x:(x-cx)*k/s2;Y2=lambda y:-(y-cy)/s2
    w2=box(cx-Rr*s2/k*1.3,cy-Rr*s2*1.3,cx+Rr*s2/k*1.3,cy+Rr*s2*1.3)
    inner=layers(w2,X2,Y2,host,s2/k/3,rivers=False)+R.tri(X2(pt.x),Y2(pt.y),12,R.RED)
    lx,ly=(W2-Rr-12,H2-Rr-12) if not(px>W2/2 and py>H2/2) else (Rr+12,H2-Rr-12)
    s+=f'<circle cx="{px:.1f}" cy="{py:.1f}" r="16" fill="none" stroke="{R.RED}" stroke-width="3"/><defs><clipPath id="lp2"><circle cx="0" cy="0" r="{Rr}"/></clipPath></defs><g transform="translate({lx},{ly})"><g clip-path="url(#lp2)">{inner}</g><circle cx="0" cy="0" r="{Rr}" fill="none" stroke="{R.RED}" stroke-width="4"/></g>'
  return s
def point_map(theme,it,out):
  # itens só com coordenadas (canais, picos sem país conhecido) ou com forma estragada: mapa à volta do ponto
  from shapely.geometry import Point
  pt=Point(it['lon'],it['lat']);host={CA[i] for i in TREE.query(pt) if CG[i].contains(pt)}
  ms={'pico':8,'estr':8}.get(theme,8)
  X,Y,win,tol,fr=R.frame((it['lon']-.5,it['lat']-.5,it['lon']+.5,it['lat']+.5),1,ms)
  s=layers(win,X,Y,host,tol/2)
  if theme=='pico':s+=R.tri(X(it['lon']),Y(it['lat']),14,R.RED)
  else:s+=R.lupa(None,'point',host,fr,pt)
  svg=R.page(s);png=cairosvg.svg2png(bytestring=svg.encode(),output_width=480,output_height=330)
  os.makedirs(os.path.dirname(out),exist_ok=True);Image.open(io.BytesIO(png)).convert('RGB').save(out,'WEBP',quality=72)
OUTW,OUTH,OUTDIR,BYID=480,330,'out_all',False
def one(job):
  theme,i=job;it=D[theme][i];out=f"{OUTDIR}/{theme}/{it['id'] if BYID else '%03d'%i}.webp"
  if os.path.exists(out):return
  try:
    if theme=='pico':
      s=pico_svg(it)
    else:
      kind,pad,ms=CFG[theme];nm=it['n']['pt'];pad=SPECIAL.get(nm,pad)
      T=R.parse(it['p'],line=(kind=='line'))
      w=T.bounds[2]-T.bounds[0]
      if w>150:pad,ms=1.05,60  # oceanos e coisas enormes: vista larga
      fb=None
      if theme=='dese' and nm in DZ:
        z=DZ[nm]
        if isinstance(z,str):fb=REG[z]
        else:pad,ms=pad*z,ms*z
      s=R.render(kind,it,pad,ms,fb=fb)
    svg=R.page(s)
    png=cairosvg.svg2png(bytestring=svg.encode(),output_width=OUTW,output_height=OUTH)
    os.makedirs(os.path.dirname(out),exist_ok=True)
    Image.open(io.BytesIO(png)).convert('RGB').save(out,'WEBP',quality=72)
  except Exception as e:
    try:point_map(theme,it,out)
    except Exception as e2:print('ERRO',theme,i,it['n']['pt'],e,e2,flush=True)
if __name__=='__main__':
  themes=sys.argv[1:] or ['lago','dese','rios','estr','cord','ilha','mare','pico']
  jobs=[(t,i) for t in themes for i in range(len(D[t]))]
  with Pool(2) as P:
    for n,_ in enumerate(P.imap_unordered(one,jobs,chunksize=4)):
      if n%100==0:print(n,len(jobs),flush=True)
  print('fim')
