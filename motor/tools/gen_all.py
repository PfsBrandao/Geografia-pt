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
  for p in D[theme]:
    if p is not it and p['lat']<-60:x,y=P(p['lon'],p['lat']);s+=R.tri(x,y,9,'#555')
  x,y=P(it['lon'],it['lat']);s+=R.tri(x,y,13,R.RED)
  return s
W2,H2=640,440
try:D['cid']=json.load(open('/home/claude/mapas2/cidades.json'))
except Exception:pass
def polar_feat(kind,it,T):
  # itens da Antártida (ilhas, mares, cordilheiras…): a mesma vista de cima usada nos picos
  from shapely.ops import transform
  from shapely.geometry import box as bx_
  def P(lon,lat):r=(90+lat)*7.2;t=math.radians(lon);return W2/2+r*math.sin(t),H2/2-r*math.cos(t)
  def Pv(x,y,z=None):
    import numpy as np
    r=(90+np.asarray(y))*7.2;t=np.radians(np.asarray(x));return W2/2+r*np.sin(t),H2/2-r*np.cos(t)
  ID=lambda x:x;cut=bx_(-180,-90,180,-38)
  s=f'<rect width="{W2}" height="{H2}" fill="#cfe6f2"/>'
  dn='';dh=''
  for a_,g_ in R.C:
    if not g_.intersects(cut):continue
    gg=transform(Pv,g_.intersection(cut).simplify(.01 if kind=='isl' else .1))
    p=R.svg_path(gg,ID,ID)
    if a_=='ATA':dh+=p
    else:dn+=p
  # costa da Antártida sem a linha da costura em 180°
  ata=unary_union([g_ for a_,g_ in R.C if a_=='ATA']).simplify(.1)
  coast=''
  for p in (ata.geoms if ata.geom_type=='MultiPolygon' else [ata]):
    pts=list(p.exterior.coords);seg=[]
    for (x1,y1),(x2,y2) in zip(pts,pts[1:]):
      if (abs(x1)>179.9 and abs(x2)>179.9) or y1<-89.5 or y2<-89.5:
        if len(seg)>1:coast+='M'+'L'.join('%.1f,%.1f'%P(x,y) for x,y in seg)
        seg=[];continue
      if not seg:seg=[(x1,y1)]
      seg.append((x2,y2))
    if len(seg)>1:coast+='M'+'L'.join('%.1f,%.1f'%P(x,y) for x,y in seg)
  s+=f'<path d="{dn}" fill="#ece6d6" stroke="#b9b09c" stroke-width="1"/><path d="{dh}" fill="#fbf8ef"/><path d="{coast}" fill="none" stroke="#6b6250" stroke-width="1.4"/>'
  TT=T
  if kind in('sea','strait'):TT=T.buffer(0).difference(R.land())
  if kind=='range':TT=T.intersection(R.land())
  if kind=='isl':TT=R.land().intersection(T.buffer(.15))
  if TT.is_empty:TT=T
  if T.bounds[2]-T.bounds[0]>300 and it['n']['pt'].startswith('Oceano'):
    # oceano à volta do continente: anel até aos 60° S
    from shapely.geometry import Point as Pt_
    PT=Pt_(W2/2,H2/2).buffer((90-60)*7.2,128).difference(transform(Pv,R.land().intersection(cut).buffer(0)))
  else:PT=transform(Pv,TT)
  s+=R.target_svg(kind,PT,ID,ID,.3)
  b=PT.bounds
  if max(b[2]-b[0],b[3]-b[1])<80:s+=R.lens_copy(s,b,kind,W2,H2)
  return s
def arctic_feat(kind,it,T):
  # itens muito a norte (mares siberianos, Svalbard, Gronelândia…): vista de cima do Ártico, como na Antártida
  from shapely.ops import transform
  from shapely.geometry import box as bx_
  import numpy as np
  K=7.0
  def P(lon,lat):r=(90-lat)*K;t=math.radians(lon);return W2/2+r*math.sin(t),H2/2+r*math.cos(t)
  def Pv(x,y,z=None):
    r=(90-np.asarray(y))*K;t=np.radians(np.asarray(x));return W2/2+r*np.sin(t),H2/2+r*np.cos(t)
  ID=lambda x:x;cut=bx_(-180,38,180,90)
  host=set(it.get('cs') or []) if kind not in('sea','strait') else set()
  s=f'<rect width="{W2}" height="{H2}" fill="#cfe6f2"/>'
  dn='';dh='';ln=''
  def rings(g):
    for p in (g.geoms if hasattr(g,'geoms') else [g]):
      if p.geom_type!='Polygon':continue
      for ring in [p.exterior]+list(p.interiors):yield list(ring.coords)
  for a_,g_ in R.C:
    if not g_.intersects(cut):continue
    gc=g_.intersection(cut).simplify(.01 if kind=='isl' else .08)
    if gc.is_empty:continue
    p=R.svg_path(transform(Pv,gc),ID,ID)
    if a_ in host:dh+=p
    else:dn+=p
    # fronteiras e costa sem as linhas artificiais (180° e corte a 38°N)
    for pts in rings(gc):
      seg=[]
      for (x1,y1),(x2,y2) in zip(pts,pts[1:]):
        if (abs(x1)>179.9 and abs(x2)>179.9) or (y1<38.05 and y2<38.05):
          if len(seg)>1:ln+='M'+'L'.join('%.1f,%.1f'%P(x,y) for x,y in seg)
          seg=[];continue
        if not seg:seg=[(x1,y1)]
        seg.append((x2,y2))
      if len(seg)>1:ln+='M'+'L'.join('%.1f,%.1f'%P(x,y) for x,y in seg)
  s+=f'<path d="{dn}" fill="#ece6d6"/><path d="{dh}" fill="#fbf8ef"/><path d="{ln}" fill="none" stroke="#a89f8a" stroke-width=".9" stroke-linejoin="round"/>'
  TT=T
  if kind in('sea','strait'):
    try:TT=R.grow_sea(T.buffer(0))
    except Exception:TT=T.buffer(0)
    TT=TT.difference(R.land())
  if kind=='range':TT=T.intersection(R.land())
  if kind=='isl':TT=R.land().intersection(T.buffer(.15))
  if TT.is_empty:TT=T
  PT=transform(Pv,TT.intersection(cut))
  s+=R.target_svg(kind,PT,ID,ID,.3)
  b=PT.bounds
  if max(b[2]-b[0],b[3]-b[1])<80:s+=R.lens_copy(s,b,kind,W2,H2)
  return s
