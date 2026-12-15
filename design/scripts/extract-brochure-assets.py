import sys
from PIL import Image, ImageEnhance
import numpy as np
S='/tmp/broch2/img/'
O='/home/user/feelgoodco/public/images/'
import os
for d in ['brands','projects','team','press','about']: os.makedirs(O+d,exist_ok=True)
def save(im,path,q=82):
    im.convert('RGB').save(O+path,'JPEG',quality=q,optimize=True,progressive=True)
def halves(f):
    im=Image.open(S+f); w,h=im.size; return im.crop((0,0,w//2,h)), im.crop((w//2,0,w,h))
# brands
save(Image.open(S+'x-015-038.jpg'),'brands/ramenara-cover.jpg')
save(Image.open(S+'x-014-035.jpg'),'brands/ramenara-hero.jpg')
a,b=halves('x-014-034.jpg'); save(a,'brands/ramenara-1.jpg'); save(b,'brands/ramenara-2.jpg')
a,b=halves('x-016-039.jpg'); save(b,'brands/manos-cover.jpg'); save(a,'brands/manos-1.jpg')
save(Image.open(S+'x-016-039.jpg'),'brands/manos-hero.jpg'); save(Image.open(S+'x-017-040.jpg'),'brands/manos-2.jpg')
a,b=halves('x-018-043.jpg'); save(b,'brands/zimari-cover.jpg'); save(a,'brands/zimari-1.jpg')
save(Image.open(S+'x-018-043.jpg'),'brands/zimari-hero.jpg'); save(Image.open(S+'x-019-044.jpg'),'brands/zimari-2.jpg')
a,b=halves('x-020-047.jpg'); save(a,'brands/florencia-cover.jpg'); save(b,'brands/florencia-1.jpg')
save(Image.open(S+'x-020-047.jpg'),'brands/florencia-hero.jpg'); save(Image.open(S+'x-021-048.jpg'),'brands/florencia-2.jpg')
# projects
p=Image.open(S+'x-010-026.jpg')
for name,(x0,x1) in zip(['umbrella','wisdom','speed'],[(72,339),(378,645),(684,951)]):
    save(p.crop((x0+1,369,x1,657)),f'projects/{name}.jpg',88)
# team
save(Image.open(S+'x-006-016.jpg'),'team/ahmed-albalooshi.jpg',88)
save(Image.open(S+'x-006-015.jpg'),'team/pavlos-babiolakis.jpg',88)
# about: subtle grade toward the brand (warm cream highlights, olive shadows)
def grade(im):
    a=np.asarray(im.convert('RGB')).astype(float)/255
    lum=(0.299*a[...,0]+0.587*a[...,1]+0.114*a[...,2])[...,None]
    sh=np.array([0x50,0x5a,0x20])/255; hi=np.array([0xf6,0xf0,0xe8])/255
    tint=sh*(1-lum)+hi*lum
    out=a*0.86+ (a*tint)*0.14*1.6
    out=out*0.92+0.08*np.array([0xf4,0xa6,0x2a])/255*lum  # touch of Sunny warmth in highlights
    out=np.clip(out,0,1)
    im2=Image.fromarray((out*255).astype('uint8'))
    return ImageEnhance.Color(im2).enhance(0.9)
save(Image.open(S+'x-005-014.jpg'),'about/team.jpg',85)  # original colours (Salwa, 13 Dec 2026)
save(grade(Image.open(S+'x-007-019.jpg').resize((1600,1066),Image.LANCZOS)),'about/restaurant.jpg',82)
save(Image.open(S+'x-005-014.jpg'),'about/team-original.jpg',85)
# press logos: alpha mask from smask, solid black fill
for name,(rgb,mask) in {'bahrain-confidential':('x-003-004.png','x-003-005.png'),'fact':('x-003-006.png','x-003-007.png'),'conde-nast-traveler':('x-003-008.png','x-003-009.png'),'50-best':('x-003-010.png','x-003-011.png')}.items():
    m=Image.open(S+mask).convert('L'); bb=m.getbbox(); m=m.crop(bb)
    im=Image.new('RGBA',m.size,(0,0,0,0)); im.putalpha(m)
    blk=Image.new('RGBA',m.size,(0,0,0,255)); blk.putalpha(m); blk.save(O+f'press/{name}.png',optimize=True); print(name,m.size)
