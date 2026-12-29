import json,re,math
from shapely.geometry import shape,MultiPolygon,Polygon,box
from shapely.ops import unary_union
P='/home/claude/engine/apps/mundo/game_a.js'
s=open(P).read()
m=re.search(r'const ZG=(\{.*?\});\n',s,re.S);ZG=json.loads(m.group(1))
T=json.load(open('/tmp/terr.json'))
ISO=dict(zip([t['id'] for t in T],"HKG PRI MAC NCL PYF GUM CUW JEY VIR ABW IMN CYM BMU GGY MNP GRL ASM FRO SXM TCA MAF GIB VGB ALA COK AIA WLF BLM SPM MSR SHN FLK IOT NFK NIU PCN SGS".split()))
SKIP={'HKG','MAC','ALA','GRL','NCL','SGS'}
NE={f['properties']['ADM0_A3']:f for f in json.load(open('/home/claude/mundo/ne/ne_10m_admin_0_countries.geojson'))['features']}
import os
def geom(iso):
  if os.path.exists(f'gbt/gadm_{iso}.json'): return unary_union([shape(f['geometry']) for f in json.load(open(f'gbt/gadm_{iso}.json'))['features']]),'gadm'
  try: return unary_union([shape(f['geometry']) for f in json.load(open(f'gbt/{iso}.geojson'))['features']]),'gb'
  except FileNotFoundError: return shape(NE[iso]['geometry']),'ne'
def polys(g): return list(g.geoms) if isinstance(g,MultiPolygon) else [g]
def kOf(lat): return math.cos(math.radians(lat))
def path(g,tol,mn):
  out=[]
  for p in polys(g):
    if p.area<mn: continue
    q=p.exterior.simplify(tol)
    c=list(q.coords)[:-1]
    if len(c)<3: continue
    out.append('M'+'L'.join(f"{round(x,4):g} {round(-y,4):g}" for x,y in c)+'Z')
  return ''.join(out)
rep={}
for t in T:
  iso=ISO[t['id']]
  if iso in SKIP: continue
  g,src=geom(iso);g=g.buffer(0)
  ps=polys(g);main=max(ps,key=lambda p:p.area);mb=main.bounds;md=max(mb[2]-mb[0],mb[3]-mb[1])
  z=ZG.get(t['id'])
  if z:
    x,y,w,h=z['v'];V=box(x,-(y+h),x+w,-y)
  else:
    b=g.bounds
    B=b if max(b[2]-b[0],b[3]-b[1])<5*md else mb
    cx,cy=(B[0]+B[2])/2,(B[1]+B[3])/2;k=kOf(cy)
    hh=max((B[3]-B[1])*1.7,(B[2]-B[0])*k*1.7/1.15,.06);ww=hh*1.15/k
    V=box(cx-ww/2,cy-hh/2,cx+ww/2,cy+hh/2);z={'v':[round(cx-ww/2,4),round(-(cy+hh/2),4),round(ww,4),round(hh,4)],'f':[]}
  w=V.bounds[2]-V.bounds[0];tol=w/700
  gi=g.intersection(V.buffer(w*.05))
  p=path(gi,tol,(w/400)**2)
  old=[f for f in z['f'] if f[0]==0]
  OTH={'SXM':'MAF','MAF':'SXM'}
  if iso in OTH: old=[[0,path(geom(OTH[iso])[0].buffer(0).intersection(V.buffer(w*.05)),tol,(w/400)**2)]]
  ZG[t['id']]={**{k:v for k,v in z.items() if k!='f'},'f':old+[[1,p]]}
  rep[t['n']]=(src,p.count('L'))
s=s[:m.start(1)]+json.dumps(ZG,ensure_ascii=False,separators=(',',':'))+s[m.end(1):]
open(P,'w').write(s);print(rep)
