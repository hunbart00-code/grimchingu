import sys, json, numpy as np
from PIL import Image
from scipy import ndimage as nd
RAW=sys.argv[1]; OUT=sys.argv[2]; names=sys.argv[3:]
CW,CH=512,680; S=512/48; FW,FH=48,64
def load(n): return np.array(Image.open(f'{RAW}/{n}.png').convert('RGBA')).astype(np.float32)
base=load('base')
def bodymask(A):
    m=A[:,:,3]>128; lab,n=nd.label(m); sz=nd.sum(m,lab,range(1,n+1))
    return nd.binary_fill_holes(np.isin(lab,1+np.nonzero(sz>2000)[0]))
MB=bodymask(base)
def magenta(A):
    r,g,b=A[:,:,0],A[:,:,1],A[:,:,2]
    mx=np.maximum(np.maximum(r,g),b); mn=np.minimum(np.minimum(r,g),b)
    return (A[:,:,3]>128)&(r>110)&(b>110)&(g<0.55*np.minimum(r,b))&(mx-mn>70)
def cells():
    for k in range(8): yield k,(k%4)*CW,(k//4)*CH
def register(A):
    Mo=magenta(A); res=[]
    for k,x0,y0 in cells():
        mb=MB[y0:y0+CH,x0:x0+CW]; best=(-1e18,0,0)
        Mpad=np.pad(Mo,32)[y0:y0+CH+64,x0:x0+CW+64]
        for dy in range(-28,29,2):
            for dx in range(-28,29,2):
                mo=Mpad[32+dy:32+dy+CH,32+dx:32+dx+CW]
                sc=(mo&mb).sum()-3*(mo&~mb).sum()
                if sc>best[0]: best=(sc,dx,dy)
        sc,bx,by=best
        for dy in range(by-2,by+3):
            for dx in range(bx-2,bx+3):
                mo=Mpad[32+dy:32+dy+CH,32+dx:32+dx+CW]
                s2=(mo&mb).sum()-3*(mo&~mb).sum()
                if s2>best[0]: best=(s2,dx,dy)
        res.append((best[1],best[2]))
    return res
def extract(A):
    Mo=magenta(A); al=A[:,:,3]>128
    lum=0.3*A[:,:,0]+0.59*A[:,:,1]+0.11*A[:,:,2]
    cand=al&~Mo; dark=lum<75
    col=cand&~dark
    near=nd.distance_transform_edt(~col)<=20
    keep=col|(cand&dark&near)
    lab,n=nd.label(keep); sz=nd.sum(keep,lab,range(1,n+1))
    keep=np.isin(lab,1+np.nonzero(sz>=160)[0])
    L=A.copy(); L[~keep,3]=0
    return L
def down(A,shifts=None):
    sheet=np.zeros((FH,FW*8,4),np.uint8)
    for k,x0,y0 in cells():
        dx,dy=shifts[k] if shifts else (0,0)
        sx,sy=x0+dx,y0+dy
        # 상자 평균(미리 곱한 알파)
        crop=np.zeros((int(FH*S)+2,int(FW*S)+2,4),np.float32)
        H,W=A.shape[:2]
        ys0,xs0=max(0,sy),max(0,sx); ys1,xs1=min(H,sy+crop.shape[0]),min(W,sx+crop.shape[1])
        crop[ys0-sy:ys1-sy,xs0-sx:xs1-sx]=A[ys0:ys1,xs0:xs1]
        pm=crop.copy(); pm[:,:,:3]*=pm[:,:,3:4]/255
        im=Image.fromarray(np.clip(pm,0,255).astype(np.uint8),'RGBA')
        im=im.resize((FW,FH),Image.BOX,box=(0,0,FW*S,FH*S))
        f=np.array(im).astype(np.float32); a=f[:,:,3]
        rgb=np.where(a[...,None]>0,f[:,:,:3]*255/np.maximum(a[...,None],1),0)
        out=np.dstack([np.clip(rgb,0,255),np.where(a>=128,255,0)]).astype(np.uint8)
        sheet[:,k*FW:(k+1)*FW]=out
    return sheet
def quant(sheet,n=40):
    a=sheet[:,:,3]>0; im=Image.fromarray(sheet[:,:,:3],'RGB').quantize(n,method=Image.MEDIANCUT,dither=Image.NONE).convert('RGB')
    return np.dstack([np.array(im),np.where(a,255,0).astype(np.uint8)])
meta={}
for n in names:
    A=load(n); sh=register(A); L=extract(A)
    s=quant(down(L,sh)); Image.fromarray(s,'RGBA').save(f'{OUT}/{n}.png'); meta[n]=sh
    print(n,sh,flush=True)
json.dump(meta,open(f'{OUT}/shifts_{names[0] if names else "x"}.json','w'))