def is_arctic(theme,T):
  return theme not in('lago','dese') and not T.is_empty and (T.bounds[1]>64 or T.centroid.y>71)
# mapas fixos por região: os itens pequenos de uma zona com muitos usam sempre o mesmo enquadramento
REGT={
 'lago':{'Grandes Lagos':(-93,40,-74,50),'Canadá Norte':(-127,49,-89,68),'Lagos africanos':(26,-17,39,4),'Finlândia e Rússia':(20,56.5,41,66),'Alpes':(5,44.3,14.5,48.6),'Ásia Central':(55,36,82,50),'Andes':(-73,-21,-64,-13),'Escandinávia':(8,57,22,66)},
 'ilha':{'Açores':(-32,36.4,-24.4,40.3),'Canárias':(-18.8,27.3,-12.9,29.7),'Cabo Verde':(-25.8,14.4,-22.2,17.5),'Baleares':(0.8,38.4,4.8,40.4),'Caraíbas':(-86,10,-59,24.5),'Egeu':(19,34.4,29.5,41.5),'Filipinas':(115,4,128,21.5),'Indonésia':(94,-11.5,141.5,6.5),'Japão':(127,24,147,46),'Havai':(-161,18.5,-154,22.6),'Galápagos':(-92.2,-1.6,-88.8,0.8),'Ilhas Britânicas':(-11,49.4,2.5,61),'Mediterrâneo ocidental':(7,35.4,16.5,43.6),'Dinamarca':(7.5,54.4,15.8,57.9),'Nova Zelândia':(165,-48,179.5,-33.5),'Ártico canadiano':(-126,60,-58,83.5),'Noruega e Svalbard':(4,58,34,81)},
 'rios':{'Europa':(-10,36,42,61),'Amazónia':(-80,-20,-44,6),'China':(84,18,126,46),'EUA':(-125,25,-66,50),'Índia':(66,7,98,36),'Sibéria':(60,44,142,76),'África Ocidental':(-18,3,16,20),'Austrália':(112,-44,154,-10)},
 'cord':{'Europa':(-10,35,32,56),'Oeste da América do Norte':(-140,28,-100,66),'Ásia Central':(58,24,106,52),'Norte de África':(-12,26,16,38),'Leste da América do Norte':(-90,30,-60,50)},
 'mare':{'Mediterrâneo':(-6,29.5,37,47.5),'Sudeste Asiático':(94,-13,136,23),'Norte da Europa':(-12,50,32,67)},
}
def _lakes():
  out=[]
  for it in D['lago']:
    try:out.append(R.parse(it['p']).buffer(0))
    except Exception:pass
  return out
R.LAKES[:]=_lakes()
# países com muitos itens: mapa fixo com o país inteiro centrado
CFR={'USA':(-126,23.5,-65,50.5),'AUS':(111,-44.5,155,-9.5),'JPN':(127,24,147,46),'CHN':(72,17,136,54.5),'RUS':(25,40,182,78)}
def country_frame(cs,T):
  cs=set(cs or [])
  if len(cs)!=1:return None
  fb=CFR.get(next(iter(cs)))
  if not fb:return None
  c=T.centroid;b=T.bounds
  if not(fb[0]<=c.x<=fb[2] and fb[1]<=c.y<=fb[3]):return None
  if (b[2]-b[0])>.85*(fb[2]-fb[0]) or (b[3]-b[1])>.85*(fb[3]-fb[1]):return None
  return fb
