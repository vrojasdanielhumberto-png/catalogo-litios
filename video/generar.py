# Escribe las dos versiones del video de portada (horizontal y vertical) para HyperFrames.
import shutil, os, json
BASE=os.path.dirname(os.path.abspath(__file__))
PASO=4.0; CRUCE=1.4
V={'horizontal':(1920,1080,[
  # foto, posicion, escala inicial y final, desplazamiento x/y final, luz (x0,y0 -> x1,y1) en %
  ('g-esfera','50% 55%',1.04,1.13,-1.5,-1,(18,50),(82,60)),
  ('g-dragon','50% 27%',1.02,1.10,0,-3,(30,30),(68,66)),
  ('g-portal','50% 40%',1.05,1.14,1.5,-1,(84,40),(22,56)),
  ('g-satin','50% 45%',1.12,1.03,0,1,(20,40),(80,50))]),
 'vertical':(1080,1920,[
  ('g-bolsadragon','50% 50%',1.03,1.12,0,-1.5,(40,22),(56,70)),
  ('g-dragon','50% 40%',1.12,1.03,0,1,(30,26),(62,62)),
  ('g-diosas','50% 60%',1.02,1.11,0,-1.5,(26,40),(74,74))])}
for n,(W,H,S) in V.items():
  d=f'{BASE}/{n}'; os.makedirs(d+'/assets',exist_ok=True); N=len(S); D=PASO*N
  clips='';js=''
  def toma(i,ini,dur,f0,f1,zi,uid,entra):
    foto,pos,s0,s1,x,y,l0,l1=S[i]
    mz=lambda a,b,f:round(a+(b-a)*f,4)
    c=f'''    <div id="{uid}" class="clip toma" data-start="{ini}" data-duration="{round(dur,3)}" data-track-index="{zi}" data-layout-allow-overflow style="z-index:{zi}"><div id="{uid}-capa" class="capa"><img id="{uid}-foto" class="foto" src="assets/{foto}.webp" alt="" style="object-position:{pos}"><div id="{uid}-luz" class="luz"></div></div></div>\n'''
    j=f'''tl.fromTo("#{uid}-foto",{{scale:{mz(s0,s1,f0)},xPercent:{mz(0,x,f0)},yPercent:{mz(0,y,f0)}}},{{scale:{mz(s0,s1,f1)},xPercent:{mz(0,x,f1)},yPercent:{mz(0,y,f1)},duration:{round(dur,3)},ease:"none"}},{ini});
tl.fromTo("#{uid}-luz",{{"--x":"{mz(l0[0],l1[0],f0)}%","--y":"{mz(l0[1],l1[1],f0)}%"}},{{"--x":"{mz(l0[0],l1[0],f1)}%","--y":"{mz(l0[1],l1[1],f1)}%",duration:{round(dur,3)},ease:"none"}},{ini});
'''
    if entra: j+=f'tl.fromTo("#{uid}-capa",{{opacity:0}},{{opacity:1,duration:{CRUCE},ease:"sine.inOut"}},{ini});\n'
    return c,j
  T=PASO+CRUCE  # vida total de una toma
  for i in range(N):
    if i==0: r=[toma(0,0,PASO,CRUCE/T,1,1,'toma-1',False)]
    else: r=[toma(i,round(i*PASO-CRUCE,3),T,0,1,i+1,f'toma-{i+1}',True)]
    for c,j in r: clips+=c;js+=j
  c,j=toma(0,round(D-CRUCE,3),CRUCE,0,CRUCE/T,N+1,'toma-cierre',True); clips+=c;js+=j
  for s in S: shutil.copy(f'{BASE}/../img/{s[0]}.webp',d+'/assets/')
  open(d+'/index.html','w',encoding='utf8').write(f'''<!doctype html>
<html lang="es" data-composition-variables='[{{"id":"color-sombra","type":"color","label":"Sombra","default":"#0b1b22"}}]'>
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width={W}, height={H}" />
<title>Litios portada {n}</title>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<style>
*{{margin:0;padding:0;box-sizing:border-box}}
html,body{{width:{W}px;height:{H}px;overflow:hidden;background:#0b1b22}}
#root{{position:absolute;inset:0;overflow:hidden;background:var(--color-sombra,#0b1b22)}}
.toma,.capa,.luz{{position:absolute;inset:0}}
.toma{{overflow:hidden}}
.foto{{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}}
.luz{{--x:50%;--y:50%;background:radial-gradient(circle {int(min(W,H)*.62)}px at var(--x) var(--y),rgba(255,226,168,.16) 0%,rgba(11,27,34,0) 38%,rgba(11,27,34,.62) 100%)}}
#polvo{{position:absolute;inset:0;z-index:20}}
</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{D:g}" data-width="{W}" data-height="{H}">
{clips}    <canvas id="polvo" class="clip" data-start="0" data-duration="{D:g}" data-track-index="20" width="{W}" height="{H}"></canvas>
</div>
<script>
window.__timelines=window.__timelines||{{}};
const tl=gsap.timeline({{paused:true}});
{js}
// Polvo dorado: cada mota da un numero entero de vueltas, asi el final empalma con el principio.
const c=document.getElementById("polvo").getContext("2d"),D={D:g},W={W},H={H};
let s=7;const az=()=>(s=(s*16807)%2147483647)/2147483647;
const M=Array.from({{length:70}},()=>({{x:az()*W,y:az()*H,r:1+az()*2.6,v:1+Math.floor(az()*2),f:az(),a:20+az()*60,b:2+Math.floor(az()*4)}}));
function pintar(t){{c.clearRect(0,0,W,H);const p=t/D;for(const m of M){{
 const y=((m.y-m.v*p*(H+40))%(H+40)+(H+40))%(H+40)-20,x=m.x+Math.sin((p+m.f)*Math.PI*2*m.v)*m.a;
 const o=.12+.5*Math.pow(.5+.5*Math.sin((p*m.b+m.f)*Math.PI*2),3);
 const g=c.createRadialGradient(x,y,0,x,y,m.r*4);g.addColorStop(0,`rgba(255,221,150,${{o}})`);g.addColorStop(.25,`rgba(240,196,110,${{o*.5}})`);g.addColorStop(1,"rgba(240,196,110,0)");
 c.fillStyle=g;c.beginPath();c.arc(x,y,m.r*4,0,7);c.fill();}}}}
const reloj={{t:0}};
tl.to(reloj,{{t:D,duration:D,ease:"none",onUpdate:()=>pintar(reloj.t)}},0);
pintar(0);
window.__timelines["main"]=tl;
</script>
</body>
</html>
''')
