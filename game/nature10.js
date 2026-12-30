// Field sound. A bounded bus of finite, non-looping grains, independent of music.
let field10=null,air10
function silence10(){
 const a=field10
 if(!a)return
 field10=null
 for(const s of a.nodes)try{s.stop()}catch{}
 a.bus.disconnect()
}
function soundscape10(){
 if(!unlocked||!ctx||!db.fx||paused||sleeping||ctx.state!=='running')return null
 if(field10)return field10
 const bus=ctx.createGain();bus.gain.value=0;bus.connect(ctx.destination)
 if(!air10){
  air10=ctx.createBuffer(1,6*24000,24000)
  const v=air10.getChannelData(0)
  for(let i=0;i<v.length;i++)v[i]=Math.random()*2-1
 }
 return field10={bus,nodes:new Set(),due:{},water:0,volume:-1}
}
function grain10(hz,q,len,amp,delay=0,pan=0,attack=.12,sample=null,kind=''){
 const a=soundscape10()
 if(!a||a.nodes.size>=24||amp<=0)return
 const s=ctx.createBufferSource(),g=ctx.createGain(),f=ctx.createBiquadFilter()
 const now=ctx.currentTime+delay,end=now+len
 s.buffer=sample||air10
 f.type=sample?'lowpass':'bandpass';f.frequency.value=hz;f.Q.value=q
 s.connect(f);f.connect(g)
 const side=ctx.createStereoPanner?.()
 if(side){side.pan.value=clamp(pan,-1,1);g.connect(side);side.connect(a.bus)}else g.connect(a.bus)
 g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(amp,now+len*attack)
 g.gain.exponentialRampToValueAtTime(Math.max(.000001,amp*.018),end-.001)
 g.gain.linearRampToValueAtTime(0,end)
 s.kind10=kind;a.nodes.add(s)
 s.onended=()=>{a.nodes.delete(s);s.disconnect();f.disconnect();g.disconnect();side?.disconnect()}
 s.start(now,sample?0:Math.random()*(5.95-len),len)
}
function song10(style,pan,level){
 if(!ctx||!level)return
 // Frequency curves for two forest calls, a distant owl, cricket and water bubbles.
 const phrases=[
 [[0,.14,3200,4150],[.19,.13,3920,2460],[.38,.16,2870,3740],[.59,.23,3540,2210]],
 [[0,.25,1950,2330],[.31,.11,2510,2050],[.47,.26,2260,1860]],
 [[0,.43,425,390],[.72,.87,364,333]],
 [[0,.38,4080,4210]],[[0,.053,525,834]],[[0,.24,380,294],[.34,.19,348,273]]
 ]
 const pitch=.94+.13*Math.random(),tempo=.89+.23*Math.random()
 for(const [at,len,start,end] of phrases[style]){
  const n=R(len*24000),buf=ctx.createBuffer(1,n,24000),v=buf.getChannelData(0)
  let phase=0
  for(let j=0;j<n;j++){
   const u=j/n,vibrato=S(u*len*157),env=Math.min(1,u*19,(1-u)*7)
   phase+=Math.PI/12000*pitch*(start+(end-start)*u+(style<2?145:22)*S(u*4.2)+start*.013*vibrato)
   const pulse=style===3?Math.max(0,S(u*29))**3:style===5?.55+.45*S(77*u):.91+.09*vibrato
   v[j]=env*pulse*(.72*S(phase)+.16*S(2*phase)+.06*S(3*phase)+.05*(Math.random()-.5))
  }
  grain10(8700,.55,len,level,at*tempo,pan,.32,buf)
 }
}
function step10(k,power=1){
 const wood=k==='bridge'||k==='log',wet=k==='lily'||k==='ford'
 grain10(wood?195:118,wood?5:1.2,.15,.23*power,0,0,.026)
 grain10(wet?1350:wood?670:2350,1.3,wet?.29:.12,(wet?.068:.035)*power,.015,0,.05)
 if(wood)grain10(430+Math.random()*55,8,.16,.11*power,.017,0,.04)
 if(wet)for(let i=0;i<3;i++)grain10(420+Math.random()*1800,3,.13,.066*power,i*.057)
 if(k==='leaves'||power>1)grain10(1120,.85,.25,.029,.045)
}
function wings10(large){
 for(let j=0;j<3;j++){
  const d=j*(large?.285:.119)
  grain10(large?225:680,.88,large?.32:.133,.048,d,.36,.38)
  grain10(1780,1.2,.128,.018,d+.042,.42,.18)
 }
}
function campHeat10(z,am){
 if(am)return .08+.18*(1-ease85(age/3.5))
 return clamp(z/.77,0,1)*(1-.68*ease85((z-5)/6))
}
function fieldTick10(){
 const winter=scene==='winter'&&winterVII?.ready
 const snowEnd=scene==='drift'&&driftVI?.finish==='snow'&&!driftVI.done
 const room=scene==='hut',woods=scene==='play'||scene==='search'||scene==='sweet'
 const camp=scene==='night'||scene==='theft'||scene==='morning'||scene==='ride'&&trip.finished&&!speech&&trip.eyes>=.55
 if(!(woods||camp||room||diary18||winter||snowEnd)||!db.fx||!unlocked||sleeping||paused){silence10();return}
 const a=soundscape10()
 if(!a)return
 const now=ctx.currentTime
 if(now<(a.next||0))return
 a.next=now+.04
 const vol=db.fx*.1*(room?hut.mix:music.paused?1:.72)
 if(Math.abs(vol-a.volume)>.003){a.bus.gain.setTargetAtTime(vol,now,.057);a.volume=vol}
 const rand=Math.random
 function due(key,base,span,first=0){
  if(!(key in a.due))a.due[key]=now+first
  if(a.due[key]>now)return false
  a.due[key]=now+base+rand()*span;return true
 }
 if(winter){
  const r=winterVII
  if(due('frostWind',1.45,.42)){
   grain10(315+rand()*155,1.3,4.7,.03+.09*r.wind,0,rand()-.5,.38)
   grain10(1250,2.4,3.8,.021*r.wind,.3,-.24,.39)
  }
  if(r.fire&&due('embers',.11,.42)){
   grain10(410,1.6,.33,.13);grain10(2100,1.2,.06,.12)
  }
  if(r.ice&&due('crackle',1.4,1.4))grain10(1940,9,.31,.095)
  return
 }
 if(snowEnd){
  if(due('snowWind',1.45,.66)){
   const pan=rand()-.5
   grain10(327+rand()*112,1.6,4.7,.095,0,pan,.36)
   grain10(1010+rand()*440,3.8,3.9,.024,.18,-pan,.45)
  }
  return
 }
 const night=room?hut.night:camp&&scene!=='morning'?1:0
 const heat=diary18?.69:room?hut.lit:camp?campHeat10(scene==='ride'?trip.eyes-.55:scene==='night'?8.45+age:12.25+age,scene==='morning'):0
 if(heat>.005&&due('log',.32,1.72)){
  for(let i=0;i<1+R(2*rand());i++){
   const delay=i*.087*rand(),gain=heat*(room?.7:1)
   grain10(680+rand()*2130,1.8,.028+rand()*.05,.09*gain,delay,.21,.03,null,'log')
   grain10(278+rand()*190,3,.142,.133*gain,delay,.21,.02,null,'log')
  }
 }
 if(heat<=.005&&a.heat>.005)for(const s of a.nodes)if(s.kind10==='log')s.stop()
 a.heat=heat
 if(diary18)return
 if(due('wind',1.8,1.4)){
  const pan=rand()-.5
  grain10(266+rand()*175,1.12,4.7,room?.033:.076,0,pan,.39)
  grain10(1210+rand()*740,.85,3.8,room?.004:.013,.37,-pan,.45)
 }
 if(due('call',5.3,10.7,.45+rand()*1.7)){
  if(night>.55)song10(2,rand()-.5,.024)
  else if(!room||!hut.visitor)song10(rand()<.46?1:0,rand()*1.4-.7,room?.009:.016)
 }
 if(due('grass',3.3,6.6,1.4)){
  if(night>.37||rand()<.37)song10(3,rand()-.5,.009)
  else if(woods)grain10(1930,1.55,.59,.024,0,rand()-.5,.26)
 }
 if(camp&&scene!=='morning'&&due('bear',3.7,2,.94)){
  grain10(138,2.4,1.57,.14,0,.27,.54);grain10(320,2,.77,.038,1,.28)
 }
 let dx=Infinity,falls=0
 if(scene==='play'){
  dx=(p.x<7100?clamp(p.x,5325,5990):8705)-p.x
  falls=clamp(1-abs(p.x-8640)/580,0,1)
  if(p.mountain){
   if(p.x<4070){
    dx=clamp(p.x,1770,3200)-p.x
    falls=ease85(1-abs(dx)/535)*(.74+.26*ease85(1-abs(p.x-2480)/750))
   }else{
    dx=clamp(p.x,4472,4585)-p.x
    falls=0
    const near=Math.min(...brook135b.filter(a=>a[3]).map(a=>abs(p.x-a[0])))
    if(near<164&&due('riffle',.35,.27))grain10(960,.98,1.3,.048*ease85(1-near/164))
   }
  }
  if(!p.mountain&&abs(p.x-5716)<215&&due('frog',4,4,.52))song10(5,.3,.026)
 }
 if(scene==='search'){
  dx=riverIV(iv.y)-iv.x
  if(a.lastX!=null){
   a.distance+=Math.hypot(iv.x-a.lastX,iv.y-a.lastY)
   if(a.distance>41){step10(abs(dx)<85?'bridge':'leaves',.51);a.distance=0}
  }else a.distance=0
  a.lastX=iv.x;a.lastY=iv.y
 }
 const water=a.water=scene==='play'&&p.mountain&&p.x<4070?0:clamp(1-abs(dx)/410,0,1)**2,pan=clamp(dx/320,-.76,.76)
 if(water&&due('stream',.29,.19)){
  grain10(1250+rand()*675,1.1,1.03,.043*water,0,pan,.31)
  if(rand()<.74)song10(4,pan,.028*water)
 }
 if(falls&&due('cascade',.63,.37))grain10(495,.63,2.8,.092*falls,0,pan,.37)
}

