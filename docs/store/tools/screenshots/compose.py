from PIL import Image, ImageDraw, ImageFont
import os
import sys
RAW, OUT = sys.argv[1], sys.argv[2]  # raw captures, output folder
F = 'app/assets/fonts/'  # run from the repo root
scenes=[
 ('1-mesa','mesa','Truco online com os amigos','Truco, seis, nove e doze, mão de onze e muito facão.'),
 ('2-sala','sala','Crie a sala e chame a turma','Pelo código ou link. O computador completa a mesa.'),
 ('3-chave','chave','Torneios em mata-mata','Acompanhe a chave e entre na sala do seu jogo.'),
 ('4-torneios','torneios','Torneios públicos ou do seu grupo','E também contra o computador, sem internet.'),
 ('5-treinar','treinar','Treine com o professor','Situações de jogo para aprender a pensar a mão.'),
 ('6-ranking','ranking','Ranking de jogadores e duplas','Com saldo de tentos e os 12 × 0 de cada um.'),
 ('7-marcador','placar','Marcador de tentos','Para quando a mesa é com baralho de verdade.'),
 ('8-inicio','inicio','Tudo de truco num app só','Jogo, torneios, treino, marcador e ranking.'),
]
# device: raw dir, out dir, canvas size, band height, title px, sub px
devs={'phone':('celular',(1080,2160),300,76,44),'t7':('tablet-7',(1200,1920),300,76,40),'t10':('tablet-10',(2560,1600),240,84,44)}
def fit(draw,text,font_path,size,maxw):
    while True:
        f=ImageFont.truetype(font_path,size)
        if draw.textlength(text,font=f)<=maxw or size<20: return f
        size-=2
def band(w,h):
    top=(22,84,52); bot=(14,58,36)
    im=Image.new('RGB',(w,h))
    d=ImageDraw.Draw(im)
    for y in range(h):
        t=y/max(1,h-1); d.line([(0,y),(w,y)],fill=tuple(int(top[i]+(bot[i]-top[i])*t) for i in range(3)))
    return im
os.makedirs(OUT,exist_ok=True)
for dev,(outdir,(W,H),bh,tp,sp) in devs.items():
    od=f'{OUT}/{outdir}'; os.makedirs(od,exist_ok=True)
    for fn,raw,title,sub in scenes:
        shot=Image.open(f'{RAW}/{dev}/{raw}.png').convert('RGB')
        if shot.size!=(W,H-bh): shot=shot.resize((W,H-bh),Image.LANCZOS)
        c=Image.new('RGB',(W,H)); c.paste(band(W,bh),(0,0)); c.paste(shot,(0,bh))
        d=ImageDraw.Draw(c)
        ft=fit(d,title,F+'Inter-ExtraBold.ttf',tp,W*0.9); fs=fit(d,sub,F+'Inter-Medium.ttf',sp,W*0.9)
        th=ft.getbbox(title)[3]; sh=fs.getbbox(sub)[3]; gap=int(sp*0.6)
        y=(bh-(th+gap+sh))//2
        d.text((W/2,y),title,font=ft,fill=(255,255,255),anchor='mt')
        d.text((W/2,y+th+gap),sub,font=fs,fill=(240,214,120),anchor='mt')
        # thin gold line between band and screen
        d.rectangle([0,bh-6,W,bh-1],fill=(214,170,60))
        c.save(f'{od}/{fn}.png')
print('ok')
