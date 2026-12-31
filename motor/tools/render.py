# Protótipos dos mapas novos do Mundo: contexto, cor por tipo, alvo a vermelho, lupa nos alvos pequenos
import json,math,re
from shapely.geometry import shape,Polygon,MultiPolygon,LineString,MultiLineString,Point,box
from shapely.ops import unary_union
D=json.load(open('items.json'));PK=json.load(open('peaks_proto.json'))
NE='/home/claude/mundo/ne/'
C=[(f['properties'].get('ADM0_A3'),shape(f['geometry'])) for f in json.load(open(NE+'ne_10m_admin_0_countries.geojson'))['features']]
LAND=None
LK=[shape(f['geometry']) for f in json.load(open(NE+'ne_10m_lakes.geojson'))['features'] if (9 if f['properties'].get('scalerank') is None else f['properties']['scalerank'])<=6]
RV=[(f['properties'].get('scalerank') or 9,shape(f['geometry'])) for f in json.load(open(NE+'ne_10m_rivers_lake_centerlines.geojson'))['features']]
def land():
  global LAND
  if LAND is None:LAND=unary_union([g.buffer(0) for _,g in C])
  return LAND
def parse(p,line=False):
  subs=[s for s in re.split(r'(?=M)',p) if s.strip()]
  parts=[]
  for s in subs:
    nums=[float(x) for x in re.findall(r'-?\d+(?:\.\d+)?',s)]
    pts=[(nums[i],-nums[i+1]) for i in range(0,len(nums)-1,2)]
    if line:
      if len(pts)>=2:parts.append(LineString(pts))
    elif len(pts)>=3:parts.append(Polygon(pts).buffer(0))
  if line:return MultiLineString(parts)
  return unary_union(parts)
RED='#e23b3b'
COL={'sea':'#1f6fb2','lake':'#1f6fb2','strait':'#0d9488','canal':'#0d9488','line':'#1f6fb2','desert':'#e0952b','range':'#8b5a2b','isl':'#e23b3b','point':'#e23b3b'}
def svg_path(g,X,Y):
  out=''
  if g.is_empty:return ''
  gs=[g] if g.geom_type in('Polygon','LineString') else list(getattr(g,'geoms',[]))
  for x in gs:
    if x.geom_type=='Polygon':
      for ring in [x.exterior]+list(x.interiors):
        pts=list(ring.coords)
        if len(pts)>=3:out+='M'+'L'.join(f'{X(a):.1f},{Y(b):.1f}' for a,b in pts)+'Z'
    elif x.geom_type=='LineString':
      pts=list(x.coords);out+='M'+'L'.join(f'{X(a):.1f},{Y(b):.1f}' for a,b in pts)
    elif x.geom_type in('MultiPolygon','MultiLineString','GeometryCollection'):out+=svg_path(x,X,Y)
  return out
W,H=640,440
def layers(win,X,Y,host,tol,rivers=True):
  s=f'<rect x="-2000" y="-2000" width="5000" height="5000" fill="#cfe6f2"/>'
  dn='';dh=''
  for a,g in C:
    if not g.intersects(win):continue
    gg=g.intersection(win).simplify(tol)
    if a in host:dh+=svg_path(gg,X,Y)
    else:dn+=svg_path(gg,X,Y)
  s+=f'<path d="{dn}" fill="#ece6d6" stroke="#b9b09c" stroke-width="1"/><path d="{dh}" fill="#fbf8ef" stroke="#6b6250" stroke-width="1.6"/>'
  dl=''.join(svg_path(l.intersection(win).simplify(tol),X,Y) for l in LK if l.intersects(win))
  s+=f'<path d="{dl}" fill="#a8d1e8" stroke="#86b6d3" stroke-width=".6"/>'
  if rivers:
    dr=''.join(svg_path(r.intersection(win).simplify(tol),X,Y) for sr,r in RV if sr<=5 and r.intersects(win))
    s+=f'<path d="{dr}" fill="none" stroke="#86b6d3" stroke-width="1.2"/>'
  return s
