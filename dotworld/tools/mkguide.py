# 가구 밑그림(회색 등각 상자) 만들기: python3 mkguide.py '{"sofa2":{"a":70,"b":30,"h":30,"top":34}}'
# a=왼쪽 앞면 길이, b=오른쪽 앞면 길이, h=상자 높이, top=그림 전체 높이(트리처럼 위로 솟으면 h보다 큼). 단위는 방 px.
# 결과: g_<id>.png(1024x1024) 와 meta.json(k,fx,fy,a,b,h,top) — proc_furn.py 가 같은 meta.json 을 씀
import json,sys,os
from PIL import Image,ImageDraw
D=json.loads(sys.argv[1])
M=json.load(open('meta.json')) if os.path.exists('meta.json') else {}
for k,d in D.items():
    a,b,h,top=d['a'],d['b'],d['h'],d.get('top',d['h'])
    kk=min(760/(a+b),700/((a+b)/2+top))
    fx=512-(b-a)*kk/2; fy=512+((a+b)/2+top)*kk/2
    F=(fx,fy);L=(fx-a*kk,fy-a*kk/2);R=(fx+b*kk,fy-b*kk/2);B=(fx-a*kk+b*kk,fy-(a+b)*kk/2)
    up=lambda p:(p[0],p[1]-h*kk)
    im=Image.new('RGB',(1024,1024),'white');g=ImageDraw.Draw(im)
    g.polygon([L,F,up(F),up(L)],fill=(150,150,150),outline=(60,60,60))
    g.polygon([F,R,up(R),up(F)],fill=(185,185,185),outline=(60,60,60))
    g.polygon([up(L),up(F),up(R),up(B)],fill=(215,215,215),outline=(60,60,60))
    im.save(f'g_{k}.png')
    M[k]={'k':kk,'fx':fx,'fy':fy,'a':a,'b':b,'h':h,'top':top}
json.dump(M,open('meta.json','w'))
print('ok',list(D))
