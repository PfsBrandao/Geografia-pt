# ponto de interesse de cada mapa em imagem (para o zoom da app): fração x,y do alvo no mapa principal
import numpy as np,json,os,math
from PIL import Image
from scipy import ndimage
B='/home/claude/geografia-pt/mundo/img/map'
COL={'dese':(0xe0,0x95,0x2b),'lago':(0x1f,0x6f,0xb2),'mare':(0x1f,0x6f,0xb2),'rios':(0x1f,0x6f,0xb2),'estr':(0x0d,0x94,0x88),'pico':(0xe2,0x3b,0x3b)}
out={}
for th,c in COL.items():
  for f in sorted(os.listdir(f'{B}/{th}')):
    a=np.asarray(Image.open(f'{B}/{th}/{f}').convert('RGB')).astype(int);H,W,_=a.shape
    d=np.abs(a-np.array(c)).sum(2);m=d<70
    # lentes e caixas ampliadas (círculo/quadrado grande encostado a um canto de baixo): ignorar tudo lá dentro
    lab,n=ndimage.label(m)
    for sl in ndimage.find_objects(lab):
      if sl is None:continue
      y0,y1,x0,x1=sl[0].start,sl[0].stop,sl[1].start,sl[1].stop
      if (x1-x0)>.18*W and (y1-y0)>.25*H and y1>H*.9 and (x0<W*.06 or x1>W*.94):
        if th=='lago':m[y0:y1+2,max(0,x0-2):x1+2]=False;continue
        R=(x1-x0)/2;cx=(x0+x1)/2;cy=y1-R;yy,xx=np.ogrid[:H,:W]
        m&=((xx-cx)**2+(yy-cy)**2)>(R+6)**2
        m[max(0,int(cy-R)-4):y1+3,max(0,x0-3):x1+3]&=~((np.abs(np.arange(max(0,x0-3),min(W,x1+3))-cx)<=R+6)[None,:]&(np.abs(np.arange(max(0,int(cy-R)-4),min(H,y1+3))-cy)<=R+6)[:,None]&False)
    lab,n=ndimage.label(m)
    if not n:out[f'{th}/{f[:-5]}']=[.5,.5];continue
    sz=ndimage.sum(m,lab,range(1,n+1))
    if th=='pico':keep=lab==(int(np.argmax(sz))+1)
    else:keep=np.isin(lab,[i+1 for i,s in enumerate(sz) if s>=max(6,sz.max()*.02)])
    ys,xs=np.nonzero(keep);out[f'{th}/{f[:-5]}']=[round(xs.mean()/W,3),round(ys.mean()/H,3)]
json.dump(out,open('/home/claude/mapas2/focos.json','w'),separators=(',',':'))
print(len(out))
