import sys,glob
from PIL import Image
pre=sys.argv[1]; fs=sorted(glob.glob(pre+'-*.jpg'),key=lambda f:float(f.rsplit('-',1)[1][:-4]))
for k in range(0,len(fs),6):
  im=Image.new('RGB',(6*300,533))
  for i,f in enumerate(fs[k:k+6]): im.paste(Image.open(f).resize((300,533)),(i*300,0))
  im.save(f'{pre}_sheet{k//6}.jpg',quality=85)