// Atlases use hand-marked registration points. Remove the pale matte in
// memory only. Keep the unmodified masters and never read pixels per frame.
let plumage10
function prepare10(){
 const g=plumage10=document.createElement('canvas')
 g.width=g.height=1254
 const q=g.getContext('2d')
 q.drawImage(A.nemea10,0,0)
 const im=q.getImageData(0,0,1254,1254),v=im.data
 for(let j=0;j<v.length;j+=4){
  const mask=clamp((178-v[j+2])/86,0,1)
  v[j+3]=R(255*mask)
 }
 q.putImageData(im,0,0)
}
function blaze10(x,y,w,b,camp){
 c.save();c.translate(x,y)
 for(let j=0;j<20;j++){
  const u=w*.41*S(j*7.5),v=3+3*S(j*12.2)
  oval(u,v,w*.084,2,'#351524')
  if(b){c.globalAlpha=b*(.68+.26*S(t*3+j));oval(u,v,w*.048,1,j%3?'#eb3b13':'#ffb545');c.globalAlpha=1}
 }
 for(let d of [-1,1]){
  c.save();c.scale(d,1)
  const l=w*.45,h=camp?14:4
  poly([-l,2,l*.83,-h-4,l*.89,-h+2,-l,8],'#59281c','#21121a')
  for(let j=0;j<4;j++)poly([-l,2+j,l*.8,-h-4+j,l*.81,-h-3+j,-l,3+j],['#a35629','#622a1a','#381b17','#884319'][j],null)
  oval(-l,5,4,4,'#361c20');oval(-l,4,3,3,'#b46635');oval(-l,4,1,2,'#653425');c.restore()
 }
 if(b>0){
  const frame=(u,dx,size,alpha)=>{
   const n=Math.floor(u)%16
   c.globalAlpha=alpha
   c.drawImage(A.fire10,R(n%4*313.5),R((n>>2)*313.5),313,312,dx-size/2,4-size,size,size)
  }
  const clock=t*(camp?11:9),size=w*(camp?1:.91)
  const bright=camp?Math.min(1,b*2.7):b
  frame(clock,0,size,bright);frame(clock+1,0,size,bright*(clock%1)*.52)
  frame(t*8+5,-w*.23,w*.51,.8*b)
  for(let i=0;i<5;i++){
   const k=(t*(.39+i*.024)+i*.371)%1
   if(k>.48)continue
   const u=k/.48
   c.globalAlpha=b*(1-u)
   rect(S(i*41)*w*.26+3*S(6*u+i)+(camp?u*16:0),-6-u*w*(camp?1.34:.85),1,1.6,'#ffd678')
  }
  if(camp)for(let j=0;j<8;j++){
   const v=(t*.36+j/8)%1
   c.globalAlpha=.084*b*(1-v)
   oval(2+v*37+S(v*9+t)*7,-32-v*99,4+v*12,6+v*7,'#c1999e')
  }
 }
 c.restore()
}
const flight10=1.65,stay10=10,leave10=1.35,visit10=flight10+stay10+leave10
function birdTick(){
 const a=hut,elapsed=a.elapsed=(performance.now()-a.start)/1000,phase=elapsed%213
 if(elapsed>=a.visit+12){
  a.visit=elapsed+12+Math.random()*27
  const near=R(a.visit/213)*213
  if(near>0&&a.visit>=near-14&&a.visit<near+visit10)
   a.visit=near+visit10+Math.random()*10
 }
 const j=elapsed-a.visit,rare=elapsed>=213&&phase<visit10
 const seen=rare?'ring':j>=0&&j<12?'blue':''
 const u=rare?R((phase-flight10)*1e6)/1e6:j-1
 a.perched=!!seen&&u>=0&&u<10
 a.fly=clamp(Math.max(-u/(rare?flight10:1),(u-10)/(rare?leave10:1)),0,1)
 if(seen&&(a.visitor!==seen||a.birdAge<10&&u>=10))wings10(rare)
 if(elapsed>a.turn){a.turn=elapsed+1+Math.random()*3;a.facing*=-1;a.hop=elapsed}
 a.birdAge=u;a.visitor=seen
}
function perch10(x){return 103.7-.006*(x-219)**2}
function polyClip10(points){
 c.beginPath();c.moveTo(points[0],points[1])
 for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
 c.closePath();c.clip()
}
function birch10(){
 const k=1774/530
 // The trunk meets the existing birch. Separate fine sprays move around it.
 function bit(l,r,dy){
  c.drawImage(A.birch10,l*k,0,(r-l)*k,113*k,186+l*.119,92+dy,(r-l)*.119,113*.142)
 }
 c.save();polyClip10([189,100,191,94,195,91,251,91,251,111,189,111])
 bit(0,73,0);bit(73,134,.51*S(t*1.6));bit(134,422,0);bit(422,530,.65*S(t*1.25+.8))
 c.restore()
 const phase=((age+3)%20)/10,back=phase>=1
 const u=(phase%1)*6,step=Math.floor(u),j=Math.min(7,Math.floor((u-step)*11))
 const [l,h,r,b]=[[7,143,125,175],[142,136,260,175],[274,124,390,175],[408,115,520,175],
 [17,184,105,253],[142,198,247,253],[267,210,389,253],[396,217,528,253]][j]
 const length=(r-l)*.071
 const x=(back?215:194)+(back?-1:1)*(step*2.35+(j<4?8.7-length:2.35))
 const y=perch10(x+(back?-1:1)*length/2)
 c.save();c.translate(x,y);c.scale(back?-1:1,1)
 c.drawImage(A.birch10,l*k,h*k,(r-l)*k,(b-h)*k,0,-(b-h)*.071+.4,length,(b-h)*.071);c.restore()
}
// Native key poses measured on a 530-unit layout. Feet define the idle pivot.
const ringPos10=[
 [114,60,55,111],[248,60,191,106],[381,59,323,101],[513,60,454,98],
 [115,186,55,223],[247,180,197,235],[380,181,360,235],[513,184,476,244],
 [114,310,75,368],[244,293,206,368],[365,310,339,368],[513,309,473,368],
 [114,446,75,503],[247,446,206,503],[380,455,339,503],[513,446,455,499]]