# 41 mapas de base (zonas fixas); cada item vai para a zona mais pequena onde cabe inteiro
ZONES=[('Península Ibérica e Marrocos',(-12,33,6,45)),('Ilhas Britânicas',(-12,49,4,61)),('França, Benelux e Alpes',(-6,42,17,54)),('Europa Central',(5,45,28,56)),
 ('Itália e Balcãs',(6,36,30,48)),('Escandinávia e Báltico',(4,53,33,71)),('Europa de Leste',(22,43,50,60)),('Turquia, Cáucaso e Levante',(25,29,52,45)),
 ('Islândia e Atlântico Norte',(-32,58,4,72)),('Magrebe e Sara ocidental',(-18,18,15,38)),('Líbia, Egito e Sudão',(8,8,40,34)),('África Ocidental',(-18,3,16,20)),
 ('África Central',(8,-12,34,10)),('Corno de África e África Oriental',(28,-12,54,18)),('África Austral e Madagáscar',(10,-36,52,-10)),('Península Arábica',(34,11,62,33)),
 ('Irão e Afeganistão',(44,24,72,42)),('Ásia Central',(46,35,90,55)),('Índia e Himalaias',(66,6,96,36)),('Tibete e Xinjiang',(72,26,105,50)),
 ('China oriental e Coreia',(100,18,130,46)),('Japão',(127,24,147,46)),('Mongólia',(85,38,125,55)),('Indochina',(92,0,112,28)),
 ('Malásia e Indonésia ocidental',(94,-11,120,8)),('Filipinas e Indonésia oriental',(115,-11,142,22)),('Rússia europeia e Urais',(30,50,80,72)),('Sibéria',(75,48,145,78)),
 ('Extremo Oriente Russo',(125,42,182,72)),('Austrália',(111,-44.5,155,-9.5)),('Nova Zelândia',(160,-48,180,-32)),('Alasca e Yukon',(-170,52,-120,72)),
 ('Canadá',(-140,42,-52,72)),('Ártico canadiano e Gronelândia',(-125,62,-10,84)),('Oeste dos EUA',(-126,30,-100,50)),('Leste dos EUA',(-102,24,-66,50)),
 ('México e América Central',(-118,6,-76,33)),('Caraíbas',(-86,9,-59,27)),('Andes do norte e Venezuela',(-82,-18,-58,13)),('Brasil e Amazónia',(-75,-34,-34,6)),
 ('Cone Sul',(-76,-56,-52,-24))]
ZW=[]
for nm_,fb_ in ZONES:
  _X,_Y,w_,_t,_f=R.frame(fb_,1,0);ZW.append((nm_,fb_,w_))
ZX={'Mar de Creta':1.9}
FBX={'Mar de Azov':(14,33,62,62),'Estreito de Torres':(118,-30,168,6),'Estreito de Luzon':(104,8,136,30),'Canal Dniepre-Bug':(12,43,40,61)}
ZFORCE={'Lago Teshekpuk':'Alasca e Yukon','Madeira':'Brasil e Amazónia','Japurá':'Brasil e Amazónia','Xingu':'Brasil e Amazónia','Tapajós':'Brasil e Amazónia','Juruena':'Brasil e Amazónia','Culuene':'Brasil e Amazónia','Negro':'Brasil e Amazónia','Tobol':'Rússia europeia e Urais','Panj':'Ásia Central','Hailar':'Mongólia'}
def zone_cover(E,need=.95):
  # 3.º passo: a zona mais pequena que mostra quase todo o item (≥90% da área ou do comprimento)
  if E is None or E.is_empty:return None
  m=(lambda g:g.length) if E.geom_type in('LineString','MultiLineString') else (lambda g:g.area)
  tot=m(E)
  if tot<=0:return None
  best=None
  for nm_,fb_,w_ in ZW:
    if not w_.intersects(E):continue
    a0,b0,c0,d0=w_.bounds;c=E.envelope.centroid
    if not(a0+(c0-a0)*.2<=c.x<=c0-(c0-a0)*.2 and b0+(d0-b0)*.2<=c.y<=d0-(d0-b0)*.2):continue
    f=m(E.intersection(w_))/tot
    if f>=need:
      ar=w_.area
      if best is None or ar<best[0]:best=(ar,fb_,nm_)
  return best and (best[1],best[2])
def zone_pair(E,m_=.03):
  # rios que não cabem numa só zona: junta duas zonas vizinhas (o enquadramento continua a ser dos 41 mapas)
  b=E.bounds;best=None
  for i in range(len(ZW)):
    for j in range(i+1,len(ZW)):
      wa,wb=ZW[i][2].bounds,ZW[j][2].bounds
      if not box(*wa).intersects(box(*wb)):continue
      u=(min(wa[0],wb[0]),min(wa[1],wb[1]),max(wa[2],wb[2]),max(wa[3],wb[3]))
      mx=(u[2]-u[0])*m_;my=(u[3]-u[1])*m_
      if b[0]>=u[0]+mx and b[2]<=u[2]-mx and b[1]>=u[1]+my and b[3]<=u[3]-my:
        ar=(u[2]-u[0])*(u[3]-u[1])
        if best is None or ar<best[0]:best=(ar,u,ZW[i][0]+' + '+ZW[j][0])
  return best and (best[1],best[2])
def eff_geom(theme,T):
  L=R.land()
  try:
    if theme in('mare','estr'):return T.buffer(0).difference(L)
    if theme=='ilha':return L.intersection(T.buffer(.15))
    if theme=='cord':return T.intersection(L)
  except Exception:pass
  return T
