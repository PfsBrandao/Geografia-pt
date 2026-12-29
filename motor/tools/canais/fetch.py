import json,subprocess,time,os
D=json.load(open('/home/claude/mapas2/items.json'))
out=json.load(open('canais/canais.json')) if os.path.exists('canais/canais.json') else {}
for x in D['estr']:
  if x.get('p') or x['id'] in out:continue
  q=x['id']
  qry=f'[out:json][timeout:90];(way["wikidata"="{q}"];relation["wikidata"="{q}"];);(._;way(r););out geom;'
  for srv in ['https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter']:
    r=subprocess.run(['curl','-s','-m','120','-A','GeoQuizBot/1.0','--data-urlencode','data='+qry,srv],capture_output=True,text=True)
    try:d=json.loads(r.stdout);break
    except Exception:d=None;time.sleep(5)
  def els(d):return [e for e in (d or {}).get('elements',[]) if e['type']=='way' and e.get('geometry')]
  E=els(d)
  if not E:
    en=x['n']['en'];b=f"({x['lat']-4},{x['lon']-6},{x['lat']+4},{x['lon']+6})"
    for qq in [f'way["waterway"="canal"]["name:en"="{en}"]{b};',f'way["waterway"="canal"]["name"~"{en.split()[0] if en.split()[0] not in ("Canal","The") else en.split()[1]}",i]{b};']:
      qry='[out:json][timeout:90];'+qq+'out geom;'
      r=subprocess.run(['curl','-s','-m','120','-A','GeoQuizBot/1.0','--data-urlencode','data='+qry,'https://overpass-api.de/api/interpreter'],capture_output=True,text=True)
      try:E=els(json.loads(r.stdout))
      except Exception:E=[]
      if E:break
  lines=[]
  for e in E:
    if e['type']=='way' and e.get('geometry'):lines.append([(round(p['lon'],4),round(p['lat'],4)) for p in e['geometry']])
  out[q]=lines if lines else out.get(q,[]);print(x['n']['pt'],len(lines),flush=True)
  json.dump(out,open('canais/canais.json','w'));time.sleep(2)