def tri(x,y,r,fill,stroke='#fff'):return f'<path d="M{x:.1f},{y-r:.1f}L{x+r*.95:.1f},{y+r*.7:.1f}L{x-r*.95:.1f},{y+r*.7:.1f}Z" fill="{fill}" stroke="{stroke}" stroke-width="1.5"/>'
def frame(bounds,pad=1.6,minspan=6):
  minx,miny,maxx,maxy=bounds;cx,cy=(minx+maxx)/2,(miny+maxy)/2
  k=math.cos(math.radians(max(-70,min(70,cy))))
  w=max((maxx-minx)*pad,minspan);h=max((maxy-miny)*pad,minspan*.7)
  s=max(w*k/W,h/H)
  X=lambda x:(x-cx)*k/s+W/2;Y=lambda y:H/2-(y-cy)/s
  win=box(cx-W*s/k/2,cy-H*s/2,cx+W*s/k/2,cy+H*s/2)
  return X,Y,win,s/k,(cx,cy,k,s)
def target_svg(kind,T,X,Y,tol):
  c=COL.get(kind,RED)
  if kind=='canal':
    # canal: linha grossa com o início e o fim marcados
    d=svg_path(T.simplify(tol),X,Y)
    ends=[]
    for g in (T.geoms if hasattr(T,'geoms') else [T]):
      if g.geom_type=='LineString' and len(g.coords)>1:ends+= [g.coords[0],g.coords[-1]]
    if len(ends)>2:
      import itertools
      ends=list(max(itertools.combinations(ends,2),key=lambda p:(p[0][0]-p[1][0])**2+(p[0][1]-p[1][1])**2))
    dots=''.join(f'<circle cx="{X(x):.1f}" cy="{Y(y):.1f}" r="6" fill="#123" stroke="#fff" stroke-width="2.2"/>' for x,y in ends[:2])
    return f'<path d="{d}" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/><path d="{d}" fill="none" stroke="{c}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'+dots
  if kind=='line':return f'<path d="{svg_path(T.simplify(tol),X,Y)}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/><path d="{svg_path(T.simplify(tol),X,Y)}" fill="none" stroke="{c}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>'
  op={'sea':.75,'strait':.85,'lake':1,'desert':.7,'range':.7}.get(kind,.9)
  if kind=='isl':
    # ilhas: contorno vermelho mais grosso e um ponto nas ilhotas que de outra forma não se veriam
    dots=''
    for g in (T.geoms if hasattr(T,'geoms') else [T]):
      if g.is_empty:continue
      b_=g.bounds
      if max(abs(X(b_[2])-X(b_[0])),abs(Y(b_[3])-Y(b_[1])))<4:
        c_=g.centroid;dots+=f'<circle cx="{X(c_.x):.1f}" cy="{Y(c_.y):.1f}" r="3.2" fill="{c}"/>'
    return f'<path d="{svg_path(T.simplify(tol),X,Y)}" fill="{c}" fill-opacity="{op}" stroke="{c}" stroke-width="2.4" stroke-linejoin="round"/>'+dots
  return f'<path d="{svg_path(T.simplify(tol),X,Y)}" fill="{c}" fill-opacity="{op}" stroke="{c}" stroke-width="1.4"/>'
def lupa(T,kind,host,fr,pt=None):
  # círculo à volta do alvo (maior do que ele, para não o tapar) + lente ampliada no canto
  cx,cy,k,s=fr;X0=lambda x:(x-cx)*k/s+W/2;Y0=lambda y:H/2-(y-cy)/s
  if T is not None and kind!='point' and not T.is_empty:
    b=T.bounds;c=box(*b).centroid if b[2]>b[0] or b[3]>b[1] else T.centroid
    spx=max(abs(X0(b[2])-X0(b[0])),abs(Y0(b[1])-Y0(b[3])),1)
    rr=max(16,math.hypot(X0(b[2])-X0(b[0]),Y0(b[1])-Y0(b[3]))/2+9)
  else:
    c=pt if pt is not None else T.centroid;spx=4;rr=16
  px,py=X0(c.x),Y0(c.y);R=110
  Z=max(2.2,min(45 if kind in('canal','isl') else 9,(R*1.35)/spx))
  s2=s/Z;X=lambda x:(x-c.x)*k/s2;Y=lambda y:-(y-c.y)/s2
  win=box(c.x-R*s2/k*1.2,c.y-R*s2*1.2,c.x+R*s2/k*1.2,c.y+R*s2*1.2)
  inner=layers(win,X,Y,host,s2/k/2,rivers=True)
  if T is not None and kind!='point':inner+=target_svg(kind,T.intersection(win),X,Y,s2/k/2)
  if kind=='point':inner+=f'<circle cx="0" cy="0" r="8" fill="{RED}" stroke="#fff" stroke-width="2"/>'
  lx,ly=W-R-12,H-R-12
  if (px>W/2 and py>H/2) or CUR.get('nm') in LENS_LEFT:lx=R+12
  cc=COL.get(kind,RED);return f'<circle cx="{px:.1f}" cy="{py:.1f}" r="{rr:.1f}" fill="none" stroke="{cc}" stroke-width="3"/><defs><clipPath id="lp"><circle cx="0" cy="0" r="{R}"/></clipPath></defs><g transform="translate({lx},{ly})"><g clip-path="url(#lp)"><rect x="-{R}" y="-{R}" width="{2*R}" height="{2*R}" fill="#cfe6f2"/>{inner}</g><circle cx="0" cy="0" r="{R}" fill="none" stroke="{cc}" stroke-width="4"/></g>'
