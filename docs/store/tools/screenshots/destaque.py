from PIL import Image, ImageDraw, ImageFont, ImageFilter
import sys
RAW, OUT = sys.argv[1], sys.argv[2]
F = 'app/assets/fonts/'  # run from the repo root
S=2; W,H=1024*S,500*S
# radial-ish felt background
bg=Image.new('RGB',(W,H),(14,58,36)); g=Image.new('L',(W,H),0); gd=ImageDraw.Draw(g)
gd.ellipse([int(W*0.25),-int(H*0.6),int(W*1.15),int(H*1.5)],fill=255)
g=g.filter(ImageFilter.GaussianBlur(160*S))
bg=Image.composite(Image.new('RGB',(W,H),(34,110,66)),bg,g)
d=ImageDraw.Draw(bg)
def f(n,s): return ImageFont.truetype(F+n,s*S)
x=64*S
d.text((x,118*S),'Truco!',font=f('Inter-ExtraBold.ttf',88),fill='white')
d.text((x,222*S),'Sofá de zona',font=f('Inter-Bold.ttf',40),fill=(240,214,120))
for i,l in enumerate(['Jogue online com os amigos,','dispute torneios e suba no ranking.']):
    d.text((x,300*S+i*34*S),l,font=f('Inter-Medium.ttf',24),fill=(230,240,232))
# phone with the table screenshot
shot=Image.open(RAW + '/phone/mesa.png').convert('RGB')
pw=250*S; ph=int(pw*shot.height/shot.width)
scr=shot.resize((pw,ph),Image.LANCZOS)
bez=12*S; fw,fh=pw+2*bez,ph+2*bez
phone=Image.new('RGBA',(fw,fh),(0,0,0,0)); pd=ImageDraw.Draw(phone)
pd.rounded_rectangle([0,0,fw-1,fh-1],radius=40*S,fill=(20,20,22,255))
m=Image.new('L',(pw,ph),0); ImageDraw.Draw(m).rounded_rectangle([0,0,pw-1,ph-1],radius=30*S,fill=255)
phone.paste(scr,(bez,bez),m)
phone=phone.rotate(-8,resample=Image.BICUBIC,expand=True)
sh=Image.new('RGBA',phone.size,(0,0,0,0)); sh.putalpha(phone.split()[3].point(lambda a:int(a*0.45)))
sh=sh.filter(ImageFilter.GaussianBlur(18*S))
px,py=640*S,40*S
bg.paste(sh,(px+14*S,py+18*S),sh); bg.paste(phone,(px,py),phone)
bg=bg.resize((1024,500),Image.LANCZOS)
bg.save(OUT + '/destaque-1024x500.png')