def zone_for(T,loose=True):
  # 1.º com margem; 2.º sem margem; 3.º a zona que tem quase todo o item (≥90% da caixa)
  # (lagos e desertos já aprovados: só o 1.º passo, como foram feitos)
  if T.is_empty:return None
  b=T.bounds;bb=box(*b) if b[2]>b[0] and b[3]>b[1] else box(b[0]-.01,b[1]-.01,b[2]+.01,b[3]+.01)
  for m_ in ((.08,.025) if loose else (.08,)):
    best=None
    for nm_,fb_,w_ in ZW:
      a0,b0,c0,d0=w_.bounds;mx=(c0-a0)*m_;my=(d0-b0)*m_
      if b[0]>=a0+mx and b[2]<=c0-mx and b[1]>=b0+my and b[3]<=d0-my:
        ar=(c0-a0)*(d0-b0)
        if best is None or ar<best[0]:best=(ar,fb_,nm_)
    if best:return best[1],best[2]
  return None
  best=None
  for nm_,fb_,w_ in ZW:
    f=bb.intersection(w_).area/bb.area
    if f>=.9:
      ar=w_.area
      if best is None or ar<best[0]:best=(ar,fb_,nm_)
  return best and (best[1],best[2])
_LU=None
LOC_LEFT={'Canal Rideau'}
def locator(win,avoid=None,top_only=False,left=False):
  # mapa-mundo pequeno com o retângulo da zona visível, no canto com menos terra e longe do alvo
  global _LU
  LW,LH=190,99;LX=lambda x:6+(x+180)/360*LW;LY=lambda y:6+(84-y)/144*LH
  if _LU is None:
    U=unary_union([g.buffer(.05) for g in CG if g.area>.3]).intersection(box(-180,-60,180,84)).simplify(.3)
    U=[g for g in (U.geoms if U.geom_type=='MultiPolygon' else [U]) if g.area>1]
    _LU=''.join(R.svg_path(g,LX,LY) for g in U)
  W_,H_=640,440;bw,bh=LW+12,LH+12;a0,b0,c0,d0=win.bounds
  fx=lambda px:a0+(px/W_)*(c0-a0);fy=lambda py:d0-(py/H_)*(d0-b0)
  L=R.land();best=None;cs=[(0,0),(W_-bw,0)]+([] if top_only else [(0,H_-bh),(W_-bw,H_-bh)])
  if left:cs=[c for c in cs if c[0]==0]
  for k,(x0,y0) in enumerate(cs):
    gg=box(fx(x0),fy(y0+bh),fx(x0+bw),fy(y0))
    sc=L.intersection(gg).area/gg.area+(10 if avoid is not None and not avoid.is_empty and avoid.intersects(gg) else 0)+k*.02
    if best is None or sc<best[0]:best=(sc,x0,y0)
  ox,oy=best[1],best[2]
  a,b_,c,d=max(a0,-180),max(b0,-60),min(c0,180),min(d0,84)
  return (f'<g transform="translate({ox},{oy})"><rect x="2" y="2" width="{LW+8}" height="{LH+8}" rx="7" fill="#e3f1f8" stroke="#222" stroke-width="1.5"/>'
   f'<path d="{_LU}" fill="#e9e2cc" stroke="#222" stroke-width=".6" stroke-linejoin="round"/>'
   f'<rect x="{LX(a):.1f}" y="{LY(d):.1f}" width="{max(LX(c)-LX(a),3):.1f}" height="{max(LY(b_)-LY(d),3):.1f}" fill="#e23b3b" fill-opacity=".25" stroke="#e23b3b" stroke-width="2"/></g>')
# mares e estreitos: forma original do Natural Earth 10m (a dos dados está simplificada e não chega à costa)
def _marine():
  from shapely.geometry import shape as shp
  F=json.load(open(R.NE+'ne_10m_geography_marine_polys.geojson'))['features']
  by={};allg={}
  for f in F:
    p=f['properties']
    for k in ('name_en','name'):
      v=(p.get(k) or '').lower()
      if v:
        allg.setdefault(v,[]).append(f)
        if v not in by:by[v]=f
  out={}
  for t in ('mare','estr'):
    for it in D[t]:
      fs=allg.get(it['n']['en'].lower())
      if fs:
        # juntar todas as partes com o mesmo nome (ex.: Mar de Scotia vinha só num pedaço)
        try:out[it['id']]=unary_union([shp(f['geometry']).buffer(0) for f in fs]).buffer(0)
        except Exception:pass
  # mares que o Natural Earth divide em partes: juntar as partes
  MERGE={'Mediterranean Sea':['Adriatic Sea','Aegean Sea','Alboran Sea','Balearic Sea','Ionian Sea','Ligurian Sea','Tyrrhenian Sea','Sea of Crete'],
         'Baltic Sea':['Gulf of Bothnia','Gulf of Finland','Gulf of Riga'],'Gulf of Mexico':['Bahía de Campeche'],
         'Caribbean Sea':['Gulf of Honduras'],'Hudson Bay':['James Bay']}
  for t in ('mare',):
    for it in D[t]:
      en=it['n']['en']
      if en in MERGE and it['id'] in out:
        parts=[shp(by[n.lower()]['geometry']).buffer(0) for n in MERGE[en] if n.lower() in by]
        out[it['id']]=unary_union([out[it['id']]]+[p.buffer(.05) for p in parts]).buffer(0)
  return out
