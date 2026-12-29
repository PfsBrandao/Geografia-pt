import json, math
M=json.load(open('/home/claude/ptgeo/mun_20.json'))
D=json.load(open('/home/claude/ptgeo/dist_30.json'))
FR={'Continente':(39.6,600/4.2),'Açores':(38.5,600/7.0),'Madeira':(32.75,600/1.0)}
def rings(g):
    rr=g['coordinates'] if g['type']=='Polygon' else [r for p in g['coordinates'] for r in p]
    return [r for r in rr if not (r[0][1]<31.5 and r[0][0]<-14)]
def proj(fr):
    lat0,k=FR[fr]; c=math.cos(math.radians(lat0))
    return lambda lon,lat:(lon*c*k, -lat*k)
def build(feats, frkey):
    out=[]; allx=[];ally=[]
    for f in feats:
        P=proj(frkey(f)); rs=[[P(*pt) for pt in r] for r in rings(f['geometry'])]
        out.append((f,rs))
    return out
# compute frame offsets
mun=build(M['features'], lambda f:f['properties']['r'])
bb={}
for f,rs in mun:
    r=f['properties']['r']
    for ring in rs:
        for x,y in ring:
            b=bb.setdefault(r,[1e9,1e9,-1e9,-1e9]); b[0]=min(b[0],x);b[1]=min(b[1],y);b[2]=max(b[2],x);b[3]=max(b[3],y)
OLD={'Continente':(-1045.8066170875388,-6021.142857142858),'Açores':(-2097.412220597522,-3405.085714285714),'Madeira':(-8711.818511890364,-19862.999999999996)}
EXT={k:list(v) for k,v in bb.items()}
for k in bb:bb[k][0],bb[k][1]=OLD[k]
def path(rs,fr):
    b=bb[fr]; s=''
    for ring in rs:
        pts=[(round(x-b[0],2),round(y-b[1],2)) for x,y in ring]
        # dedupe
        q=[pts[0]]
        for p in pts[1:]:
            if p!=q[-1]: q.append(p)
        if len(q)<3: continue
        s+='M'+'L'.join(f'{x:g} {y:g}' for x,y in q)+'Z'
    return s
def bbox(rs,fr):
    b=bb[fr]; xs=[x-b[0] for r in rs for x,y in r]; ys=[y-b[1] for r in rs for x,y in r]
    return [round(min(xs),1),round(min(ys),1),round(max(xs)-min(xs),1),round(max(ys)-min(ys),1)]
out=[]
for f,rs in mun:
    p=f['properties']; fr=p['r']
    out.append({'id':p['id'],'n':p['n'],'d':p['d'],'r':fr,'i':p['i'],'a':p['a'],'h':p['h'],'nf':p['nf'],'p':path(rs,fr),'b':bbox(rs,fr)})
dist=[]
P=proj('Continente')
for f in D['features']:
    rs=[[P(*pt) for pt in r] for r in rings(f['geometry'])]
    dist.append({'n':f['properties']['d'],'p':path(rs,'Continente'),'b':bbox(rs,'Continente')})
frames={k:[round(EXT[k][0]-bb[k][0],2),round(EXT[k][1]-bb[k][1],2),round(EXT[k][2]-EXT[k][0],1),round(EXT[k][3]-EXT[k][1],1)] for k in bb}
js='const MUN='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\nconst DIST='+json.dumps(dist,ensure_ascii=False,separators=(',',':'))+';\nconst FRAMES='+json.dumps(frames)+';\n'
open('/home/claude/ptgeo/geo.js','w').write(js)
print(len(js), frames)
js+='const PROJ='+json.dumps({k:{'lat0':FR[k][0],'k':FR[k][1],'ox':bb[k][0],'oy':bb[k][1]} for k in FR})+';\n'
open('/home/claude/ptgeo/geo.js','w').write(js)
