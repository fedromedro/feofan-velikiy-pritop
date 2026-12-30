// VI. Track positions are seconds in the unmodified recording. One road
// half-width is the unit for offsets, curvature and scenery placement.
window.courseVI=(()=>{
 const marks={foothills:38,clearing:87,scar:96,frost:106,forest:120,storm:148,banks:166}
 const mip=new WeakMap()
 const assets={},decor=[],objects=[],strips=[],rate=40
 let pending,world,heading,curve
 function random(seed){
  return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 }
 function smooth(a,b,t){const u=clamp((t-a)/(b-a),0,1);return u*u*(3-2*u)}
 function plane(w,h){const el=document.createElement('canvas');el.width=w;el.height=h;return el}
 // Cut the transparent gutters at decode time, keep native aspect ratios.
 function split(img,columns,lines,prefix){
  const cell=plane(Math.ceil(img.width/columns),Math.max(...lines.slice(1).map((v,i)=>v-lines[i])))
  const g=cell.getContext('2d',{willReadFrequently:true})
  for(let j=0;j<lines.length-1;j++)for(let i=0;i<columns;i++){
   const x=R(img.width*i/columns),w=R(img.width*(i+1)/columns)-x,h=lines[j+1]-lines[j]
   g.clearRect(0,0,cell.width,cell.height)
   g.drawImage(img,x,lines[j],w,h,0,0,w,h)
   const buf=g.getImageData(0,0,w,h).data
   let l=w,r=0,u=h,b=0
   for(let p=3;p<buf.length;p+=4)if(buf[p]>90){
    const px=(p>>2)%w,py=Math.floor((p>>2)/w)
    if(px<l)l=px;if(px>r)r=px;if(py<u)u=py;if(py>b)b=py
   }
   const frame=plane(r-l+1,b-u+1)
   frame.getContext('2d').drawImage(cell,-l,-u)
   assets[prefix+(j*columns+i)]=frame
  }
 }
 function prepare(){
  if(!pending)pending=Promise.all(['riders','woods','range'].map(k=>sheetImage('drift/'+k))).then(([crew,wood,range])=>{
   split(crew,3,[0,430,818,crew.height],'r')
   split(wood,4,[0,R(wood.height/2),wood.height],'w')
   assets.range=range
   buildRoute()
   for(let i=0;i<3;i++)strips[i]=soil(i)
  }).catch(e=>{pending=null;throw e})
  return pending
 }
 function buildRoute(){
  // Signed curved segments with smooth entry, apex and exit. Integrating
  // twice yields a fixed world road independent of the rider and camera.
  const bends=[[5,11,.38],[12,17,-.55],[19,27,.56],[27,33,-.74],[36,41,.48],[42,49,-.53],
   [50,54,.96],[54,59,-.84],[61,67,.46],[68,74,-.73],[74,79,.78],[79,84,-.64],
   [86,90,.52],[95,101,-.48],[102,108,.78],[108,113,-.92],[114,118,.73],
   [119,125,-.54],[127,132,.95],[132,137,-.91],[138,143,.62],[144,150,-.63],
   [150,154,1],[154,158,-1],[159,166,.63],[166,171,-.77],[172,176,.65],[176,180,-.6]]
  world=new Float64Array(200*rate);heading=world.slice();curve=world.slice()
  for(let i=1;i<world.length;i++){
   const t=i/rate
   for(const [a,b,k] of bends)if(t>a&&t<b)curve[i]=k*S(Math.PI*(t-a)/(b-a))
   heading[i]=heading[i-1]+curve[i]/rate
   world[i]=world[i-1]+(heading[i]+heading[i-1])/(2*rate)
  }
  const rng=random(2101)
  for(const side of [-1,1]){
   for(let t=-1;t<194;t+=.22+rng()*.51){
    const x=side*(1.55+rng()*1.7)
    if(t>86&&t<100||side<0&&t<36&&t%15<9)continue
    const winter=smooth(94,144,t)
    let id=rng()<winter?(rng()<smooth(115,158,t)?3:2):rng()<.35?0:1
    decor.push({t,x,k:'w'+id,h:225+rng()*207,dir:rng()<.5?-1:1})
    if(rng()<.5)decor.push({t:t+.08,x:x*1.52,k:'w'+id,h:280+rng()*190,dir:-side})
   }
   for(let t=-1;t<193;t+=.13+rng()*.31){
    const k=t>164||rng()<smooth(89,150,t)?'w6':t>40&&rng()<.14?'w5':
      ['garden4','garden7','garden10','garden12','garden13'][Math.floor(rng()*5)]
    decor.push({t,x:side*(1.14+rng()*.58),k,h:k==='w6'?37+rng()*54:k==='w5'?75+rng()*68:24+rng()*59,dir:rng()<.5?-1:1})
   }
  }
  // Future concert clearing: twin vine-covered boulders, uprooted root
  // fan, fallen timber on the left, broken ring of snow on the right.
  for(const [t,x,k,h] of [[86,-1.7,7,125],[88,1.65,5,129],[89,-1.85,4,68],
   [92,-2.6,5,201],[92.7,-1.6,5,160],[94,1.9,7,174],[95,1.31,6,40],
   [96,-1.7,4,72],[97,1.46,6,62],[99,-2,7,175]])decor.push({t,x,k:'w'+k,h,dir:1})
  const traps=['garden12','garden13','puddle19','w4']
  for(let t=8,i=0;t<178;t+=2.65+rng()*2.2,i++){
   const x=[-.58,0,.58][Math.floor(rng()*3)],k=traps[i%4]
   objects.push({t,x,k,h:[60,69,34,52][i%4],width:[.29,.29,.43,.48][i%4]})
   if(i%2===0)for(let j=0;j<3;j++)
    objects.push({t:t-1.42+j*.47,x:(x>0?-.43:.43)+.08*j,k:'prop0',h:43,width:.32,id:'drift/'+i+'/'+j})
  }
  for(const list of [objects,decor])list.sort((a,b)=>a.t-b.t)
 }
 function sample(table,t){
  const a=clamp(t*rate,0,table.length-2),i=Math.floor(a)
  return table[i]+(a-i)*(table[i+1]-table[i])
 }
 function begin(r){
  for(const o of objects)o.picked=false
  Object.assign(r,{x:0,v:0,turn:0,slide:0,cam:0,yaw:0,hit:0,hp:maxHP(),gathered:0,next:0,out:0,edge:0,wet:0})
 }
 function move(r,dt){
  const t=r.time,steer=+!!keys.right-!!keys.left
  const drift=keys.down||keys.jump
  const bend=sample(curve,t)
  // Heading reacts before the centre of mass. A planted paddle increases
  // yaw authority while the rear carries its previous lateral velocity.
  r.turn+=(steer-r.turn)*(1-Math.exp(-dt*11))
  r.slide+=((drift?steer:0)-r.slide)*(1-Math.exp(-dt*(drift?4.7:3.6)))
  const traction=r.wet>t?1.55:drift?2.45:5.25
  const desired=1.02*r.turn+.49*r.slide-.84*bend
  r.v+=(desired-r.v)*(1-Math.exp(-traction*dt))
  r.x+=r.v*dt
  if(Math.abs(r.x)>.98){
   r.x=Math.sign(r.x)*.98
   if(r.v*r.x>0)r.v*=.42
   r.edge=t+.16
  }
  r.cam+=(r.x-r.cam)*(1-Math.exp(-3.7*dt))
  r.yaw+=(sample(heading,t)-r.yaw)*(1-Math.exp(-5.4*dt))
  while(objects[r.next]?.t<=t){
   const o=objects[r.next++]
   if(Math.abs(o.x-r.x)>o.width)continue
   if(o.id){
    o.picked=true;if(rehearsal||db.foundCaps.includes(o.id)){r.gathered++;sfx(710,.16,1350)}
    else collectExtra(o.id,r)
    r.pick=t+.25
   }else if(o.k==='puddle19'){r.wet=t+.72;r.v+=r.x>0?.44:-.44;noise(.15,.35)}
   else if(t>r.hit){
    r.hit=t+1.4;r.v=r.x>o.x?.68:-.68;r.hp--;sfx(126,.2,48)
    if(!r.hp){r.finish='lost';music.pause();break}
   }
  }
 }
 function tick(r,dt){
  if(r.finish){r.out+=dt;return}
  if(music.seeking||track!==driftTrack||!Number.isFinite(music.duration))return
  const to=music.currentTime
  while(!r.finish&&to>r.time+1e-8){
   const step=Math.min(1/120,to-r.time);r.time+=step;move(r,step)
  }
  if(!r.finish&&music.ended){
   r.finish='snow';r.out=0
   if(!rehearsal){db.complete6=true;save()}
  }
 }
 // Paint a periodic surface once. Project texels at their world depth.
 function soil(season){
  const tile=plane(1024,1024),g=tile.getContext('2d'),rng=random(103)
  const [grass,earth,light,dark,verge]=[
   ['#7b8b32','#b18055','#ffd985','#4e372b','#bab445'],
   ['#869087','#927461','#ffe1b5','#45394c','#bcc7bf'],
   ['#b2c8e5','#aebbd2','#fff9ec','#46577c','#ebf8ff']][season]
  g.fillStyle=grass;g.fillRect(0,0,1024,1024)
  for(let i=0;i<1024;i++){
   const off=7*S(i*.02454369)+3*S(i*.098175)
   g.fillStyle=verge;g.fillRect(311+off,i,406,1)
   g.fillStyle=earth;g.fillRect(328+off+rng()*6,i,369-2*off,1)
  }
  for(const x of [386,589]){
   const band=g.createLinearGradient(x,0,x+60,0)
   band.addColorStop(0,dark+'00');band.addColorStop(.38,dark+'49');band.addColorStop(1,dark+'00')
   g.fillStyle=band;g.fillRect(x,0,60,1024)
  }
  for(let i=0;i<44000;i++){
   const x=rng()*1024,y=rng()*1024,d=Math.abs(x-512),leaf=d>175+rng()*34
   g.globalAlpha=.07+rng()*.31
   g.fillStyle=rng()<.45?dark:leaf&&rng()<.4?grass:light
   const w=1+rng()**4*12,h=rng()*6+1
   g.fillRect(x,y,w,h)
   if(leaf){g.fillRect(x+w,y-h,w*.58,h*1.5)}
   else if(w>10){g.fillStyle=dark;g.fillRect(x,y+h,w,2)}
  }
  return tile
 }
 const horizon=107,pivot=296,span=189,half=184
 function scale(d){return 1/(1+d*1.09)}
 function project(r,d,s){
  return 320+half*s*(sample(world,r.time+d)-r.origin-d*r.yaw-r.cam*.79)
 }
 let groundMix,blendStep=-1
 function ground(t){
  const step=Math.round(96*smooth(88,151,t))
  if(step%48===0)return strips[step/48]
  if(!groundMix)groundMix=plane(1024,1024)
  if(blendStep!==step){
   const g=groundMix.getContext('2d')
   const i=Math.floor(step/48)
   g.drawImage(strips[i],0,0)
   g.globalAlpha=step%48/48;g.drawImage(strips[i+1],0,0);g.globalAlpha=1
   blendStep=step
  }
  return groundMix
 }
 function landscape(r){
  const t=r.time,mountains=smooth(32,86,t),winter=smooth(91,148,t)
  const sky=assets.range
  const dx=-68+32*S(r.yaw*.45)-r.cam*7
  // The ridge rises beyond the lake. Only the distant weather changes.
  if(mountains<1)c.drawImage(sky,0,0,1536,506,dx,-70,780,257)
  if(mountains){
   c.globalAlpha=mountains
   const w=790+150*winter
   c.drawImage(sky,0,515,1536,509,dx-(w-780)/2,151-w*.318+20*(1-mountains),w,w*.332)
   c.globalAlpha=1
  }
  const bank=clamp(2*r.slide-.7*r.v,-3,3)
  const frost=smooth(88,144,t)
  c.fillStyle='rgb('+R(123+55*frost)+','+R(139+61*frost)+','+R(50+179*frost)+')'
  c.fillRect(0,126,640,235)
  const turf=ground(t)
  for(let y=126;y<360;y+=2){
   const s=(y-horizon)/span,d=(1/s-1)/1.09,centre=project(r,d,s)+bank*(1-s)
   const pos=t+d,v=((Math.floor(-pos*620)%1024)+1024)%1024
   const u=centre-512*s,w=1024*s
   const slice=Math.min(1024-v,Math.ceil(6/(s*s)))
   // Continue verge to the viewport even where the tangent of an S bend
   // puts the projected centreline completely outside the frame.
   if(u>0||u+w<640){
    const l=clamp(u,0,640),a=clamp(u+w,0,640)
    if(l>0)c.drawImage(turf,0,v,290,slice,0,y,l,2)
    if(a<640)c.drawImage(turf,734,v,290,slice,a,y,640-a,2)
   }
   c.drawImage(turf,0,v,1024,slice,u,y,w,2)
  }
  const glow=c.createLinearGradient(0,126,0,184)
  glow.addColorStop(0,t<90?'#e6d3acbb':'#b4d2ecbe');glow.addColorStop(1,'#e1edee00')
  c.fillStyle=glow;c.fillRect(0,126,640,58)
 }
 function level(img,height){
  // Never upscale the cache. Use original artwork for close views.
  while(img.height>=height*2&&img.height>=72){
   if(!mip.has(img)){
    const small=plane(Math.ceil(img.width/2),Math.ceil(img.height/2))
    small.getContext('2d').drawImage(img,0,0,small.width,small.height)
    mip.set(img,small)
   }
   img=mip.get(img)
  }
  return img
 }
 function blit(img,x,y,h,dir){
  const w=h*img.width/img.height
  if(x+w*.5<0||x-w*.5>640)return
  img=level(img,h*canvas.height/360)
  if(dir<0){c.save();c.translate(x,y);c.scale(-1,1);c.drawImage(img,-w/2,-h,w,h);c.restore()}
  else c.drawImage(img,x-w/2,y-h,w,h)
 }
 function item(r,o,play){
  const d=o.t-r.time,s=scale(d),x=project(r,d,s)+o.x*half*s,y=horizon+span*s
  let h=o.h*s
  if(x< -h*2||x>640+h*2)return
  if(d>6.2)c.globalAlpha=clamp((8-d)/1.8,0,1)
  const img=assets[o.k]||A[o.k]
  if(o.id){
   if(o.picked)return
   const halo=c.createRadialGradient(x,y-h/2,1,x,y-h/2,h*.85)
   halo.addColorStop(0,'#ffff81ef');halo.addColorStop(1,'#ffd05500')
   c.fillStyle=halo;c.fillRect(x-h,y-1.5*h,h*2,h*2)
   h*=1+.04*S(r.time*8)
  }
  if(play&&o.k!=='puddle19')shadow(x,y,h*.4)
  blit(img,x,y+(o.k==='w4'?h*.04:0),h,o.dir)
  c.globalAlpha=1
 }
 function last(list,t){
  let a=0,b=list.length
  while(a<b){const m=(a+b)>>1;if(list[m].t<=t)a=m+1;else b=m}
  return a-1
 }
 function scenery(r){
  const from=r.time-.39
  let i=last(decor,r.time+8),j=last(objects,r.time+8)
  while(i>=0||j>=0){
   const obj=i<0||j>=0&&objects[j].t>decor[i].t
   const o=obj?objects[j--]:decor[i--]
   if(o.t<from)break
   item(r,o,obj)
  }
 }
 function sparks(r,x,y,count,side){
  const snow=r.time>121
  for(let i=0;i<count;i++){
   const a=(r.time*2.7+i*.618)%1
   const px=x+side*a*(15+(i*29%59)),py=y+a*42-4*a*(1-a)*(i%26+9)
   c.globalAlpha=(1-a)*.85
   const col=snow?'#f7ffff':r.wet>r.time?'#a0dcff':i%6===0?'#99ac38':i%3?'#dda861':'#875531'
   const l=1+a*(i%9)
   rect(px,py,l,l*.67,col)
  }
  c.globalAlpha=1
 }
 function crew(r){
  const time=r.time,yaw=r.turn*.31+r.slide*.88+r.v*.16
  const side=yaw<0?-1:1,drifting=Math.abs(yaw)>.63,bank=Math.abs(yaw)>.17
  const cycle=time*2.9,phase=Math.floor(cycle*4)%4
  const frame=(drifting?3:bank?6:0)+[0,1,2,1][phase]
  const x=320+half*(r.x-r.cam*.79),y=pivot+15
  const bob=2.7*S(cycle*2*Math.PI),h=bank?135:144
  const img=assets['r'+frame],w=h*img.width/img.height
  shadow(x,y-2,45)
  if(r.hit>time&&S(time*29)>0)c.globalAlpha=.67
  blit(img,x,y+bob,h,side);c.globalAlpha=1
  if(bank){
   const ex=x+side*w*[0,0,0,.393,.377,.342,.332,.386,.358][frame],ey=y+bob-h*[0,0,0,.785,.779,.810,.766,.765,.781][frame]
   c.save();c.globalCompositeOperation='lighter'
   for(let j=0;j<2;j++){
    const dx=ex+side*(64+6*S(time*19)),dy=ey-(12+j*4+S(time*9)*5)
    const glow=c.createLinearGradient(ex,ey,dx,dy)
    glow.addColorStop(0,'#9bff55');glow.addColorStop(1,'#22ff6000')
    c.strokeStyle=glow;c.lineWidth=j?1.2:3
    c.beginPath();c.moveTo(ex,ey);c.lineTo(dx,dy);c.stroke()
   }
   c.restore()
  }
  for(const d of [-1,1])sparks(r,x+d*19-side*Math.abs(yaw)*17,y-5,drifting||r.edge>time?32:12,d)
  if(drifting)sparks(r,x+side*w*.36,y-14,18,side)
 }
 function snow(r){
  const storm=smooth(113,169,r.time)
  for(let i=0;i<storm*133;i++){
   const z=.4+(i%11)*.1,y=(i*111+r.time*100*z)%365
   const x=((i*223-r.time*138*z+69000)%660)-10
   rect(x,y,2*z,z*1.6,'#f7ffffdb')
  }
 }
 function hud(r){
  const f=clamp(r.time/(music.duration||183.389),0,1)
  box(6,5,157,39)
  label('Глава VI',84,16,12,gold)
  label('Мы валим боком на Медведе',84,32,10)
  box(173,8,247,21)
  rect(184,17,223,3,'#55433b');rect(184,17,223*f,3,gold)
  for(let v of [marks.foothills,marks.clearing,marks.forest,marks.banks])rect(184+223*v/183.389,14,2,9,'#ffecb4')
  blit(A['wildbear'+(Math.floor(r.time*8)%4)],184+223*f,32,28,1)
  box(428,5,154,29)
  for(let i=0;i<maxHP();i++)label('♥',440+i*15,20,16,i<r.hp?'#ff5257':'#6d4948')
  blit(A.prop0,530,30,22,1);label('× '+r.gathered,557,20,14,r.pick>r.time?gold:white)
  if(!paused&&!r.finish){
   if(r.award&&r.time>0&&r.time<4)label('В коллекции · «А теперь поёт Медведь»',321,49,12,gold)
   button('Ⅱ',610,24,46,41,pause)
   if(touch){
    button('',43,313,72,72,'left',keys.left);button('',124,313,72,72,'right',keys.right)
    button('Занос',577,313,110,72,'down',keys.down)
    label('Занос',577,338,12,gold)
   }else{
    box(9,303,145,47);label('← →   A D   •   поворот',81,316,12)
    label('↓   S   •   занос',81,335,13,gold)
   }
  }
 }
 function draw(r){
  r.origin=sample(world,r.time)
  c.save();c.imageSmoothingQuality='low'
  landscape(r);scenery(r);crew(r);snow(r)
  if(r.time>180){
   const s=scale(Math.max(0,(music.duration||183.389)-r.time))
   blit(assets.w6,320,125+s*222,270*s,1)
   if(r.finish==='snow'){
    const a=clamp(r.out/.58,0,1)
    for(let i=0;i<78;i++){
     const x=320+S(i*77)*a*260,y=284-a*(i*61%260)+a*a*112
     rect(x,y,3+i%7,3+i%5,'#f4fcff')
    }
   }
  }
  c.restore();hud(r)
  if(r.finish&&(r.finish==='lost'||r.out>.65)){
   box(140,106,360,144)
   label(r.finish==='lost'?'Сбились с дороги!':'Вот так сугроб!',320,137,22,gold)
   label('Мухоморы   '+r.gathered,320,168,16)
   button('Заново',244,211,136,42,startVI);button('В меню',396,211,136,42,()=>go('menu'))
  }
 }
 return {prepare,begin,tick,draw,marks}
})()
