# 펫 원본(raw/<id>.png: 4동작이 한 줄 — 앉기, 앉아서 웃기, 걷기A, 걷기B, 왼쪽 아래를 봄)을
# 4칸 도트 줄로 만들어 한 장에 묶음.  python3 proc_pet.py 출력.png '{"cat":32,"hamster":24}'  (숫자=방 속 키 px)
import json,sys,os,numpy as np
from PIL import Image
from scipy import ndimage as nd
T=json.loads(sys.argv[2]); outname=sys.argv[1]
info={};strips={}
for k,th in T.items():
    A=np.array(Image.open(f'raw/{k}.png').convert('RGBA'))
    m=A[:,:,3]>40
    md=nd.binary_dilation(m,iterations=8)
    lab,n=nd.label(md);sz=nd.sum(m,lab,range(1,n+1))
    idx=np.argsort(-sz)[:4]+1
    boxes=[]
    for i in idx:
        ys,xs=np.nonzero((lab==i)&m);boxes.append((xs.min(),ys.min(),xs.max()+1,ys.max()+1))
    boxes.sort(key=lambda b:b[0])
    mw=max(b[2]-b[0] for b in boxes); mh=max(b[3]-b[1] for b in boxes)
    s=th/mh; fw=int(np.ceil(mw*s))+2; fh=th+2
    frames=[]
    for (x0,y0,x1,y1) in boxes:
        cx=(x0+x1)/2; by=y1; W=fw/s; H=fh/s; sx=cx-W/2; sy=by+1/s-H
        f=A.astype(np.float32)/255; f[:,:,:3]*=f[:,:,3:4]
        pim=Image.fromarray((f*255).astype(np.uint8),'RGBA')
        crop=pim.transform((int(round(W)),int(round(H))),Image.AFFINE,(1,0,sx,0,1,sy),resample=Image.BILINEAR)
        sm=np.array(crop.resize((fw,fh),Image.BOX)).astype(np.float32)/255
        a=sm[:,:,3];rgb=np.where(a[...,None]>0.01,sm[:,:,:3]/np.maximum(a[...,None],1e-3),0)
        frames.append(((np.clip(rgb,0,1)*255).astype(np.uint8),a>0.45))
    rgb=np.concatenate([f[0] for f in frames],1); al=np.concatenate([f[1] for f in frames],1)
    q=Image.fromarray(rgb,'RGB').quantize(32,method=Image.MEDIANCUT,dither=Image.NONE).convert('RGB')
    strips[k]=Image.fromarray(np.dstack([np.array(q),(al*255).astype(np.uint8)]),'RGBA')
    info[k]={'w':strips[k].width,'h':strips[k].height}
x=0;H=max(s.height for s in strips.values());TW=sum(s.width+1 for s in strips.values())
at=Image.new('RGBA',(TW,H),(0,0,0,0))
for k,s in strips.items():
    at.paste(s,(x,0));info[k]['x']=x;info[k]['y']=0;x+=s.width+1
at.save(outname);print(at.size,os.path.getsize(outname));print(json.dumps(info))