R.GEOM.update(_marine())
# canais: trajeto (OSM no Panamá e no Grande Canal de Veneza; os outros desenhados à mão, aproximados)
from shapely.geometry import MultiLineString as _MLS
from shapely.ops import linemerge as _lm
CANAL=set()
for _q,_ls in json.load(open('/home/claude/mapas2/canais/canais.json')).items():
  _ls=[l for l in _ls if len(l)>1]
  if _ls:R.GEOM[_q]=_lm(_MLS(_ls));CANAL.add(_q)
# o Natural Earth só tem um pedaço minúsculo do Mar de Scotia: forma aproximada à mão
from shapely.geometry import Polygon as _Pg
from shapely.geometry import box as _bx
# Mar de Ross: o polígono do Natural Earth estende-se até aos 102° W; o Mar de Ross vai de 160° E a 150° W
R.GEOM['sea7']=R.parse(next(x for x in D['mare'] if x['id']=='sea7')['p']).intersection(_bx(155,-86,210.5,-60))
R.GEOM['sea46']=_Pg([(-66,-55),(-60,-54),(-50,-52),(-38,-50.5),(-35,-52),(-50,-60.5),(-57,-61.3),(-63,-61.3),(-64,-57)])
# outros com forma errada no Natural Earth (degenerada): desenhados à mão, aproximados
R.GEOM['str2']=_Pg([(-68.5,-56.0),(-63.5,-54.9),(-56.5,-56),(-55,-61),(-58,-62.3),(-63,-63.2),(-68.5,-62.5),(-70.5,-58.5)])
R.GEOM['str3']=_Pg([(119.8,21.9),(121.0,21.95),(122.3,21.3),(122.4,19.0),(121.5,18.4),(120.4,18.6),(119.8,20.0)])
R.GEOM['str29']=_Pg([(-87.0,21.6),(-86.7,20.9),(-85.0,21.6),(-84.6,22.3),(-85.3,22.4),(-86.6,22.0)])
def region_for(theme,T):
  R_=REGT.get(theme);
  if not R_:return None
  c=T.centroid;b=T.bounds;best=None
  for nm,fb in R_.items():
    if not(fb[0]<=c.x<=fb[2] and fb[1]<=c.y<=fb[3]):continue
    if (b[2]-b[0])>.6*(fb[2]-fb[0]) or (b[3]-b[1])>.6*(fb[3]-fb[1]):continue
    a=(fb[2]-fb[0])*(fb[3]-fb[1])
    if best is None or a<best[0]:best=(a,fb)
  return best and best[1]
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
  cf=country_frame([ALIAS.get(c,c) for c in host] if len(host)==1 else [],pt)
  f=ZO.get(it['n']['pt'],1);small=small or it['n']['pt'] in LENS
  if cf:X,Y,win,tol,fr=R.frame(cf,1,0);small=False
  elif span:X,Y,win,tol,fr=R.frame((c0[0]-.01,c0[1]-.01,c0[0]+.01,c0[1]+.01),1,span*f)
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
# contornos detalhados (geoBoundaries) para países e territórios pequenos
DETAIL={}
def _load_detail():
  from shapely.geometry import shape
  import glob
  for f in glob.glob('/home/claude/mapas2/gb/*.geojson'):
    c=os.path.basename(f)[:3]
    try:
      fs=json.load(open(f))['features']
      DETAIL[c]=unary_union([shape(x['geometry']).buffer(0) for x in fs]).simplify(.0004)
    except Exception as e:print('gb',c,e)
_load_detail()
# Niulakita (Tuvalu) não vem no geoBoundaries
from shapely.geometry import Point as _Pt
if 'TUV' in DETAIL:DETAIL['TUV']=unary_union([DETAIL['TUV'],_Pt(179.475,-10.78).buffer(.012)])
WHOLE={'IDN','PHL','MYS','BHS','ATG','TUV','MHL','ECU'};WHOLE_NOW=[False];CLUSTER_WIDE=[False];CUR_RING=[False]
# círculos nas ilhotas só onde são precisos (Tuvalu e Marshall)
RING_C={'TUV','MHL'}
PICO_PAD={'Yu Shan':1.9,'Monte Paget':1.2}
PICO_WHOLE={'Wolf','Monte Paget'}  # Galápagos com o Equador continental ao lado
# picos já aprovados não mudam: o agrupamento largo (≥1°) só vale para estes e para as cidades
WIDE_PICOS={'Niulakita','Likiep','Monte Alvernia','Monte Obama','Mount Scenery','Wolf','Monte Cleveland','Cumbre Vieja','Hallasan','Monte Paget','Haleakalā','Teide','Yu Shan'}
TERR=['MTQ','GLP','REU','BES','MYT','NCL','ABW','CUW','BLM','PYF','FRO']
def nohole(g_):
  from shapely.geometry import Polygon as _P,MultiPolygon as _MP
  ps=g_.geoms if hasattr(g_,'geoms') else [g_]
  out=[_P(p.exterior) for p in ps if p.geom_type=='Polygon']
  return _MP(out) if len(out)>1 else (out[0] if out else g_)
