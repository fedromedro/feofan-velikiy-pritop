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
 [2380,2800,0,'deep'],[2800,3240,0],[3240,3600,32,'ice'],[3652,4140,32,'ice'],
 [4140,4370,7],[4370,4740,32,'ice'],[4802,5220,32,'ice'],[5220,5530,0],
 [5530,5810,32,'ice'],[5868,6190,32,'ice'],[6190,6520,0],
 [6548,6770,-48],[6800,6970,-104],[7006,7180,-155],[7216,7520,-204],
 [7552,7800,-253],[7835,8130,-307],[8160,9130,-307,'ice',244/970],
 [9130,9330,-63],[9362,9580,-119],
 [9615,9800,-174],[9800,10380,-174],[10380,10730,-132,'deep'],[10730,11200,-132],
 [11200,11460,-168],[11460,11720,-218],[11720,12160,-218],[12160,12550,-183,'deep'],
 [12550,12950,-183],[12950,13370,-221],[13400,13640,-269],[13672,13900,-318],
 [13932,14210,-368],[14236,14600,-315],[14600,14950,-315,'ice'],[15005,15390,-315,'ice'],
 [15390,15620,-357],[15650,15920,-408],[15955,16120,-457],[16148,16980,-503]]
 const ledges=[[1090,1260,-55],[2000,2210,-93],[3900,4050,-20],[4990,5130,-18],
 [8370,8550,-323],[8580,8770,-367],[8805,9030,-399],[9060,9220,-350],[9250,9390,-292],[9415,9540,-229],
 [10430,10600,-185],[11960,12120,-279],[13830,13980,-384],[14370,14560,-379]]
 // Only the three crevasses in the lake have no floor. The cuts in
 // granite used to be gaps even where the painted snow joined the steps.
 for(let i=1;i<ground.length;i++){
  const a=ground[i-1],b=ground[i]
  if(a[1]>6400)a[1]=b[0]
 }
 for(const a of ground)if([0,1870,2800,7216,9130,9800,11720,12950,14236,15390].includes(a[0]))a[3]='deep'
 ledges.push([6550,6690,-75],[6730,6895,-143],[6900,7050,-219],[7080,7225,-268],
  [7260,7420,-319],[7450,7590,-365],[7630,7780,-406],[7820,7960,-368],
  [11240,11400,-202],[11428,11593,-262],[11625,11780,-322],[11805,12145,-380])
 const at=(a,x)=>a[2]+(a[4]||0)*(x-a[0])
 const floors=[...ground,...ledges].sort((a,b)=>a[2]-b[2])
 const base=x=>ground.find(a=>x>=a[0]&&x<a[1])||ground.find(a=>a[0]>x)||ground.at(-1)
 const sites={fox:12420,glade:11902,grotto:8925,wall:14000,pass:end}
 const fires=[615,3110,5360,8010,10835,sites.glade,12810,14452,16320]
 const fireY=x=>x===sites.glade?-380:base(x)[2]
 const arches=[1530,7310,10232,12690]
 const caves=[2710,5250,7950,10460,15520]
 const depth=(x,a)=>(a?.[3]==='deep'||a?.[0]===10730&&x>10950)?(.45+.55*mix(0,115,Math.min(x-a[0],a[1]-x)))*(.74+.25*S(x*.016)):0
 const hurdles=[8490,8920]
 const spikes=[3490,4530,6100,6630,7680,8300,9020,11540,13100,13760,14740,16035]
 const finds=[782,1180,2090,3020,3950,4460,5040,5780,6670,7050,7860,8650,9480,10060,10500,11560,12460,13130,13890,14480,15265,16000].map(x=>{
  const surface=floors.find(a=>x>=a[0]&&x<a[1])
  return {x,y:at(surface,x),id:'frost/'+x}
 })
 const trees=[],distant=[]
 let pending
 async function atlas(name,cols,rows,tag){
  const img=await sheetImage('frost/'+name)
  if(cols===1){art[tag]=img;return}
  const el=document.createElement('canvas'),q=el.getContext('2d',{willReadFrequently:true})
  const ys=name==='banks'?[0,314,619,941,1254]:[0,R(img.height/2),img.height]
  for(let row=0;row<rows;row++){
   const xs=Array.from({length:cols+1},(_,i)=>R(i*img.width/cols))
   for(let j=0;j<cols;j++){
    const w=el.width=xs[j+1]-xs[j],h=el.height=ys[row+1]-ys[row]
    q.drawImage(img,-xs[j],-ys[row])
    const pixels=q.getImageData(0,0,w,h),a=pixels.data
    let l=w,r=0,u=h,b=0
    for(let i=3;i<a.length;i+=4){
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
   const jobs=[['horizon',1,1,'sky'],['north',4,2,'tree'],['banks',2,4,'bank'],
    ['crags',2,2,'crag'],['rock',1,1,'stone'],['glass',4,2,'ice'],['nik',4,2,'nik']]
   const worker=async()=>{while(jobs.length)await atlas(...jobs.shift())}
   await Promise.all([worker(),worker()])
   let seed=21701
   const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
   for(let x=-100;x<end+640;x+=66+rand()*105){
    const z=zone(x),a=base(x)
    if(x<a[0]||a[3]==='ice'||z===4&&rand()<.49||Math.abs(x-sites.wall)<240)continue
    const id=z===3&&rand()<.73?rand()<.62?3:6:z===4||z===2&&rand()<.52?7:Math.floor(rand()*3)
    trees.push([x,a[2],id,192+rand()*184,rand()<.5?-1:1])
   }
   for(let x=-130;x<end*.55+740;x+=35+rand()*64)distant.push([x,Math.floor(rand()*4),100+rand()*128])
  })().catch(e=>{pending=null;throw e})
  return pending
 }
 function storeRun(r){
  if(rehearsal)return
  if(r.end)db.complete7=true
  db.winter={fox:!!r.fox,roar:!!r.roar,heading:r.end||db.winter?.arrived?'forgottenForest':null,gathered:levelCaps(r),camp:r.camp,hp:r.hp,wall:r.wall,arrived:r.end||db.winter?.arrived||false}
  save()
 }
 function spawn(r){
  const x=r.camp,y=fireY(x)
  Object.assign(r,{x,y,v:0,vy:0,dir:1,on:true,rescue:0,depth:0,floor:floors.find(a=>a[2]===y&&x>=a[0]&&x<a[1]),safeY:y,heat:100,immune:2.4,
   frozen:false,cracks:0,buffer:0,grace:.09,ice:false,fire:false,shelter:false,
   cam:clamp(x-216,0,end-400),top:y-248,prints:[],dust:[],drops:[],friends:[1,5],party:[],trail:[]})
  for(let i=0;i<100;i++){
   const u=x-i*2
   r.trail.push({x:u,y:x===sites.glade?y:at(base(u),u),d:1})
  }
  r.party[1]={...r.trail[28]};r.party[5]={...r.trail[61]}
  r.stopped=r.time-.4;r.shatter=0;r.duck=false
 }
 function begin(r,data){
  Object.assign(r,{gathered:db.foundCaps.filter(id=>String(id).startsWith("frost/")).length,time:0,fox:!!data?.fox,roar:!!data?.roar,camp:data?.camp>sites.fox&&!data.fox?10835:fires.includes(data?.camp)?data.camp:fires.filter(u=>u<=data?.camp&&u!==sites.glade).at(-1)||190,hp:clamp(data?.hp||maxHP(),1,maxHP()),
   wall:!!data?.wall,line:0,wind:0,travel:0,step:0,breeze:0,end:false,lastFall:-2,phase:0})
  spawn(r);storeRun(r)
 }
 function burst(r,x,y,count,ice=false){
  for(let i=0;i<count&&r.dust.length<62;i++)r.dust.push({x,y,v:(Math.random()-.5)*155,dy:-40-Math.random()*95,life:.32+Math.random()*.23,ice})
 }
 function hurt(r,fall=false){
  if(!fall&&r.immune>0)return
  r.hp--;r.immune=1.6;sfx(182,.22,54)
  if(r.hp<=0){restorePartyHP(r,()=>{});fall=true}
  if(fall)spawn(r)
  storeRun(r)
 }
 function key(r,k){
  if(r.rescue||r.end)return
  if(k==='left'||k==='right'||k==='down'){keys[k]=true;return}
  if(!['jump','space','attack','use'].includes(k))return
  if(r.frozen){
   r.cracks++;r.lastTap=r.time
   burst(r,r.x,r.y-35,5,true);sfx(470+80*r.cracks,.075,1190,'triangle',.012)
   if(r.cracks>=6){
    r.frozen=false;r.heat=32;r.immune=1.5;r.shatter=.31
    noise(1.7,.27,.046);burst(r,r.x,r.y-37,32,true)
   }
  }else if(!r.shatter)r.buffer=.14
 }
 function climate(r,dt){
  const x=r.x
  const camp=fires.find(u=>Math.abs(u-x)<78&&Math.abs(fireY(u)-r.y)<38)
  r.fire=!!camp&&r.on
  r.shelter=caves.some(u=>Math.abs(x-u)<81)||arches.some(u=>Math.abs(x-u)<73)||x>8760&&x<9040&&r.y<-282||x>11760&&x<12165&&r.y<-321||x>10060&&x<10710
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
  const rate=r.shelter?.48:2.18+exposure*1.41+r.wind*2
  r.heat=clamp(r.heat+(r.fire?29:r.shatter?0:-rate)*dt,0,100)
  if(!r.heat&&r.on){
   r.frozen=true;r.v=r.buffer=r.cracks=0;r.harm=r.time+4;r.lastTap=r.time
   noise(.68,.27,.036)
  }
 }
 function hazards(r,dt){
  if(r.x>15110&&!r.avalanche){r.avalanche=r.time;noise(.44,1.3,.04)}
  if(r.avalanche&&r.time-r.avalanche<1.6&&r.dust.length<42){
   const f=1-mix(0,1.2,r.time-r.avalanche)
   burst(r,15340+173*f,-316-296*f,5)
  }
  for(const x of spikes){
   if(Math.abs(x-r.x)>100||r.drops.some(d=>d.x===x))continue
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
  const safe=floors.find(g=>u>=g[0]+4&&u<g[1]-4&&Math.abs(g[2]-r.y)<69)
  if(safe)return {x:u,y:at(safe,u),d:r.dir}
  const ledge=r.floor
  return {x:clamp(u,ledge[0]+9+j*26,ledge[1]-9-j*26),y:r.y,d:r.dir}
 }
 function distIdle(r){
  if(Math.abs(r.v)>2){r.stopped=r.time;return false}
  return r.time-(r.stopped||0)>.31
 }
 function tick(r,dt){
  if(r.end)return
  r.time+=dt;r.immune=Math.max(0,r.immune-dt);r.shatter=Math.max(0,(r.shatter||0)-dt)
  if(r.rescue){rescue(r,dt);return}
  climate(r,dt);hazards(r,dt)
  const oldX=r.x,oldY=r.y,dir=+!!keys.right-!!keys.left
  const root=arches.find(x=>Math.abs(x-r.x)<69&&Math.abs(base(x)[2]-r.y)<92)
  r.duck=!!(r.on&&(keys.down||root!==undefined&&Math.abs(root-r.x)<57))
  r.ice=r.on&&r.floor?.[3]==='ice'
  const slope=r.ice&&r.floor[4]
  const drift=r.avalanche&&r.time-r.avalanche>1?between(r.x,15285,15388,35):0
  r.depth=r.on?Math.max(drift,depth(r.x,r.floor)):0
  const deep=r.depth
  if(!r.frozen){
   const speed=(slope?328:r.ice?217:166)*(1-deep*.48)*(r.heat<26?.82:1)*(r.duck?.65:1)
   if(dir)r.dir=dir
   const target=(!r.on&&!dir?r.v:slope&&!dir?speed*.74:dir*speed)-(dir||!r.on?r.wind*9:0)
   const change=dt*(r.ice?(dir*r.v<0?295:slope?358:dir?342:132):r.on?1620:Math.abs(r.v)>185&&dir*r.v>0?34:880)
   r.v+=clamp(target-r.v,-change,change)
   r.grace=r.on?.105:Math.max(0,r.grace-dt)
   if(r.buffer>0&&r.grace>0&&!root&&!r.duck){
    r.vy=-395;r.grace=r.buffer=0;r.on=false;burst(r,r.x,r.y,6);sfx(244,.09,422,'triangle',.009)
   }
   r.buffer=Math.max(0,r.buffer-dt)
   r.x=clamp(r.x+r.v*dt,12,end)
   r.vy+=890*dt;r.y+=r.vy*dt
   // Prevent walking through taller risers. Airborne feet must clear the lip.
   const wall=ground.find(a=>r.x>=a[0]&&r.x<a[1]&&(oldX<a[0]||oldX>=a[1])&&oldY>at(a,oldX)+3)
   if(wall){r.x=oldX;r.v=0}
   const floor=floors.find(a=>r.x>=a[0]&&r.x<a[1]&&r.vy>=0&&
    ((r.on&&r.floor===a)||oldY<=at(a,oldX)+.01&&r.y>=at(a,r.x)))
   if(floor){
    if(!r.on&&r.vy>136){burst(r,r.x,at(floor,r.x),12);noise(.64,.13,.017)}
    r.y=at(floor,r.x);r.vy=0;r.on=true;r.safeY=r.y;r.floor=floor
   }else r.on=false
   // The camera is not a death plane. Test only below the bottom of the map.
   if(!floor&&r.y>236){hurt(r,true);return}
   if(slope&&r.on)for(const u of hurdles)if(oldX<u&&r.x>=u){
    r.v*=.42;burst(r,r.x,r.y,16,true);noise(1,.18,.024)
   }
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
  followParty(r,r.trail,r.party,ground,31,r.on&&distIdle(r)?restPoint:null)
  r.cam+=(clamp(r.x-219+r.v*.24,0,end-400)-r.cam)*dt*5
  const aim=r.on?r.y:Math.max(r.safeY-58,r.y+clamp(r.vy*.09,-35,68))
  r.top=clamp(r.top+(aim-233-r.top)*Math.min(1,dt*7),r.y-312,r.y-94)
  if(!r.fox&&r.x>=sites.fox-76&&r.on&&!r.frozen){
   r.rescue=.001;r.v=0;r.dir=1;clearInput86()
  }
  if(!r.roar&&r.x>16122){
   r.roar=true;r.listen=r.time+2.35;roar93();storeRun(r)
  }
  if(!r.wall&&r.x>=sites.wall-563){r.wall=true;r.line=r.time+5.8;storeRun(r)}
  if(r.x>=end&&r.on&&r.fox&&!(r.listen>r.time)){r.end=true;clearInput86();focusIndex=0;buttons=[];storeRun(r)}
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
  paint(A['vixen'+frame],x,base(x)[2]-Math.sin(escape*Math.PI)*18,72,dt>.32?1:-1)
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
 function flakes(r,near){
  const density=.18+.24*between(r.x,6600,11200,900)+.54*mix(12880,16200,r.x)+r.wind*.32
  const size=near?2.3:1.15,n=(near?65:108)*density
  c.fillStyle=near?'#f8fcffcc':'#dff3ffc2'
  for(let i=0;i<n;i++){
   const k=size*(.72+(i%11)*.057)
   const x=(7000000+i*359.3-r.breeze*k*94-r.cam*(near?1.17:.37)+7*S(i+r.time))%690-20
   const y=(i*273.2+r.time*k*34-r.top*.26)%375-6
   c.fillRect(x,y,k*(1+r.wind),k)
  }
 }
 function land(r){
  const x=r.cam,y=r.top,ice=between(r.x,3100,6400,410)
  c.drawImage(art.sky,-158*x/end,-21-(y+248)*.027,800,400)
  const wx=368+(sites.wall-r.x)*.64
  // The rock faces are behind the tree line and anchored below the lowest ledge.
  for(const [u,v,h,id] of [[6880,76,480,0],[7780,-92,620,0],[8920,-28,454,1],[10340,-89,357,1],[11902,-167,449,2],[15660,-173,495,0]]){
   const dx=320+(u-x-320)*.86
   if(dx>-h*.62&&dx<640+h*.62)paint(art['crag'+id],dx,v-y,h)
  }
  if(wx>-190&&wx<848)paint(art.bank5,wx,193,118)
  c.globalAlpha=.78-.64*ice
  for(const [u,id,h] of distant){
   const dx=u-x*.55
   if(dx< -90||dx>730||Math.abs(dx-wx)<143)continue
   paint(art['tree'+id],dx,257+15*S(u)-.035*(y+248),h)
  }
  c.globalAlpha=1
  const tint=c.createLinearGradient(0,20,0,295)
  tint.addColorStop(0,'#def2ff00');tint.addColorStop(.71,'#ebf5ff62');tint.addColorStop(1,'#8cb3d3cc')
  c.fillStyle=tint;c.fillRect(0,0,640,360)
  flakes(r,false)
  c.save();c.translate(-x,-y)
  const inView=(u,p=150)=>u>x-p&&u<x+640+p
  for(const [u,v,id,h,d] of trees){
   if(!inView(u,214))continue
   paint(art['tree'+id],u,v+14,h,d,S(u+r.time*1.7)*.006*r.wind)
  }
  for(const u of [6690,9460,15850])if(inView(u))paint(art.tree4,u,base(u)[2]+87,382)
  for(const u of caves)if(inView(u))paint(art.tree5,u,base(u)[2]+6,279,u===sites.glade?-1:1)
  if(inView(sites.grotto,260)){
   paint(art.tree7,sites.grotto+33,-76,396)
   paint(art.crag1,sites.grotto,-381,251)
  }
  if(inView(sites.fox,255))paint(art.crag3,sites.fox,-169,241)
  if(inView(10410,290)){paint(art.tree5,10410,-98,385);haze(10410,-210,148,'#67deff8c')}
  if(inView(sites.glade,250)){
   paint(art.tree7,sites.glade+76,-187,265,-1)
   paint(art.crag2,sites.glade,-368,246)
  }
  for(let u=10150;u<13200;u+=287)if(inView(u,210)&&Math.abs(u-sites.fox)>170&&Math.abs(u-sites.glade)>190)
   paint(art.tree6,u,base(u)[2]+24,256+59*S(u),S(u)>0?1:-1)
  for(const u of arches)if(inView(u))paint(art.bank4,u,base(u)[2]+7,124)
  for(const u of [810,1980,2910,6410,10120,11120,12298,13210,14790,16280])
   if(inView(u))paint(art.bank1,u,base(u)[2]+6,61+17*S(u),u%3?1:-1)
  if(inView(79,280))paint(art.bank0,79,8,121)
  if(inView(250))for(let i=0;i<11;i++)oval(119+i*10,-2,7,2,'#59719498')
  for(const [a,b,v,k,slope] of ground){
   if(b<x-4||a>x+644)continue
   const deep=k==='deep',lake=k==='ice',w=b-a
   // Keep the granite and ice strata in source proportions. Their top lip
   // follows the walkable plane. Adjacent spans share world-space edges.
   const img=art.stone,unit=lake?784:948,scale=unit/img.width
   const depth=436*scale
   c.save();c.translate(a,v);if(slope)c.transform(1,slope,0,1,0,0)
   c.beginPath();c.moveTo(0,0)
   for(let i=0;i<w;i+=6)c.lineTo(i,(lake?.65:deep?4.7:1.75)*S((a+i)*.047)+S((a+i)*.162))
   c.lineTo(w+1,0);c.lineTo(w+1,460);c.lineTo(0,460);c.closePath();c.clip()
   rect(0,-8,w+2,468,lake?'#174b78':'#233656')
   for(let i=0;i<w;i+=unit){
    const len=Math.min(unit,w-i+2),offset=(unit-len)*(.48+.45*S(a))
    c.drawImage(img,offset/scale,lake?449:1,len/scale,436,i,-8,len,depth)
   }
   if(deep){
    for(let i=0;i<w;i+=58)if(inView(a+i,85))
     paint(art.bank0,i,26+7*S(i),34+4*S(a+i),i%3?1:-1)
   }
   c.restore()
   if(!lake&&inView(a))paint(art.bank7,a+29,v+3,24+10*Math.abs(S(a)),a%5?1:-1)
  }
  for(const [a,b,v] of ledges)if(inView((a+b)/2,(b-a)/2+50)){
   const h=(b-a)*art.bank2.height/art.bank2.width
   paint(art.bank2,(a+b)/2,v+h*.92,h,a%3?1:-1)
  }
  for(const u of hurdles)if(inView(u))paint(art.bank1,u,at(base(u),u)+4,40)
  if(inView(15340,240)&&r.avalanche){
   const q=mix(0,1.2,r.time-r.avalanche)
   paint(art.bank0,15340+173*(1-q),-304-296*(1-q),91,-1)
  }
  for(const [u,v,d,slide,depth] of r.prints)if(inView(u,30)){
   if(slide){
    c.save();c.translate(u,v);c.rotate(Math.atan(base(u)[4]||0))
    rect(-13,1,26,1,'#cffaff');rect(-10,3,23,1,'#719bbf');c.restore();continue
   }
   if(depth)oval(u,v,10,3+depth*2,'#869bb7')
   oval(u,v+1,6,1.9,'#516e9c99');oval(u+d*3,v+2,4,1,'#9cc1e4')
  }
  for(const u of fires)if(inView(u,126))fire(r,u,fireY(u))
  for(const item of finds)if(inView(item.x,30)&&!db.foundCaps.includes(item.id))prop(0,item.x,item.y,25)
  for(const x of spikes)if(inView(x,85)){
   const v=at(base(x),x)-157
   // The branch is supported at its wide end, even on the open lake.
   paint(art.tree3,x+48,v+170,285,-1)
   paint(art.bank1,x,v-18,54,-1)
   const d=r.drops.find(o=>o.x===x)
   if(d?.hit)continue
   const y=d?.y??v,wobble=d&&d.t<.74?2*S(51*r.time):0
   c.save();c.translate(x+wobble,y)
   paint(art['ice'+(4+x%7%4)],0,5,50)
   if(d&&d.t<.74)label('!',0,31,21+3*S(25*d.t),'#ffbd50')
   c.restore()
  }
  for(const i of [5,1])actor(r,r.party[i],i)
  actor(r,r,0)
  if(inView(sites.fox,390))drawFox(r)
  if(inView(16100,480))for(let i=0;i<5;i++){
   const u=15994+i*103,v=base(u)[2]
   c.save();c.translate(u,v+8);c.scale(1,i%2?1:-1)
   oval(0,0,19,6,'#637ba6');for(let j=-1;j<2;j++)oval(20-3*Math.abs(j),j*5,10,2.4,'#62759c');c.restore()
  }
  for(const a of [r,r.party[1],r.party[5]]){
   const g=base(a.x),d=a===r?r.depth:Math.abs(at(g,a.x)-a.y)<5?depth(a.x,g):0
   if(d>.04){
    const dir=a.d||a.dir
    paint(art.bank0,a.x-4*S(r.phase),a.y+9,13+22*d,dir)
    if(Math.abs(r.v)>12)paint(art.bank0,a.x+dir*(15+4*S(r.phase)),a.y+6,10+14*d,-dir)
   }
  }
  for(const d of r.dust)oval(d.x,d.y,d.ice?3.5:2,2,d.ice?'#83e3ff':'#fff')
  c.restore()
  c.fillStyle='rgba(16,25,72,'+(.23*between(r.x,9850,13260,600))+')';c.fillRect(0,0,640,360)
  flakes(r,true)
 }
 function fire(r,x,y){
  c.save();c.translate(x,y)
  oval(0,0,52,7,'#9a695c94')
  haze(0,-22,103+5*S(r.time*9),'#ff9716bc')
  paint(art.bank6,0,5,49)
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
  const walk=i?a.move:Math.abs(r.v)>4,near=fires.some(u=>Math.abs(u-x)<98&&Math.abs(base(u)[2]-y)<30)
  const jitter=cold>.49&&!near?S(r.time*39+i)*cold*1.65:0
  const lean=(r.listen>r.time?-.14:i&&r.rescue?-.08:0)+(r.ice?.12*S(r.phase*.51):r.depth*.09*S(r.phase)) -r.wind*.055+(near?.035*S(4*r.time):0)
  c.save();c.translate(x,y)
  if(Math.abs(base(x)[2]-y)<4)oval(0,0,i===5?32:17,3,'#21345875')
  if(!i&&r.immune>.1&&r.immune<1.6&&S(r.time*32)>0)c.globalAlpha=.74
  const phase=Math.floor(r.travel/12)
  if(i===5){
   if(walk)paint(A['wildbear'+phase%4],jitter,0,62,dir,lean*.4)
   else bearIV(near?1:0,jitter,0,82,dir)
  }else if(i===1){
   c.save();c.translate(jitter,0);c.rotate(lean)
   if(!traveller(r,a,true,near,walk))paint(art['nik'+(walk?phase%6:near?7:6)],0,0,64,dir)
   c.restore()
  }else{
   c.save();c.translate(jitter,0);c.rotate(lean)
   if(r.rescue&&r.rescue<2.1)paint(A['swing'+[0,1,2][Math.floor(r.rescue/.7%1*3)]],13,0,80,1)
   else if(r.frozen)pose('strum',1,0,0,79,dir)
   else if(r.duck)framePose(7,1,0,0,64,dir)
   else if(!r.on)run(0,0,r.vy<0?4:7,dir,88)
   else if(!traveller(r,a,false,near,walk)){
    if(walk)run(0,0,phase%8,dir,88)
    else pose('strum',1,0,0,81,dir)
   }
   c.restore()
   if(r.frozen||r.shatter){
    c.globalAlpha=r.shatter?r.shatter/.31:.82
    paint(art['ice'+(r.shatter?3:Math.floor(r.cracks/2))],0,4,r.shatter?130-110*r.shatter:88)
    c.globalAlpha=1
   }
  }
  if(!r.frozen||i){
   const nose=i===5?36:20,high=i===5?34:!i&&r.duck?20:49
   if(cold>.17||i)for(let k=0;k<4;k++){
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
 function draw(r){
  c.save();land(r)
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
  box(6,5,168,41);label('VII   •   Холодно в лесу',90,17,13,gold);label(r.x>=8160&&r.x<9130&&r.y>-310?'Ледяной спуск':r.x>10060&&r.x<10710?'Пещера под корнями':zones[zone(r.x)],90,33,12)
  box(180,5,171,41)
  label(r.fire?'У костра':r.shelter?'Укрытие':'Тепло',240,17,12,gold)
  label(Math.ceil(r.heat)+'%',317,17,12)
  rect(192,28,147,8,'#323450');rect(192,28,147*r.heat/100,8,r.heat<26?'#62cfff':r.fire?'#ff8b38':gold)
  box(357,5,148,34)
  for(let j=0;j<maxHP();j++)label('♥',375+j*19,22,17,j<r.hp?'#ff635c':'#59405b')
  box(509,5,71,34);prop(0,526,33,22);label(levelCaps(r),556,22,14,gold)
  let note=''
  if(r.frozen)note='Разбей лёд!   '+(touch?'Нажимай ↑':'Жми пробел')+'   '+r.cracks+' / 6'
  else if(r.listen>r.time)note='Из-за перевала доносится рёв…'
  else if(r.x>8040&&r.x<8460)note='Перепрыгни завалы на спуске!'
  else if(r.line>r.time)note=r.line-r.time>2.9?'Никодим   Зима близко, Феофанушка…':'Феофан   Да куда уж ближе-то!'
  else if(r.time<3.6)note='Акт III   •   Морозная напасть'
  else if(r.time<8&&r.x<1000)note='Остановись у костра, чтобы согреться'
  else if(r.x<1030&&r.x>825)note=touch?'Нажми ↑, чтобы прыгнуть':'Пробел или ↑ — прыжок'
  else if(r.ice&&r.x<3550)note='Лёд скользит! Прыгай через трещины'
  if(note){box(122,53,396,36);label(note,320,71,15)}
  if(r.end){
   box(129,94,382,156)
   label('У горной тропы   •   Мухоморы '+levelCaps(r),320,123,18,gold)
   label('Дальше путь лежит в забытую чащу.',320,157,15)
   button('В меню',244,208,135,43,()=>go('menu'))
   button('К костру',396,208,135,43,()=>{spawn(r);r.end=false;clearInput86()})
  }else if(!paused){
   button('Ⅱ',610,24,46,41,pause)
   if(touch){
    button('',50,316,78,68,'left',keys.left);button('',137,316,78,68,'right',keys.right)
    button('',587,316,86,74,'jump',r.frozen)
   }
  }
 }
 return {prepare,begin,tick,key,draw}
})()