def lens_copy(content,b,kind,W_,H_):
  # círculo + lente para as vistas polares: cópia ampliada do próprio mapa
  R=100;cc=COL.get(kind,RED)
  cx,cy=(b[0]+b[2])/2,(b[1]+b[3])/2;spx=max(b[2]-b[0],b[3]-b[1],1)
  rr=max(16,math.hypot(b[2]-b[0],b[3]-b[1])/2+9);Z=max(2.2,min(30 if kind=='isl' else 8,(R*1.35)/spx))
  import re as _re
  content=_re.sub(r'stroke-width="([\d.]+)"',lambda m:'stroke-width="%.2f"'%(float(m.group(1))/Z),content)
  content=_re.sub(r' r="([\d.]+)" fill="#e23b3b"',lambda m:' r="%.2f" fill="#e23b3b"'%(float(m.group(1))/Z),content)
  lx,ly=W_-R-12,H_-R-12
  if cx>W_/2 and cy>H_/2:lx=R+12
  return (f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{rr:.1f}" fill="none" stroke="{cc}" stroke-width="3"/>'
   f'<defs><clipPath id="lpp"><circle cx="0" cy="0" r="{R}"/></clipPath></defs><g transform="translate({lx},{ly})"><g clip-path="url(#lpp)"><rect x="-{R}" y="-{R}" width="{2*R}" height="{2*R}" fill="#cfe6f2"/>'
   f'<g transform="scale({Z:.2f}) translate({-cx:.1f},{-cy:.1f})">{content}</g></g><circle cx="0" cy="0" r="{R}" fill="none" stroke="{cc}" stroke-width="4"/></g>')
LAKES=[]  # todas as formas dos lagos (para mostrar os vizinhos na caixa)
def caixa(T,kind,fr):
  # caixa com o lago pedido (azul escuro) e os lagos vizinhos (azul claro); sem círculo
  cx,cy,k,s=fr;X0=lambda x:(x-cx)*k/s+W/2;Y0=lambda y:H/2-(y-cy)/s
  c=T.centroid;px,py=X0(c.x),Y0(c.y)
  B=170;m=14;minx,miny,maxx,maxy=T.bounds;kk=math.cos(math.radians(c.y))
  sc=max((maxx-minx)*kk,(maxy-miny))*2.6/(B-30)
  X=lambda x:(x-c.x)*kk/sc;Y=lambda y:-(y-c.y)/sc
  half=B/2*sc;win=box(c.x-half/kk,c.y-half,c.x+half/kk,c.y+half)
  land_=land().intersection(win)
  nb=''.join(svg_path(g.intersection(win),X,Y) for g in LAKES if g.intersects(win) and not g.equals(T) and g.intersection(win).area<win.area*.9)
  bx,by=(W-B-m,H-B-m) if not(px>W/2 and py>H/2) else (m,H-B-m)
  # círculo à volta do lago no mapa, maior que o lago para não o tapar
  g0=T.bounds;rr=max(14,math.hypot((X0(g0[2])-X0(g0[0])),(Y0(g0[1])-Y0(g0[3])))/2+7)
  ring=f'<circle cx="{(X0(g0[0])+X0(g0[2]))/2:.1f}" cy="{(Y0(g0[1])+Y0(g0[3]))/2:.1f}" r="{rr:.1f}" fill="none" stroke="{COL[kind]}" stroke-width="2.5"/>'
  return ring+f'<g transform="translate({bx},{by})"><defs><clipPath id="cx1"><rect width="{B}" height="{B}" rx="12"/></clipPath></defs><rect width="{B}" height="{B}" rx="12" fill="#cfe6f2"/><g clip-path="url(#cx1)"><g transform="translate({B/2},{B/2})"><path d="{svg_path(land_,X,Y)}" fill="#fbf8ef" stroke="#8a826e" stroke-width=".8"/><path d="{nb}" fill="#a8d1e8"/><path d="{''.join(svg_path(l.intersection(win),X,Y) for l in LK if l.intersects(win))}" fill="#a8d1e8"/><path d="{svg_path(T,X,Y)}" fill="{COL[kind]}"/></g></g><rect width="{B}" height="{B}" rx="12" fill="none" stroke="{COL[kind]}" stroke-width="3"/></g>'
