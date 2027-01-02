// Act III. World heights are measured down from the first snowfield.
window.frostVII=(()=>{
 const art={},end=16600
 const mix=(l,h,x)=>{const a=clamp((x-l)/(h-l),0,1);return a*a*(3-2*a)}
 const between=(x,a,b,d=180)=>mix(a-d,a,x)*mix(b+d,b,x)
 const zones=['Заснеженная чаща','Замёрзшее озеро','Ледяной овраг','Промёрзшая чаща','Предгорья']
 const zone=x=>x<3240?0:x<6390?1:x<9800?2:x<13250?3:4
 // Left, right, walkable surface, material. Short top ledges are one-way.
 const ground=[
 [0,930,0],[930,1360,0,'deep'],[1360,1670,-38],[1670,1870,-82],[1870,2380,-36],
 [2380,2800,0,'deep'],[2800,3240,0],[3240,3560,32,'ice'],[3612,3776,32,'ice'],[3834,4008,32,'ice'],[4053,4140,32,'ice'],
 [4140,4370,7],[4370,4740,32,'ice'],[4802,4984,32,'ice'],[5034,5220,32,'ice'],[5220,5530,0],
 [5530,5810,32,'ice'],[5868,6024,32,'ice'],[6071,6190,32,'ice'],[6190,6520,0],
 [6548,6770,-48],[6800,6970,-104],[7006,7180,-155],[7216,7520,-204],
 [7552,7800,-253],[7835,8130,-307],[8160,9130,-307,'ice',244/970],
 [9130,9330,-63],[9362,9580,-119],
 [9615,9800,-174],[9800,10380,-174],[10380,10730,-132,'deep'],[10730,11200,-132],
 [11200,11460,-168],[11460,11720,-218],[11720,12160,-218],[12160,12550,-183,'deep'],
 [12550,12950,-183],[12950,13370,-221],[13400,13640,-269],[13672,13900,-318],
 [13932,14210,-368],[14236,14600,-315],[14600,14950,-315,'ice'],[15005,15202,-315,'ice'],[15262,15390,-315,'ice'],
 [15390,15620,-357],[15650,15920,-408],[15955,16120,-457],[16148,16980,-503]]
 const ledges=[[1090,1260,-55],[2000,2210,-93],
 [8370,8550,-323],[8580,8770,-367],[8805,9030,-399],[9060,9220,-350],[9250,9390,-292],[9415,9540,-229],
 [11960,12120,-279],[13830,13980,-384],[14370,14560,-379]]
 // Only the open leads in the lake have no floor. The cuts in
 // granite used to be gaps even where the painted snow joined the steps.
 for(let i=1;i<ground.length;i++){
  const a=ground[i-1],b=ground[i]
  if(a[1]>6400&&a[3]!=='ice')a[1]=b[0]
 }
 for(const a of ground)if([0,1870,2800,7216,9130,9800,11720,12950,14236,15390].includes(a[0]))a[3]='deep'
 ledges.push([6550,6690,-75],[6730,6895,-143],[6900,7050,-219],[7080,7225,-268],
  [7260,7420,-319],[7450,7590,-365],[7630,7780,-406],[7820,7960,-368])
 // Additional shelves form continuous climbing lines above the hollows.
 ledges.push([1290,1440,-103],[1480,1650,-144],[1690,1840,-177],[1870,1990,-137],
  
  
  [13000,13135,-272],[13164,13330,-323],[13362,13530,-378],[13560,13794,-423],
  [15450,15604,-409],[15637,15820,-465],[15855,16020,-521],[16055,16220,-561])
 // Independent one-way ledges stay flat. Round only contiguous bedrock joins.
 // The ski run retains its exact grade, and the lake cracks remain open.
 for(let i=1;i<ground.length;i++){
  const l=ground[i-1],r=ground[i]
  if(l[1]!==r[0]||l[4]||r[4]||l[2]===r[2])continue
  const w=Math.min(99,(l[1]-l[0])*.45,(r[1]-r[0])*.45)
  const join=[r[0]-w,r[0]+w,l[2],r[2]]
  l.exit=r.entry=join
 }
 const folds=[[30,496,-29],[706,1320,38],[1850,2330,-18],[2400,2960,32],
  [9740,10240,42],[10390,10720,25],[10980,11350,-22],[11620,12150,31],
  [13045,13300,18],[16180,16268,-6],[16400,16800,32]]
 function at(a,x){
  if(a[4])return a[2]+a[4]*(x-a[0])
  if(!a.solid)return a[2]
  const j=a.entry&&x<a.entry[1]?a.entry:a.exit&&x>a.exit[0]?a.exit:null
  let y=j?j[2]+(j[3]-j[2])*mix(j[0],j[1],x):a[2]
  for(const [lo,hi,h] of a.folds)if(x>lo&&x<hi)y+=h*S(Math.PI*(x-lo)/(hi-lo))**2
  return y
 }
 for(const a of ground){
  a.solid=true;a.folds=folds.filter(([lo,hi])=>lo<a[1]&&hi>a[0])
 }
 // One granite shoulder, climbed from the eastern end. The lower path stays open.
 const fireTop=-408
 const upper=[
  [11035,11445,fireTop],[11445,11548,-360],[11548,11685,-310],[11685,11797,-258]]
 const shoulder=x=>upper.find(a=>x>=a[0]&&x<a[1])
 ledges.unshift(...upper)
 const floors=[...ground,...ledges].sort((a,b)=>a[2]-b[2])
 const base=x=>ground.find(a=>x>=a[0]&&x<a[1])||ground.find(a=>a[0]>x)||ground.at(-1)
 const sites={fox:12420,glade:11230,wall:14000,pass:end}
 const fires=[3110,5360,8010,10835,sites.glade,12810,14452]
 const leads=ground.slice(1).flatMap((b,i)=>ground[i][1]<b[0]?[[ground[i][1],b[0],b[2]]]:[])
 const fireY=x=>x===sites.glade?fireTop:at(base(x),x)
 const arches=[1530,7310,10232,11010,11930,12597,14108]
 const caves=[2710,5250,7950,10460,15520]
 const drifts=[[0,488,1],[763,1360,.9],[1930,2300,.78],[2380,2780,.9],[2810,3010,.7],
  [7216,7520,.88],[9130,9345,.7],[9790,10320,.92],[10380,10730,1],
  [10950,11200,.77],[11720,12160,.96],[12175,12372,.68],[12500,12690,.8],
  [12950,13370,1],[14236,14357,.72],[15390,15620,.93],[15700,16050,.86]]
 function depth(x,a){
  if(!a?.solid||x<a[0])return 0
  // Share one world-space contour across the old ice/snow boundary.
  const tongue=between(x,15285,15427,35)
  for(const [l,h,k] of drifts)if(x>=l&&x<h){
   const w=Math.min(96,(h-l)*.31)
   return Math.max(tongue,k*between(x,l+w,h-w,w)*(.82+.13*S(x*.027)+.05*S(x*.095)))
  }
  return tongue
 }
 // One encounter clock per creature. Wind-up is always visible before contact.
 const encounters=[[907,'root'],[2260,'boar'],[4580,'thorn'],[6260,'root'],
  [6930,'stump'],[9610,'thorn'],[9950,'root'],[10570,'stump'],[11212,'boar'],
  [11550,'root'],[12180,'thorn'],[13204,'stump'],[13700,'root'],[15176,'thorn'],[15901,'boar']]
 const obstacles=[[1752,29],[2600,28],[3390,25],[4340,22],[5600,23],
  [8490,26],[8920,27],[10690,29],[13084,28],[14734,25],[15760,31],
  [2110,22,-93],[7490,19,-365],[13595,22,-423]]
 const floorOf=(u,h)=>h??lip(u)
 function initFoes(r){
  r.foes=encounters.map(([home,type])=>({home,type,x:home,dir:-1,bonds:3,stage:r.cleared.includes(home)?'clear':'sleep',clock:0}))
  r.pushOff=0;r.braking=false;r.rest=null;r.driftJump=false
 }
 const contact=r=>r.swing<=.30&&r.swing>.16
 function foes(r,dt){
  for(const a of r.foes){
   const {type,home}=a,animal=type==='boar',moving=animal||type==='stump'
   if(Math.abs(r.x-home)>390)continue
   const dx=r.x-a.x,d=Math.abs(dx),y=lip(a.x),dy=y-r.y
   const change=stage=>{a.stage=stage;a.clock=0}
   a.clock+=dt
   if(a.stage==='clear'){
    if(animal&&a.retreat){
     const step=Math.min(a.retreat,dt*51)
     a.x+=a.dir*step;a.retreat-=step
    }
    continue
   }
   if(a.stage==='hit'){
    if(a.clock>(animal?.95:.45))change('clear')
    continue
   }
   if(a.stage==='sleep'){
    if(d>(type==='thorn'?212:163)||Math.abs(dy)>113)continue
    a.dir=Math.sign(dx)||1;change('watch')
   }
   if(animal&&a.stage==='recoil'&&a.clock>.56)change('watch')
   if(contact(r)&&(!animal||!r.tapped)&&d<81&&dy<55&&dy>-51&&dx*r.dir<=0){
    if(animal){
     r.tapped=true
     if(--a.bonds){
      a.plan=null;change('recoil')
      burst(r,a.x,y-22,9,true);noise(.81,.13,.024)
      continue
     }
    }
    change('hit');r.cleared.push(home);burst(r,a.x,y-27,19,true)
    sfx(animal?350:590,.2,animal?840:148,'triangle',.023)
    if(animal){a.plan=null;a.dir=Math.sign(a.x-r.x)||1;a.retreat=Math.max(0,Math.min(49,120-(a.x-home)*a.dir));r.until=r.time+1.6;r.notice='Лозы отпустили кабана!'}
    storeRun(r);continue
   }
   if(animal){
    if(a.stage==='watch'||a.stage==='rest'){
     if(!a.plan){
      a.plan=Math.random()<.48?'shake':'bolt'
      a.dir=Math.random()<.6?Math.sign(dx)||1:-Math.sign(dx)||-1
      a.span=.33+Math.random()*.42
     }
     if(a.plan==='bolt'){
      a.x=clamp(a.x+dt*a.dir*106,home-96,home+96)
      if(Math.abs(a.x-home)>=96)a.dir=-Math.sign(a.x-home)
     }
     if(a.clock>a.span){
      a.plan=null;a.dir=Math.sign(r.x-a.x)||1
      if(a.stage==='rest'||d>174)change('watch')
      else{change('warn');burst(r,a.x,y-6,9);noise(.81,.17,.022)}
     }
    }else if(a.stage==='warn'){
     if(a.clock>.63)change('lash')
    }else if(a.stage==='lash'){
     a.x=clamp(a.x+a.dir*(66+201*mix(0,.18,a.clock))*dt,home-120,home+120)
     if(d<31&&dy>=-15&&dy<36&&!r.frozen&&!r.fire&&!r.immune){hurt(r);change('rest')}
     else if(a.clock>.53||Math.abs(a.x-home)>=120)change('rest')
    }
    continue
   }
   if(a.stage==='watch'){
    if(moving&&d>55)a.x+=a.dir*22*dt
    if(a.clock>(type==='stump'?.12:.25)){change('warn');burst(r,a.x,y-13,8);noise(.81,.17,.022)}
   }else if(a.stage==='warn'){
    if(a.clock>(type==='thorn'?.48:type==='stump'?.32:.38))change('lash')
   }else if(a.stage==='lash'){
    if(moving)a.x=clamp(a.x+dt*a.dir*64,home-79,home+79)
    if(d<(type==='root'?34:25)&&dy>=-15&&dy<43&&!r.frozen&&!r.fire&&!r.immune){
     hurt(r);change('rest');continue
    }
    if(a.clock>(type==='thorn'?.74:.69))change('rest')
   }else if(a.stage==='rest'){
    if(moving)a.x+=clamp(home-a.x,-36*dt,36*dt)
    if(a.clock>1.31)change('sleep')
   }
  }
 }
 function danger(r,a){
  const {x,type,stage,clock,dir}=a,y=lip(x),animal=type==='boar'
  const warning=stage==='warn',attack=stage==='lash',hit=stage==='hit',done=stage==='clear'
  if(done&&!animal)return
  const charge=warning||stage==='watch',motion=attack||charge||hit
  const j=hit?Math.floor(clock*6):attack?2:charge?1:0
  c.save();c.translate(x,y)
  oval(0,0,20,3,'#2b3b6480')
  if(warning){
   haze(0,-16,34,'#f77a278c')
   label('!',0,-76+2*S(clock*19),21,'#ffd680')
  }
  if(hit){const recoil=S(Math.PI*Math.min(1,clock/.45));c.translate(-dir*9*recoil,-6*recoil);if(!animal)c.globalAlpha=1-mix(.21,.45,clock)}
  if(animal){
   const recoil=stage==='recoil',kick=warning?mix(.38,.63,clock):0
   let f=0,tilt=0,dx=0,dy=0
   if(done){
    f=a.retreat?7+Math.floor(clock*6)%2:clock%4.3>3.1?8:7
    tilt=.017*S(clock*2.7)
   }else if(hit)f=clock<.38?6:7
   else if(recoil){
    f=clock<.2?1:0;dx=-6*S(Math.PI*clock/.56);tilt=-.12*S(9*clock)
   }else if(warning){
    f=clock<.16?1:2;dx=-6*kick;tilt=.09*kick+.022*S(clock*27)
   }else if(attack||a.plan==='bolt'){
    const stride=attack?clock*4.3-.21:clock*3
    const u=stride-Math.floor(stride)
    f=stride<0?2:[3,5,4,5][Math.floor(u*4)]
    dy=-4*Math.max(0,S(6.283*u));tilt=.043*S(6.283*u-1)
   }else if(a.plan==='shake'){f=Math.floor(clock*7)%2;tilt=.08*S(clock*17)}
   const img=art['hog'+f]
   paint(img,dx*dir,dy+1,76*img.height/img.width,-dir,tilt*dir)
  }else if(type==='stump'){
   const k=attack&&clock<.27?2:warning?1:motion||stage==='rest'?Math.floor(clock*6)%2:0
   paint(art['foe'+(6+k)],0,2,57,-dir,warning?.054*S(clock*24):attack?-.1:0)
  }else{
   const k=hit?Math.max(0,2-j):j
   const h=[22,41,57][k]
   paint(art['foe'+(type==='thorn'?3+k:k)],0,3,h,-dir,warning?.07*S(clock*25):0)
  }
  c.restore()
 }
 // A queued ice push survives the last few pixels of a lip. Only the
 // launch phase is delayed, with the same vertical impulse as on foot.
 function moveVII(r,dir,slope,deep,root,dt){
  const ice=r.ice,charge=r.pushOff>0
  const incline=slope||0
  const speed=(incline?330:ice?227:r.floor?.solid?166:186)*(1-deep*.48)*(r.heat<26?.82:1)*(r.duck?.6:1)
  r.braking=!!(ice&&dir&&dir*r.v<0)
  if(dir&&(!ice||dir*r.v>=0)&&(!r.driftJump||dir*r.v>=0))r.dir=dir
  const gust=dir||!r.on?r.wind*9:0
  if(ice){
   const pull=incline*628
   if(dir){
    const force=r.braking?264:297
    r.v+=clamp(dir*speed-gust-r.v,(-force+pull)*dt,(force+pull)*dt)
   }else if(incline)r.v+=clamp(Math.sign(incline)*speed-r.v,-Math.abs(pull)*dt,Math.abs(pull)*dt)
   else r.v-=clamp(r.v,-104*dt,104*dt)
  }else if(!r.on&&r.driftJump){
   const steer=dt*(dir*r.v<0?300:Math.abs(r.v)<165?380:24)
   if(dir)r.v+=clamp(dir*166-r.v,-steer,steer)
  }else{
   const aim=!r.on&&!dir?r.v:dir*speed-gust
   const force=r.on?1620:Math.abs(r.v)>185&&dir*r.v>0?34:880
   r.v+=clamp(aim-r.v,-force*dt,force*dt)
  }
  r.grace=r.on?.105:Math.max(0,r.grace-dt)
  if(r.buffer>0&&r.grace>0&&!root&&!r.duck&&!charge){
   r.pushOff=ice?7/120:dt;r.driftJump=ice;r.buffer=0
  }
  if(r.pushOff>0){
   if(charge)r.pushOff=Math.max(0,r.pushOff-dt)
   else if(!ice)r.pushOff=0
   if(r.pushOff<1e-6){
    r.vy=-395;r.grace=r.buffer=r.pushOff=0;r.on=false
    burst(r,r.x,r.y,ice?9:6,ice);sfx(244,.09,422,'triangle',.009)
   }
  }
  r.buffer=Math.max(0,r.buffer-dt)
 }
 // Small solid barriers have a top and two faces. A high route never
 // blocks someone walking underneath it.
 function barrier(r,ox,oy){
  let perch
  for(const a of obstacles){
   const [u,h,z]=a
   if(Math.abs(r.x-u)>30)continue
   const bottom=floorOf(u,z),top=bottom-h
   if(z!=null&&oy>bottom+3)continue
   if(oy<=top+.01&&r.y>=top&&r.vy>=0){
    perch=a.surface??=[u-30,u+30,top];continue
   }
   if(oy>top&&Math.abs(ox-u)>=30&&r.y>top){
    r.x=u+Math.sign(ox-u)*30;r.v=0
   }
  }
  return perch
 }
 function under(x,y,pad=0){
  return arches.some(u=>Math.abs(x-u)<53+pad&&Math.abs(y-lip(x))<51)
 }
 function campParty(r,dir,dt){
  const ready=r.fire&&!dir&&!r.frozen&&!r.duck&&!r.swing&&!r.pushOff&&!r.buffer&&Math.abs(r.v)<3
  if(!ready){r.rest=null;return false}
  const fire=fires.find(u=>Math.abs(r.x-u)<78&&Math.abs(fireY(u)-r.y)<38)
  if(fire===undefined||fire===sites.glade&&!r.visiting)return false
  if(!r.rest){
   const side=fire===sites.glade?1:r.x>fire+6?1:-1
   r.rest={fire,side}
  }
  const b=r.rest
  const tight=fire===sites.glade
  for(const [a,offset,speed] of [[r,tight?37:50*b.side,102],[r.party[1],tight?-27:-52*b.side,156],[r.party[5],tight?108:-17*b.side,181]]){
   const tx=fire+offset
   a.x+=clamp(tx-a.x,-speed*dt,speed*dt)
   const ty=(fire===sites.glade?fireY(fire):lip(a.x))-(!tight&&a===r.party[5]?22:a===r?0:20*between(a.x,fire-30,fire+30,22))
   a.y+=clamp(ty-a.y,-dt*264,dt*264)
   a.move=Math.abs(tx-a.x)>1
   if(a===r){r.dir=-b.side;r.safeY=r.y}
   else a.d=a.move?Math.sign(tx-a.x):b.side
  }
  // Seed the return path from the actual resting places.
  r.trail.length=64
  for(let i=0;i<64;i++){
   const k=i<31?r:r.party[1],l=i<31?r.party[1]:r.party[5],f=Math.min(1,(i<31?i:i-31)/31)
   const node=r.trail[i]??={}
   node.x=k.x+(l.x-k.x)*f;node.y=k.y+(l.y-k.y)*f;node.d=r.dir
  }
  return true
 }
 function winterPose(r,a,i,dir){
  if(!i&&(r.frozen||r.rescue||r.swing||r.secret))return false
  const t=r.time,phase=Math.floor(r.travel/13),hill=lip(a.x)
  const deep=Math.abs(a.y-hill)<6?depth(a.x,base(a.x)):0
  let frame,h,angle=0
  if(r.inside&&i&&r.ice&&r.x<landing){
   frame=i===5?'pal5':'nik'+(phase%6);h=i===5?46:65;angle=.13*S(t*5+i)-.12
  }else if(r.rest&&!a.move&&!r.secret){
   const f=Math.floor(t*2.35+i)%6
   frame=i===5?'pal'+(f<4?3:4):i?'pal'+(f<3?0:1):'glide'+[6,6,7,8,7,6][f]
   h=i===5?67:i?54:63
   angle=.024*S(3*t+i)
  }else if(under(a.x,a.y,i===5?29:19)||!i&&r.duck){
   frame=i===5?'pal5':i?'pal2':'glide5';h=i===5?39:i?37:41
   angle=.025*S(r.travel*.23+i)
  }else if(!i&&r.on&&r.floor?.[3]==='ice'&&(Math.abs(r.v)>.5||r.pushOff)){
   const k=r.pushOff?3:r.braking?2:Math.abs(r.v)<72?1:[0,0,1,1,0,2,1,0][Math.floor(t*3)%8]
   frame='glide'+k;h=[69,78,66,61][k]
   angle=.036*S(t*4.4)
  }else if(deep>.32&&(i?a.move:r.on&&Math.abs(r.v)>3)){
   if(i===5){frame='pal'+(6+phase%2);h=59}
   else if(phase%3===1){frame=i?'pal8':'glide4';h=i?66:76}
   else return false
   angle=.045*S(r.phase*3)
  }else return false
  paint(art[frame],0,0,h,dir,angle)
  if(r.rest){
   const chill=1-r.heat/100
   c.save();c.globalAlpha=.42+.14*S(t*6)
   haze(dir*15,-22,42,'#ffb03a99')
   c.globalAlpha=chill*.76
   for(let j=0;j<12;j++)oval((j*11)%23-11,-h+6+j%4,1.3,1,'#e5faff')
   c.restore()
  }
  return true
 }
 function terrainB(r,inView,front){
  for(const u of arches)if(inView(u)){
   const y=lip(u)
   if(!front){
    paint(art.knot1,u+18,y+6,117,-1)
   }else{
    paint(art.knot0,u,y-48,45)
    // The near end crosses the upper edge only. The clear aperture
    // remains taller than the largest crawling silhouette.
   }
  }
  if(front)return
  for(const [u,h,z] of obstacles)if(inView(u,110)){
   const ice=z==null&&base(u)[3]==='ice'
   const y=floorOf(u,z)
   oval(u,y,31,4,'#1c2a49af')
   if(ice){
    // Dark roots between facets distinguish the ridge from pale blue ice.
    c.save();c.translate(u,y);c.shadowColor='#172342';c.shadowBlur=4;c.shadowOffsetY=-2
    c.drawImage(art.knot2,-30,-h,60,h+2)
    c.shadowBlur=0;c.shadowOffsetY=0
    c.drawImage(art.knot3,-29,3-h,58,h)
    c.restore()
   }else paint(art.knot2,u,y+3,h+3,u%3?1:-1)
  }
  for(const a of r.foes)if(inView(a.x))danger(r,a)
 }

 const spikes=[3490,4530,6100,6630,7680,8300,9020,11402,13456,13874,14614,16172]
 const finds=[782,1180,2090,3020,3950,4460,5040,5780,6670,7050,7860,8650,9480,10060,10500,11560,12460,13130,13890,14480,15265,16000].map(x=>{
  const surface=floors.find(a=>!upper.includes(a)&&x>=a[0]&&x<a[1])
  return {x,y:at(surface,x),id:'frost/'+x}
 })
 const trees=[],distant=[]
 let pending
 async function atlas(name,cols,rows,tag){
  const img=await sheetImage('frost/'+name)
  if(cols===1&&rows===1){art[tag]=img;return}
  const el=document.createElement('canvas'),q=el.getContext('2d',{willReadFrequently:true})
  const ys=name==='verge'?[0,296,565,img.height]:name==='hog'?[0,341,663,img.height]:rows===3?[0,409,808,1254]:name==='bind'?[0,650,1254]:rows===1?[0,img.height]:name==='banks'?[0,314,619,941,1254]:[0,R(img.height/2),img.height]
  for(let row=0;row<rows;row++){
   const xs=name==='scarab'?(row?[0,501,962,img.width]:[0,509,1030,img.width]):name==='groves'?[0,row?508:512,1024,img.width]:name==='verge'?[0,887,img.width]:name==='hog'?[0,row===1?515:512,1024,img.width]:name==='bind'?[0,row?624:770,1254]:rows===3?[0,411,810,1254]:Array.from({length:cols+1},(_,i)=>R(i*img.width/cols))
   for(let j=0;j<cols;j++){
    const w=el.width=xs[j+1]-xs[j],h=el.height=ys[row+1]-ys[row]
    q.drawImage(img,-xs[j],-ys[row])
    const pixels=q.getImageData(0,0,w,h),a=pixels.data
    let l=w,r=0,u=h,b=0
    for(let i=3;i<a.length;i+=4){
     if(name==='pines')a[i]=clamp((a[i]-130)*2.1,0,255)
     if(name==='bind'&&!row&&((i>>2)%w+xs[j]<(450-Math.floor((i>>2)/w))*.39+784)!==!j){a[i]=0;continue}
     if(rows===3||name==='bind')a[i]=clamp((a[i]-131)*2.1,0,255)
     if(name==='nik')a[i]=clamp((a[i]-174)*5,0,255)
     if(a[i]<54){a[i]=0;continue}
     const x=(i>>2)%w,y=Math.floor((i>>2)/w)
     l=Math.min(l,x);r=Math.max(r,x);u=Math.min(u,y);b=Math.max(b,y)
    }
    q.putImageData(pixels,0,0)
    const id=tag+(row*cols+j)
    try{art[id]=await createImageBitmap(el,l,u,r-l+1,b-u+1)}
    catch{
     const copy=new Image(),frame=document.createElement('canvas')
     frame.width=r-l+1;frame.height=b-u+1;frame.getContext('2d').drawImage(el,-l,-u)
     copy.src=frame.toDataURL();await copy.decode();art[id]=copy;frame.width=0
    }
   }
  }
  el.width=0
 }
 function prepare(){
  if(!pending)pending=(async()=>{
   const jobs=[['vault',1,1,'vault'],['karst',3,2,'karst'],['scarab',3,2,'bug'],['groves',3,2,'wood'],['falls',2,2,'fall'],['verge',2,3,'verge'],['hog',3,3,'hog'],['rampart',1,1,'rampart'],['spoor',2,1,'spoor'],['alcoves',1,2,'alcove'],['skate',3,3,'glide'],['party',3,3,'pal'],['bind',2,2,'knot'],['rime',3,3,'foe'],['pines',4,1,'pine'],['boulders',2,2,'shore'],['powder',1,1,'powder'],['guest',3,1,'guest'],['horizon',1,1,'sky'],['north',4,2,'tree'],['banks',2,4,'bank'],
    ['crags',2,2,'crag'],['rock',1,1,'stone'],['glass',4,2,'ice'],['nik',4,2,'nik']]
   const worker=async()=>{while(jobs.length)await atlas(...jobs.shift())}
   await Promise.all([worker(),worker()])
   let seed=21701
   const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
   for(let j=0;j<4;j++)art['tree'+(j+8)]=art['pine'+j]
   // Group by habitat. Do not mirror the previous stand at the next bend.
   for(let j=0;j<6;j++)art['tree'+(j+12)]=art['wood'+j]
   function species(x,group,far=false){
    const sick=!far&&rand()<.72*mix(6950,13700,x)
    const pool=sick?[6,7,15,16,17]:far?[0,1,2,8,9,10,12,13,14]:[0,1,2,8,9,10,11,12,13,14]
    const choices=pool.filter(k=>!group.slice(-4).some(a=>a[2]===k))
    return choices[Math.floor(rand()*choices.length)]
   }
   for(let u=-80;u<end+640;){
    const count=zone(u)===0||zone(u)===3?3:2
    for(let i=0;i<count;i++){
     const x=u,a=base(x)
     u+=57+rand()*74
     if(x<a[0]||a[3]==='ice'||Math.abs(x-sites.wall)<382||
       [615,...fires,16320,...caves,...spikes,sites.fox].some(k=>Math.abs(k-x)<77)||
       between(x,6550,8160)&&rand()<.58)continue
     const id=species(x,trees)
     trees.push([x,at(a,x),id,(i?168:263)+rand()*109,1])
    }
    u+=35+rand()*(u>14500?235:92)
   }
   for(let x=-130;x<end*.55+740;x+=48+rand()*77)
    distant.push([x,106+rand()*144,species(x,distant,true)])
  })().catch(e=>{pending=null;throw e})
  return pending
 }
 function storeRun(r){
  if(rehearsal)return
  if(r.end)db.complete7=true
  db.winter={vault:{inside:!!r.inside,station:r.station,passed:!!r.passed,fromExit:!!r.fromExit,heat:r.heat,layout:2264,
   changes:r.inside?r.dangers.filter(a=>a.type!=='chips'&&(a.spent||a.impact!=null||a.clock&&a.parent)).map(a=>[a.x,a.hp,!!a.spent,!!a.clock]):r.vaultChanges},
   cleared:r.cleared.slice(),games:r.games,losses:r.losses,wonBefore:r.wonBefore,met:r.met,rules:r.rules,
   consoled:r.consoled,twigs:r.twigs?.slice(),hits:r.hits,inspected:r.inspected,pendingDisc:r.pendingDisc,free:r.free,left:r.left,fox:!!r.fox,roar:!!r.roar,heading:r.end||db.winter?.arrived?'forgottenForest':null,gathered:levelCaps(r),camp:r.camp,hp:r.hp,wall:r.wall,arrived:r.end||db.winter?.arrived||false}
  save()
 }
 function spawn(r){
  initFoes(r)
  const x=r.camp,y=fireY(x)
  Object.assign(r,{x,y,v:0,vy:0,dir:1,on:true,rescue:0,depth:0,floor:floors.find(a=>at(a,x)===y&&x>=a[0]&&x<a[1]),safeY:y,heat:100,immune:2.4,
   frozen:false,cracks:0,buffer:0,grace:.09,ice:false,fire:false,shelter:false,
   cam:clamp(x-216,0,end-400),top:y-248,prints:[],dust:[],drops:[],friends:[1,5],party:[],trail:[]})
  for(let i=0;i<100;i++){
   const d=x===sites.glade?-1:1,u=x-i*2*d
   r.trail.push({x:u,y:x===sites.glade?y:at(base(u),u),d})
  }
  r.party[1]={...r.trail[28]};r.party[5]={...r.trail[61]}
  r.stopped=r.time-.4;r.shatter=0;r.swing=0;r.duck=false
  if(r.inside)caveStart(r,false,true)
  else if(x===returnX)partyAt(r,x,y,base(x),1)
 }
 function begin(r,data){
  const past=data?.rounds||[]
  Object.assign(r,{games:data?.games??past.length,losses:data?.losses??0,
   wonBefore:data?.wonBefore??past.includes(true),met:!!(data?.met||past.length||data?.left),
   rules:!!(data?.rules||past.length||data?.left),consoled:!!data?.consoled,twigs:data?.twigs?.slice(),
   hits:data?.hits??(data?.free?6:0),impact:-100,inspected:!!data?.inspected,
   pendingDisc:!!data?.pendingDisc,releaseLine:!!data?.pendingDisc})
  Object.assign(r,{cleared:data?.cleared?.slice()||[],free:!!data?.free,left:data?.left||0,gathered:db.foundCaps.filter(id=>String(id).startsWith("frost/")).length,time:0,fox:!!data?.fox,roar:!!data?.roar,camp:data?.camp===615||data?.camp===16320&&data?.fox?data.camp:data?.camp===11902?sites.glade:data?.camp>sites.fox&&!data.fox?10835:fires.includes(data?.camp)?data.camp:fires.filter(u=>u<=data?.camp&&u!==sites.glade).at(-1)||190,hp:clamp(data?.hp||maxHP(),1,maxHP()),
   wall:!!data?.wall,line:0,wind:0,travel:0,step:0,breeze:0,end:false,lastFall:-2,phase:0})
  const saved=data?.vault
  r.vaultChanges=saved?.changes||[]
  const old=saved&&saved.layout!==2264
  const checkpoint=old&&saved.station>=0?[0,0,1,1,2,2,3,4,5,5,6,6,7,7,8][saved.station]:saved?.station
  if(old){
   const gates=hazardsC.filter(a=>a.type==='gate')
   const previous=r.cleared
   r.cleared=previous.filter(x=>x<slide)
   ;[66232,70524,74611,80247].forEach((x,i)=>{if(previous.includes(x))r.cleared.push(gates[i].x)})
  }
  r.station=stations[checkpoint]?checkpoint:-1
  r.savedHeat=saved?.heat;r.inside=!!saved?.inside;r.fromExit=!!saved?.fromExit
  r.arrivedBelow=r.station>=0
  r.passed=saved?.passed??(data?.camp>=returnX||!!data?.fox)
  if(data?.camp===returnX)r.camp=returnX
  spawn(r);r.savedHeat=null;storeRun(r)
 }
 function burst(r,x,y,count,ice=false){
  for(let i=0;i<count&&r.dust.length<62;i++)r.dust.push({x,y,v:(Math.random()-.5)*155,dy:-40-Math.random()*95,life:.32+Math.random()*.23,ice})
 }
 function hurt(r,fall=false){
  if(!fall&&r.immune>0)return
  r.hp--;r.immune=1.6;sfx(182,.22,54)
  if(r.hp<=0){restorePartyHP(r,()=>{});fall=true}
  if(fall){spawn(r);audio()}
  storeRun(r)
 }
 const [greet,yes,won,lost,heard,freed]=[[["ФЕОФАН", "Здрава будь, путница! Не замёрзла ли одна средь такой стужи?"], ["Drummatix", "Покуда огонь горит, да в душе покой живёт — никакая стужа не страшна"], ["ФЕОФАН", "Мудрёно молвишь. А чем занимаешься?"], ["Drummatix", "Сижу, огонь берегу, да палочки перебираю. Не желаешь ли со мною сыграть?"]], ["ФЕОФАН", "Отчего ж не сыграть? Отогреюсь малость, да и уму-разуму поучусь!"], [["Drummatix", "Вижу, Феофан, не одной лишь балалайкой ты горазд управляться"], ["ФЕОФАН", "Эх, хитрая наука! Тут иной раз надобно хорошенько подумать, прежде чем руку протянуть"], ["Drummatix", "Вот и запомни: всему своё время. И действию, и покою. Возьми на память"]], [["Drummatix", "Иной раз полезно и проиграть. Посиди малость, отогрейся, да ступай с миром"], ["ФЕОФАН", "Благодарствую за тепло да за науку добрую!"]], "Эвон как лёд звенит! Будто песнопение могучее внутри него заточено", "Вот это силушка! Эдаким песнопением и горы ледяные сокрушить можно!"]
 // A completed hand is committed together with rewards. A voluntary break
 // saves the position only when control belongs to the player.
 function award(r,group,id,title){
  if(rehearsal)return
  const list=db.meta[group]??=[]
  if(list.includes(id))return
  list.push(id);r.notice=title;r.until=r.time+4
 }
 function mode(r,s){
  clearInput86();buttons=[];r.secret=s;r.alt=false;r.clock=0;r.buffer=r.v=0
 }
 function leave(r){
  mode(r,'');r.song='';r.immune=1.6;audio()
 }

 function canInspect(r){
  return r.inside&&!r.free&&!r.inspected&&r.on&&!r.frozen&&!r.swing&&r.y===caveY&&Math.abs(r.x-blockX)<105
 }
 function crystal(r){
  const gap=blockX-r.x
  // Only the active sweep of a fresh normal attack can touch the ice.
  if(!r.free&&!r.tapped&&contact(r)&&
     gap*r.dir>=0&&Math.abs(gap)<81&&r.y>=caveY-83&&r.y<=caveY+29){
   if(!r.inspected){r.inspected=true;r.echo=r.time+4}
   r.tapped=true;r.impact=r.time;r.hits++
   burst(r,blockX-r.dir*22,caveY-38,10,true)
   sfx(455+r.hits*132,.36,1540,'triangle',.026);noise(1.7,.24,.048)
   if(r.hits===6){
    r.free=true;r.pendingDisc=true;r.releaseLine=true
    tune([760,1240,1680])
    burst(r,blockX,caveY-56,32,true)
   }
   storeRun(r)
  }
  if(r.releaseLine&&r.time-r.impact>1.3&&!speech&&!r.frozen){
   r.releaseLine=false
   r.echo=r.time+4
   award(r,'discs','shards','Пластинка  •  Осколки')
   r.pendingDisc=false;storeRun(r)
  }
 }
 function nearSecrets(r){
  const warm=Math.abs(r.x-sites.glade)<72&&r.y===fireTop&&r.on
  if(Math.abs(r.x-sites.glade)>112||r.y>fireTop+34)r.visiting=false
  if(!warm||r.frozen||r.visiting||speech)return
  prepareBoard();r.visiting=true;r.dir=-1;r.heat=100;r.camp=sites.glade
  r.song='zamir';audio();mode(r,'offer')
  if(!r.met){r.met=true;say(greet.slice(),()=>{})}
  storeRun(r)
 }
 let boardReady
 function prepareBoard(){
  if(!boardReady)boardReady=Promise.all([atlas('ground',1,1,'ground'),atlas('hands',3,2,'hand'),atlas('right',3,2,'right'),atlas('sticks',6,1,'twig'),atlas('little',4,1,'small')])
   .then(()=>true).catch(()=>{boardReady=null;return false})
  return boardReady
 }
 function choose(r,n){
  r.selected=n>0?r.twigs.slice(-Math.min(3,r.left,n)):[]
  r.point=r.selected.at(0)
 }
 function toggleTwig(r,id){
  if(r.secret!=='pick'||!r.twigs.includes(id))return
  const set=r.selected,i=set.indexOf(id)
  if(i>=0)set.splice(i,1)
  else if(set.length<3)set.push(id)
  else set[set.length-1]=id
  r.point=set.includes(id)?id:set.at(-1)
 }
 // Screen order: near left, near right, far right, far left.
 const restX=[232,390,252,403]
 function deal(r){
  if(!art.ground||!art.hand5||!art.right5||!art.twig5||!art.small3){
   mode(r,'loading')
   prepareBoard().then(ok=>{
    if(winterVII!==r||r.secret!=='loading')return
    if(ok)deal(r)
    else{mode(r,'offer');r.notice='Повтори загрузку или иди дальше';r.until=r.time+5}
   })
   return
  }
  r.left=Number.isInteger(r.left)&&r.left>0&&r.left<=20?r.left:20;r.ai=false;r.heat=100
  r.bugs??=[{u:.15,d:1},{u:-.31,d:1}]
  if(r.twigs?.length!==r.left||new Set(r.twigs).size!==r.left||r.twigs.some(id=>!Number.isInteger(id)||id<0||id>=20))r.twigs=Array.from({length:r.left},(_,i)=>i)
  r.selected=[];r.point=null
  r.wrists=Array.from({length:4},(_,i)=>({x:restX[i],reach:0}))
  mode(r,'pick')
 }
 function respond(r,exit){
  if(exit){
   if(r.secret==='score'&&!r.lastWin&&!r.consoled){
    r.consoled=true;mode(r,'farewell')
    say(lost.slice(),()=>{storeRun(r);leave(r)})
   }else{storeRun(r);leave(r)}
   return
  }
  if(!r.rules){
   r.rules=true
   mode(r,'rules')
   say([yes,['Drummatix','Вот двадцать палочек. Бери по одной, по две аль по три. Кто последнюю возьмёт, тот и проиграл. Тебе начинать!']],()=>{storeRun(r);deal(r)})
  }else deal(r)
 }
 function take(r){
  if(r.secret!=='pick'||!r.selected.length||r.selected.length>3||r.selected.some(id=>!r.twigs.includes(id)))return
  r.ai=false;mode(r,'reach');noise(.65,.23,.015)
 }
 function sticksAI(n,losses){
  const best=(n-1)%4,limit=Math.min(3,n)
  if(!best)return 1+Math.floor(Math.random()*limit)
  // Never deliberately take the last stick if another move is legal.
  const risk=Math.min(.46,.19+.055*Math.max(0,losses-1))
  const other=[1,2,3].filter(k=>k<n&&k!==best)
  if(other.length&&Math.random()<risk)return other[Math.floor(Math.random()*other.length)]
  return best
 }
 function secretTick(r,dt){
  r.clock+=dt;r.heat=100
  r.fuel??=0
  while(r.fuel>0&&r.time>=r.coolAt){
   r.fuel--;r.coolAt+=.46
  }
  r.glow=((r.glow||0)-r.fuel)*Math.exp(-dt*(r.glow>r.fuel?6:11))+r.fuel
  // Follow each new indication from the previous pose, including cancellations.
  if(r.wrists){
   const target=139+19*(r.point??10),index=r.ai?2:1
   const ease=1-Math.exp(-dt*15)
   r.wrists.forEach((w,i)=>{
    const point=i===index&&r.point!=null&&(r.secret!=='reach'||r.clock<.42)
    w.x+=((point?target:restX[i])-w.x)*ease
    w.reach+=(Number(point)-w.reach)*ease
   })
  }
  for(const b of r.bugs||[]){
   b.u+=b.d*dt*(r.time<b.run?.23:.067)
   if(b.u>1||b.d<0&&b.u<0){b.u=-.25-Math.random()*.4;b.d=1}
  }
  if(r.time>(r.ember||0)){
   noise(.34,.88,.012+r.glow*.002);noise(1.6,.044,.027+r.glow*.004)
   r.ember=r.time+(.38+Math.random()*.56)/(1+r.glow*.29)
  }
  if(r.secret==='think'&&r.clock>=r.wait){
   choose(r,sticksAI(r.left,r.losses));mode(r,'reach');noise(.74,.37,.017)
  }
  if(r.secret!=='reach')return
  if(r.clock-dt<.39&&r.clock>=.39)sfx(286,.088,119,'triangle',.022)
  if(r.clock<.86)return
  r.twigs=r.twigs.filter(k=>!r.selected.includes(k))
  r.left=r.twigs.length;r.selected=[];r.point=null
  if(!r.left){
   r.games++;r.lastWin=r.ai;r.losses=r.ai?0:r.losses+1
   const first=r.ai&&!r.wonBefore
   const both=r.ai&&!rehearsal&&!db.meta.discs?.includes('zamir')&&!db.meta.achievements?.includes('sticks')
   if(r.ai){r.wonBefore=true;award(r,'discs','zamir','Пластинка  •  Замиренье')}
   if(r.ai)award(r,'achievements','sticks','Достижение  •  Палочки ведают')
   if(both)r.notice='Замиренье  •  Палочки ведают'
   storeRun(r)
   if(first){
    mode(r,'gift')
    say(won.slice(),()=>mode(r,'score'))
   }else mode(r,'score')
  }else if(r.ai){
   r.ai=false;mode(r,'pick');storeRun(r)
  }else{
   r.ai=true;r.wait=.47+Math.random()*.43;mode(r,'think')
  }
 }
 function secretKey(r,k){
  const shift=k==='right'?1:k==='left'?-1:0
  const go=['enter','space','attack','use','jump'].includes(k)
  if(r.secret==='offer'||r.secret==='score'){
   if(shift)r.alt=shift>0
   if(go)respond(r,r.alt)
  }else if(r.secret==='pick'){
   if(shift)choose(r,clamp(r.selected.length+shift,0,Math.min(3,r.left)))
   if(go)take(r)
   if(k==='down')respond(r,true)
  }
 }
 function notice(r){
  if(r.until>r.time){box(187,55,266,31);fit(r.notice,320,70,14,244,gold)}
 }
 function options(r){
  const result=r.secret==='score'
  box(115,210,410,111)
  fit(result?(r.lastWin?'Победа':'Поражение'):'Сыграть с путницей?',320,236,18,376,gold)
  button(result?'Ещё партию':'Сыграть',223,282,181,43,()=>respond(r,false),!r.alt)
  button('В путь',416,282,177,43,()=>respond(r,true),r.alt)
 }
 function hearth(t,k){
  // Separate tongues drift at different frequencies. Their phase survives refuelling.
  c.save();c.globalCompositeOperation='lighter'
  haze(49,169,74+14*k,'#eb561939')
  for(let i=0;i<9;i++){
   const p=t*(5+i*.38)+i*17,x=30+i*5+2*S(p),y=178+5*S(i*7)
   const h=(33+12*k+7*S(p)+5*S(1.86*p))*(1-.12*Math.abs(i-4))
   const bend=(4+k)*S(.72*p)+3*S(t*4),w=5+k*.6
   c.beginPath();c.moveTo(x-w,y)
   c.bezierCurveTo(x-w*2,y-h*.33,x+7*S(p),y-h*.49,x+bend,y-h)
   c.bezierCurveTo(x+2*w+bend,y-h*.56,x+w+6*S(p),y-h*.55,x+w,y)
   c.quadraticCurveTo(x,y+5,x-w,y)
   const g=c.createLinearGradient(x,y,x,y-h)
   g.addColorStop(0,'#ffb32968');g.addColorStop(.52,'#ff751248');g.addColorStop(1,'#ff430907')
   c.fillStyle=g;c.fill()
  }
  for(let i=0;i<45;i++){
   const a=(i*.373+t*(.56+.04*(i%6)))%1
   c.globalAlpha=clamp(10+11*k-i,0,1)*S(a*Math.PI)
   if(c.globalAlpha)oval(50+S(i*9+a*3)*(16+k*3)+8*a,177-a*(75+24*k),1-a*.65,1.8-a,'#ffd991')
  }
  c.restore()
 }
 function firelight(k){
  c.save();c.globalCompositeOperation='lighter'
  const g=c.createRadialGradient(48,170,15,48,170,470+42*k)
  g.addColorStop(0,'#ff8715');g.addColorStop(.43,'#c95312');g.addColorStop(1,'#57221300')
  c.globalAlpha=.056+.089*k;c.fillStyle=g;c.fillRect(0,0,640,360)
  c.globalAlpha=.035+.023*k
  haze(557,204,44,'#ffa744');haze(573,102,64,'#ffb150')
  c.restore()
 }
 function clearing(r,k){
  const t=r.time
  const hot=(x,y,w,h,fn)=>{if(!paused)hitArea(x,y,w,h,fn)}
  c.drawImage(art.ground,0,0,640,360)
  hearth(t,k)
  hot(50,177,96,121,()=>{
   r.fuel=Math.min(3,(r.fuel||0)+1)
   r.coolAt=r.time+1
  })
  // The angle follows distance travelled along the bank, about the cone centre.
  const roll=mix(0,.63,t-(r.roll??-4)),pos=r.rightCone?roll:1-roll
  const hop=5*Math.abs(S(roll*Math.PI*2))*(1-roll)
  const x=539+27*pos,y=217-5*pos
  c.save();c.globalAlpha=.68-hop*.09
  oval(x+2,y,10+hop,2.4,'#200f12bf');oval(x,y-1,7,2,'#130b0b')
  c.restore()
  const angle=-.8+pos*2.52
  c.save();c.translate(x,y-hop-Math.hypot(10.5*Math.cos(angle),10.5*art.small2.width/art.small2.height*S(angle)));c.rotate(angle)
  paint(art.small2,0,10.5,21);c.restore()
  hot(x,y-8,43,40,()=>{if(roll===1){r.rightCone=!r.rightCone;r.roll=t}})
  // The cut end of the bough is fixed inside the pine at the right edge.
  const fall=t-(r.fall??-6),bend=.16*S(16*fall)*(1-mix(0,1.05,fall))
  c.save();c.translate(639,82);c.scale(-1,1);c.rotate(.19+bend)
  c.shadowColor='#12152796';c.shadowOffsetY=6;c.shadowBlur=7
  c.drawImage(art.small3,-5,-25,93,53);c.restore()
  hot(594,90,90,61,()=>{r.fall=t})
  if(fall<1.4)for(let i=0;i<28;i++){
   const a=fall-.07-i*.013
   if(a>0&&a<1)oval(588+S(i*7)*(27+13*a),96+119*a*a,1.8-a,1.6-a,'#edfaffcb')
  }
  for(const [j,bug] of r.bugs.entries()){
   const u=bug.u
   if(u<0||u>1)continue
   const x=j?668-u*705:-28+u*695,y=(j?118:244)+9*S(15*u)+5*S(23*u)+.5*S(t*24)
   if(x<101&&j){c.save();c.globalAlpha=mix(52,101,x)}
   paint(art['small'+(Math.floor(t*13)%2)],x,y+6,13,(j?-1:1)*bug.d,.23*S(15*u))
   if(x<101&&j)c.restore()
   if(x>110&&x<515&&(y<124||y>236))hot(x,y,36,32,()=>{bug.d*=-1;bug.run=t+.66})
  }
  const m=t%18
  if(m<4){
   const x=175*m-17,y=105+12*S(t*3)
   oval(x,y,1.6,.7,'#2e1818');oval(x-1,y-1,2,1.5+S(t*72),'#ffedcd88')
  }
 }
 function hands(r){
  // Draw the supporting hand first so a cross-body reach passes above it.
  for(const d of [1,-1])for(const active of [false,true]){
   const i=d===1?(active?1:0):(active?2:3)
   const {x,reach:a}=r.wrists[i]
   const phase=a<.19?0:a<.61?1:2
   const img=art[(active?'right':'hand')+((d<0?0:3)+phase)]
   const h=d>0?159:167,w=h*img.width/img.height
   const tilt=active?Math.atan2(x-restX[i],158):-.26*d
   const theta=tilt*a+(1-a)*(active?.18*d:tilt)+.006*S(r.time*1.6+i)
   const y=180+d*((active?79:72)*(1-a)+30*a+.48*S(r.time*1.7+i))
   c.save();c.translate(x,y);c.scale(1,d);c.rotate(theta);c.scale(d,1)
   c.shadowColor='#210d0c77';c.shadowBlur=5;c.shadowOffsetX=3;c.shadowOffsetY=d*1.5
   c.drawImage(img,-w*(phase===2?.41:.5),0,w,h)
   c.restore()
  }
 }
 function board(r){
  const moving=r.secret==='reach',fly=moving?mix(.39,.8,r.clock):0
  const flicker=.54*S(9*r.time)+.31*S(16*r.time)+.15*S(r.time*23)
  const k=Math.max(0,(r.glow||0)+.16*flicker)
  const scale=Math.hypot(c.getTransform().a,c.getTransform().b)
  clearing(r,k)
  for(const id of r.twigs){
   const selected=r.selected.includes(id),x=139+19*id,y=180+(selected?fly*263*(r.ai?-1:1):0)
   if(selected){
    c.save();c.translate(x,y);c.scale(1,2.7);haze(0,0,18,'#ffb535a0');c.restore()
   }
   const dx=x-50,dy=y-171-8*flicker
   const spread=scale*(2.1+.004*dx+.39*flicker+.36*k)/Math.hypot(dx,dy)
   c.save();c.shadowColor='rgba(29,12,8,'+(.56+.09*k)+')'
   c.shadowBlur=scale*2.35;c.shadowOffsetX=dx*spread;c.shadowOffsetY=dy*spread
   paint(art['twig'+id%6],x,y+34,68,id%2?1:-1,selected?fly*.46:0)
   c.restore()
   if(selected)oval(x,y+38,2.5,1.6,'#ffe0a0')
   if(!paused&&r.secret==='pick')hitArea(x,180,19,80,()=>toggleTwig(r,id))
  }
  hands(r)
  firelight(k)
  box(8,7,212,37)
  fit('Партия '+(r.games+(r.secret==='score'?0:1))+'  •  Осталось '+r.left,114,25,14,190,gold)
  notice(r)
  if(paused)return
  button('Ⅱ',610,24,46,41,pause)
  if(r.secret==='score')return options(r)
  if(r.secret==='pick'){
   button('В путь ↓',59,331,100,41,()=>respond(r,true))
   for(let j=1;j<=Math.min(r.left,3);j++)
    button(String(j),389+(j-1)*48,331,43,45,()=>choose(r,r.selected.length===j?0:j),r.selected.length===j,19)
   button('Подтвердить',574,331,120,45,()=>take(r),!!r.selected.length,12)
   if(!touch)fit('← →  выбрать    Enter  взять',237,332,13,233)
  }else label(r.ai?'Ход путницы':'Ход Феофана',493,333,16,gold)
 }
 function portrait(){paint(art.guest1,59,344,60)}
 function sideArt(r,inView){
  if(!r.inside||!inView(blockX,250))return
  const age=r.time-(r.impact??-10),x=blockX,y=caveY
  c.save();c.translate(x,y)
  if(!r.free||age<1.6){
   c.save();c.translate(0,-54-(r.free?mix(0,1.5,age)*65:0))
   if(r.free)c.globalAlpha=1-mix(1,1.6,age)
   haze(0,0,49,r.free?'#ff3656':'#67edff')
   oval(0,0,23,23,'#0e1225')
   for(let j=12;j<23;j+=3){c.beginPath();c.arc(0,0,j,.5,2);c.strokeStyle='#636d84';c.stroke()}
   const img=image152(shards223.labelPath)
   if(img)c.drawImage(img,-10,-10,20,20)
   c.restore()
   if(!r.free){
    c.save();c.globalAlpha=.66;paint(art['ice'+Math.floor(r.hits/2)],0,3,118);c.restore()
    c.lineWidth=.85+r.hits*.35
    for(let i=0;i<r.hits;i++){
     c.save();c.translate(-6,-56);c.rotate(i*1.26);c.scale(.79,.79)
     c.scale(mix(0,.29,i===r.hits-1?age:1),1)
     c.strokeStyle='#f1ffff';c.beginPath();c.moveTo(0,0);c.lineTo(19,-17);c.lineTo(24,-11);c.lineTo(47,-38);c.moveTo(23,-13);c.lineTo(35,-20);c.lineTo(49,-18);c.stroke();c.restore()
    }
   }
  }
  if(age<.87){
   c.globalAlpha=1-mix(.46,.87,age)
   for(let j=0;j<(r.free?39:9);j++){
    const u=-19+S(j*92)*age*154,v=-50-age*(83+j%7*24)+290*age*age
    if(v<0)paint(art['ice'+(4+j%4)],u,v,7+j%12,1,age*12+j)
   }
  }
  c.restore()
 }
 function sideHud(r){
  notice(r)
  if(paused||speech)return
  if(r.secret==='loading')label('Раскладываем палочки…',320,264,16,gold)
  if(r.secret==='offer')options(r)
  button('Ⅱ',610,24,46,41,pause)
 }
 function key(r,k){
  if(r.secret)return secretKey(r,k)
  if(r.rescue||r.end||r.landingTime)return
  if(k==='left'||k==='right'||k==='down'){keys[k]=true;return}
  if(!['jump','space','attack','use'].includes(k))return
  if(r.frozen){
   if((k!=='space'&&k!=='jump')||r.time-r.lastTap<.085)return
   r.cracks++;r.lastTap=r.time
   burst(r,r.x,r.y-35,2+Math.floor(r.cracks/4),true)
   if(r.cracks%4===0)noise(1.23,.14,.037)
   sfx(470+80*r.cracks,.075,1190,'triangle',.012)
   if(r.cracks>=16){
    r.frozen=false;r.heat=32;r.immune=1.5;r.shatter=.31
    noise(1.7,.27,.046);burst(r,r.x,r.y-37,32,true)
   }
  }else if(!r.shatter){
   if((k==='jump'||k==='space')&&!r.pushOff)r.buffer=.14
   else if(k==='attack'&&!r.swing&&!r.duck){
    if(!!keys.left!==!!keys.right)r.dir=keys.left?-1:1
    r.tapped=false;r.swing=.42;sfx(1020,.14,132)}
   // F is contextual. Offers, conversation and the grotto handle it above.
  }
 }
 function climate(r,dt){
  const x=r.x
  const camp=fires.find(u=>Math.abs(u-x)<78&&Math.abs(fireY(u)-r.y)<38)
  r.fire=!!camp&&r.on
  r.shelter=(shoulder(x)&&r.y<=shoulder(x)[2]+5)||caves.some(u=>Math.abs(x-u)<81)||arches.some(u=>Math.abs(x-u)<73)||x>8760&&x<9040&&r.y<-282||x>10060&&x<10710
  const breeze=.54+.29*S(r.time*1.6)+.17*S(r.time*3.1)
  const exposure=between(x,3230,6250)+.64*between(x,6520,9600)+mix(12800,14100,x)*1.24
  r.wind+=((r.shelter?.05:.09+exposure*breeze)-r.wind)*dt*2
  r.breeze+=r.wind*dt
  if(r.frozen){
   if(r.cracks&&r.time-r.lastTap>.96){r.cracks--;r.lastTap=r.time-.53}
   if(r.time>=r.harm){r.harm=r.time+2.6;hurt(r)}
   return
  }
  if(r.fire&&r.camp!==camp){r.camp=camp;storeRun(r)}
  const gust=between(x,13200,16300,570)*mix(.46,.93,S(r.time*1.28))
  r.wind+=gust*dt*1.12
  const rate=(r.shelter?.68:2.85+exposure*1.41+r.wind*1.9)+2.05*(r.on?depth(x,r.floor):0)
  r.heat=clamp(r.heat+(r.fire?29:r.shatter?0:-rate)*dt,0,100)
  if(!r.heat&&r.on){
   r.frozen=true;r.driftJump=false;r.v=r.swing=r.pushOff=r.buffer=r.cracks=0;r.harm=r.time+4;r.lastTap=r.time-.4
   noise(.68,.27,.036)
  }
 }
 function hazards(r,dt){
  for(const x of spikes){
   if(Math.abs(x-r.x)>(r.ice?157:115)||r.drops.some(d=>d.x===x))continue
   r.drops.push({x,y:at(base(x),x)-157,t:0,hit:false})
  }
  for(const d of r.drops){
   d.t+=dt
   if(d.t<.74||d.hit)continue
   d.y+=dt*(220+(d.t-.74)*800)
   if(Math.abs(d.x-r.x)<18&&d.y>r.y-(r.duck?30:59)&&d.y<r.y+8){d.hit=true;hurt(r)}
   if(d.y>at(base(d.x),d.x)){d.hit=true;burst(r,d.x,d.y,8,true)}
  }
  r.drops=r.drops.filter(d=>d.t<3)
  for(const d of r.dust){d.x+=(d.v-r.wind*28)*dt;d.y+=d.dy*dt;d.dy+=455*dt;d.life-=dt}
  r.dust=r.dust.filter(d=>d.life>0)
  if(r.time-r.lastFall>1.8){
   r.lastFall=r.time-1.6
   const branch=trees.find(a=>Math.abs(a[0]-r.x)<82&&a[2]<4)
   if(branch){burst(r,branch[0]+24,branch[1]-109,11);r.lastFall=r.time}
  }
 }
 function restPoint(r,a,j){
  const u=r.x-r.dir*(j?119:55)
  const safe=floors.find(g=>u>=g[0]+4&&u<g[1]-4&&Math.abs(at(g,u)-r.y)<69)
  if(safe)return {x:u,y:at(safe,u),d:r.dir}
  const ledge=r.floor
  const x=clamp(u,ledge[0]+9+j*26,ledge[1]-9-j*26)
  return {x,y:at(ledge,x),d:r.dir}
 }
 function distIdle(r){
  if(Math.abs(r.v)>2){r.stopped=r.time;return false}
  return r.time-(r.stopped||0)>.31
 }
 function tick(r,dt){
  if(r.end)return
  r.time+=dt;r.immune=Math.max(0,r.immune-dt);r.shatter=Math.max(0,(r.shatter||0)-dt)
  r.swing=Math.max(0,(r.swing||0)-dt)
  if(r.secret)return secretTick(r,dt)
  if(r.inside){vaultTick(r,dt);return}
  r.exitFade=Math.max(0,(r.exitFade||0)-dt*2)
  if(r.rescue){rescue(r,dt);return}
  climate(r,dt);hazards(r,dt)
  const oldX=r.x,oldY=r.y,dir=+!!keys.right-!!keys.left
  const root=under(r.x,r.y,20)
  r.duck=!!(r.on&&(keys.down||root))
  r.ice=r.on&&r.floor?.[3]==='ice'
  const slope=r.ice&&r.floor[4]
  r.depth=r.on?depth(r.x,r.floor):0
  const deep=r.depth
  if(!r.frozen){
   moveVII(r,dir,slope,deep,root,dt)
   r.x=clamp(r.x+r.v*dt,12,end)
   if(!r.passed&&r.x>=mouth){caveStart(r);return}
   if(r.passed&&r.x<returnX-32){
    if(keys.down&&r.on){r.fromExit=true;caveStart(r,true);return}
    r.x=returnX-32;r.v=Math.max(0,r.v)
   }
   r.vy+=890*dt;r.y+=r.vy*dt
   // Compare the feet with the terrain at their own abscissa on each
   // side of a seam. Only an actual lake gap may be entered from above.
   for(const u of arches){
    if(Math.abs(r.x-u)>=68||Math.abs(oldX-u)<68||oldY<=lip(u)-92)continue
    if(!r.on&&oldY<lip(u)-4){r.v=0;r.x=oldX}
   }
   const perch=barrier(r,oldX,oldY)
   const bed=base(r.x),here=r.x>=bed[0]&&r.x<bed[1]
   if(here&&oldX<base(oldX)[0]&&oldY>at(bed,r.x)+.05){
    r.x=oldX;r.v=0
   }
   const solid=base(r.x),over=r.x>=solid[0]&&r.x<solid[1]
   const stood=r.on&&r.floor?.solid
   let floor=over&&(stood||r.y>=at(solid,r.x)&&oldY<=at(base(oldX),oldX)+.05)?solid:null
   if(!stood&&r.vy>=0)for(const a of ledges){
    if(r.x<a[0]||r.x>=a[1]||oldY>a[2]+.01||r.y<a[2])continue
    if(!floor||a[2]<at(floor,r.x))floor=a
   }
   if(perch&&(!floor||perch[2]<at(floor,r.x)))floor=perch
   if(floor){
    if(!r.pushOff)r.driftJump=false
    if(!r.on&&r.vy>136){burst(r,r.x,at(floor,r.x),12);noise(.64,.13,.017)}
    r.y=at(floor,r.x);r.vy=0;r.on=true;r.safeY=r.y;r.floor=floor
   }else r.on=false
   // The camera is not a death plane. Test only below the bottom of the map.
   if(!over&&oldY<=lip(r.x)+10&&r.y>lip(r.x)+10){
    burst(r,r.x,lip(r.x)+8,26,true);noise(1.7,.26,.049)
   }
   if(!floor&&(r.y>236||!over&&r.y>lip(r.x)+121)){hurt(r,true);return}
   foes(r,dt)
   const dist=Math.abs(r.x-oldX)
   r.travel+=dist;r.phase+=dist/12
   if(r.on&&r.travel>r.step){
    r.step=r.travel+24
    noise(r.ice?1.8:.76+Math.random()*.3,.095,.011)
    burst(r,r.x,r.y,r.ice?5:4+Math.floor(deep*8),r.ice)
    if(r.ice&&Math.floor(r.travel/24)%4===0)sfx(781,.084,302,'triangle',.012)
    r.prints.push([r.x,r.y,r.dir,r.ice,deep]);if(r.prints.length>36)r.prints.shift()
   }
  }
  for(const item of finds){
   if(Math.abs(r.x-item.x)>22||Math.abs(r.y-item.y)>35||db.foundCaps.includes(item.id))continue
   if(rehearsal){db.foundCaps.push(item.id);r.gathered++}
   else{collectExtra(item.id,r);storeRun(r)}
  }
  if(!campParty(r,dir,dt)){
   followParty(r,r.trail,r.party,ground,31,r.on&&distIdle(r)?restPoint:null)
   for(const i of [1,5]){
    const a=r.party[i],bed=base(a.x),y=at(bed,a.x)
    if(a.x>=bed[0]&&a.y>y)a.y=y
    if(under(a.x,a.y,i===5?29:19))a.y=y
    for(const [u,h,z] of obstacles){
     const surface=floorOf(u,z)
     if(Math.abs(a.x-u)<30&&a.y<=surface+3&&a.y>surface-h)a.y=surface-h
    }
    if(a.move&&Math.abs(a.y-y)<7&&depth(a.x,bed)>.32&&r.time>(a.kick||0)){
     burst(r,a.x,a.y-18,i===5?8:3);a.kick=r.time+(i===5?.21:.28)
    }
   }
  }
  const descent=between(r.x,8160,9130,160)*mix(-340,-285,r.y)
  r.cam+=(clamp(r.x-219+r.v*(.24+.07*descent),0,end-400)-r.cam)*dt*5
  const aim=r.on?r.y:Math.max(r.safeY-58,r.y+clamp(r.vy*.09,-35,68))
  r.top=clamp(r.top+(aim-233+descent*49-r.top)*Math.min(1,dt*7),r.y-312,r.y-94)
  nearSecrets(r)
  if(!r.fox&&r.x>=sites.fox-76&&r.on&&!r.frozen){
   r.rescue=.001;r.v=0;r.dir=1;clearInput86()
  }
  if(!r.roar&&r.x>16122){
   r.roar=true;r.listen=r.time+2.35;roar93();storeRun(r)
  }
  if(!r.wall){
   if(vista(r,false)){r.wall=true;r.line=r.time+5.8;storeRun(r)}
  }
  if(r.x>=end&&r.on&&r.fox&&!(r.listen>r.time)){
   const first=!rehearsal&&!db.meta.discs?.includes(winterDisc224[0])
   r.end=true;clearInput86();focusIndex=0;buttons=[];storeRun(r)
   if(first){
    notify('Новая пластинка «'+winterDisc224[1]+'»')
    image152(winterDisc224.coverPath)
   }
  }
 }
 function rescue(r,dt){
  const before=r.rescue
  r.rescue+=dt
  r.cam+=(sites.fox-346-r.cam)*dt*4
  hazards(r,dt)
  for(const hit of [.24,.94,1.64])if(before<hit&&r.rescue>=hit){
   burst(r,sites.fox-24,-203,hit>1?31:9,true)
   noise(1.63,.19,.041);sfx(343,.12,86)
  }
  if(r.rescue<2.48)return
  r.rescue=0;r.fox=true;r.released=r.time
  say([['ЛИСА','Зачем спасли-то? Я ведь у вас припасы стащила...'],
   ['ФЕОФАН','За воровство ты своё получила. А в беде бросать — дело негожее'],
   ['ЛИСА','Корни эти окаянные весь лес душат! Деревья валятся, а с гор холод ползёт. Вот я и запасалась, покуда не поздно'],
   ['НИКОДИМ','Кто ж такое учинить мог?'],
   ['ЛИСА','Горыныча я в забытой чаще видала. Уж не его ли проделки?']],
   ()=>{r.released=r.time;r.immune=2;storeRun(r)})
 }
 function drawFox(r){
  const dt=r.fox?r.time-(r.released??-20):0
  if(dt>2.65)return
  const x=sites.fox+Math.max(0,dt-.32)*213
  const escape=mix(1.64,2.4,r.rescue)
  const frame=dt>.32?Math.floor(dt*11)%4:escape?Math.floor(escape*3):0
  paint(A['vixen'+frame],x,at(base(x),x)-Math.sin(escape*Math.PI)*18,72,dt>.32?1:-1)
  if(!r.fox&&r.rescue<1.64){
   c.save();c.globalAlpha=.75
   paint(art['ice'+(r.rescue>.94?2:r.rescue>.24?1:0)],sites.fox,-174,89)
   c.restore()
  }
 }
 function paint(img,x,y,h,dir=1,angle=0){
  const w=h*img.width/img.height
  c.save();c.translate(x,y);c.scale(dir,1)
  if(angle)c.rotate(angle)
  c.drawImage(img,-w/2,-h,w,h);c.restore()
 }
 function haze(x,y,r,color){
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,color);g.addColorStop(1,'#b1daff00')
  c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
 }
 function exposure(r){
  return (.16+.7*between(r.x,3220,6200,450)+.55*between(r.x,8040,9320,440)+.74*mix(13250,16350,r.x))*(1-.83*(r.fire||r.shelter?1:0))
 }
 function spindrift(r,inView){
  const wind=exposure(r)*(.54+.46*S(.96*r.time))
  c.save()
  c.lineCap='round'
  for(let i=0;i<24&&wind>.09;i++){
   const u=r.cam+(i*137+7000000-r.breeze*98)%720-32
   if(u<base(u)[0])continue
   const y=lip(u)-6-(i%6)*2+3*S(i+r.time*3)
   c.globalAlpha=wind*(.19+.13*S(i+4*r.time))
   c.strokeStyle='#f6ffff';c.lineWidth=1+i%3
   c.beginPath();c.moveTo(u,y);c.quadraticCurveTo(u+14,y-3,u+31*wind,y-1);c.stroke()
  }
  c.restore()
  // Wind shakes powder off the outer branches in brief, staggered bursts.
  for(const [u,v,id,h] of trees){
   const t=(r.time+u)%9
   if(t>1.3||!inView(u,90))continue
   c.save();c.globalAlpha=.72*(1-t/1.3)
   for(let j=0;j<9;j++)oval(u+h*.09-14*t+7*S(j*8),v-h*.51+47*t*t+j*2,1.3+j%2,1.1,'#fafcff')
   c.restore()
  }
 }
 function wildlife(r,inView){
  for(const x of [344,2282,4175,5750,9760,12920,15590]){
   if(!inView(x,310))continue
   const t=(r.time+x)%15
   if(t<5)for(let i=0;i<3;i++){
    const u=x-203+t*85-i*21,v=lip(x)-110-13*i-32*S(t*.6+i*.4)
    const dy=5*S(t*15+i)
    c.beginPath();c.moveTo(u-7,v+dy);c.quadraticCurveTo(u-3,v-3,u,v)
    c.quadraticCurveTo(u+2,v-3,u+6,v+dy);c.strokeStyle='#344364';c.lineWidth=1.5;c.stroke()
   }
  }
 }
 function frostEdge(r,inView){
  for(const u of [743,2080,2998,6372,9710,10819,12890,14549,15598]){
   if(!inView(u))continue
   for(let j=0;j<4;j++)for(let i=0;i<3;i++){
    const x=u+j*19+(i===2?0:7),y=lip(x)+6+2*S(j)+i*2
    oval(x,y+1,2.4,1.25,'#effaff');oval(x,y,2,1,'#6984a6b0')
   }
  }
  for(const [u,d] of iceEdges){
   if(!inView(u,220))continue
   const k=R(u/10)%3,anchor=u-d*29,h=27+8*k
   paint(art['verge'+(u>=14500?4:k)],anchor,lip(anchor)+7,h)
  }
  for(const u of [3280,4040,4700,5200,6035,8644,14902,15283]){
   if(!inView(u,100))continue
   c.save();c.translate(u,lip(u));c.rotate(Math.atan(base(u)[4]||0))
   c.globalAlpha=.31+.16*S(r.time*1.6+u)
   for(let i=0;i<4;i++)oval(5*S(i)+2*S(i+r.time),3+i*2,38-i*7,.65,'#fffada')
   c.restore()
  }
 }
 function flakes(r,near){
  const density=.13+.46*exposure(r)+.14*between(r.x,6600,11200,900)+r.wind*.24
  const size=near?2.3:1.15,n=(near?65:108)*density
  c.fillStyle=near?'#f8fcffcc':'#dff3ffc2'
  for(let i=0;i<n;i++){
   const k=size*(.72+(i%11)*.057)
   const x=(7000000+i*359.3-r.breeze*k*94-r.cam*(near?1.17:.37)+7*S(i+r.time))%690-20
   const y=(i*273.2+r.time*k*34-r.top*.26)%375-6
   c.fillRect(x,y,k*(1+r.wind),k)
  }
 }
 // A small rolling cache of world-space relief, independent of the party.
 // Each chunk has a bleed on both sides. Sample the identical height field
 // used by collision, including the downhill grade and the lake openings.
 // A WebView may discard just one offscreen canvas. Drop that entry
 // immediately, even when the main canvas never loses its own context.
 function watchLayer(el,drop){
  el.addEventListener('contextlost',drop)
  el.addEventListener('contextrestored',drop)
 }
 const chunks=new Map(),length224=352
 const iceEdges=ground.slice(1).flatMap((a,i)=>{
  const l=ground[i]
  return (l[3]==='ice')!==(a[3]==='ice')?[[a[0],a[3]==='ice'?1:-1]]:[]
 })
 const lip=x=>at(base(x),x)
 function terrainChunk(id){
  const left=id*length224-2,right=left+length224+4
  let top=Infinity,bottom=-Infinity,snow=false
  for(let u=left;u<=right;u+=4){
   const y=lip(u)
   top=Math.min(y,top);bottom=Math.max(y,bottom)
   if(depth(u,base(u)))snow=true
  }
  top=Math.floor(top)-46
  function layer(h){
   const el=document.createElement('canvas')
   el.width=(right-left)*2;el.height=Math.ceil(h)*2
   const q=el.getContext('2d')
   q.scale(2,2);q.translate(-left,-top)
   return q
  }
  const q=layer(bottom-top+254),front=snow?layer(bottom-top+30):null
  // Distances are measured into each ice field. A short isthmus
  // has two independent banks. Neither shore owns the other side.
  const shore=x=>Math.min(...iceEdges.map(([u])=>Math.abs(x-u)))
  const intact=x=>x>=0&&x>=base(x)[0]
  const edge=x=>lip(x)-1.4+(base(x)[3]==='ice'?.42:1.04)*S(.087*x)+.33*S(.35*x)
  function strata(lake){
   q.save();q.beginPath()
   const visible=u=>intact(u)&&(!lake||base(u)[3]==='ice')
   let paths=0
   for(let x=left;x<right;){
    if(!visible(x)){x++;continue}
    const start=x
    paths++;q.moveTo(x,edge(x))
    while(x<right&&visible(x)) {x++;q.lineTo(x,edge(x))}
    for(let i=x;i>=start;i--){
     const d=shore(i)
     const h=lake?Math.min(262,3+d*(1.38+.16*S(.08*i))+(6*S(.17*i)+3*S(.49*i))*mix(0,40,d)):262
     q.lineTo(i,edge(i)+h)
    }
    q.closePath()
   }
   if(!paths){q.restore();return}
   q.clip()
   // World-locked strips follow the actual grade. A continuous warp
   // breaks up repetitions without stretching either lip of a crevasse.
   const img=art.stone,w=1016
   q.fillStyle=lake?'#497fa5':'#374565';q.fillRect(left,top,right-left,bottom-top+254)
   for(let x=left;x<right;){
    const u=((x%w)+w)%w,n=Math.min(4,w-u,right-x)
    const mirror=Math.floor(x/w)&1
    const y=lip(x),dy=(lip(x+n)-y)/n
    const inset=lake?0:8+6*S(x*.016)+2*S(x*.057)
    q.save();q.translate(x,y-5-inset);q.transform(1,dy,0,1,0,0)
    if(mirror){q.translate(n,0);q.scale(-1,1)}
    q.drawImage(img,(mirror?w-u-n:u)*img.width/w,lake?449:1,n*img.width/w,436,-.12,0,n+.24,258)
    q.restore();x+=n
   }
   if(lake){
    for(let k=Math.floor((left-90)/51);k*51<right+80;k++){
     const x=k*51+14*S(k*3),y=lip(x)
     const glow=q.createRadialGradient(x,y+21,0,x,y+21,77)
     glow.addColorStop(0,k%3?'#d9faff49':'#23579550');glow.addColorStop(1,'#a8f4ff00')
     q.fillStyle=glow;q.fillRect(x-77,y-56,154,154)
     q.fillStyle='#defbff99'
     for(let i=0;i<8;i++){
      q.beginPath();q.arc(x+5*S(i+k),y+32+7*i+17*S(k),.5+.32*(i%4),0,7);q.fill()
     }
     if(k%2){
      q.beginPath();q.moveTo(x,y+4);q.lineTo(x-11,y+17);q.lineTo(x+2,y+20)
      q.lineTo(x+24*S(k),y+51);q.lineTo(x+39*S(k),y+72)
      q.strokeStyle='#ccffff98';q.lineWidth=.85;q.stroke()
     }
    }
   }
   // A narrow rim and a band of wind-deposited powder at the waterline.
   for(let x=left;x<right;x++){
    const y=edge(x)
    q.fillStyle=lake?'#ecffffce':'#fff9eacd';q.fillRect(x,y,1,1.45)
    if(lake){
     q.fillStyle='#eff6ff9e'
     q.fillRect(x,y,1,(1-mix(0,54,shore(x)))*(8+4*S(x*.27)+2*S(x*.7)))
    }
   }
   q.restore()
  }
  strata(false);strata(true)
  if(front){
   const rim=u=>lip(u)-depth(u,base(u))*(24+5*S(.023*u)+2*S(.12*u)+1.25*S(.44*u))
   front.beginPath()
   for(let u=left;u<=right;u++){
    const y=rim(u)
    if(u===left)front.moveTo(u,y);else front.lineTo(u,y)
   }
   for(let u=right;u>=left;u--)front.lineTo(u,lip(u)+(17+6*S(u*.042))*depth(u,base(u)))
   front.closePath();front.clip()
   const img=art.powder,unit=768
   for(let x=left;x<right;){
    const u=((x%unit)+unit)%unit,n=Math.min(6,unit-u,right-x)
    const y=lip(x)
    front.save();front.translate(x,y-39);front.transform(1,(lip(x+n)-y)/n,0,1,0,0)
    if(Math.floor(x/unit)&1){front.translate(n,0);front.scale(-1,1)}
    front.drawImage(img,((Math.floor(x/unit)&1)?unit-u-n:u)*img.width/unit,65,(n+.5)*img.width/unit,61*img.width/unit,0,0,n+.5,61)
    front.restore();x+=n
   }
   front.strokeStyle='#fff9e7ad';front.lineWidth=2
   front.beginPath()
   for(let u=left;u<=right;u++)front.lineTo(u,rim(u)+.5)
   front.stroke()
  }
  return {left,top,bed:q.canvas,snow:front?.canvas}
 }
 function relief(x,layer){
  for(let id=Math.floor(x/length224);id<=Math.floor((x+640)/length224);id++){
   if(!chunks.has(id)){
    if(chunks.size>=6)chunks.delete(chunks.keys().next().value)
    const tile=terrainChunk(id)
    const drop=()=>{if(chunks.get(id)===tile)chunks.delete(id)}
    watchLayer(tile.bed,drop)
    if(tile.snow)watchLayer(tile.snow,drop)
    chunks.set(id,tile)
   }
   const part=chunks.get(id),img=part[layer]
   if(img)c.drawImage(img,4,0,length224*2+1,img.height,part.left+2,part.top,length224+.5,img.height/2)
  }
 }
 // Solid granite behind the lower trail. Only the snow cornice is walkable.
 // Cache the outcrop, never the moving characters or their shadows.
 const shelves=new Map()
 function shelf(a,b,v){
  if(!shelves.has(a)){
   if(shelves.size>=10)shelves.delete(shelves.keys().next().value)
   const w=b-a,h=Math.max(42,...Array.from({length:w+1},(_,i)=>lip(a+i)-v+31))
   const el=document.createElement('canvas')
   el.width=2*(w+96);el.height=Math.ceil(h+4)*2
   const q=el.getContext('2d')
   q.scale(2,2);q.translate(48,4)
   const side=(y,d)=>d*(mix(0,58,y)*(23+9*S(a+d*y*.087)+6*S(.31*y)+2*S(y)))
   q.beginPath()
   for(let i=0;i<=w;i++)q.lineTo(i,.8*S(.16*(i+a))+.48*S(i*.43))
   for(let y=0;y<h;y+=2)q.lineTo(w+side(y,1),y)
   for(let y=h;y>=0;y-=2)q.lineTo(side(y,-1),y)
   q.closePath();q.clip()
   const rock=art.stone,ox=90+(a*13%540)
   q.fillStyle='#30435d';q.fillRect(-48,-2,w+96,h+4)
   for(let j=0;j<h;j+=156){
    q.drawImage(rock,(ox+j)%580,139,(w+96)*1.75,300,-48,j,w+96,158)
   }
   const img=art['fall'+(a>=10990?(a%3?3:2):a>=6500&&a<9000?1:2)]
   const hh=(w+88)*img.height/img.width
   // Bury the base of each rock face in the granite.
   if(hh*.64>154)q.drawImage(img,-44,-hh*.36,w+88,hh)
   else q.drawImage(img,-44,-hh*.25,w+88,hh)
   const shade=q.createLinearGradient(0,10,0,h)
   shade.addColorStop(0,'#21355b66');shade.addColorStop(1,'#7795bb88')
   q.fillStyle=shade;q.fillRect(-48,0,w+96,h)
   // Individually broken overhangs along the exact one-way collision edge.
   q.beginPath()
   for(let i=-48;i<=w+48;i++)q.lineTo(i,15+3*S(i*.24)+4*S((i+a)*.07)+2*S(i*.62))
   q.lineTo(w+48,-3);q.lineTo(-48,-3);q.closePath()
   q.strokeStyle='#223457bc';q.lineWidth=4;q.stroke();q.clip()
   q.drawImage(rock,ox,8,(w+96)*1.8,53,-48,-2,w+96,30)
   q.fillStyle='#fffbecb5';q.fillRect(0,-1,w,2.4)
   watchLayer(el,()=>{if(shelves.get(a)===el)shelves.delete(a)})
   shelves.set(a,el)
  }
  const el=shelves.get(a)
  c.drawImage(el,a-48,v-4,el.width/2,el.height/2)
 }
 const spoorTrail=[[16056,0,107],[16226,1,119],[16399,0,111],[16546,1,125],[16708,0,118],[16865,1,108]]
 // The gap belongs to the middle forest. Only a smaller part of the distant
 // ridge projects through it. Test the lookout against the same sight lines.
 function vista(r,draw){
  const shift=sites.wall-320-r.cam
  const gap=320+.83*shift,watch=320+.18*shift
  if(!draw)return Math.abs(watch-gap)<75&&watch>35&&watch<605
  if(Math.abs(shift)>820)return
  const top=81-(r.top+600)*.09,h=123,w=h*art.rampart.width/art.rampart.height
  c.save();c.beginPath()
  for(let i=0;i<2;i++){
   const sign=i?1:-1
   for(let j=0;j<=32;j++){
    const v=i?32-j:j
    c.lineTo(gap+sign*(98-v*.83+6*S(v*4+sign)+3*S(v)),top+v*4)
   }
  }
  c.closePath();c.clip()
  // Cut along the skyline in the existing illustration. Keep
  // the lookout and roofs, with the chapter sky visible above the parapet.
  c.translate(watch-w/2,top);c.scale(w/660,w/660)
  c.beginPath()
  for(const [x,y] of [[0,33],[130,36],[251,40],[251,26],[268,19],[287,25],[287,40],
    [324,40],[324,27],[340,27],[340,40],[349,40],[349,33],[363,25],[388,34],
    [388,29],[404,23],[421,28],[421,43],[457,45],[660,57],[660,246],[0,246]])c.lineTo(x,y)
  c.closePath();c.clip()
  c.drawImage(art.rampart,0,0,660,660*h/w)
  const mist=c.createLinearGradient(0,20,0,246)
  mist.addColorStop(0,'#a4bdd627');mist.addColorStop(.52,'#bad0e44a');mist.addColorStop(1,'#c4ddf6')
  c.fillStyle=mist;c.fillRect(0,0,660,246)
  c.restore()
  // Interrupted rows of firs mask both flanks and the foot of the ridge.
  for(const [u,id,size] of [[-143,2,218],[139,8,207],[-82,10,117],[76,12,109],[0,9,83]])
   paint(art['tree'+id],gap+u,top+166,size)
 }
 function openWater(r,inView){
  for(const [a,b,y] of leads){
   if(!inView(a,112))continue
   const tide=r.time*2.7,w=b-a
   const crest=u=>y+9+1.1*S(u*.25+tide)+.65*S(u*.61-tide)
   const thick=u=>23+8*S(.017*u)+3*S(.25*u)
   c.save();c.beginPath()
   for(let x=a;x<=b;x+=2)c.lineTo(x,crest(x))
   c.lineTo(b,crest(b))
   for(let v=10;v<275;v+=5)c.lineTo(b+Math.min(11,v*.26)+2*S(v*.4),y+v)
   for(let v=275;v>=10;v-=5)c.lineTo(a-Math.min(11,v*.26)+2*S(v*.32),y+v)
   c.closePath();c.clip()
   const g=c.createLinearGradient(0,y+7,0,y+161)
   g.addColorStop(0,'#90c7dc');g.addColorStop(.09,'#285579');g.addColorStop(.35,'#163d61');g.addColorStop(1,'#071e3c')
   c.fillStyle=g;c.fillRect(a-15,y,w+30,280)
   c.save();c.translate(a,y+9);c.scale(1,-1);c.globalAlpha=.38
   paint(art['tree'+(a%3)],w*.44+1.3*S(tide),0,58)
   c.restore()
   for(let i=0;i<14;i++){
    const x=a+w*(.5+.43*S(i*63+a)) + 2*S(tide+i)
    oval(x,crest(x)+i*1.14,3+2*S(i+tide),.46,i%3?'#efffff91':'#09294fc7')
   }
   c.restore()
   for(const [x,side] of [[a,1],[b,-1]]){
    const t=thick(x)
    c.save();c.translate(x,y);c.scale(side,1)
    c.beginPath();c.moveTo(-8,0);c.lineTo(1,-2);c.lineTo(4,4);c.lineTo(1,8)
    c.lineTo(3,t*.62);c.lineTo(-2,t);c.lineTo(-9,t+4);c.closePath()
    const rim=c.createLinearGradient(0,0,0,t)
    rim.addColorStop(0,'#fff');rim.addColorStop(.28,'#95dff4');rim.addColorStop(1,'#164169')
    c.fillStyle=rim;c.fill()
    for(let i=0;i<6;i++)oval(-i*2,-.4+S(i+x),3,1+.6*S(x+i),'#effaff')
    c.restore()
   }
  }
 }
 function land(r){
  const x=r.cam,y=r.top,ice=between(r.x,3100,6400,410)
  const rise=mix(9100,16600,x),sw=804+rise*216
  c.drawImage(art.sky,-158*x/end-rise*96,-21-(y+248)*.027-rise*24,sw,sw/2)

  // The rock faces are behind the tree line and anchored below the lowest ledge.
  for(const [u,h,id] of [[1680,292,2],[6450,363,1],[7040,532,0],[7740,527,1],
    [8530,565,2],[9180,418,1],[10220,383,2],[11870,435,3],[13180,401,3],[15890,449,1]]){
   const dx=320+(u-x-320)*.86
   if(dx< -h||dx>640+h)continue
   const foot=lip(u)+h*.19
   paint(art['fall'+id],dx,foot-y,h)
  }
  vista(r,true)
  for(const [u,h,id] of distant){
   const dx=u-x*.55
   if(dx< -145||dx>785)continue
   const margin=Math.abs(u-(sites.wall-320)*.55-320)
   if(margin<133)continue
   c.globalAlpha=.78-.64*ice
   paint(art['tree'+id],dx,298+19*S(u*.037)-.12*(y+248),h)
  }
  c.globalAlpha=1
  const tint=c.createLinearGradient(0,20,0,295)
  tint.addColorStop(0,'#def2ff00');tint.addColorStop(.71,'#ebf5ff62');tint.addColorStop(1,'#8cb3d3cc')
  c.fillStyle=tint;c.fillRect(0,0,640,360)
  flakes(r,false)
  c.save();c.translate(-x,-y)
  const inView=(u,p=150)=>u>x-p&&u<x+640+p
  wildlife(r,inView)
  for(const [u,id,h] of [[13656,10,366],[13815,1,317],[14190,9,325],[14345,2,393]])
   if(inView(u,250))paint(art['tree'+id],u,lip(u)+9,h)
  for(const [u,v,id,h,d] of trees){
   if(!inView(u,h*.5*art['tree'+id].width/art['tree'+id].height+12))continue
   paint(art['tree'+id],u,v+14,h,d,S(u+r.time*1.7)*.006*r.wind)
  }
  for(const [i,u] of caves.entries())if(u!==10460&&inView(u,312))
   paint([art.tree5,art.fall2,art.fall1,null,art.fall3][i],u,lip(u)+23,[261,169,318,0,292][i])
  if(inView(sites.fox,255))paint(art.crag3,sites.fox,-169,241)
  if(inView(10410,290)){paint(art.tree5,10410,lip(10410)+12,385);haze(10410,-210,148,'#67deff8c')}
  for(const [u,id,h] of [[443,2,67],[2175,3,111],[2715,2,60],[6640,3,84],[7380,2,98],[9750,3,120],[11050,2,80],[12754,3,76],[14170,2,83],[15465,3,109],[16525,2,86]])
   if(inView(u,230))paint(art['shore'+id],u,lip(u)+11,h,u%2?-1:1)

  for(const [u,id,h] of [[235,3,44],[830,2,49],[1450,4,43],[2044,3,36],[2910,2,59],
   [4250,1,44],[6440,2,57],[7210,4,53],[8080,3,36],[9300,5,72],[9890,4,53],[10298,5,71],
   [10933,3,48],[11735,4,73],[12227,5,54],[12712,2,43],[13176,4,67],[13611,5,50],
   [14250,4,47],[15444,5,69],[15905,4,60],[16460,5,53]])
   if(inView(u,174))paint(art['verge'+id],u,lip(u)+h*.19,h,1,id===3?.009*S(1.7*r.time):0)
  // Overhanging branches are rooted in the bank behind the trail.
  for(const [i,u] of spikes.entries())if(inView(u,220)){
   const d=i%2?1:-1,anchor=u===13874?u-38:u+32*d
   paint(art['tree'+[3,10,2,8][i%4]],anchor,lip(anchor)+9,268+17*S(u),d)
  }
  if(inView(11442,590)){
   // The forest behind the saddle moves more slowly. Bury its roots behind
   // the rim even at the limits of the vertical camera travel.
   for(const [u,id,h] of [[11096,6,186],[11164,2,154],[11328,9,180],[11376,1,229]]){
    const shift=clamp((x+320-u)*.17,-40,40)
    paint(art['tree'+id],u+shift,fireTop+46+clamp((y-fireTop+220)*.13,-22,27),h)
   }
   paint(art.alcove1,11236,fireTop+24,188)
   for(const [u,id,h] of [[11067,3,226],[11395,8,198],[11498,2,162],[11620,10,169],[11740,7,128]])
    paint(art['tree'+id],u,shoulder(u)[2]+13,h)
   // Shared backing closes even the narrow fissures between the crags.
   for(let i=1;i<upper.length;i++){
    const [u,,v]=upper[i]
    paint(art.fall2,u,lip(u)+36,lip(u)-v+34)
   }
   for(const [a,b,v] of upper.slice().reverse())shelf(a,b,v)
   for(const [u,id,h] of [[11066,3,75],[11399,4,52],[11492,2,35],[11654,5,39],[11730,3,31]])
    paint(art['verge'+id],u,shoulder(u)[2]+5,h)
   paint(art.wood3,11047,lip(11047)+16,180)
   paint(art.shore3,11575,lip(11575)+9,89)
   for(const u of [11418,11509,11632,11748,11813]){
    const v=shoulder(u)?.[2]??lip(u)
    for(let i=0;i<4;i++)oval(u+i*10,v+1+i%2*3,3,1.3,'#56739885')
   }
   haze(sites.glade,fireTop-42,121,'#ffc05666')
   for(let i=0;i<6;i++){
    const a=(r.time*.22+i/6)%1
    c.save();c.globalAlpha=.22*(1-a)
    haze(sites.glade+15*S(6*a+r.time*.7)-38*a,fireTop-42-a*125,11+25*a,'#e1eaff')
    c.restore()
   }
  }
  for(const a of ledges)if(!upper.includes(a)&&inView((a[0]+a[1])/2,(a[1]-a[0])/2+48))shelf(...a)
  if(inView(8310,300)){
   paint(art.wood3,8240,lip(8240)+14,242)
   paint(art.shore3,8330,lip(8330)+3,101)
   paint(art.verge4,8210,lip(8210)+9,57)
  }
  relief(x,'bed')
  openWater(r,inView)
  frostEdge(r,inView)
  terrainB(r,inView,false)
  // Press the alternating prints into the walking plane before drawing the party.
  if(inView(16300,470))for(const [u,foot,w] of spoorTrail){
   if(!inView(u,76))continue
   const img=art['spoor'+foot],h=w*.38
   c.save();c.translate(u,lip(u)+(foot?13:7))
   c.transform(1,(lip(u+w/2)-lip(u-w/2))/w,0,1,0,0)
   c.drawImage(img,-w/2,-h/2,w,h);c.restore()
  }
  for(const [u,v,d,slide,depth] of r.prints)if(inView(u,30)){
   if(slide){
    c.save();c.translate(u,v);c.rotate(Math.atan(base(u)[4]||0))
    rect(-13,1,26,1,'#cffaff');rect(-10,3,23,1,'#719bbf');c.restore();continue
   }
   if(depth)oval(u,v,10,3+depth*2,'#869bb7')
   oval(u,v+1,6,1.9,'#516e9c99');oval(u+d*3,v+2,4,1,'#9cc1e4')
  }
  sideArt(r,inView)
  const behind=r.rest&&r.rest.fire!==sites.glade
  for(const u of fires)if(inView(u,126))fire(r,u,fireY(u),behind&&r.rest.fire===u)
  for(const item of finds)if(inView(item.x,30)&&!db.foundCaps.includes(item.id))prop(0,item.x,item.y,25)
  for(const x of spikes)if(inView(x,85)){
   const v=at(base(x),x)-157
   const d=r.drops.find(o=>o.x===x)
   if(d?.hit)continue
   const y=d?.y??v,wobble=d&&d.t<.74?2*S(51*r.time):0
   c.save();c.translate(x+wobble,y)
   paint(art['ice'+(4+x%7%4)],0,5,50)
   if(d&&d.t<.74)label('!',0,31,21+3*S(25*d.t),'#ffbd50')
   c.restore()
  }
  if(!behind)actor(r,r.party[5],5)
  actor(r,r.party[1],1)
  actor(r,r,0)
  if(inView(sites.fox,390))drawFox(r)
  terrainB(r,inView,true)
  relief(x,'snow')
  spindrift(r,inView)
  for(const [u,v,d,slide,amount] of r.prints)if(amount>.34&&inView(u,35)){
   const h=v-amount*17
   oval(u,h,7,2.4,'#516caa94');oval(u,h+2,6,1,'#eefaffaa')
  }
  for(const d of r.dust)oval(d.x,d.y,d.ice?3.5:2,2,d.ice?'#83e3ff':'#fff')
  c.restore()
  c.fillStyle='rgba(16,25,72,'+(.23*between(r.x,9850,13260,600))+')';c.fillRect(0,0,640,360)
  // Fast near bank below the traversable contour. No foreground over hazards.
  for(const [u,id,h] of [[496,3,55],[2480,2,68],[3180,0,54],[5390,1,45],[9720,2,51],[12735,4,53],[15630,5,61]]){
   const dx=320+1.14*(u-x-320)
   if(dx>-170&&dx<810)paint(art['verge'+id],dx,lip(u)-y+h+54,h)
  }
  flakes(r,true)
 }
 function fire(r,x,y,bear=false){
  c.save();c.translate(x,y)
  paint(art.shore0,0,24,64+4*S(x),x%3?1:-1)
  if(!r.inside&&x===sites.glade){
   const talking=speech?.lines[0][0]==='Drummatix'
   const gift=r.secret==='gift'&&speech?.lines.length===1
   oval(-76,0,25,4,'#1c203c88')
   oval(-76,-1,17,2,'#170f25ac')
   paint(art['guest'+(gift?2:talking?1:0)],-76,1,54,-1,.012*S(r.time*2))
   haze(-57,-20,38,'#ffb35440')
  }
  if(bear){c.translate(-x,-y);actor(r,r.party[5],5);c.translate(x,y);haze(0,-39,49,'#ffb76268')}
  haze(0,-3,75,'#ff99456e')
  haze(0,-22,103+5*S(r.time*9),'#ff9716bc')
  paint(art.bank6,0,8,49)
  c.globalCompositeOperation='lighter'
  for(let i=0;i<8;i++){
   const a=(r.time*1.1+i*.36)%1
   c.globalAlpha=.8*(1-a)
   oval(9*S(i*45+r.time*7)-11*a*r.wind,-12-a*28,3.8-a*2,10-5*a,'#ffb11b')
   oval(14*S(i)-31*a*r.wind,-26-a*51,1.1,1.5,'#ffbc3e')
   c.globalAlpha=.14*(1-a);oval(-41*r.wind*a+6*S(i),-38-a*62,5+9*a,8+7*a,'#c7daed')
  }
  c.restore()
 }
 const cloth=document.createElement('canvas')
 cloth.width=cloth.height=192
 function traveller(r,a,nik,near,walk){
  const q=cloth.getContext('2d')
  if(!q||q.isContextLost?.())return false
  q.setTransform(2,0,0,2,96,184);q.clearRect(-48,-92,96,96)
  const frame=Math.floor(r.travel/12)
  const img=nik?art['nik'+(walk?frame%6:near?7:6)]:walk?A['run'+frame%8]:A['strum'+(near?Math.floor(r.time*2)%4:1)]
  const h=nik?64:walk?88:81,w=h*img.width/img.height
  const foot=nik?0:walk?6.6:1.6
  q.drawImage(img,-w/2,foot-h,w,h)
  const cold=mix(.93,.22,r.heat/100)
  q.globalCompositeOperation='source-atop'
  q.fillStyle='rgba(201,235,255,'+(.065+.19*cold)+')'
  q.fillRect(-48,-92,96,92)
  q.fillStyle='rgba(240,250,255,'+(.38+.55*cold)+')'
  for(let n=0;n<36;n++){
   const x=(n*31%58)-29,y=-(nik?61:70)+(n*19%45)
   q.fillRect(x,y,1.3,1)
  }
  q.globalCompositeOperation='source-over'
  c.save();c.scale(a.dir||a.d,1)
  const gust=r.wind*S(13*r.time+.4)*(a.dir||a.d)
  const edge=nik?128:121
  c.drawImage(cloth,0,0,192,edge,-48,-92,96,edge/2)
  for(let i=0;i<4;i++){
   const section=5,dy=edge+i*section
   c.drawImage(cloth,0,dy,192,section,-48-gust*(i+1)*.52,-92+dy/2,96,section/2)
  }
  c.drawImage(cloth,0,edge+20,192,172-edge,-48,-92+(edge+20)/2,96,(172-edge)/2)
  c.restore();return true
 }
 function actor(r,a,i){
  const x=a.x,y=a.y,dir=i?a.d:r.dir,cold=1-r.heat/100
  const walk=i?a.move:Math.abs(r.v)>4,near=r.inside?r.fire:fires.some(u=>Math.abs(u-x)<98&&Math.abs(fireY(u)-y)<30)
  const jitter=cold>.49&&!near?S(r.time*39+i)*cold*1.65:0
  const lean=(r.listen>r.time?-.14:i&&r.rescue?-.08:0)+(r.ice?.12*S(r.phase*.51):r.depth*.09*S(r.phase)) -r.wind*.055+(near?.035*S(4*r.time):0)
  c.save();c.translate(x,y)
  if(Math.abs(at(base(x),x)-y)<4)oval(0,0,i===5?32:17,3,'#21345875')
  if(!i&&r.immune>.1&&r.immune<1.6&&S(r.time*32)>0)c.globalAlpha*=.74
  const phase=Math.floor(r.travel/12)
  if(winterPose(r,a,i,dir)){
   // Shared breath and rim frost below remain on every pose.
  }else if(i===5){
   if(walk)paint(A['wildbear'+phase%4],jitter,0,62,dir,lean*.4)
   else bearIV(near?1:0,jitter,0,82,dir)
  }else if(i===1){
   c.save();c.translate(jitter,0);c.rotate(lean)
   if(!traveller(r,a,true,near,walk))paint(art['nik'+(walk?phase%6:near?7:6)],0,0,64,dir)
   c.restore()
  }else{
   c.save();c.translate(jitter,0);c.rotate(lean)
   if(r.rescue&&r.rescue<2.1)paint(A['swing'+[0,1,2][Math.floor(r.rescue/.7%1*3)]],13,0,80,1)
   else if(r.frozen){
    const effort=1-mix(0,.27,r.time-r.lastTap)
    c.rotate(dir*effort*.046*S(27*(r.time-r.lastTap)))
    pose('strum',effort>.55?(r.cracks%2?0:2):1,0,-effort,78,dir)
   }
   else if(r.swing){
    const j=r.swing>.30?0:r.swing>.16?1:2
    paint(A['swing'+j],(j===1?19:5)*dir,0,j===2?72:81,dir)
   }else if(r.duck)framePose(7,1,0,0,64,dir)
   else if(!r.on)run(0,0,r.vy<0?4:7,dir,88)
   else if(!traveller(r,a,false,near,walk)){
    if(walk)run(0,0,phase%8,dir,88)
    else pose('strum',1,0,0,81,dir)
   }
   c.restore()
   if(r.frozen||r.shatter){
    c.save()
    const pulse=(1-mix(0,.26,r.time-r.lastTap))*(.5+r.cracks/9)
    c.translate(S(69*r.time)*pulse,0)
    c.globalAlpha=r.shatter?r.shatter/.31:.82
    paint(art['ice'+(r.shatter?3:Math.min(2,Math.floor(r.cracks/6)))],0,4,r.shatter?130-110*r.shatter:94)
    c.translate(0,-42)
    for(let n=0;n<r.cracks;n++){
     c.save();c.rotate(n*2.4)
     const length=11+(r.cracks-n)*1.24
     c.beginPath();c.moveTo(1,1);c.lineTo(5,3);c.lineTo(10,-1)
     c.lineTo(length,3);c.moveTo(10,-1);c.lineTo(length*.85,-6)
     c.strokeStyle='#3579ad';c.lineWidth=.9+(r.cracks-n)*.115;c.stroke()
     c.strokeStyle='#f3ffff';c.lineWidth=.55+(r.cracks-n)*.055;c.stroke();c.restore()
    }
    c.restore()
    c.globalAlpha=1
   }
  }
  if(!r.frozen||i){
   const nose=i===5?36:20,high=under(x,y,24)?24:r.rest?39:i===5?34:!i&&r.duck?20:49
   if(cold>.17||i||r.rest)for(let k=0;k<4;k++){
    const u=(r.time*.81+i*.2+k*.061)%1
    c.globalAlpha=(1-u)*(.18+cold*.41)
    oval(dir*(nose+u*24)-r.wind*13*u,-high-19*u,2+u*7,2+u*5,'#efffff')
   }
   if(cold>.38){
    c.globalAlpha=mix(.38,.93,cold)
    for(let k=0;k<18;k++){
     const off=k<11?(k-5)*2:dir*(11+3*S(k*3))
     oval(off,-high-(k<11?9+6*Math.cos(off/8):-9-S(k)*5),1.25,1,'#dcf6ff')
    }
   }
   if(near){c.globalAlpha=.54;haze(0,-27,57,'#ffad4272')}
  }
  c.restore()
 }
 function fit(text,x,y,size,width,color=white){
  c.font='900 '+size+'px sans-serif'
  const w=c.measureText(text).width
  label(text,x,y,w>width?size*width/w:size,color)
 }
 function draw(r){
  if(['pick','think','reach','score'].includes(r.secret))return board(r)
  c.save();if(r.inside)vaultDraw(r);else{land(r);mountain(r)}
  if(r.heat<50){
   const strength=mix(50,0,r.heat)
   c.globalAlpha=.64*strength
   for(let i=0;i<4;i++){
    c.save();c.translate(i%2?640:0,i>1?360:0);c.scale(i%2?-1:1,i>1?-1:1)
    haze(0,0,130,'#dbfaff')
    c.strokeStyle='#c2edff';c.lineWidth=1.5
    for(let j=1;j<=7;j++){
     c.beginPath();c.moveTo(0,j*15);c.lineTo(7+j,8*j);c.lineTo(13+3*j,12*j)
     c.moveTo(6+j,8*j);c.lineTo(j+17,5*j);c.stroke()
    }
    c.restore()
   }
  }
  c.restore()
  box(6,5,191,41)
  fit('VII  •  Холодно в лесу',101,17,13,170,gold)
  fit(r.inside?cTitle(r):r.x>=8160&&r.x<9130&&r.y>-310?'Ледяной спуск':r.x>10060&&r.x<10710?'Пещера под корнями':zones[zone(r.x)],101,33,12,170)
  box(202,5,149,41)
  fit(r.fire?'У костра':r.shelter?'Укрытие':'Тепло',251,17,12,77,gold)
  fit(Math.ceil(r.heat)+'%',317,17,12,44)
  rect(214,28,125,8,'#323450');rect(214,28,125*r.heat/100,8,r.heat<26?'#62cfff':r.fire?'#ff8b38':gold)
  box(357,5,148,34)
  for(let j=0;j<maxHP();j++)label('♥',375+j*19,22,17,j<r.hp?'#ff635c':'#59405b')
  box(509,5,71,34);prop(0,526,33,22);label(levelCaps(r),556,22,14,gold)
  if(r.secret)return sideHud(r)
  notice(r)
  let note=''
  if(r.frozen)note='Разбей лёд!   '+(touch?'Нажимай ↑':'Жми пробел')+'   '+r.cracks+' / 16'
  else if(!r.inside&&r.passed&&r.x<returnX+28)note='← + ↓   В расщелину'
  else if(r.inside&&r.x>=shaft&&r.y>summit[2])note='Прыгай по уступам вверх!'
  else if(r.x>705&&r.x<908&&!r.cleared.includes(907))note=touch?'Ударь по корню или перепрыгни!':'Удар — X / ЛКМ   •   Прыжок — пробел'
  else if(r.echo>r.time&&!r.releaseLine)note='Феофан   '+(r.free?freed:heard)
  else if(r.listen>r.time)note='Из-за перевала доносится рёв…'
  else if(r.y>-310&&r.x>8040&&r.x<8460)note='Перепрыгни завалы на спуске!'
  else if(r.line>r.time){
   box(122,249,396,36)
   fit(r.line-r.time>2.9?'Никодим   Зима близко, Феофанушка…':'Феофан   Да куда уж ближе-то!',320,267,15,374)
  }
  else if(r.time<3.6)note='Акт III   •   Морозная напасть'
  else if(r.x>2780&&r.x<3100&&r.heat<65)note='Остановись у костра, чтобы согреться'
  else if(r.x<1030&&r.x>825)note=touch?'Нажми ↑, чтобы прыгнуть':'Пробел или ↑ — прыжок'
  else if(r.ice&&r.x<3550)note='Лёд скользит! Прыгай через трещины'
  if(note&&r.echo>r.time&&!r.frozen){box(66,242,508,35);fit(note,320,260,14,488)}
  else if(note){box(122,53,396,36);fit(note,320,71,15,374)}
  if(r.end){
   if(ttl>0&&toast==='Новая пластинка «'+winterDisc224[1]+'»'){
    box(145,48,350,44);cover152(winterDisc224,157,54,32)
    fit(toast,337,70,15,287,gold)
   }
   box(129,94,382,156)
   fit('У горной тропы   •   Мухоморы '+levelCaps(r),320,123,18,358,gold)
   label('Дальше путь лежит в забытую чащу.',320,157,15)
   button('В чащу',207,208,110,43,()=>startVIII())
   button('В меню',320,208,104,43,()=>go('menu'))
   button('К костру',433,208,110,43,()=>{spawn(r);r.end=false;clearInput86()})
  }else if(!paused){
   button('Ⅱ',610,24,46,41,pause)
   if(touch){
    button('Удар',493,316,78,62,'attack',!!r.swing)
    button('',50,316,78,68,'left',keys.left);button('',137,316,78,68,'right',keys.right)
    button('',587,316,86,74,'jump',r.frozen)
   }
  }
 }
 // Coordinates in this space never alias a surface pickup or encounter.
 const mouth=9210,returnX=9395,slide=20000,cut=20000,landing=23000
 const cavernSong='drevnerusskiy_duh_16_bit'
 const chambers=['Нижний грот','Пещера огромных корней','Подземная река','Глубокие расщелины','Гнездо пещерных жуков','Зеркальный грот','Подступы к выходу']
 const beds=[],stations=[],hazardsC=[],prizes=[],regions=[],climb=[],streams=[],archesC=[]
 function slab(x,w,y,kind='rock',grade=0){
  const a=[x,x+w,y,kind,grade]
  beds.push(a);return a
 }
 const bedY=(a,x)=>a[2]+a[4]*(x-a[0])
 const niches=[24231,32332,35453,48205,52181,62209,69091,74235,78124,23956,57332,81992,81847,81702]
 const prize=(x,y)=>prizes.push({x,y,id:'frost/vault/'+(niches[prizes.length]??('stair/'+prizes.length))})
 const event=(type,x,y)=>hazardsC.push({type,x,y})
 for(const [a,b] of [[0,940],[940,1860],[1860,2800]])slab(slide+a,b-a,-700+.2*a,'ice',.2)
 for(const [i,d] of [568,1140,1670,2380].entries())event(['stone','wood','ridge','vine'][i],slide+d,-700+.2*d)
 slab(22740,260,0,'snow')
 // Each entry describes a run between two natural breaks:
 // span, gap, rise (positive down), material, event, pitch.
 const runs=[],shelvesC=[],mirrors=[]
 const halls=[
  [[540,0,0,'rock','runner'],[262,46,-35,'ice'],[482,59,39,'rock','icicle'],[420,0,0,'rock','gate']],
  [[399,0,0,'rock','root'],[249,53,-50,'wood','ambush'],[214,35,-47,'rock'],[367,52,48,'wood','drop'],[420,35,43,'rock','shell']],
  [[377,0,0,'rock'],[232,53,28,'ice'],[185,81,-21,'rock'],[343,41,46,'rock','wall'],[246,62,-42,'ice'],[422,71,16,'rock','gate']],
  [[330],[340,0,0,'ice','',.17],[281,132,22,'ice'],[236,109,17,'ice','',-.09],[312,71,-8],
   [314,0,0,'ice','',.21],[256,154,12,'ice','',.05],[244,118,-19,'ice'],[361,94,0]],
  [[447,0,0,'rock','runner'],[335,41,-33,'rock','drop'],[501,36,38,'rock','shell'],[285,51,-42,'wood','ambush'],[442,47,44,'rock','wall']],
  [[396],[278,46,-25,'ice'],[963,55,18,'ice'],[318,56,35,'rock','icicle'],[424,40,-23,'rock','gate']],
  [[421,0,0,'rock','rockfall'],[218,41,-54,'ice'],[320,48,-42,'rock','root'],[349,52,-50,'rock','gate'],[239,38,-36,'ice','',-.07],[316,54,-38,'rock','ledge']]
 ]
 let shaft=landing,altitude=0,blockX,caveY
 const restAt=a=>stations.push({x:a[0]+103,y:a[2],a,warm:true})
 function spur(x,w,y,kind='rock'){
  const a=slab(x,w,y,kind);shelvesC.push(a);return a
 }
 for(const [z,list] of halls.entries()){
  regions.push(shaft)
  for(const [j,[w,gap=0,dy=0,kind='rock',type,grade=0]] of list.entries()){
   const x=shaft+gap,y=altitude+dy
   const a=slab(x,w,y,kind,grade)
   runs.push(a);shaft=x+w;altitude=bedY(a,shaft)
   if(!j||z===3&&j===4)restAt(a)
   if(type)event(type,x+Math.round(w*(j?.54:type==='runner'?.61:.73)),(!j&&type==='runner')?y-16:y)
   if(z===2&&j||!z&&j===1)streams.push([x-gap-14,Math.max(y,y-dy)+39,gap+28,j%2===0])
   if(z===5){
    if(j===2){
     caveY=y-171;blockX=x+698
     spur(x+238,146,y-56);spur(x+410,141,y-114,'ice')
     spur(x+570,301,caveY,'ice');prize(x+480,y-132)
     mirrors.push([x+138,y,175,155],[x+425,y,221,158],[x+716,caveY,229,169])
    }else if(j===1||j===3)mirrors.push([x+128,y,183,172])
   }
   if((!z&&j===2)||(z===1&&j===3)||(z===4&&j===4)||(z===6&&j===2)){
    spur(x+23,118,y-55);spur(x+162,129,y-110,'ice');prize(x+218,y-128)
   }
   if(z===1&&j===1||z===6&&j===1||z===3&&[2,7].includes(j))prize(x+w*.6,bedY(a,x+w*.6)-18)
   if(z===1&&j%2===0)archesC.push([x+84,y])
  }
 }
 // A hollow below the crossing, with a stair at either end.
 for(const a of [runs[0],runs.find(a=>a[0]===regions[4])]){
  const x=a[0]+151,y=a[2]
  a[1]=x
  runs.push(slab(x,67,y+49),slab(x+67,123,y+98),slab(x+190,70,y+49),slab(x+260,a===runs[0]?129:36,y))
  spur(x+32,197,y-16,'wood');prize(x+124,y+81)
 }
 runs.sort((a,b)=>a[0]-b[0])
 for(const gate of hazardsC.filter(a=>a.type==='gate')){
  hazardsC.push({type:'fang',x:gate.x-57,y:gate.y,parent:gate.x})
 }
 const baseS=slab(shaft,550,altitude)
 restAt(baseS)
 const stairs=[[62,153],[201,137],[344,159],[208,117],[46,161],[191,159],[345,140],[186,167],[48,142],[184,164],[355,130],[212,135],[55,147],[194,151],[342,154],[202,135]]
 for(const [i,[offset,w]] of stairs.entries()){
  const u=shaft+offset,g=i===5?.056:i===11?-.058:0
  const step=slab(u,w,altitude-56*(i+1)-g*w/2,[1,4,5,8,10,11,14].includes(i)?'ice':'rock',g)
  climb.push(step)
  if(i%3===2)prize(u+w/2,step[2]-16)
  if([3,8,13].includes(i))event(i===8?'rockfall':'icicle',u+w*.24,step[2])
 }
 const summit=slab(shaft+332,294,altitude-56*17,'snow')
 const exitX=shaft+517
 const chamber=x=>regions.reduce((idx,u,i)=>x>=u?i:idx,0)
 const cTitle=r=>r.x<landing?'Ледяной спуск':r.x>=shaft?'К дневному свету':chambers[chamber(r.x)]
 function partyAt(r,x,y,a,dir){
  Object.assign(r,{x,y,dir,on:true,floor:a,safeY:y,cam:x-208,top:y-236,ice:a[3]==='ice',vy:0,v:0,depth:0,
   swing:0,duck:false,buffer:0,rest:null,fire:false,pushOff:0,driftJump:false,frozen:false,shatter:0,grace:.1,
   dust:[],prints:[],drops:[],trail:[],immune:1.75,landingTime:0})
  for(let i=0;i<100;i++){
   const u=clamp(x-i*dir*1.65,a[0]+2,a[1]-2)
   r.trail.push({x:u,y:r.inside?bedY(a,u):lip(u),d:dir})
  }
  r.party[1]={...r.trail[29]};r.party[5]={...r.trail[57]}
 }
 function caveStart(r,returning=false,load=false){
  const n=stations[r.station],first=!n
  const exit=returning||r.fromExit
  if(exit)r.arrivedBelow=true
  const speed=r.v,phase=r.phase
  if(r.inside&&r.dangers&&!load)r.vaultChanges=db.winter?.vault?.changes||r.vaultChanges
  r.inside=true;r.fromExit=exit;r.dangers=hazardsC.map(o=>({...o,hp:o.type==='gate'?3:o.type==='shell'?3:1,clock:0}))
  for(const [x,hp,spent,armed] of r.vaultChanges){
   const a=r.dangers.find(q=>q.x===x)
   if(a){a.hp=hp;a.spent=spent;if(armed&&a.parent&&!spent)a.clock=.001}
  }
  partyAt(r,exit?exitX-49:first?slide+116:n.x,exit?summit[2]:first?-676.8:n.y,exit?summit:first?beds[0]:n.a,exit?-1:1)
  if(first&&!exit){
   r.v=clamp(speed,173,330);r.phase=phase;r.ice=true
   r.cam=r.x-204+r.v*.23;r.top=r.y-185
  }
  r.song=cavernSong
  if(load)r.heat=clamp(r.savedHeat??100,1,100)
  else if(!first&&!returning)r.heat=100
  r.drip=null;r.wind=0;r.nextDrop=r.time+.6;r.lastEcho=0
  if(!load){audio();storeRun(r)}
 }
 function emerge(r){
  cliffCache.clear();pixelsC=0
  r.vaultChanges=db.winter?.vault?.changes||r.vaultChanges
  r.inside=false;r.passed=true;r.fromExit=false;r.song='';r.camp=returnX
  initFoes(r);partyAt(r,returnX,lip(returnX),base(returnX),1)
  r.cam=returnX-202;r.exitFade=1;r.v=124;clearInput86();audio();storeRun(r)
 }
 function settle(r,dt){
  r.landingTime+=dt
  const f=r.landingTime
  r.x=r.landedAt+(landing+103-r.landedAt)*mix(.13,1.53,f)
  r.cam+=(r.x-208-r.cam)*Math.min(1,dt*7)
  r.top+=(-236-r.top)*Math.min(1,dt*7)
  for(const d of r.dust){d.x+=d.v*dt;d.y+=d.dy*dt;d.dy+=455*dt;d.life-=dt}
  r.dust=r.dust.filter(d=>d.life>0)
  for(const mark of [.34,.55,1.12])if(f-dt<mark&&f>=mark)burst(r,r.x-(mark<.4?57:mark<1?125:8),-25,17,true)
  for(const [i,d] of [[1,57],[5,125]]){
   const a=r.party[i],u=mix(0,i===5?.63:.45,f)
   a.x+=(r.x-d-a.x)*Math.min(1,dt*10)
   a.y+=(0-a.y)*Math.min(1,dt*13*u);a.move=false
  }
  if(f>1.55){
   r.landingTime=0;r.station=0;r.arrivedBelow=true
   partyAt(r,landing+103,0,stations[0].a,1)
   storeRun(r)
   say([['ФЕОФАН','Эх, жаль, саней с собой не прихватили! Добротная горка попалась!'],
    ['НИКОДИМ','Добротная-то добротная… А выбираться отсюда как будем?'],
    ['ФЕОФАН','Ноги целы, балалаечка при мне. Стало быть, выберемся!']],()=>{
     noise(.49,.54,.04);sfx(92,.55,56,'sine',.055);burst(r,r.party[5].x,-38,18,true)
    })
  }
 }
 function vaultTick(r,dt){
  const ox=r.x,oy=r.y,dir=+!!keys.right-!!keys.left,z=chamber(ox)
  if(r.landingTime){settle(r,dt);return}
  const station=stations.find(s=>Math.abs(s.x-ox)<68&&Math.abs(s.y-oy)<27)
  r.fire=!!station&&r.on;r.shelter=z!==5&&z!==3
  r.wind=(ox>=shaft?.08+.74*mix(altitude,summit[2],oy):z===3?.24:.036)*(.6+.4*S(r.time*2))
  if(r.fire&&r.time>=(r.popAt||0)){
   noise(1.33,.12,.021);noise(.44,.67,.011);r.popAt=r.time+.44+Math.random()*.55
  }
  if(!r.frozen){
   r.heat=clamp(r.heat+dt*(r.fire?24:ox<landing?0:ox>=shaft?-1.38:-[1.23,1.42,2.1,2.24,1.43,2.12,1.64][z]),0,100)
   if(!r.heat&&r.on){
    r.frozen=true;r.driftJump=false;r.v=r.swing=r.pushOff=r.buffer=r.cracks=0;r.harm=r.time+4;r.lastTap=r.time-.4
    noise(.68,.27,.036)
   }
  }else{
   if(r.cracks&&r.time-r.lastTap>.96){r.cracks--;r.lastTap=r.time-.53}
   if(r.time>=r.harm){r.harm=r.time+2.6;hurt(r)}
  }
  if(!r.frozen){
   r.duck=r.on&&!!keys.down;r.ice=r.on&&r.floor?.[3]==='ice'
   moveVII(r,dir,r.ice&&r.floor[4],0,false,dt)
   if(ox<slide+455)r.v=Math.max(180,r.v)
   if(!r.arrivedBelow&&ox>=22718)r.v=Math.max(165,r.v)
   r.x=clamp(ox+r.v*dt,r.arrivedBelow?landing+10:slide+116,exitX+34)
   r.vy+=890*dt;r.y+=r.vy*dt
   let floor=null,fy=Infinity
   for(const a of beds){
    if(r.x<a[0]||r.x>=a[1])continue
    const y=bedY(a,r.x)
    if(y<fy&&((r.on&&(r.floor===a||Math.abs(oy-y)<5&&Math.abs(r.x-ox)<5))||(oy<=bedY(a,ox)+.05&&r.y>=y&&r.y-oy>=(r.x-ox)*a[4]))){floor=a;fy=y}
   }
   if(floor){
    if(!r.on&&r.vy>135){burst(r,r.x,fy,10,true);noise(.61,.13,.021)}
    r.on=true;r.y=r.safeY=fy;r.floor=floor;r.vy=0
    if(!r.pushOff)r.driftJump=false
    if(!r.arrivedBelow&&fy===0&&r.x>=22740){
     r.landedAt=r.x;r.landingTime=.001;r.v=0;clearInput86();burst(r,r.x,0,34,true);noise(.33,.51,.062)
    }
   }else r.on=false
   if((r.x<shaft&&r.y>floorLine(r.x)+318)||r.y>Math.max(altitude+350,1050)){hurt(r,true);return}
   if(r.x>=shaft+532&&r.y>summit[2]+3){r.x=shaft+532;r.v=0}
   if(!r.free&&Math.abs(r.x-blockX)<36&&oy<=caveY+2&&oy>caveY-108){r.x=blockX+36*(Math.sign(ox-blockX)||1);r.v=0}
   if(r.on&&!r.landingTime&&r.x>=landing){
    const id=r.x>=shaft&&(!r.fromExit||r.y>=altitude-65)?stations.length-1:stations.findIndex(s=>s.a===floor&&Math.abs(s.x-r.x)<230)
    if(id>=0&&(r.station!==id||r.fromExit)){r.station=id;r.fromExit=false;storeRun(r)}
   }
   if(r.on&&r.floor===summit&&r.x>=exitX){emerge(r);return}
  }
  if(r.landingTime)return
  const dist=Math.abs(r.x-ox)
  r.travel+=dist;r.phase+=dist/12
  if(r.on&&r.travel>r.step){
   r.step=r.travel+25;burst(r,r.x,r.y,r.ice?6:2,r.ice)
   noise(r.ice?1.85:.7,.095,.013)
   sfx(r.ice?840:109,.13,65,'sine',.009,z===2?.22:.11)
  }
  followParty(r,r.trail,r.party,beds,28)
  r.cam+=((ox>=shaft?shaft-42:Math.min(shaft-42,r.x-204+r.v*.23))-r.cam)*Math.min(1,dt*6)
  const targetY=(r.on?r.y:clamp(r.y,r.safeY-49,r.safeY+160))-(ox<landing?185:ox>shaft?265:221)
  r.top=clamp(r.top+(targetY-r.top)*Math.min(1,dt*7),r.y-315,r.y-87)
  if(r.floor===summit)r.cam+=(r.x-332-r.cam)*Math.min(1,dt*10)
  if(r.x>=shaft)r.top=Math.min(r.top,altitude-206)
  for(const item of prizes)if(Math.abs(r.x-item.x)<21&&Math.abs(r.y-item.y)<39&&!db.foundCaps.includes(item.id)){
   if(rehearsal){db.foundCaps.push(item.id);r.gathered++}else{collectExtra(item.id,r);storeRun(r)}
  }
  for(const d of r.dust){d.x+=d.v*dt;d.y+=d.dy*dt;d.dy+=455*dt;d.life-=dt}
  r.dust=r.dust.filter(d=>d.life>0)

  vaultDanger(r,dt,ox)
  if(canInspect(r)){r.inspected=true;r.echo=r.time+4;storeRun(r)}
  const distance=Math.hypot(r.x-blockX,(r.y-caveY)*1.6)
  r.resonance=mix(407,95,distance)
  const tuneKey=distance<407&&r.y<caveY+148&&(!r.free||r.releaseLine)?'shards':r.x>=cut?cavernSong:''
  if(tuneKey!==r.song){r.song=tuneKey;audio()}
  crystal(r)
 }
 // One foreground outcrop across the join. At full cover both scenes
 // draw the same opaque granite core and the same camera-space texture.
 function underRock(offset,dark){
  c.save();c.translate(offset*794,0)
  c.beginPath();c.moveTo(922,-30)
  for(let i=-35;i<410;i+=5)c.lineTo(-54+23*S(i*.013)+14*S(i*.057)+5*S(i*.32),i)
  c.lineTo(922,420);c.closePath();c.clip()
  rect(-110,-42,1040,480,'#16263d')
  paint(art.fall1,228,536,788)
  paint(art.karst0,601,527,682)
  c.restore()
  rect(0,0,640,360,'rgba(4,13,28,'+.73*dark+')')
 }
 function mountain(r){
  const u=(r.passed?returnX:mouth)-r.cam
  if(u< -620||u>1210)return
  const y=lip(r.passed?returnX:mouth)-r.top
  c.save();c.translate(u,y);c.scale(r.passed?-1:1,1)
  paint(art.fall1,395,136,722)
  paint(art.karst0,285,132,463)
  paint(art.tree5,132,16,342)
  c.restore()
  if(!r.passed){
   const approach=mix(mouth-410,mouth-14,r.x)
   if(approach)underRock(1-approach,approach)
  }
  if(r.exitFade)rect(0,0,640,360,'rgba(9,17,32,'+r.exitFade+')')
 }
 // Keep vertical features anchored to the rock, independent of camera height.
 function floorLine(x){
  if(x<landing)return Math.min(0,-700+.2*(x-slide))
  if(x>=shaft)return altitude
  let a=runs[0]
  for(const b of runs){if(b[0]>x)break;a=b}
  return bedY(a,Math.min(a[1],x))
 }
 const vaultProfile=new Map()
 function roof(x){
  const i=Math.floor(x/8)*8
  if(!vaultProfile.has(i))vaultProfile.set(i,profileAt(i))
  if(!vaultProfile.has(i+8))vaultProfile.set(i+8,profileAt(i+8))
  return vaultProfile.get(i)+(vaultProfile.get(i+8)-vaultProfile.get(i))*(x-i)/8
 }
 function profileAt(x){
  const z=chamber(x)
  const h=(floorLine(x-95)+2*floorLine(x)+floorLine(x+95))*.25
  const side=shelvesC.some(a=>x>a[0]-82&&x<a[1]+82)
  const high=z===5?mix(641,285,Math.abs(x-blockX))*158:0
  const profile=h-[233,199,258,275,239,258,228][z]-high-(side?58:0)+19*S(.016*x)+12*S(.037*x)+5*S(.147*x)
  let limit=h-173
  for(const a of shelvesC){
   const out=Math.max(a[0]-x,x-a[1],0)
   if(out<180)limit=Math.min(limit,a[2]-188+Math.max(0,out-48)*1.3)
  }
  return Math.min(profile,limit)
 }
 function tunnel(r){
  const z=chamber(r.x),day=mix(altitude-240,summit[2],r.y)*mix(shaft-180,shaft,r.x)
  const w=1040,dx=(r.cam-slide)*.18,off=dx%w
  for(let j=0;j<2;j++){
   c.save();c.translate(j*w-off,-79-clamp(r.top*.065,-68,65))
   if((Math.floor(dx/w)+j)%2){c.translate(w,0);c.scale(-1,1)}
   c.drawImage(art.vault,0,0,w+.8,520);c.restore()
  }
  const tints=['#102843','#382329','#123b55','#140f35','#411d16','#06437a','#231632']
  const q=mix(0,320,r.x-regions[z])
  c.save();c.globalAlpha=.48+.07*S(.004*r.x)
  rect(0,0,640,360,tints[z]);c.restore()
  if(z&&q<1){c.save();c.globalAlpha=.48*(1-q);rect(0,0,640,360,tints[z-1]);c.restore()}
  const first=Math.floor(r.cam*.58/218)
  c.save();c.globalAlpha=.74
  for(let i=first-1;i<=first+4;i++){
   const h=244+67*S(i*17),x=i*218-r.cam*.58+41*S(i)
   const area=chamber(i*218/.58)
   const id=[[0,3,2],[5,1,1],[4,2,0],[2,0,4],[1,3,0],[2,4,2],[3,5,0]][area][i%3]
   paint(art['karst'+id],x,418+21*S(i)-clamp(r.top*.12,-68,44),h+day*75,i%2?1:-1)
  }
  c.restore()
  if(day)haze(396,30,460,'rgba(234,250,255,'+day+')')
 }
 function canopy(x,y){
  const start=Math.floor(x/176)*176-176,end=Math.min(shaft+20,x+896)
  if(start>=end)return
  c.save();c.beginPath();c.moveTo(start,y-400)
  for(let u=start;u<=end;u+=6)c.lineTo(u,roof(u))
  c.lineTo(end-134,y-400);c.closePath();c.clip()
  rect(start,y-400,end-start,1000,'#1d2b41')
  for(let u=start;u<end+176;u+=176){
   const z=chamber(u),h=305+44*S(u),v=roof(u)+53
   c.save();c.translate(u,v-h+26);c.scale(S(u)>0?1:-1,-1)
   paint(art['karst'+(z===1?1:z===5?2:u%3===0?3:0)],0,16,h)
   c.restore()
   const g=c.createLinearGradient(0,v-196,0,v-41)
   g.addColorStop(0,'#071328b3');g.addColorStop(1,'#111a3000')
   c.fillStyle=g;c.fillRect(u-88,v-196,176,160)
  }
  c.restore()
  for(let u=start;u<end;u+=176){
   const v=roof(u),z=chamber(u)
   if(z===1||z===6)paint(art.karst5,u,v+46,134,S(u)>0?1:-1)
   if(z===3||z===5||S(u*3)>.56){
    for(let i=0;i<5;i++){
     const a=u+i*10,h=28+16*S(a)
     paint(art['ice'+(4+i%4)],a,roof(a)+h*.72,h)
    }
   }
   if((z===6||z===2)&&u%3){
    c.save();c.translate(u,v);c.transform(1,0,-.34,1,0,0);c.scale(.37,1)
    haze(0,66,156,'#bcf6ff33');c.restore()
   }
  }
 }
 const cliffCache=new Map()
 let pixelsC=0
 function bluff(a){
  const [x,b,y,,grade]=a,w=b-x
  const high=climb.includes(a)||shelvesC.includes(a)||a===summit
  const scale=canvas.width>850?2:1.25
  const key=x+'/'+y+'/'+scale
  let el=cliffCache.get(key)
  if(el)cliffCache.delete(key)
  else{
   el=document.createElement('canvas')
   el.width=Math.ceil((w+106)*scale);el.height=Math.ceil((high?99:493)*scale)
   if(el.width>4096)return drawFace(a)
   const view=c,layer=el.getContext('2d')
   if(!layer||layer.isContextLost?.())return drawFace(a)
   try{
    c=layer;c.scale(scale,scale);c.translate(53,5)
    c.transform(1,-grade,0,1,0,0);c.translate(-x,-y)
    drawFace(a)
   }finally{c=view}
   watchLayer(el,()=>{
    if(cliffCache.get(key)!==el)return
    cliffCache.delete(key);pixelsC-=el.width*el.height
   })
   pixelsC+=el.width*el.height
   while(pixelsC>(scale===2?7200000:3600000)&&cliffCache.size){
    const [id,old]=cliffCache.entries().next().value
    pixelsC-=old.width*old.height;cliffCache.delete(id)
   }
  }
  cliffCache.set(key,el)
  c.save();c.translate(x,y);c.transform(1,grade,0,1,0,0)
  c.drawImage(el,-53,-5,el.width/scale,el.height/scale);c.restore()
 }
 function drawFace(a){
  const [x,b,y,kind,grade]=a,w=b-x,ice=kind==='ice',wood=kind==='wood'
  const high=climb.includes(a)||shelvesC.includes(a)||a===summit
  const h=high?42+Math.min(39,w*.17):462
  c.save();c.translate(x,y);c.transform(1,grade,0,1,0,0)
  c.beginPath()
  for(let i=0;i<w;i+=4)c.lineTo(i,ice?.52*S(i*.08):1.6*S(i*.1+x)+.8*S(.41*i))
  c.lineTo(w,0)
  for(let i=4;i<h;i+=5)c.lineTo(w+Math.min(i*.21,11)*S(i*.117+x)-(high?i*.27:-i*.035),i)
  if(high)for(let i=w*.8;i>0;i-=6)c.lineTo(i,h*(.41+.5*S(Math.PI*i/w)) +6*S(i*.16))
  for(let i=h;i>0;i-=5)c.lineTo(Math.min(i*.2,10)*S(i*.105+b)+(high?i*.22:-i*.04),i)
  c.closePath();c.clip()
  rect(-50,-4,w+100,h+20,'#203044')
  const im=art['karst'+(ice?2:wood?1:0)]
  const n=Math.ceil(w/218),size=w/n
  for(let j=0;j<n;j++){
   const u=(j+.5)*size,k=285+33*S(j+x)
   if(!high)paint(art['karst'+(j%2?0:3)],u,406,k+80)
   paint(im,u,k*(high?.56:.78),k,(x+j)%2?1:-1)
  }
  const g=c.createLinearGradient(0,0,0,high?h:267)
  g.addColorStop(0,ice?'#83e3ffaa':'#d4d7dc44');g.addColorStop(.24,'#1e2b4633');g.addColorStop(1,'#071023ef')
  c.fillStyle=g;c.fillRect(-60,0,w+120,h+5)
  if(ice||kind==='snow'){
   c.beginPath()
   for(let i=0;i<=w+6;i+=5)c.lineTo(i,12+5*S(i*.067+x)+3*S(i*.129))
   c.lineTo(w,-4);c.lineTo(0,-4);c.closePath();c.clip()
   for(let i=0;i<w;i+=372)c.drawImage(art.stone,(x+i)%420,ice?449:0,731,58,i,-2,373,28)
  }
  c.beginPath()
  for(let i=0;i<=w;i+=3)c.lineTo(i,ice?1:2+1.6*S(i*.1+x)+.8*S(.41*i))
  c.lineWidth=ice?2:3;c.strokeStyle=ice?'#dcffff':'#ede7d7ac';c.stroke()
  c.restore()
 }
 function waterC(r,u,y,w,wet){
  const t=r.time,m=u+w*.5
  c.save();c.beginPath()
  for(let i=0;i<=w;i+=2)c.lineTo(u+i,y+1.2*S(i*.18-t*4))
  c.quadraticCurveTo(m,y+181,u,y);c.clip()
  const g=c.createLinearGradient(0,y,0,y+82)
  g.addColorStop(0,'#75e0efca');g.addColorStop(.2,'#195579de');g.addColorStop(1,'#09162d')
  c.fillStyle=g;c.fillRect(u,y-2,w,99)
  for(let j=0;j<20;j++)oval(u+(t*26+37*j)%w,y+3+j*1.6+S(j+t*4),4+j%7,.8,'#d7ffff89')
  c.restore()
  if(!wet){
   const v=roof(m)-13
   for(let j=0;j<12;j++){
    const x=m-11+j*1.9
    c.beginPath();c.moveTo(x-7,v);c.quadraticCurveTo(x+4,v+48,x,y)
    c.strokeStyle='#75edff40';c.lineWidth=2.3;c.stroke()
    const f=(t*1.22+j*.37)%1
    oval(x-6*(1-f)**5,v+(y-v)*f,1,8,'#d9ffff91')
    oval(x,y+3*S(j+t*6),3,1.8,'#b8f5ffd9')
   }
   haze(m,y,48,'#b3ffff43')
  }
 }
 function facet(r,x,y,w,h){
  c.save();c.translate(x,y)
  c.beginPath()
  for(const [u,v] of [[-.49,-.13],[-.44,-.78],[-.21,-1],[.38,-.88],[.49,-.38],[.35,0],[-.29,0]])c.lineTo(u*w,v*h)
  c.closePath();c.fillStyle='#73e2ff43';c.fill()
  c.strokeStyle='#c1faff91';c.lineWidth=2;c.stroke();c.clip()
  const skew=.07*S(x)+.013*S(2*r.time+x)
  c.save();c.transform(-.78,skew*.33,skew,.81,4,-7);c.translate(-x,-y)
  c.globalAlpha=.37+.08*S(x)
  for(const i of [5,1,0]){
   const a=i?r.party[i]:r
   if(Math.abs(a.x-x)<w*.93&&a.y-y<111&&a.y-y>-h*1.35)actor(r,a,i)
  }
  for(const a of r.dangers)if(Math.abs(a.x-x)<w&&Math.abs(a.y-y)<95)drawThreat(r,a)
  for(const d of r.dust)if(Math.abs(d.x-x)<w)oval(d.x,d.y,2,2,'#d7f8ff')
  c.restore()
  const sheen=c.createLinearGradient(-w*.54,-h,w*.5,-.4*h)
  for(const [s,k] of [[0,'#112d59a4'],[.31,'#defaff46'],[.35,'#84daf918'],[.75,'#20599850'],[1,'#cfffff7b']])sheen.addColorStop(s,k)
  c.fillStyle=sheen;c.fillRect(-w,-h,2*w,h);c.restore()
 }
 function vaultDraw(r){
  const x=r.cam,y=r.top,z=chamber(r.x),t=r.time
  const seen=(u,d=120)=>u>x-d&&u<x+640+d
  tunnel(r)
  c.save();c.translate(-x,-y)
  if(r.x>=cut){
   canopy(x,y)
   if(x>shaft-650){
    const open=mix(altitude-310,summit[2],r.y)
    c.save();c.globalAlpha=open
    paint(art.tree9,exitX-47,summit[2]+28,310)
    paint(art.karst1,shaft+38,summit[2]+113,286)
    for(let i=0;i<36;i++)oval(shaft+(37*i+t*20)%625,y+(i*79+t*43)%360,1.3,1.5,'#ffffffaa')
    c.restore()
    for(let i=0;i<8;i++){
     if(altitude+141-i*186<y||altitude+141-i*186>y+680)continue
     paint(art['karst'+(i%2)],shaft-64,altitude+141-i*186,302)
     paint(art['karst'+(i%2)],shaft+630,altitude+126-i*186,307)
    }
    for(const a of climb){
     if(a[2]<y-160||a[2]>y+370)continue
     const u=(a[0]+a[1])/2
     paint(art[a[3]==='ice'?'karst2':'karst0'],u,a[2]+122,128)
     if(a[2]<altitude-677)paint(art.verge4,u+27,a[2]+6,29)
    }
    paint(art.fall1,exitX+154,summit[2]+122,318)
    haze(exitX,summit[2]-70,206,'#fffaeaca')
   }
  }
  for(const [u,v,w,wet] of streams)if(seen(u,236))waterC(r,u,v,w,wet)
  for(const a of beds)if(a[0]<x+688&&a[1]>x-48&&Math.min(a[2],bedY(a,a[1]))<y+375&&Math.max(a[2],bedY(a,a[1]))>y-485)bluff(a)
  for(const s of stations)if(seen(s.x,151)){
   haze(s.x,s.y-27,128+6*S(t*8),'#ff8b3166')
   fire(r,s.x,s.y)
  }
  if(seen(blockX,340))paint(art.alcove0,blockX,caveY+14,216)
  for(const m of mirrors)if(seen(m[0],m[2]/2))facet(r,...m)
  if(seen(blockX,340)){
   haze(blockX,caveY-66,112,'#c6476336')
   sideArt(r,seen)
  }
  for(const q of prizes)if(seen(q.x,32)&&!db.foundCaps.includes(q.id))prop(0,q.x,q.y,24)
  for(const [u,v] of archesC)if(seen(u,220)){
   paint(art.karst1,u,v+10,146);paint(art.karst5,u+22,v+6,76)
  }
  if(z===4){
   for(let i=0;i<4;i++){
    const u=x+(86000+i*181-x*.88)%860-110,v=y+85+34*S(i+t*.72)
    paint(art['bug'+(Math.floor(6*t+i)%2)],u,v,17,1,Math.PI+.2*S(t+i))
   }
  }
  for(const a of r.dangers)if(seen(a.x,170))drawThreat(r,a)
  if(r.x>=cut){
   if(r.drip&&t-r.drip.t<.75){
    const d=r.drip,m=(t-d.t)/.75
    oval(d.x,d.y-(d.y-roof(d.x))*(1-m*m),1.6,3,'#e1fdff')
    if(m>.91)oval(d.x,d.y,57*(m-.91),1,'#a4eefb')
   }
   for(let j=0;j<13;j++){
    const u=x+(j*173+96000-.6*x+11*S(j+t))%685-21
    oval(u,y+131+90*S(13*j+t*.92),1.6,1,z===4?'#ffe4a1':'#9ce5f9')
   }
  }
  for(const i of [5,1,0]){
   const a=i?r.party[i]:r
   c.save()
   if(r.landingTime){
    const m=clamp(r.landingTime-(i===5?.49:i?.3:0),0,1)
    c.translate(a.x,a.y);c.rotate(.19*S(m*22)*(1-m));c.scale(1,1-.21*S(Math.PI*mix(0,.52,m)));c.translate(-a.x,-a.y)
   }
   actor(r,a,i);c.restore()
  }
  for(const [j,a] of runs.entries()){
   const u=a[0]+37,v=a[2]+79
   if(!seen(u,180)||v<y-120||v>y+435||j%3===0)continue
   const z=chamber(u)
   paint(art[z===1?'karst1':z===3||z===5?'karst2':'karst0'],u+11,v,57+9*S(u),j%2?1:-1)
   if(z===2)haze(u,v-27,45,'#78cbff36')
  }
  for(const d of r.dust)oval(d.x,d.y,2,1.6,d.ice?'#92e8ff':'#e9dfc9')
  c.restore()
  if(r.x<slide+435){
   const f=mix(slide+124,slide+435,r.x)
   underRock(-1.32*f,1-f)
  }
  if(r.floor===summit&&r.x>exitX-50)rect(0,0,640,360,'rgba(9,17,32,'+mix(exitX-50,exitX,r.x)+')')
 }
 const falling=k=>['icicle','rockfall','fang','ledge','chips'].includes(k)
 function shake(r,a){
  if(!a||a.spent||a.clock)return
  a.clock=.001;noise(1.37,.26,.033);sfx(685,.19,166,'triangle',.022)
 }
 function fallTick(r,a,dt){
  if(a.spent)return
  if(!a.clock&&a.type!=='fang'&&Math.abs(r.x-a.x)<112&&Math.abs(a.y-r.y)<92)shake(r,a)
  if(!a.clock)return
  const lag=a.type==='fang'?1.18:.91
  a.clock+=dt
  if(a.clock<lag&&Math.floor(a.clock*9)!==Math.floor((a.clock-dt)*9))burst(r,a.x,a.y-150,2,true)
  a.fall=Math.min(158,580*Math.max(0,a.clock-lag)**2)
  if(a.fall&&Math.abs(r.x-a.x)<17&&Math.abs(a.y-158+a.fall-r.y+27)<32)hurt(r)
  if(a.fall>=158){
   a.spent=true;burst(r,a.x,a.y,17,true);noise(a.type==='rockfall'?.34:1.55,.28,.05)
   if(a.type!=='chips')storeRun(r)
  }
 }
 function beetle(r,a,dt){
  const k=a.type,big=k==='shell',d=r.x-a.x
  const home=k==='wall'||k==='drop'?137:0
  a.pos??=a.x;a.lift??=home
  if(a.stun>r.time)return
  if(!a.clock){
   const off=k==='runner'?28*S(r.time*1.6+a.x):0
   a.pos+=clamp(a.x+off-a.pos,-73*dt,73*dt)
   a.lift+=clamp(home-a.lift,-96*dt,96*dt)
   a.dir=Math.sign(off+a.x-a.pos)||Math.sign(d)||1
   if(Math.abs(d)>(k==='ambush'?114:173)||Math.abs(a.y-r.y)>107)return
   a.clock=.001;a.start=a.pos;a.height=a.lift;a.dir=Math.sign(r.x-a.pos)||1
   a.cycle=(a.cycle||0)+1
   a.style=big?(a.x<regions[4]?['rush','claw']:['slam','bite'])[(a.cycle-1)%2]:k==='ambush'?'bite':'rush'
   a.goal=a.x+clamp(d-a.dir*49,-33,33)
   noise(1.61,.12,.021)
  }
  const t=a.clock+=dt,f=mix(.16,.67,t)
  const reach={rush:big?94:65,claw:32,bite:47,slam:19}[a.style]
  const charge=mix(1.19,1.51,t)*(1-mix(1.85,big?2.95:2.33,t))
  a.pos=a.start+(a.goal-a.start)*f+a.dir*reach*charge
  if(k==='runner')a.pos=clamp(a.pos,regions[chamber(a.x)]+201,regions[chamber(a.x)]+363)
  a.lift=a.height*(1-f)+(a.style==='slam'?29:9)*S(Math.PI*mix(1.08,1.46,t))
  if(t-dt<1.46&&t>=1.46&&a.style==='slam'){
   noise(.34,.28,.05);burst(r,a.pos,a.y,10,false)
   const chips={type:'chips',x:a.x+a.dir*81,y:a.y,clock:0}
   const slot=r.dangers.findIndex(q=>q.type==='chips'&&q.spent)
   if(slot<0)r.dangers.push(chips)
   else r.dangers[slot]=chips
   shake(r,chips)
  }
  if(t>1.22&&t<1.69&&!a.struck&&Math.abs(a.pos-r.x)<(big?48:30)&&a.y-r.y>=-13&&a.y-r.y<(big?59:43)){
   a.struck=true;hurt(r)
  }
  if(t>(big?3.06:2.39)){a.clock=0;a.struck=false}
 }
 function vaultDanger(r,dt,oldX){
  if(r.x>=cut&&r.x<shaft-150&&r.time>=r.nextDrop){
   const f=beds.find(a=>r.x+122>a[0]&&r.x+122<a[1]&&Math.abs(a[2]-r.y)<130)
   if(f){
    r.drip={x:r.x+122,y:bedY(f,r.x+122),t:r.time}
    sfx(782,.08,1280,'sine',.018,.75);sfx(623,.18,1148,'sine',.007,.94)
   }
   r.nextDrop=r.time+1.6+Math.abs(S(r.x))*2.4
  }
  if(r.swing>.32&&r.lastEcho<r.time){sfx(183,.19,80,'triangle',.014,.21);r.lastEcho=r.time+.38}
  for(const [u,,w] of streams)if(Math.abs(r.x-u)<178&&r.time>(r.ripple||0)){
   noise(1.3,.51,.017);r.ripple=r.time+.48
  }
  for(const a of r.dangers){
   const {x,y,type:k}=a,d=r.x-x
   if(Math.abs(d)>384||r.cleared.includes(x))continue
   const gap=y-r.y
   const barrier=['gate','wood','stone','ridge','vine'].includes(k)
   if(falling(k)){fallTick(r,a,dt);continue}
   if(!barrier&&k!=='root')beetle(r,a,dt)
   const dx=(a.pos??x)-r.x,high=k==='gate'?115:barrier?28:51
   if((a.lift||0)<65&&(!barrier||k==='gate')&&contact(r)&&!r.tapped&&dx*r.dir>=-3&&Math.abs(dx)<84&&gap>=-17&&gap<high+23){
    r.tapped=true;burst(r,x,y-33,11,true);noise(.78,.15,.035)
    a.clock=0;a.stun=r.time+.55;a.impact=r.time
    if(k==='gate'){
     shake(r,r.dangers.find(f=>f.parent===x))
     sfx(420+a.hp*110,.27,1300,'triangle',.031)
     burst(r,x,y-64,a.hp===1?29:9,true)
    }
    if(!--a.hp){a.released=r.time;r.cleared.push(x)}
    storeRun(r);continue
   }
   if(barrier){
    if(Math.abs(d)<31&&gap>=-7&&gap<high){
     r.x=x+31*(Math.sign(oldX-x)||-1);r.v=0
    }
    continue
   }
   if(k!=='root'||a.stun>r.time)continue
   if(!a.clock&&Math.abs(d)<127&&Math.abs(gap)<100){
    a.clock=.001;a.dir=Math.sign(d)||-1;noise(k==='root'?.52:1.75,.12,.021)
   }
   if(!a.clock)continue
   a.clock+=dt
   const rush=mix(.63,1.08,a.clock)*(1-mix(1.25,2.1,a.clock))
   a.pos=x+a.dir*rush*(k==='root'?43:k==='shell'?54:85)
   a.lift=(k==='drop'||k==='root'&&x%2?135:k==='ambush'?-34:0)*(1-mix(.05,.61,a.clock))
   if(a.clock>.68&&a.clock<1.38&&Math.abs(a.pos-r.x)<32&&gap>=-16&&gap<49)hurt(r)
   if(a.clock>2.42)a.clock=0
  }
 }
 function drawThreat(r,a){
  const {type:k,x,y,clock:t}=a,free=r.cleared.includes(x),age=r.time-a.released
  if(a.spent||free&&!(age<1.25))return
  const warn=t>0&&t<.64
  if(falling(k)){
   const v=y-158+(a.fall||0),shake=t>0&&!a.fall,rock=k==='rockfall'||k==='ledge'
   if(k!=='chips')paint(rock?art.karst0:art.karst4,x,y-177,102)
   if(shake){
    c.strokeStyle='#e2ffff';c.lineWidth=1.3;c.beginPath();c.moveTo(x-25,y-202)
    c.lineTo(x-6,y-190);c.lineTo(x-4,y-195);c.lineTo(x+21,y-186);c.stroke()
    oval(x,y-1,15+2*S(t*24),3,'#ec9c5e95')
   }
   if(k==='chips')for(let j=-1;j<2;j++)paint(art.ice6,x+j*9,v+j*4,17,1,.28*j)
   else paint(rock?art.karst0:art.ice5,x+(shake?S(46*t)*3:0),v,rock?36:57,1,shake?.096*S(24*t):0)
   return
  }
  if(k==='gate'){
   const age=r.time-a.impact
   if(!free){
    c.save();c.translate(x+(age<.24?2*S(49*age):0),y)
    paint(art.karst4,7,-103,133)
    for(let i=0;i<5;i++)paint(art['ice'+(4+i%4)],i*14-28,-89+8*S(i),53+i*4)
    c.globalAlpha=.72+.08*a.hp
    paint(art['ice'+(3-a.hp)],0,3,121)
    for(let i=0;i<a.hp;i++)paint(art.ice7,29-i*26,-37-14*i,38+14*i,1,3.04)
    c.restore()
   }
   if(age<.51)for(let i=0;i<13;i++)paint(art.ice6,x+age*134*S(i*47),y-44-123*age+age*age*404,5+i,1,age*14+i)
   return
  }
  const obstacle={stone:'karst0',wood:'knot2',ridge:'knot3',vine:'karst5'}[k]
  if(obstacle){oval(x,y,31,5,'#162038');paint(art[obstacle],x,y+2,34);return}
  const u=a.pos??x,v=y-(a.lift??(k==='drop'||k==='wall'?137:0))
  if(warn&&k==='root')label('!',u,y-86,18,'#ffb644')
  if(k==='root'){
   if(!free){
    if(x%2)paint(art.karst5,x,y-118,110)
    else paint(art.karst5,x,y+9,43)
    paint(art['foe'+(warn?1:t>.63&&t<1.48?2:0)],u,x%2?y-(a.lift??135):y,warningHeight(t),a.dir||1,warn?.12*S(t*45):0)
   }
   return
  }
  const big=k==='shell',size=big?63:36,d=a.dir||-1
  const prep=t>.64&&t<1.22,attack=t>=1.22&&t<1.7
  if(k==='ambush'&&!t&&!free){paint(art.shore3,x,y+3,31);oval(x,y-12,3,2,'#ffd360');return}
  if(k==='drop'||k==='wall')paint(art[k==='drop'?'karst3':'karst1'],x,y-93,148)
  if(free){
   paint(art['bug'+(age<.39?0:age<1.04?2:1)],u+d*age*88,v-181*age*age,size*.81,-d)
   return
  }
  const pulse=r.time*13+x,lift=a.lift||0
  c.save();c.translate(u,v);c.scale(-d,1)
  if(lift>50)c.rotate((k==='wall'?1.24:Math.PI)*mix(50,137,lift))
  if(big&&prep){
   if(a.style==='slam')c.translate(0,-9*mix(.64,1.22,t))
   else if(a.style==='rush')c.translate(10*mix(.64,1.22,t),0)
  }
  const tilt=prep?(a.style==='claw'?.28:.16)+.04*S(t*44):a.stun>r.time?.22*S(28*r.time):attack?-.09:.024*S(pulse)
  c.rotate(tilt)
  const frame=prep||a.stun>r.time?4:attack?5:3
  const w=size*art['bug'+frame].width/art['bug'+frame].height
  c.strokeStyle='#271926';c.lineWidth=big?3:1.5
  for(let i=-1;i<=1;i++){
   const h=S(pulse+i*2.7),p=i*w*.22
   c.beginPath();c.moveTo(p,-size*.28);c.lineTo(p-6+h*4,-size*.19)
   c.lineTo(p-10+h*6,-Math.max(0,4*h));c.stroke()
  }
  paint(art['bug'+frame],0,0,size)
  if(big){
   if(a.style==='claw'&&(prep||attack)){
    c.strokeStyle='#402938';c.lineWidth=5;c.beginPath();c.moveTo(-21,-28)
    c.lineTo(-38,prep?-47:-16);c.lineTo(-59,prep?-36:-3);c.stroke()
   }
   c.strokeStyle='#d3a271';c.lineWidth=1.8
   for(let j=0;j<3;j++){
    c.beginPath();c.moveTo(-7+j*11,-35);c.quadraticCurveTo(j*11,-51,14+j*11,-27);c.stroke()
   }
   for(const sign of [-1,1]){
    c.strokeStyle='#45232b';c.lineWidth=4
    c.beginPath();c.moveTo(-36,-21);c.quadraticCurveTo(-52,-16+sign*13,-54-(attack?13:0),-21+sign*(prep?15:4));c.stroke()
   }
  }
  c.strokeStyle='#713d35';c.lineWidth=1
  for(let i=0;i<2;i++){
   c.beginPath();c.moveTo(-w*.31,-size*.47)
   c.quadraticCurveTo(-w*.51,-size*.92,-w*.61,-size*(.52+i*.23+.12*S(pulse+i)));c.stroke()
  }
  c.restore()
 }
 const warningHeight=t=>t===0?28:t<.64?41:t<1.45?64:34

 return {prepare,begin,tick,key,draw,portrait}
})()
