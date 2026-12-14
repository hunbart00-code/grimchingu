# 옷 층(384x64)들을 세로로 쌓아 묶음 한 장으로 만듦: python3 pack.py 출력.png 폴더 이름1 이름2 ...
import sys,os
from PIL import Image
out=sys.argv[1]; d=sys.argv[2]; names=sys.argv[3:]
P=Image.new('RGBA',(384,64*len(names)),(0,0,0,0))
for i,n in enumerate(names):
    P.paste(Image.open(f'{d}/{n}.png').convert('RGBA'),(0,64*i))
P.save(out)
print(out,P.size,os.path.getsize(out))