LAKE_RING={'Alberto','Georgian Bay','Athabasca','Syvash','Turkana','Zaysan','Canal Norte','Taimir','Albufeira de Smallwood','Sobradinho'}
LAKE_BOX={'Lago Madre','Represa de Kakhovka'}
def ring(T,kind,fr):
  cx,cy,k,s=fr;X0=lambda x:(x-cx)*k/s+W/2;Y0=lambda y:H/2-(y-cy)/s
  g0=T.bounds;rr=max(14,math.hypot((X0(g0[2])-X0(g0[0])),(Y0(g0[1])-Y0(g0[3])))/2+7)
  return f'<circle cx="{(X0(g0[0])+X0(g0[2]))/2:.1f}" cy="{(Y0(g0[1])+Y0(g0[3]))/2:.1f}" r="{rr:.1f}" fill="none" stroke="{COL[kind]}" stroke-width="2.5"/>'
GEOM={}
try:FOZ=json.load(open('/home/claude/mapas2/foz.json'))
except Exception:FOZ={}
def extend_mouth(T,maxd=3.2,rid=None):
  # foz conhecida (Wikidata, ou à mão): ligar a ponta solta mais perto até à foz
  from shapely.geometry import Point as Pt_,LineString as LS_
  from shapely.ops import linemerge
  f=FOZ.get(rid or CUR.get('id'))
  if f:
    P=Pt_(f);ends=[]
    for g in (T.geoms if hasattr(T,'geoms') else [T]):
      if g.geom_type=='LineString' and len(g.coords)>1:ends+=[g.coords[0],g.coords[-1]]
    if ends:
      e=min(ends,key=lambda e:P.distance(Pt_(e)))
      d=P.distance(Pt_(e))
      if 1e-4<d<5:
        try:return linemerge(unary_union([T,LS_([e,f])]))
        except Exception:return unary_union([T,LS_([e,f])])
      if d<=1e-4:return T
  return extend_coast(T,maxd)
def extend_coast(T,maxd=3.2):
  # os dados param antes da foz (delta, estuário, confluência): prolongar a ponta mais perto do mar até à costa
  from shapely.geometry import Point as Pt_,LineString as LS_
  from shapely.ops import nearest_points,linemerge
  import itertools
  ends=[]
  for g in (T.geoms if hasattr(T,'geoms') else [T]):
    if g.geom_type=='LineString' and len(g.coords)>1:ends+=[g.coords[0],g.coords[-1]]
  if len(ends)<2:return T
  # pontas soltas (que não tocam noutro troço)
  from collections import Counter
  cnt=Counter((round(x,4),round(y,4)) for x,y in ends)
  free=[e for e in ends if cnt[(round(e[0],4),round(e[1],4))]==1] or ends
  best=None
  for e in free:
    P=Pt_(e);zone=P.buffer(maxd+1)
    L=land().intersection(zone)
    if L.is_empty:continue
    sea=zone.difference(L)
    if sea.is_empty:continue
    d=sea.distance(P)
    if best is None or d<best[0]:best=(d,P,sea)
  if not best or best[0]>maxd or best[0]<1e-6:return T
  d,P,sea=best;q=nearest_points(P,sea)[1]
  try:return linemerge(unary_union([T,LS_([P,q])]))
  except Exception:return unary_union([T,LS_([P,q])])
def join_river(T,maxgap=12.0):
  # ligar todos os troços do rio (lagos e albufeiras pelo meio deixavam buracos):
  # junta sempre os dois grupos mais próximos; troços isolados a mais de 4° ficam de fora
  from shapely.geometry import LineString as LS_
  from shapely.ops import linemerge,nearest_points
  ps=[p for p in (T.geoms if hasattr(T,'geoms') else [T]) if not p.is_empty]
  if len(ps)<2:return T
  groups=[[p] for p in ps];U=[unary_union(g) for g in groups]
  while len(groups)>1:
    best=None
    for a in range(len(U)):
      for b in range(a+1,len(U)):
        d=U[a].distance(U[b])
        if best is None or d<best[0]:best=(d,a,b)
    d,a,b=best
    if d>maxgap:break
    if d>1e-9:
      pa,pb=nearest_points(U[a],U[b]);groups[a].append(LS_([pa,pb]))
    groups[a]+=groups[b];U[a]=unary_union(groups[a]);del groups[b];del U[b]
  g=max(U,key=lambda u:u.length)
  try:return linemerge(g)
  except Exception:return g