def outline(codes,pt):
  # (código, forma) para desenhar: território ultramarino se o ponto estiver lá, detalhe se for pequeno, sem buracos
  for t in TERR:
    if t in DETAIL and DETAIL[t].distance(pt)<.05:return [(t,nohole(DETAIL[t]))]
  out=[]
  for a,g_ in R.C:
    if a in codes:
      out.append((a,nohole(DETAIL.get(a,g_) if a in DETAIL else g_)))
  for c in codes:
    if c in DETAIL and not any(a==c for a,_ in out):out.append((c,nohole(DETAIL[c])))
  return out
def cluster_bounds(hg,pt):
  if WHOLE_NOW[0]:
    # país inteiro, sem as ilhotas minúsculas (menos de 0,5% da maior parte)
    _ps=list(hg.geoms) if hg.geom_type=='MultiPolygon' else [hg];_mx=max(p.area for p in _ps)
    b=unary_union([p for p in _ps if p.area>=_mx*.005]).bounds
    return (min(b[0],pt.x),min(b[1],pt.y),max(b[2],pt.x),max(b[3],pt.y))
  # ilhas/partes do país à volta do ponto: junta as partes próximas (encadeadas); as muito longe ficam de fora
  parts=list(hg.geoms) if hg.geom_type=='MultiPolygon' else [hg]
  part=min(parts,key=lambda p:p.distance(pt))
  b0=part.bounds;size=max(b0[2]-b0[0],b0[3]-b0[1])
  thr=min(3.5,max(1.0 if CLUSTER_WIDE[0] else .12,.5*size))
  grp=[part];rest=[p for p in parts if p is not part];grew=True
  while grew:
    grew=False
    for p in rest[:]:
      if any(p.distance(q)<thr for q in grp):grp.append(p);rest.remove(p);grew=True
  ma=part.area
  grp=[p for p in grp if p is part or p.area>ma*.05 or p.distance(part)<.1]
  u=unary_union(grp);b=u.bounds
  return (min(b[0],pt.x),min(b[1],pt.y),max(b[2],pt.x),max(b[3],pt.y))
def mini_world(pt,win,shape_):
  # mapa-mundo pequeno com o ponto, no canto onde tapa menos o país
  LW,LH=170,88;W_,H_=640,440;a0,b0,c0,d0=win.bounds
  fx=lambda px:a0+(px/W_)*(c0-a0);fy=lambda py:d0-(py/H_)*(d0-b0)
  best=None
  for k,(x0,y0) in enumerate([(0,0),(W_-LW-12,0),(0,H_-LH-12),(W_-LW-12,H_-LH-12)]):
    gg=box(fx(x0),fy(y0+LH+12),fx(x0+LW+12),fy(y0))
    sc=shape_.intersection(gg).area+k*1e-9
    if best is None or sc<best[0]:best=(sc,x0,y0)
  global _LU2
  try:_LU2
  except NameError:_LU2=None
  X=lambda x:6+(x+180)/360*LW;Y=lambda y:6+(84-y)/144*LH
  if _LU2 is None:
    U=unary_union([g_.buffer(.05) for g_ in CG if g_.area>.3]).intersection(box(-180,-60,180,84)).simplify(.3)
    U=[g_ for g_ in (U.geoms if U.geom_type=='MultiPolygon' else [U]) if g_.area>1]
    _LU2=''.join(R.svg_path(g_,X,Y) for g_ in U)
  ox,oy=best[1],best[2];py=max(-60,min(84,pt.y))
  return (f'<g transform="translate({ox},{oy})"><rect x="2" y="2" width="{LW+8}" height="{LH+8}" rx="7" fill="#e3f1f8" stroke="#222" stroke-width="1.5"/>'
   f'<path d="{_LU2}" fill="#e9e2cc" stroke="#222" stroke-width=".6" stroke-linejoin="round"/>'
   f'<circle cx="{X(pt.x):.1f}" cy="{Y(py):.1f}" r="5.5" fill="{R.RED}" stroke="#fff" stroke-width="2"/></g>')
