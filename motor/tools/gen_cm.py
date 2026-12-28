# mapas de localização dos circuitos (Desporto): país do circuito, vizinhos e ponto vermelho
import json,math,os,sys
from shapely.geometry import shape,Point,box
co=json.load(open('/home/claude/circmap/coords.json'))
G=json.load(open('/home/claude/mundo/ne/ne_10m_admin_0_countries.geojson'))['features']
geo=[shape(f['geometry']) for f in G]
OUTS=['/home/claude/geografia-pt/desporto/img/cm','/home/claude/desporto/img/cm']
def path(g,X,Y):
  polys=[g] if g.geom_type=='Polygon' else [x for x in getattr(g,'geoms',[]) if x.geom_type=='Polygon']
  d=''
  for p in polys:
    for ring in [p.exterior]+list(p.interiors):
      pts=list(ring.coords)
      if len(pts)>=3:d+='M'+'L'.join(f'{X(x):.1f},{Y(y):.1f}' for x,y in pts)+'Z'
  return d
for cid,c in co.items():
  pt=Point(c['lon'],c['lat'])
  hg=next((g for g in geo if g.contains(pt)),None) or min(geo,key=lambda g:g.distance(pt))
  part=hg if hg.geom_type=='Polygon' else (next((p for p in hg.geoms if p.contains(pt)),None) or min(hg.geoms,key=lambda p:p.distance(pt)))
  # países com territórios longe (Países Baixos, França…): só a parte onde fica o circuito, mais as partes próximas
  near=[p for p in ([hg] if hg.geom_type=='Polygon' else hg.geoms) if p.distance(part)<3]
  from shapely.ops import unary_union
  minx,miny,maxx,maxy=unary_union(near).bounds
  if maxx-minx>45 or maxy-miny>35:minx,maxx,miny,maxy=c['lon']-16,c['lon']+16,c['lat']-11,c['lat']+11
  cx,cy=(minx+maxx)/2,(miny+maxy)/2;k=math.cos(math.radians(cy))
  w=max(maxx-minx,3)*1.2;h=max(maxy-miny,2.2)*1.2
  vw,vh=320,240;s=max(w*k/vw,h/vh)
  X=lambda x:(x-cx)*k/s+vw/2;Y=lambda y:vh/2-(y-cy)/s
  hw,hh=vw*s/k/2,vh*s/2;win=box(cx-hw,cy-hh,cx+hw,cy+hh);tol=max(hw,hh)/500
  dn='';dh=''
  for g in geo:
    if not g.intersects(win):continue
    gg=g.intersection(win).simplify(tol)
    if gg.is_empty:continue
    if g is hg:dh=path(gg,X,Y)
    else:dn+=path(gg,X,Y)
  px,py=X(c['lon']),Y(c['lat'])
  svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {vw} {vh}"><rect width="{vw}" height="{vh}" fill="#cfe6f2"/><path d="{dn}" fill="#e4e0d6" stroke="#b9b2a2" stroke-width=".6"/><path d="{dh}" fill="#fbf8ef" stroke="#5c5444" stroke-width="1.4"/><circle cx="{px:.1f}" cy="{py:.1f}" r="11" fill="#e23b3b" fill-opacity=".25"/><circle cx="{px:.1f}" cy="{py:.1f}" r="6" fill="#e23b3b" stroke="#fff" stroke-width="2"/></svg>'
  for O in OUTS:
    os.makedirs(O,exist_ok=True);open(f'{O}/{cid}.svg','w').write(svg)
print('ok',len(co))