CUR={}
LENS_LEFT={'Estreito da Flórida'}
RIVER_LENS={'Panj','Lualaba','Hailar'}
def grow_sea(T0):
  # o mar fica com a água que está mais perto dele do que de outro mar (até 2°), para chegar à costa
  import numpy as np, shapely
  bb=T0.bounds;d=max(.15,min(2,.12*max(bb[2]-bb[0],bb[3]-bb[1])))
  st=max(.03,min(.12,max(bb[2]-bb[0],bb[3]-bb[1])/250))
  xs=np.arange(bb[0]-d,bb[2]+d,st);ys=np.arange(bb[1]-d,bb[3]+d,st)
  if len(xs)*len(ys)>400000:return T0
  gx,gy=np.meshgrid(xs+st/2,ys+st/2);pts=shapely.points(gx.ravel(),gy.ravel())
  zone=box(bb[0]-d,bb[1]-d,bb[2]+d,bb[3]+d)
  dT=shapely.distance(T0,pts)
  ok=dT<d
  oth=[m for m in MARINE() if m.intersects(zone) and not m.equals(T0) and m.intersection(T0).area<.5*m.area]
  for m in oth:ok&=dT<=shapely.distance(m,pts)
  Lz=land().intersection(zone.buffer(.1))
  ok&=~shapely.contains_xy(Lz,gx.ravel(),gy.ravel()) if not Lz.is_empty else True
  idx=np.nonzero(ok)[0]
  if not len(idx):return T0
  cells=shapely.box(gx.ravel()[idx]-st/2-1e-4,gy.ravel()[idx]-st/2-1e-4,gx.ravel()[idx]+st/2+1e-4,gy.ravel()[idx]+st/2+1e-4)
  return T0.union(shapely.union_all(cells)).simplify(st*.6).buffer(0)
_MAR=None
def MARINE():
  global _MAR
  if _MAR is None:
    _MAR=[]
    for f in json.load(open(NE+'ne_10m_geography_marine_polys.geojson'))['features']:
      try:_MAR.append(shape(f['geometry']).buffer(0))
      except Exception:pass
  return _MAR