def pico_svg2(it,theme='pico'):
  # picos (estilo novo): só o contorno do país do pico (ou dos países, se o pico está na fronteira),
  # o pico a vermelho e os outros picos desse país a preto
  from shapely.geometry import Point
  pt=Point(it['lon'],it['lat'])
  if it['lat']<-60:return polar2(it,theme)
  h=set()
  for c in (it.get('cs') or [])+([it['hpOf']] if it.get('hpOf') else []):
    c=ALIAS.get(c,c);h.add(c);h.update(MERGE.get(c,[]))
  if not any(CG[i].distance(pt)<.6 for i in range(len(CA)) if CA[i] in h):
    h={CA[i] for i in TREE.query(pt) if CG[i].contains(pt)} or h
  geoms=outline(h,pt)
  geoms=[(a,g_) for a,g_ in geoms if g_.distance(pt)<1.5] or geoms
  WHOLE_NOW[0]=(len(geoms)==1 and geoms[0][0] in WHOLE) or it['n']['pt'] in PICO_WHOLE
  CLUSTER_WIDE[0]=it['n']['pt'] in WIDE_PICOS
  CUR_RING[0]=len(geoms)==1 and geoms[0][0] in RING_C
  hg=unary_union([g_ for a,g_ in geoms])
  b=cluster_bounds(hg,pt)
  X,Y,win,tol,fr=R.frame(b,PICO_PAD.get(it['n']['pt'],1.14),.02)
  s=f'<rect width="{W2}" height="{H2}" fill="#f3efe4"/>'
  for a,g_ in geoms:
    _m=max(b[2]-b[0],b[3]-b[1])*.04
    gg=g_.intersection(box(b[0]-_m,b[1]-_m,b[2]+_m,b[3]+_m)).simplify(tol/2)
    if not gg.is_empty:s+=f'<path d="{R.svg_path(gg,X,Y)}" fill="#fffdf7" stroke="#1d1d1d" stroke-width="2" stroke-linejoin="round"/>'
    for _p in (gg.geoms if hasattr(gg,'geoms') else [gg]):
      _b=_p.bounds
      if CUR_RING[0] and not _p.is_empty and max(abs(X(_b[2])-X(_b[0])),abs(Y(_b[1])-Y(_b[3])))<5:
        _c=_p.centroid;s+=f'<circle cx="{X(_c.x):.1f}" cy="{Y(_c.y):.1f}" r="5" fill="none" stroke="#1d1d1d" stroke-width="1.6"/>'
  hs={ALIAS.get(c,c) for c in h}
  others=[p for p in D[theme] if p is not it and ({ALIAS.get(c,c) for c in (p.get('cs') or [])+([p['hpOf']] if p.get('hpOf') else [])}&hs) and win.contains(Point(p['lon'],p['lat'])) and math.hypot(p['lon']-it['lon'],p['lat']-it['lat'])>.03]
  for p in others[:30]:s+=R.tri(X(p['lon']),Y(p['lat']),10,'#1d1d1d')
  s+=R.tri(X(it['lon']),Y(it['lat']),15,R.RED)
  if b[2]-b[0]<14 and b[3]-b[1]<10:s+=mini_world(pt,win,hg)
  return s
def cidade_svg(it):
  # cidades (estilo dos picos): só o contorno do país, todas as cidades desse país a preto e a pedida a vermelho
  from shapely.geometry import Point
  pt=Point(it['lon'],it['lat']);c=ALIAS.get(it['c'],it['c']);h={c}|set(MERGE.get(c,[]))
  geoms=outline(h,pt)
  if not geoms or not any(g_.distance(pt)<.6 for a,g_ in geoms):
    geoms=[(a,nohole(g_)) for a,g_ in R.C if g_.distance(pt)<.05] or geoms
  WHOLE_NOW[0]=len(geoms)==1 and geoms[0][0] in WHOLE
  CLUSTER_WIDE[0]=True
  CUR_RING[0]=len(geoms)==1 and geoms[0][0] in RING_C
  hg=unary_union([g_ for a,g_ in geoms])
  b=cluster_bounds(hg,pt)
  X,Y,win,tol,fr=R.frame(b,1.12,.02)
  s=f'<rect width="{W2}" height="{H2}" fill="#f3efe4"/>'
  for a,g_ in geoms:
    _m=max(b[2]-b[0],b[3]-b[1])*.04
    gg=g_.intersection(box(b[0]-_m,b[1]-_m,b[2]+_m,b[3]+_m)).simplify(tol/2)
    if not gg.is_empty:s+=f'<path d="{R.svg_path(gg,X,Y)}" fill="#fffdf7" stroke="#1d1d1d" stroke-width="2" stroke-linejoin="round"/>'
    for _p in (gg.geoms if hasattr(gg,'geoms') else [gg]):
      _b=_p.bounds
      if CUR_RING[0] and not _p.is_empty and max(abs(X(_b[2])-X(_b[0])),abs(Y(_b[1])-Y(_b[3])))<5:
        _c=_p.centroid;s+=f'<circle cx="{X(_c.x):.1f}" cy="{Y(_c.y):.1f}" r="5" fill="none" stroke="#1d1d1d" stroke-width="1.6"/>'
  for p in D['cid']:
    if p is it or ALIAS.get(p['c'],p['c']) not in h or not win.contains(Point(p['lon'],p['lat'])):continue
    x,y=X(p['lon']),Y(p['lat'])
    s+=f'<circle cx="{x:.1f}" cy="{y:.1f}" r="5" fill="#1d1d1d" stroke="#fff" stroke-width="1.5"/>'
  x,y=X(it['lon']),Y(it['lat'])
  s+=f'<circle cx="{x:.1f}" cy="{y:.1f}" r="9" fill="{R.RED}" stroke="#fff" stroke-width="2.5"/>'
  if b[2]-b[0]<14 and b[3]-b[1]<10:s+=mini_world(pt,win,hg)
  return s