function nemeaVisit10(a){
 const u=a.birdAge,z=u+flight10,off=u-10
 const flight=[0,1,2,3,4,5,2,1]
 let n=8,px=224,py=perch10(px),air=0
 if(u<0){
  const v=1-z/flight10
  n=z<.94?flight[Math.floor(z*17)%8]:z<1.10?2:z<1.19?5:z<1.34?6:z<1.46?14:z<1.56?13:z<1.61?12:7
  air=ease85(v*3)
  px-=76*v*v;py-=air*(5+1.6*S(z*8))
 }else if(off<0){
  return sitting10(u)
 }else{
  n=off<.115?7:off<.19?12:off<.26?13:off<.34?14:off<.45?15:flight[Math.floor((off-.45)*16)%8]
  const v=clamp((off-.29)/1.06,0,1)
  px+=74*v*v;py-=31*v+2*S(12*v);air=ease85(v*4)
 }
 const [hx,hy,fx,fy]=ringPos10[n],s=.334
 const x=px-s*(fx*(1-air)+(hx-44)*air)
 const y=py-s*(fy*(1-air)+(hy+49)*air)
 if(!air)oval(224,103,7,1,'#23122a99')
 const l=n%4*132.5,b=(n>>2)*132.5,k=1254/530
 c.drawImage(plumage10,R(l*k),R(b*k),313,313,x+s*l,y+s*b,s*132.5,s*132.5)
 a.ringX=x+s*hx;a.ringY=y+s*hy
}
function window10(a){
 birch10()
 if(a.visitor==='ring')nemeaVisit10(a)
 if(a.visitor==='blue'){
  const z=a.birdAge,leaving=z>=10
  const x=231+ease85(a.fly)*44,base=perch10(231)+1.4-ease85(a.fly)*21
  const stage=a.perched?'rest':leaving?(a.fly<.12?'touch':a.fly<.26?'lift':'air'):
   a.fly<.13?'touch':a.fly<.38?'brake':'air'
  const face=!a.perched?(leaving?1:-1):z<.45?-1:z>9.6?1:a.facing
  bird(x,base,19,face,false,!a.perched,stage,a.elapsed)
 }
 if(a.night>.005)rect(174,74,75,38,'rgba(13,25,65,'+.19*a.night+')')
}
// Feet in each exposure, in a 600-unit reference grid. Delay between poses
// belongs to the performance, never to the wall-clock schedule.
const feet10=[[86,124],[236,124],[386,124],[535,124],[86,274],[236,274],[386,274],[535,274],
 [86,423],[236,423],[386,423],[535,423],[86,574],[236,574],[386,574],[535,574]]
