import sys,io,math;sys.path.insert(0,'/home/claude/mapas2')
import render as R,cairosvg
from PIL import Image,ImageDraw,ImageFont
REGS=[
 ('Península Ibérica e Marrocos',(-12,33,6,45)),('Ilhas Britânicas',(-12,49,4,61)),('França, Benelux e Alpes',(-6,42,17,54)),('Europa Central',(5,45,28,56)),
 ('Itália e Balcãs',(6,36,30,48)),('Escandinávia e Báltico',(4,53,33,71)),('Europa de Leste',(22,43,50,60)),('Turquia, Cáucaso e Levante',(25,29,52,45)),
 ('Islândia e Atlântico Norte',(-32,58,4,72)),('Magrebe e Sara ocidental',(-18,18,15,38)),('Líbia, Egito e Sudão',(8,8,40,34)),('África Ocidental',(-18,3,16,20)),
 ('África Central',(8,-12,34,10)),('Corno de África e África Oriental',(28,-12,54,18)),('África Austral e Madagáscar',(10,-36,52,-10)),('Península Arábica',(34,11,62,33)),
 ('Irão e Afeganistão',(44,24,72,42)),('Ásia Central',(46,35,90,55)),('Índia e Himalaias',(66,6,96,36)),('Tibete e Xinjiang',(72,26,105,50)),
 ('China oriental e Coreia',(100,18,130,46)),('Japão',(127,24,147,46)),('Mongólia',(85,38,125,55)),('Indochina',(92,0,112,28)),
 ('Malásia e Indonésia ocidental',(94,-11,120,8)),('Filipinas e Indonésia oriental',(115,-11,142,22)),('Rússia europeia e Urais',(30,50,80,72)),('Sibéria',(75,48,145,78)),
 ('Extremo Oriente Russo',(125,42,182,72)),('Austrália',(111,-44.5,155,-9.5)),('Nova Zelândia',(160,-48,180,-32)),('Alasca e Yukon',(-170,52,-120,72)),
 ('Canadá',(-140,42,-52,72)),('Ártico canadiano e Gronelândia',(-125,62,-10,84)),('Oeste dos EUA',(-126,30,-100,50)),('Leste dos EUA',(-102,24,-66,50)),
 ('México e América Central',(-118,6,-76,33)),('Caraíbas',(-86,9,-59,27)),('Andes do norte e Venezuela',(-82,-18,-58,13)),('Brasil e Amazónia',(-75,-34,-34,6)),
 ('Cone Sul',(-76,-56,-52,-24)),
]
def png(svg,w,h):return Image.open(io.BytesIO(cairosvg.svg2png(bytestring=svg.encode(),output_width=w,output_height=h))).convert('RGB')
from shapely.ops import unary_union
from shapely.geometry import box as _box
_U=unary_union([g.buffer(.05) for a,g in R.C if g.area>.3]).intersection(_box(-180,-60,180,84)).simplify(.3)
_U=[g for g in (_U.geoms if _U.geom_type=='MultiPolygon' else [_U]) if g.area>1]
LW,LH=190,99
LX=lambda x:6+(x+180)/360*LW;LY=lambda y:6+(84-y)/144*LH
_WD=''.join(R.svg_path(g,LX,LY) for g in _U)
def best_corner(win,X,Y,avoid=None):
  # canto com menos terra (e sem o alvo) por baixo do mapa-mundo
  W_,H_=640,440;bw,bh=LW+12,LH+12
  inv=lambda px,py:None
  a0,b0,c0,d0=win.bounds
  fx=lambda px:a0+(px/W_)*(c0-a0);fy=lambda py:d0-(py/H_)*(d0-b0)
  L=R.land();best=None
  for k,(x0,y0) in enumerate([(0,0),(W_-bw,0),(0,H_-bh),(W_-bw,H_-bh)]):
    g=_box(fx(x0),fy(y0+bh),fx(x0+bw),fy(y0))
    sc=L.intersection(g).area/g.area+(10 if avoid is not None and avoid.intersects(g) else 0)+k*.02
    if best is None or sc<best[0]:best=(sc,x0,y0)
  return best[1],best[2]
def loc(win,ox=0,oy=0):
  a,b,c,d=win.bounds;a=max(a,-180);c=min(c,180);b=max(b,-60);d=min(d,84)
  return (f'<g transform="translate({ox},{oy})"><rect x="2" y="2" width="{LW+8}" height="{LH+8}" rx="7" fill="#e3f1f8" stroke="#222" stroke-width="1.5"/>'
   f'<path d="{_WD}" fill="#e9e2cc" stroke="#222" stroke-width=".6" stroke-linejoin="round"/>'
   f'<rect x="{LX(a):.1f}" y="{LY(d):.1f}" width="{LX(c)-LX(a):.1f}" height="{LY(b)-LY(d):.1f}" fill="#e23b3b" fill-opacity=".25" stroke="#e23b3b" stroke-width="2"/></g>')
tiles=[]
for nm,fb in REGS:
  X,Y,win,tol,fr=R.frame(fb,1,0)
  ox,oy=best_corner(win,X,Y);tiles.append(png(R.page(R.layers(win,X,Y,set(),tol/2)+loc(win,ox,oy)),480,330))
try:F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',22);F2=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',18)
except Exception:F=F2=ImageFont.load_default()
C=3;W,H=480,330;rows=math.ceil(len(tiles)/C)
sh=Image.new('RGB',(C*W+(C+1)*12,rows*(H+40)+12),'white');d=ImageDraw.Draw(sh)
for k,(t,(nm,_)) in enumerate(zip(tiles,REGS)):
  x=12+(k%C)*(W+12);y=12+(k//C)*(H+40)
  d.text((x,y),f'{k+1}. {nm}',fill='#222',font=F);sh.paste(t,(x,y+30))
sh.save('regioes/grelha4.png')
# mapa geral
WW,HH=1600,820
X=lambda x:(x+180)/360*WW;Y=lambda y:(85-y)/145*HH
from shapely.geometry import box
s=f'<rect width="{WW}" height="{HH}" fill="#cfe6f2"/>'
s+=''.join(f'<path d="{R.svg_path(g.simplify(.2),X,Y)}" fill="#ece6d6" stroke="#b9b09c" stroke-width=".6"/>' for a,g in R.C)
cols=['#e23b3b','#1f6fb2','#2b8a3e','#8b5a2b','#7b2cbf','#e0952b','#0f766e']
for k,(nm,(a,b,c,dd)) in enumerate(REGS):
  c2=min(c,180);col=cols[k%7]
  s+=f'<rect x="{X(a):.0f}" y="{Y(dd):.0f}" width="{X(c2)-X(a):.0f}" height="{Y(b)-Y(dd):.0f}" fill="{col}" fill-opacity=".07" stroke="{col}" stroke-width="3"/>'
  s+=f'<circle cx="{X(a)+20:.0f}" cy="{Y(dd)+20:.0f}" r="16" fill="{col}"/><text x="{X(a)+20:.0f}" y="{Y(dd)+27:.0f}" font-family="DejaVu Sans" font-weight="bold" font-size="19" fill="#fff" text-anchor="middle">{k+1}</text>'
None and png(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {WW} {HH}">{s}</svg>',WW,HH).save('regioes/mundo2.png')
