# 가구 원본(out/<id>.png, 1024x1024)을 방 크기 도트로 줄여 한 장으로 묶음
# python3 proc_furn.py 출력.png id1 id2 ...   (meta.json: 밑그림 만들 때 쓴 k,fx,fy,a,b)
import json,math,sys,os,numpy as np
from PIL import Image
M=json.load(open('meta.json'))
names=sys.argv[2:]; outname=sys.argv[1]
info={};sprites={}
for k in names:
    im=Image.open(f'out/{k}.png').convert('RGBA');A=np.array(im)
    m=M[k];kk=m['k'];fx=m['fx'];fy=m['fy']
    al=A[:,:,3]>20;ys,xs=np.nonzero(al)
    bx0,by0,bx1,by1=xs.min(),ys.min(),xs.max()+1,ys.max()+1
    ax=math.ceil((fx-bx0)/kk)+1; ay=math.ceil((fy-by0)/kk)+1
    W=ax+math.ceil((bx1-fx)/kk)+1; H=ay+max(1,math.ceil((by1-fy)/kk))+1
    x0=fx-ax*kk; y0=fy-ay*kk
    f=A.astype(np.float32)/255; f[:,:,:3]*=f[:,:,3:4]
    pim=Image.fromarray((f*255).astype(np.uint8),'RGBA')
    crop=pim.transform((round(W*kk),round(H*kk)),Image.AFFINE,(1,0,x0,0,1,y0),resample=Image.BILINEAR)
    sm=np.array(crop.resize((W,H),Image.BOX)).astype(np.float32)/255
    a=sm[:,:,3]; rgb=np.where(a[...,None]>0.01, sm[:,:,:3]/np.maximum(a[...,None],1e-3),0)
    mask=a>0.45
    rgbi=(np.clip(rgb,0,1)*255).astype(np.uint8)
    q=Image.fromarray(rgbi,'RGB').quantize(40,method=Image.MEDIANCUT,dither=Image.NONE).convert('RGB')
    R=np.dstack([np.array(q),(mask*255).astype(np.uint8)])
    sprites[k]=Image.fromarray(R,'RGBA');info[k]={'w':W,'h':H,'ax':ax,'ay':ay,'a':m['a'],'b':m['b']}
x=0;h=max(s.height for s in sprites.values());tw=sum(s.width+1 for s in sprites.values())
at=Image.new('RGBA',(tw,h),(0,0,0,0))
for k,s in sprites.items():
    at.paste(s,(x,0));info[k]['x']=x;info[k]['y']=0;x+=s.width+1
at.save(outname)
print(at.size,os.path.getsize(outname));print(json.dumps(info))