LAST={}
def render(kind,it,pad=1.8,minspan=6,host=None,extra='',fb=None):
  CUR['nm']=it['n']['pt'];CUR['id']=it.get('id')
  if kind=='peak':
    iso=it['iso'];hg=unary_union([g for a,g in C if a==iso]);
    parts=[p for p in (hg.geoms if hg.geom_type=='MultiPolygon' else [hg])];main=max(parts,key=lambda p:p.area)
    near=unary_union([p for p in parts if p.distance(main)<4])
    X,Y,win,tol,fr=frame(near.bounds,1.15,4)
    s=layers(win,X,Y,{iso},tol/2,rivers=False)
    t0=next(p for p in PK[iso] if p['n']==it['t']);pk=[t0]
    for p in PK[iso]:
      if p['n'].startswith('Q') or any(w in p['n'] for w in ('Pillar','Bosse','Gipfel','Pointe','Punta','rocher')):continue
      if all(math.hypot(p['lon']-q['lon'],p['lat']-q['lat'])>.8 for q in pk):pk.append(p)
    pk=pk[:9];t=t0
    for p in pk:
      if p is not t:s+=tri(X(p['lon']),Y(p['lat']),11,'#555')
    s+=tri(X(t['lon']),Y(t['lat']),14,RED)
    return s
  T=GEOM.get(it.get('id')) or parse(it['p'],line=(kind=='line'))
  host={ {'SSD':'SDS','PSE':'PSX','XKS':'KOS'}.get(c,c) for c in (host or it.get('cs') or [])}
  if kind=='line' and host:
    # rios com o mesmo nome noutro continente: fica só a parte nos países do rio
    hu=unary_union([g for a_,g in C if a_ in host]).buffer(1)
    ps=[p for p in (T.geoms if hasattr(T,'geoms') else [T]) if p.intersects(hu)]
    if ps:T=unary_union(ps)
  if kind=='line':T=extend_mouth(join_river(T))
  if kind=='line':
    # destacar só os países por onde o rio passa mesmo
    hh={a_ for a_,g in C if a_ in host and g.intersects(T.buffer(.05))}
    if hh:host=hh
  X,Y,win,tol,fr=frame(fb,1,0) if fb else frame(T.bounds,pad,minspan)
  s=layers(win,X,Y,host,tol/2)
  TT=T
  if kind in('sea','strait'):
    # a forma do Natural Earth nem sempre chega à costa: cresce só junto a terra e depois corta a terra
    T0=grow_sea(T.buffer(0))
    TT=T0.difference(land());host=set()
  if kind in('sea','strait'):s=layers(win,X,Y,host,tol/2)
  if kind in('desert','range'):TT=T.intersection(land())
  if kind=='isl':TT=land().intersection(T.buffer(.15))
  s+=target_svg(kind,TT.intersection(win),X,Y,tol/2)
  # alvo pequeno no ecrã → lupa
  bx=TT.bounds if not TT.is_empty else T.bounds
  # círculo/lente só nos alvos pequenos (menos de ~24 px no mapa)
  small=max((bx[2]-bx[0])/tol,(bx[3]-bx[1])/tol)<(25 if kind in('line','lake','desert') else 80) or CUR.get('nm') in RIVER_LENS
  global LAST;LAST={'small':small,'TT':TT,'win':win,'fr':fr}
  nm_=it['n']['pt']
  if kind=='isl' and not small and not TT.is_empty and TT.area<win.area*.002:
    # arquipélago de ilhas minúsculas espalhadas: o mapa aproxima-se do arquipélago (com o mapa-mundo no canto)
    X,Y,win,tol,fr=frame(TT.bounds,1.3,1.2)
    s=layers(win,X,Y,host,tol/2)+target_svg(kind,TT.intersection(win),X,Y,tol/2)
    LAST.update({'win':win,'fr':fr,'small':False});small=False
  if kind=='lake' and (small or nm_ in LAKE_BOX):s+=caixa(T,kind,fr)
  elif kind=='lake' and nm_ in LAKE_RING:s+=ring(T,kind,fr)
  elif small:s+=lupa(TT,kind,host,fr)
  return s
def page(body):return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">{body}</svg>'
def get(k,name):return next(x for x in D[k] if x['n']['pt']==name)
jobs=[
 ('desertos',[('desert',get('dese',n),4.2,22) for n in ['Deserto de Atacama','Deserto do Namibe','Deserto de Gobi','Deserto do Thar']]),
 ('mares',[('sea',get('mare',n),1.7,8) for n in ['Mar das Laquedivas','Mar Adriático','Mar Báltico','Mar de Mármara']]),
 ('lagos',[('lake',get('lago',n),7,14) for n in ['Vitória','Titicaca','Baikal','Tahoe']]),
 ('ilhas',[('isl',get('ilha','Sicília'),4,8),('isl',get('ilha','Açores'),1.15,3),('isl',get('ilha','Canárias'),1.6,4),('isl',get('ilha','Cabo Verde'),1.4,4)]),
 ('estreitos',[('strait',get('estr',n),2.5,7) for n in ['Estreito de Gibraltar','Bósforo','Estreito de Magalhães','Canal da Mancha']]),
 ('rios',[('line',get('rios','Danúbio'),1.3,6),('line',get('rios','Mississípi'),1.3,6),('line',get('rios','Nilo Azul'),2.6,12),('line',get('rios','Reno'),1.7,7)]),
 ('cordilheiras',[('range',get('cord','Alpes'),1.8,8),('range',get('cord','Alto Atlas'),3.6,14),('range',get('cord','Andes'),1.8,8),('range',get('cord','Montes Urais'),1.8,8)]),
 ('picos',[('peak',{'iso':iso,'t':t},0,0) for iso,t in [('ESP','Mulhacén'),('ITA','Monte Branco'),('JPN','Monte Fuji'),('PRT','Torre')]]),
]
import os
os.makedirs('out',exist_ok=True)
for name,L in (jobs if __name__=='__main__' else []):
  for i,(kind,it,pad,ms) in enumerate(L):
    try:body=render(kind,it,pad,ms)
    except StopIteration:print('falta',name,it);continue
    open(f'out/{name}_{i}.svg','w').write(page(body))
  print(name,'ok')