const turns10=[
 [0,0],[.75,1],[1.38,2],[1.68,3],[2.43,2],[2.67,1],[2.92,0],
 [3.39,4],[3.58,5],[3.76,6],[3.95,7],[4.32,8],[5.04,7],[5.22,6],[5.4,5],
 [5.59,9],[5.83,10],[6.02,11],[6.5,10],[6.77,0],[7.12,12],[7.26,13],
 [7.39,14],[7.52,15],[7.81,14],[7.98,13],[8.14,12],[8.28,0],[8.94,1],[9.67,0]]
function sitting10(u){
 const i=turns10.findIndex(([end])=>u<end)
 const n=turns10[i<0?turns10.length-1:i-1][1]
 const [x,y]=feet10[n],s=.296,l=n%4*150,b=(n>>2)*150
 const [hx,hy]=[[131,54],[281,50],[427,43],[574,37],[124,186],[273,186],[419,185],[565,186],[116,336],[273,338],[427,344],[580,352],[130,505],[281,504],[430,505],[580,505]][n]
 hut.ringX=224+(hx-x)*s;hut.ringY=perch10(224)+(hy-y)*s
 oval(224,103,7,1,'#23122a99')
 c.drawImage(A.perched10,R(l*2.09),R(b*2.09),313,313,224+(l-x)*s,perch10(224)+(b-y)*s,150*s,150*s)
}

// Keep the aperture luminous after the night wash. The mullion occludes it.
function ember10(a){
 if(a.visitor!=='ring'||a.ringX<167||a.ringX>256)return
 c.save();c.beginPath();c.rect(174,74,36,38);c.rect(217,74,32,38);c.clip()
 c.globalCompositeOperation='screen'
 hutGlow(a.ringX,a.ringY,7,(.16+.22*a.night+.1*a.light[3])*(.94+.06*S(t*3)))
 c.restore()
}