def polar2(it,theme='pico'):
  # Antártida: só o contorno, vista de cima
  def P(lon,lat):r=(90+lat)*7.2;t=math.radians(lon);return W2/2+r*math.sin(t),H2/2-r*math.cos(t)
  ata=unary_union([g_ for a,g_ in R.C if a=='ATA']).simplify(.1)
  coast=''
  for p in (ata.geoms if ata.geom_type=='MultiPolygon' else [ata]):
    pts=list(p.exterior.coords);seg=[]
    for (x1,y1),(x2,y2) in zip(pts,pts[1:]):
      if (abs(x1)>179.9 and abs(x2)>179.9) or y1<-89.5 or y2<-89.5:
        if len(seg)>1:coast+='M'+'L'.join('%.1f,%.1f'%P(x,y) for x,y in seg)
        seg=[];continue
      if not seg:seg=[(x1,y1)]
      seg.append((x2,y2))
    if len(seg)>1:coast+='M'+'L'.join('%.1f,%.1f'%P(x,y) for x,y in seg)
  fill=''.join('M'+'L'.join('%.1f,%.1f'%P(x,y) for x,y in p.exterior.coords)+'Z' for p in (ata.geoms if ata.geom_type=='MultiPolygon' else [ata]))
  s=f'<rect width="{W2}" height="{H2}" fill="#f3efe4"/><path d="{fill}" fill="#fffdf7"/><path d="{coast}" fill="none" stroke="#1d1d1d" stroke-width="2"/>'
  for p in D['pico']:
    if p is not it and p['lat']<-60:s+=R.tri(*P(p['lon'],p['lat']),10,'#1d1d1d')
  s+=R.tri(*P(it['lon'],it['lat']),15,R.RED)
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
      s=pico_svg2(it)
    elif theme=='cid':
      s=cidade_svg(it)
    elif theme=='vulc':
      s=pico_svg2(it,'vulc')
    else:
      kind,pad,ms=CFG[theme];nm=it['n']['pt'];pad=SPECIAL.get(nm,pad)
      if theme=='estr' and it['id'] in CANAL:kind='canal'
      T=R.GEOM.get(it['id']) or R.parse(it['p'],line=(kind=='line'))
      if kind=='line':T=R.extend_mouth(R.join_river(T),rid=it['id'])
      if T.bounds[3]<-55 or (not T.is_empty and T.centroid.y<-62) or is_arctic(theme,T):
        s=(arctic_feat(kind,it,T) if is_arctic(theme,T) else polar_feat(kind,it,T));svg=R.page(s)
        png=cairosvg.svg2png(bytestring=svg.encode(),output_width=OUTW,output_height=OUTH)
        os.makedirs(os.path.dirname(out),exist_ok=True);Image.open(io.BytesIO(png)).convert('RGB').save(out,'WEBP',quality=72);return
      w=T.bounds[2]-T.bounds[0]
      if w>150:pad,ms=1.05,60  # oceanos e coisas enormes: vista larga
      zf=zone_for(T,theme not in ('lago','dese')) if w<=150 else None
      if not zf and theme not in('lago','dese'):
        E_=eff_geom(theme,T);zf=zone_for(E_) or zone_cover(E_)
        # ilhas minúsculas espalhadas ou que cruzam os 180°: ficam com o mapa próprio (com lente)
        if zf and theme=='ilha':
          wz=[w_ for n_,f_,w_ in ZW if n_==zf[1]][0]
          if E_.area<wz.area*.0008 or E_.bounds[2]-E_.bounds[0]>150:zf=None
      if not zf and theme=='rios' and w<=150:zf=zone_pair(T)
      if nm in ZFORCE:zf=next(((fb_,n_) for n_,fb_ in ZONES if n_==ZFORCE[nm]),None)
      fb=zf[0] if zf else None
      if fb and theme=='cord':
        # cordilheira encostada à borda do mapa da zona: usa um mapa próprio centrado nela
        c_=T.centroid;fx_=(c_.x-fb[0])/(fb[2]-fb[0]);fy_=(c_.y-fb[1])/(fb[3]-fb[1])
        if not(.2<fx_<.8 and .2<fy_<.8):fb=None
      if nm in FBX:fb=FBX[nm]
      if nm=='Paraná':
        # foz no Rio da Prata: Brasil + Cone Sul juntos
        wa=[w_ for n_,f_,w_ in ZW if n_=='Brasil e Amazónia'][0].bounds;wb=[w_ for n_,f_,w_ in ZW if n_=='Cone Sul'][0].bounds
        fb=(min(wa[0],wb[0]),min(wa[1],wb[1]),max(wa[2],wb[2]),max(wa[3],wb[3]))
      if not fb and theme=='dese' and nm in DZ and not isinstance(DZ[nm],str):pad,ms=pad*DZ[nm],ms*DZ[nm]
      if not fb and nm in ZX:pad,ms=pad*ZX[nm],ms*ZX[nm]
      s=R.render(kind,it,pad,ms,fb=fb)
      L_=R.LAST
      if w<=150:s+=locator(L_['win'],L_['TT'].buffer(.3) if not L_['TT'].is_empty else None,top_only=L_['small'],left=nm in LOC_LEFT)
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
