// VI. Track positions are seconds in the unmodified recording. One road
// half-width is the unit for offsets, curvature and scenery placement.
window.courseVI=(()=>{
 const marks={foothills:38,clearing:87,scar:96,frost:106,forest:120,storm:148,banks:166}
 // Seconds of audio remain the coordinates, even as the distance per second grows.
 const pace=1.32, perspective=1.09*pace
 Object.assign(marks,{jump:15.514,bridge:22.022,flock:31.262,herd:42.55,fall:69.41,roots:94.56,ice:143.258})
 const mip=new WeakMap()
 const assets={},decor=[],objects=[],strips=[],rate=40
 let pending,world,heading,curve
 function random(seed){
  return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 }
 function smooth(a,b,t){const u=clamp((t-a)/(b-a),0,1);return u*u*(3-2*u)}
 function plane(w,h){const el=document.createElement('canvas');el.width=w;el.height=h;return el}
 // Cut the transparent gutters at decode time, keep native aspect ratios.
 async function split(img,columns,lines,prefix,cuts){
  const cell=plane(Math.max(Math.ceil(img.width/columns),...(cuts||[]).flatMap(row=>row.slice(1).map((end,i)=>end-row[i]))),Math.max(...lines.slice(1).map((v,i)=>v-lines[i])))
  const g=cell.getContext('2d',{willReadFrequently:true})
  for(let j=0;j<lines.length-1;j++)for(let i=0;i<columns;i++){
   const x=cuts?.[j]?.[i]??R(img.width*i/columns),w=(cuts?.[j]?.[i+1]??R(img.width*(i+1)/columns))-x,h=lines[j+1]-lines[j]
   g.clearRect(0,0,cell.width,cell.height)
   g.drawImage(img,x,lines[j],w,h,0,0,w,h)
   const pixels=g.getImageData(0,0,w,h),buf=pixels.data
   if(['s','p','v','canopy'].includes(prefix)){
    // Discard the translucent matte in the atlas gutters.
    const min=prefix==="s"?135:46
    for(let n=3;n<buf.length;n+=4)buf[n]=clamp((buf[n]-min)*255/(231-min),0,255)
    g.putImageData(pixels,0,0)
   }
   let l=w,r=0,u=h,b=0
   for(let p=3;p<buf.length;p+=4)if(buf[p]>90){
    const px=(p>>2)%w,py=Math.floor((p>>2)/w)
    if(px<l)l=px;if(px>r)r=px;if(py<u)u=py;if(py>b)b=py
   }
   const id=prefix+(j*columns+i)
   // Resolve transparent margins once. Retain the native resolution.
   if(window.createImageBitmap){
    try{assets[id]=await createImageBitmap(cell,l,u,r-l+1,b-u+1);continue}catch{}
   }
   const frame=plane(r-l+1,b-u+1)
   frame.getContext('2d').drawImage(cell,-l,-u)
   assets[id]=frame
  }
  cell.width=0
 }
 function prepare(){
  if(!pending)pending=Promise.all(['stride','woods','range','carve','seasons','port','call','paws','taiga','trunks','thicket','verge'].map(k=>sheetImage('drift/'+k))).then(async ([crew,wood,range,bank,seasons,port,call,paws,grove,trees,roots,fauna])=>{
   await split(fauna,3,[0,144,288,432,576,720,864,1008,1152],'idle')
   await split(grove,1,[0,500,grove.height],'canopy')
   await split(trees,3,[0,582,trees.height],'p',[[0,402,852,trees.width],[0,414,825,trees.width]])
   await split(roots,2,[0,346,676,roots.height],'v')
   await split(paws,3,[0,paws.height],'g')
   assets.call=call
   await split(crew,3,[0,410,806,crew.height],'r')
   await split(wood,4,[0,R(wood.height/2),wood.height],'w')
   await split(bank,3,[0,418,836,bank.height],'b',[[],[],[0,412,819,bank.width]])
   await split(port,3,[0,418,836,port.height],'l',[[],[],[0,415,820,port.width]])
   await split(seasons,2,[0,337,721,seasons.height],'s')
   assets.range=range
   assets.leaf=plane(26,18)
   const leaf=assets.leaf.getContext('2d')
   leaf.fillStyle='#9fbf38';leaf.beginPath();leaf.moveTo(0,17);leaf.quadraticCurveTo(3,-1,26,1);leaf.quadraticCurveTo(21,17,0,17);leaf.fill()
   leaf.strokeStyle='#466323';leaf.beginPath();leaf.moveTo(0,17);leaf.lineTo(22,4);leaf.stroke()
   assets.river=waterTile();assets.deck=timber()
   buildRoute()
   for(let i=0;i<3;i++)strips[i]=soil(i)
  }).catch(e=>{pending=null;throw e})
  return pending
 }
 // Seconds of sustained pressure. Shoulders ease into the adjoining bends.
 const sweeps=[[45.18,-1],[70.03,1],[130.56,-1],[146.15,1]]
 const hurdles=[57.48,84.94,113.12,140.12,166.9]
 function jumpAge(r){
  return r.time-(r.time<marks.jump+1?marks.jump:r.apex??-5)
 }
 const jumpReady=(time,at)=>time>=at-1.05&&time<at
 function requestJump(r){
  const at=hurdles.find(t=>jumpReady(r.time,t))
  if(at&&at!==r.jumped){
   r.jumped=at
   // A slightly early press is held until the last stride before takeoff.
   r.apex=Math.max(at-.19,r.time+.37)
  }
 }
 function buildRoute(){
  // Signed curved segments with smooth entry, apex and exit. Integrating
  // twice yields a fixed world road independent of the rider and camera.
  const bends=[[3,10,.45],[11,14,.77],[15,20,-.81],[24,32,-.52],
   [32,35,.95],[36,41,.63],[43,51,-.89],[51,54,1.08],[54,59,-.76],
   [60,64,1.04],[64,67,-1.07],[69,76,1.06],[76,79,-.88],[79,82,-1.04],
   [82,86,.74],[87,95,.56],[97,100,-.86],[101,108,-1.04],
   [108,111,1.06],[111,115,-.9],[116,122,.78],[122,126,.81],[128,137,-.92],
   [138,141,.86],[141,144,-.68],[144,151,.84],[152,157,-.97],
   [157,160,.91],[161,168,-.77],[168,171,-.62],[171,175,.75]]
  world=new Float64Array(200*rate);heading=world.slice();curve=world.slice()
  for(let i=1;i<world.length;i++){
   const t=i/rate
   for(const [a,b,k] of bends)if(t>a&&t<b)curve[i]=k*S(Math.PI*(t-a)/(b-a))
   for(const [start,sign] of sweeps){
    const w=smooth(start-.36,start+.15,t)*smooth(start+3.34,start+2.78,t)
    curve[i]+=(sign*1.41-curve[i])*w
   }
   heading[i]=heading[i-1]+pace*curve[i]/rate
   world[i]=world[i-1]+(heading[i]+heading[i-1])/(2*rate)
  }
  const rng=random(2101)
  for(const side of [-1,1]){
   for(let t=-1;t<194;t+=(.22+rng()*.51)/pace){
    const x=side*(1.55+rng()*1.7)
    if(t>86&&t<100||side<0&&t<36&&t%15<9)continue
    const winter=smooth(94,144,t)
    let id=rng()<winter?(rng()<smooth(115,158,t)?3:2):rng()<.35?0:1
    decor.push({t,x,k:'w'+id,h:225+rng()*207,dir:rng()<.5?-1:1})
    if(rng()<.5)decor.push({t:t+.08,x:x*1.52,k:'w'+id,h:280+rng()*190,dir:-side})
   }
   for(let t=-1;t<193;t+=(.13+rng()*.31)/pace){
    const k=t>164||rng()<smooth(89,150,t)?'w6':t>40&&rng()<.14?'w5':
      ['garden4','garden7','garden10','garden12','garden13'][Math.floor(rng()*5)]
    decor.push({t,x:side*(1.14+rng()*.58),k,h:k==='w6'?37+rng()*54:k==='w5'?75+rng()*68:24+rng()*59,dir:rng()<.5?-1:1})
   }
  }
  // Future concert clearing: twin vine-covered boulders, uprooted root
  // fan, fallen timber on the left, broken ring of snow on the right.
  for(const [t,x,k,h] of [[86,-1.7,7,125],[88,1.65,5,129],[89,-1.85,4,68],
   [92,-2.6,5,201],[92.7,-1.6,5,160],[marks.roots,1.9,7,174],[95,1.31,6,40],
   [96,-1.7,4,72],[97,1.46,6,62],[99,-2,7,175]])decor.push({t,x,k:'w'+k,h,dir:1})
  for(const side of [-1,1]){
   for(let t=2;t<179;t+=1.2+rng()*2.2){
    if(t>86&&t<100)continue
    const k=t<64?'s5':t<88?'w7':rng()<.54?'s3':'s2'
    decor.push({t,x:side*(1.55+rng()*.8),k,h:50+(t>64?82:36)*rng(),dir:side})
   }
   for(let t=89;t<100;t+=1.2+rng()){
    decor.push({t,x:side*(1.55+rng()),k:rng()<.5?'s2':'s3',dir:side,h:80+65*rng()})
   }
  }
  decor.push({t:marks.fall,x:-1.35,k:'w1',h:620,fall:true})
  for(const [t,birds] of [[marks.flock,true],[marks.herd,false],[51.446,false],[cues.birds,true]]){
   for(let i=0;i<(birds?11:4);i++){
    const side=i%2?1:-1
    decor.push({t:t+i*.105,x:side*(.06+rng()*.63),dir:side,mob:birds?'festival':i%3===0?'crew1_':i===1?'vixen':'hop',h:birds?27:i%3===0?66:44})
   }
  }
  for(let i=decor.length-1;i>=0;i--)if(onBridge(decor[i].t,.2))decor.splice(i,1)
  // Extra ridges live in world space. Keep the obstacle RNG independent.
  const bankRand=random(222)
  for(const sign of [-1,1])for(let t=0;t<190;t+=.42+bankRand()*.52){
   if(onBridge(t,.3)||Math.abs(t-marks.jump)<.32)continue
   const scar=t>85&&t<101, win=t>103+bankRand()*37
   const k=scar?['s2','w4','w7','s3','w5'][Math.floor(bankRand()*5)]:win?'w6':bankRand()<.5?'s5':'w5'
   decor.push({t,x:sign*(1.67+bankRand()*.94),k,h:scar?93+bankRand()*109:44+bankRand()*49,dir:sign})
   if(scar||t>102)decor.push({t:t+.15,x:sign*(3.1+bankRand()*1.7),k:scar?'w7':win?'w3':'w2',h:150+bankRand()*124,dir:-sign})
  }
  plantForest()
  const traps=['garden12','garden13','puddle19','w4']
  for(let t=8,i=0;t<178;t+=2.65+rng()*2.2,i++){
   if(onBridge(t,1.7)||Math.abs(t-marks.jump)<1||Math.abs(t-marks.fall)<.9)continue
   const x=[-.58,0,.58][Math.floor(rng()*3)],k=traps[i%4]
   objects.push({t,x,k,h:[60,69,34,52][i%4],width:[.29,.29,.43,.48][i%4]})
   if(i%2===0)for(let j=0;j<3;j++)
    objects.push({t:t-1.42+j*.47,x:(x>0?-.43:.43)+.08*j,k:'prop0',h:43,width:.32,id:'drift/'+i+'/'+j})
  }
  // Leave the long apex clear without renumbering gathered mushrooms.
  for(const o of objects)if(!o.id){
   if(Math.abs(o.t-47.4)<.05)o.t=49.36
   if(Math.abs(o.t-73.55)<.05)o.t=74.54
   if(Math.abs(o.t-149.02)<.05)o.t=150.23
  }
  for(const t of hurdles)objects.push({t,x:0,k:t<125?'v0':'v1',vine:true,width:1.13})
  for(const list of [objects,decor])list.sort((a,b)=>a.t-b.t)
 }
 // Shape the seeded placements separately so the original obstacle and
 // collectible sequence stays stable when a stand of trees changes.
 function plantForest(){
  const roll=random(2245),previous=new Map(),placed=[]
  function pick(side,group,options){
   const key=side+group,old=previous.get(key)
   const choices=options.filter(k=>k!==old)
   const id=choices.length?choices[Math.floor(roll()*choices.length)]:options[0]
   previous.set(key,id);return id
  }
  for(const o of decor.sort((a,b)=>a.t-b.t)){
   const t=o.t,side=Math.sign(o.x)
   if(o.fall||o.mob||t>=86&&t<=100){placed.push(o);continue}
   const win=smooth(97,139,t)>roll(),sick=smooth(34,84,t)*.68>roll()
   if(side<0&&t<36&&t%15<9&&o.h>110)continue
   if(o.h>=200&&Math.abs(o.x)<3.4){
    const choices=win?(sick?['w3','p5','w2']:['w2','w3']):sick?['p3','p4','p1']:['p0','p1','p2','w1','w0','oak192']
    o.k=pick(side,'tree',choices)
    if(o.k==='p4')o.h*=.74
    o.x=side*Math.max(1.48+o.h*.001,Math.abs(o.x))
   }else if(o.h<200){
    if(roll()<.28)continue
    const shrubs=win?['w6','v5','v1']:['v2','garden7','garden4','garden10','garden5','garden6','prop3']
    const outcrop=win?['v5','s3','w6','v1','s2']:sick?['w7','s3','v4','w5','tangle193','logs193','garden14','granite193']:['v3','v4','s5','w4','w5','garden13','logs193','granite193']
    const small=Math.abs(o.x)<1.62
    o.k=pick(side,'bank',small?shrubs:outcrop)
    o.h=small?20+roll()*26:40+roll()*55
    o.x=side*Math.max(1.09+o.h*.009,Math.abs(o.x))
    if(o.k==='logs193'||o.k==='tangle193'||o.k==='garden14')o.h*=.65
   }else continue
   // Keep the entire footprint of wide root fans and windfalls off the track.
   const img=assets[o.k]||A[o.k]
   if(img)o.x=side*Math.max(Math.abs(o.x),1.12+o.h*img.width/(2*half*img.height))
   placed.push(o)
  }
  decor.length=0;decor.push(...placed)
  // Each clump represents a complete second stand. Keep its inside
  // edge outside the verge even at the sharpest part of the bend.
  for(const sign of [-1,1])for(let t=-1;t<191;t+=.67+roll()*.5){
   if(onBridge(t,.48)||t>84&&t<101||sign<0&&t<36&&t%15<9)continue
   const k=roll()<smooth(97,133,t)?'canopy1':'canopy0',img=assets[k]
   const h=(t>49&&t<84?180:250)+roll()*78
   const x=sign*(2.45+roll()*.65+h*img.width/(2*half*img.height))
   decor.push({t,x,k,h,dir:sign,stand:true})
  }
  for(const [at,bird] of [[10.4,false],[62.7,true],[116.3,false],[155.4,true]]){
   for(let i=0;i<5;i++){
    const dir=i%2?1:-1
    decor.push({t:at+i*.11,x:dir*(.12+roll()*.5),dir,mob:bird?'festival':i%2?'hop':'vixen',h:bird?26:44})
   }
  }
 }
 // The skyline recedes behind the clearing and the mountain pass.
 // Two opaque belts follow different ridges as the snow line descends.
 function woodland(r){
  const t=r.time,pass=smooth(42,64,t)*smooth(108,96,t)
  const open=smooth(80,87,t)*smooth(103,98,t)
  const lake=t<36?smooth(0,1.2,t%15)*smooth(10,8,t%15):0
  for(let j=1;j>=0;j--){
   const img=assets['canopy'+j]
   const width=j?386:329,h=width*img.height/img.width
   const season=j?smooth(95,124,t):1-smooth(100,127,t)
   if(!season)continue
   const scroll=(j?20:14)*r.yaw-r.cam*4
   const top=126-(h-28-32*pass-21*open)*season
   c.save();c.beginPath();c.rect(0,0,640,127);c.clip()
   for(let i=Math.floor(-scroll/width);i*width+scroll<640;i++){
    const u=i*width+scroll
    c.save();c.translate(u,top+lake*10);if(i&1){c.translate(width,0);c.scale(-1,1)}
    c.drawImage(img,0,0,width+1,h);c.restore()
   }
   c.restore()
  }
 }
 function sample(table,t){
  const a=clamp(t*rate,0,table.length-2),i=Math.floor(a)
  return table[i]+(a-i)*(table[i+1]-table[i])
 }
 function begin(r){
  prefetchEnd()
  for(const o of objects)o.picked=false
  Object.assign(r,{hand:1,skid:0,apex:-5,jumped:0,swap:-1,grooves:[],plant:0,x:0,v:0,turn:0,slide:0,cam:0,yaw:0,hit:0,hp:maxHP(),gathered:0,next:0,out:0,edge:0,wet:0})
  if(r.resumeEnd){
   const result=r.resumeEnd
   Object.assign(r,{finish:'snow',time:result.duration,hp:result.hp,gathered:result.gathered,
    out:result.next?exitAt:2.65,done:!!result.next,buried:true})
  }
 }
 function move(r,dt){
  const t=r.time,steer=+!!keys.right-!!keys.left
  const bend=sample(curve,t),ice=smooth(111,marks.ice,t)
  // Torque from the dragging instrument leads the lateral velocity.
  r.turn+=(steer-r.turn)*(1-Math.exp(-dt*11))
  const airborne=Math.abs(jumpAge(r))<.37
  const side=steer&&steer*r.turn>.77&&!airborne?steer:0
  r.plant+=(side-r.plant)*(1-Math.exp(-dt*(side?10:15)))
  r.slide+=(r.plant-r.slide)*(1-Math.exp(-dt*(side?4.7:1.75)))
  // Lateral momentum of the hindquarters lags the planted side.
  const loading=smooth(.98,1.39,Math.abs(bend))*Math.max(0,Math.sign(bend)*r.slide)
  r.skid+=((loading*r.slide)-r.skid)*(1-Math.exp(-dt*(loading>Math.abs(r.skid)?1.8:3.6)))
  const traction=r.wet>t?1.6:4.6-2.15*Math.abs(r.slide)-ice*.86-.37*Math.abs(r.skid)
  const desired=1.02*r.turn+.52*r.plant+.33*r.slide-bend*(.96+.34*Math.abs(r.slide))
  r.v+=(desired-r.v)*(1-Math.exp(-traction*dt))
  r.x+=(r.v-.085*r.skid)*dt
  if(Math.abs(r.x)>.98){
   r.x=Math.sign(r.x)*.98
   if(r.v*r.x>0)r.v*=.42
   r.edge=t+.16
  }
  r.cam+=(r.x-r.cam)*(1-Math.exp(-3.7*dt))
  r.yaw+=(sample(heading,t)-r.yaw)*(1-Math.exp(-5.4*dt))
  if(Math.abs(r.x)>.77&&Math.abs(bend)>.27&&t<106&&!onBridge(t))r.brush=t+.23
  // The hand-off follows steering, without feeding back into the integrator.
  if(steer&&steer!==r.hand&&steer*r.turn>.02){
   r.hand=steer;r.swap=t
  }
  if(!airborne&&(!r.grooves.length||t-r.grooves.at(-1).t>.024)){
   const contact=stance(r)
   r.grooves.push({t,x:r.x-.08*r.skid,tip:contact.tip,offset:contact.lift*.52,slip:r.slide,step:Math.floor(t*13)})
   if(r.grooves.length>18)r.grooves.shift()
  }
  while(objects[r.next]?.t<=t){
   const o=objects[r.next++]
   // requestJump has already validated the cue. A press on the last
   // stride can still be in the takeoff pose at the crossing.
   if(o.vine&&r.jumped===o.t)continue
   if(o.k==='garden12'&&Math.abs(o.x-r.x-Math.sign(r.plant)*.33)<o.width+.08)r.stone=t+.22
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
  if(r.finish){
   if(r.finish==='snow')advanceEnd(r,dt)
   else r.out+=dt
   return
  }
  if(music.seeking||track!==driftTrack||!Number.isFinite(music.duration))return
  const to=music.currentTime
  while(!r.finish&&to>r.time+1e-8){
   const step=Math.min(1/120,to-r.time);r.time+=step;move(r,step)
  }
  if(!r.finish&&music.ended){
   r.finish='snow';r.out=0
   clearInput86();buttons=[];focusIndex=0
   sfx(118,.49,34,'sine',.043);noise(.48,.9,.071)
   if(!rehearsal){
    db.snowVI={duration:r.time,hp:r.hp,gathered:r.gathered}
    save()
   }
  }
 }
 // Paint a periodic surface once. Project texels at their world depth.
 function onBridge(t,margin=0){return Math.abs(t-marks.bridge)<1.76+margin}
 function timber(){
  const tile=plane(410,1024),g=tile.getContext('2d'),rng=random(198)
  for(let y=0;y<1024;y+=64){
   g.fillStyle='#42241b';g.fillRect(0,y,410,64)
   const light=g.createLinearGradient(0,y,0,y+60)
   light.addColorStop(0,'#ffde97');light.addColorStop(.12,'#ba854d');light.addColorStop(1,'#77442c')
   g.fillStyle=light;g.fillRect(1,y,408,61)
   for(let j=0;j<175;j++){
    g.fillStyle=j%3?'#3f210f4a':'#ffe0944a'
    g.fillRect(rng()*410,y+rng()*60,rng()*83,1+rng())
   }
   for(const x of [18,392]){
    g.fillStyle='#3b251f';g.beginPath();g.arc(x,y+30,5,0,Math.PI*2);g.fill()
    g.fillStyle='#ffe2a199';g.fillRect(x-3,y+26,6,2)
   }
  }
  return tile
 }
 function waterTile(){
  const tile=plane(1280,1024),g=tile.getContext('2d'),rng=random(694)
  g.fillStyle='#21637c';g.fillRect(0,0,1280,1024)
  for(let j=0;j<9300;j++){
   let x=rng()*512,y=rng()*1024,h=2+rng()*8,w=h*(2+rng()*10)
   g.fillStyle=['#a6faea77','#c9faf947','#13385865','#409cb7a1','#fcfffad9'][j%5]
   for(let u=x-512;u<1280;u+=512){
    g.beginPath();g.ellipse(u,y,w,h,.14*S(y*.03),0,Math.PI*2);g.fill()
   }
  }
  return tile
 }
 function bridge(r){
  if(r.time<marks.bridge-9||r.time>marks.bridge+2.15)return
  // Project each span from its far post to its near post.
  for(let i=0;i<11;i++){
   const d=marks.bridge+1.76-i*.32-r.time
   if(d<-.21||d>6.9)continue
   const a=scale(d),b=scale(d-.32)
   for(const side of [-1,1]){
    const x=project(r,d,a)+side*half*1.08*a
    const end=project(r,d-.32,b)+side*half*1.08*b
    c.save()
    c.transform((end-x)/190,(b-a)*span/190,0,a, x,horizon+span*a)
    c.drawImage(assets.s4,0,-66,191,67);c.restore()
   }
  }
 }
 function tracks(r){
  c.save()
  for(const z of r.grooves){
   const d=z.t-r.time
   if(d<-.185||onBridge(z.t)||Math.abs(z.t-marks.jump)<.15)continue
   const s=scale(d),x=project(r,d,s)+half*s*z.x,y=horizon+span*s+15
   c.globalAlpha=.52
   const col=z.t>113?'#557299':'#58341f'
   if(z.tip){
    const u=x+z.tip*s,v=y-z.offset*s
    c.strokeStyle=col;c.lineWidth=s*(3+1.6*Math.abs(z.slip))
    c.beginPath();c.moveTo(u,v);c.lineTo(u-z.slip*6,v+12*s*s);c.stroke()
    c.strokeStyle=z.t>113?'#edfaff':'#f1ba70';c.lineWidth=s
    c.beginPath();c.moveTo(u+2*s,v);c.lineTo(u+2*s-z.slip*6,v+11*s*s);c.stroke()
   }
   if(Math.abs(z.slip)>.28){
    for(const i of [-1,1]){
     const u=x+(i*18-z.slip*24)*s
     c.strokeStyle=col;c.lineWidth=(8+5*Math.abs(z.slip))*s;c.lineCap='round'
     c.beginPath();c.moveTo(u,y);c.lineTo(u-z.slip*11*s,y+13*s*s);c.stroke()
    }
   }else if(z.step!==r.lastPrint){
    const u=x+(z.step%2?18:-18)*s
    oval(u,y,8*s,4*s,col)
    for(let i=-2;i<=2;i++)oval(u+i*4*s,y-6+Math.abs(i),1.65*s,1.35*s,col)
   }
   r.lastPrint=z.step
  }
  r.lastPrint=null;c.restore()
 }
 function collision(r){
  const gap=Math.max(0,music.duration-r.time),s=scale(gap)
  const x=project(r,gap,s),y=horizon+span*s
  const rise=smooth(cues.reveal,cues.reveal+1.4,r.time)
  if(rise>0)for(const d of [-1,1])blit(assets.w6,x+d*255*s,y+14*s,126*s*rise,d)
  if(rise>0)blit(assets.s0,x,y+20*s,257*s*rise,1)
  crew(r);scenery(r,true)
  if(assets.impact&&r.time>=cues.close-.18){
   const u=smooth(cues.close-.18,cues.close+.14,r.time)
   plate(0,u,1.05+.048*smooth(cues.close,music.duration,r.time),-r.x*13)
  }
 }
 function plume(age){
  const x=320
  const rise=smooth(.35,1.25,age)
  blit(assets.s1,x,373+150*(1-rise),223,1)
  blit(assets.s0,x-125,433+142*(1-rise),201,1)
  if(age<1.9){
   const rnd=random(707)
   for(let i=0;i<149;i++){
    const u=clamp((age-rnd()*.12)/(1+rnd()*.88),0,1)
    const dx=(rnd()-.5)*760*u,dy=(160+rnd()*172)*4*u*(1-u)
    c.globalAlpha=(1-u)*(i<16?.57:.95)
    if(i<16)blit(assets.s1,x+dx,358-dy*.76,45+95*u,1)
    else oval(x+dx,332-dy,2+rnd()*6,2+rnd()*5,'#f4fcff')
   }
   c.globalAlpha=1
  }
 }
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
  if(season===2){
   // Elongated blue ice patches and thin frozen fissures follow the ruts.
   for(let j=0;j<52;j++){
    const x=385+rng()*255,y=rng()*1024
    for(const dy of [-1024,0,1024]){
     g.fillStyle='#9ae3ff80';g.beginPath();g.ellipse(x,y+dy,21,68,.08,0,Math.PI*2);g.fill()
     g.strokeStyle='#efffff';g.beginPath();g.moveTo(x-15,y+dy+25);g.lineTo(x+2,y+dy+6);g.lineTo(x-1,y+dy-5);g.lineTo(x+16,y+dy-27);g.stroke()
    }
   }
  }
  return tile
 }
 const horizon=107,pivot=296,span=189,half=184
 function scale(d){return 1/(1+d*perspective)}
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
 const ridge=[[72,65],[89,70],[136,54],[149,57],[207,31],[265,17],[275,32],[286,32],[310,45],[339,29],[355,25],[365,15],[421,36],[450,49],[479,58],[489,54],[509,64],[550,51]]
 function landscape(r){
  const t=r.time,mountains=smooth(cues.first,cues.call,t),winter=smooth(cues.quiet,cues.gusts[0],t)
  const sky=assets.range
  const dx=-68+32*S(r.yaw*.45)-r.cam*7
  // The saddle rises behind the treeline. Clip to the actual ridgeline
  // (coordinates in the lower panorama at 550px width).
  if(126-212*mountains-38*winter>-128)c.drawImage(sky,0,0,1536,506,dx,-70,780,257)
  if(mountains){
   const w=780+65*mountains+95*winter
   const top=126-212*mountains-38*winter
   c.save();c.translate(dx-(w-780)/2,top);c.scale(w/550,w/550)
   if(top>-128){
    c.beginPath();c.moveTo(0,83)
    for(const [x,y] of ridge)c.lineTo(x,y)
    c.lineTo(550,182);c.lineTo(0,182);c.closePath();c.clip()
   }
   c.drawImage(sky,0,515,1536,509,0,0,550,182);c.restore()
  }
  const bank=clamp(2*r.slide-.7*r.v,-3,3)
  const frost=smooth(cues.call,cues.ice,t)
  c.fillStyle='rgb('+R(123+55*frost)+','+R(139+61*frost)+','+R(50+179*frost)+')'
  c.fillRect(0,126,640,235)
  const turf=ground(t)
  for(let y=126;y<360;y+=2){
   const s=(y-horizon)/span,d=(1/s-1)/perspective,centre=project(r,d,s)+bank*(1-s)
   const pos=t+d,v=((Math.floor(-pos*620*pace)%1024)+1024)%1024
   const u=centre-512*s,w=1024*s
   const slice=Math.min(1024-v,Math.ceil(5.9/(s*s)))
   if(onBridge(pos)||Math.abs(pos-marks.jump)<.145){
    const shift=Math.floor(t*252+y*3)%512
    c.drawImage(assets.river,shift,v,768,slice,0,y,640,2)
    if(onBridge(pos))c.drawImage(assets.deck,0,v,410,slice,centre-205*s,y,410*s,2)
    continue
   }
   // Continue verge to the viewport even where the tangent of an S bend
   // puts the projected centreline completely outside the frame.
   if(u>0||u+w<640){
    const l=clamp(u,0,640),a=clamp(u+w,0,640)
    if(l>0)c.drawImage(turf,0,v,290,slice,0,y,l,2)
    if(a<640)c.drawImage(turf,734,v,290,slice,a,y,640-a,2)
   }
   c.drawImage(turf,0,v,1024,slice,u,y,w,2)
  }
  woodland(r)
  const glow=c.createLinearGradient(0,126,0,184)
  const chill=smooth(cues.call,cues.quiet,t)
  glow.addColorStop(0,'rgba('+R(230-50*chill)+',211,'+R(172+64*chill)+',.74)');glow.addColorStop(1,'#e1edee00')
  c.fillStyle=glow;c.fillRect(0,126,640,58)
 }
 function level(img,height){
  // Never upscale the cache. Use original artwork for close views.
  while(img.height>=height*2&&img.height>=72){
   if(!mip.has(img)){
    const source=img,small=plane(Math.ceil(img.width/2),Math.ceil(img.height/2))
    const forget=()=>{if(mip.get(source)===small)mip.delete(source)}
    small.addEventListener('contextlost',forget)
    small.addEventListener('contextrestored',forget)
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
 // Individual time offsets do not consume the route generator’s random stream.
 const habits={
  hop:[0,1.31,.88,.84,1.14],
  festival:[3,.86,.82,.57,.86],
  vixen:[6,1.84,1.13,1.08,1.02],
  crew1_:[9,1.53,.81,.86,.9]
 }
 function waiting(o,time,d){
  const [base,period]=habits[o.mob]
  const phase=.5+.5*S(o.t*95+o.dir*7)
  const cycle=time/(period*(.87+.28*phase))+phase*5
  const u=cycle%1,watch=1.58+.18*S(o.t*23)
  // Listen or rise before the existing escape cue. All feet share the same baseline.
  const pose=d<watch+.36+phase*.31?2:u<(base===3?.24:base===9?.65:.47)?1:0
  const breath=S(cycle*6.283+phase*4)>0
  return base+pose+(breath?12:0)
 }
 function item(r,o,play){
  const d=o.t-r.time,s=scale(d),x=project(r,d,s)+o.x*half*s,y=horizon+span*s
  let h=o.h*s
  if(o.vine){
   const w=2*half*s*o.width
   c.drawImage(assets[o.k],x-w/2,y-w*.116,w,w*.138)
   return
  }
  if(o.stand){
   const img=assets[o.k],w=h*img.width/img.height
   if(x+w*.5<0||x-w*.5>640)return
   // The inward edge follows the contours of smaller foreground pines.
   c.save();c.translate(x,y);c.scale(o.dir,1)
   c.beginPath();c.moveTo(-w*.5,0)
   for(let j=1;j<=9;j++)c.lineTo(w*(-.5+.012*j+.018*S(21*j)), -h*j/9)
   c.lineTo(w*.5,-h);c.lineTo(w*.5,0);c.closePath();c.clip()
   blit(img,0,0,h,1);c.restore();return
  }
  if(!o.fall&&!o.mob&&(x< -h*2||x>640+h*2))return
  if(o.mob){
   const f=smooth(1.58+.18*S(o.t*23),.04,d),bird=o.mob==='festival'
   if(!f){
    const pose=waiting(o,r.time,d)
    blit(assets['idle'+pose],x,y,h*habits[o.mob][2+pose%3],o.dir)
    c.globalAlpha=1
    return
   }
   const index=Math.floor(r.time*10+o.t*5)
   const frame=bird?28+index%4:o.mob==='vixen'?index%3:index%4
   blit(A[o.mob+frame],x+o.dir*s*f*(bird?355:501),y-(bird?f*(239+44*S(o.t*5))+7*S(index):Math.abs(S(r.time*14+o.t))*f*26)*s,h,o.dir)
   c.globalAlpha=1;return
  }
  if(o.fall){
   c.save();c.translate(x,y);c.rotate(1.26*smooth(1.36,-.16,d));blit(assets.w1,0,0,h,1);c.restore()
   c.globalAlpha=1;return
  }
  const img=assets[o.k]||A[o.k]
  if(o.id){
   if(o.picked)return
   const halo=c.createRadialGradient(x,y-h/2,1,x,y-h/2,h*.85)
   halo.addColorStop(0,'#ffff81ef');halo.addColorStop(1,'#ffd05500')
   c.fillStyle=halo;c.fillRect(x-h,y-1.5*h,h*2,h*2)
   h*=1+.04*S(r.time*8)
  }
  if(play&&o.k!=='puddle19')shadow(x,y,h*.4)
  if(d<.58&&['garden4','garden7','garden10'].includes(o.k)){
   const gust=smooth(.58,0,d)*Math.sign(o.x)*(.13+.24*Math.abs(r.slide))
   c.save();c.translate(x,y);c.rotate(gust*S(4-9*d));blit(img,0,0,h,o.dir);c.restore()
   c.globalAlpha=1;return
  }
  blit(img,x,y+(o.k==='w4'?h*.04:0),h,o.dir)
  c.globalAlpha=1
 }
 function last(list,t){
  let a=0,b=list.length
  while(a<b){const m=(a+b)>>1;if(list[m].t<=t)a=m+1;else b=m}
  return a-1
 }
 function scenery(r,near){
  // The runner's feet sit 15 px below the road pivot. Split the merge
  // at that exact depth. Preserve the same order within each half.
  const cut=r.time+(span/(span+15)-1)/perspective
  const from=near?r.time-.52:cut,until=near?cut:r.time+8
  let i=last(decor,until),j=last(objects,until)
  while(i>=0||j>=0){
   const obj=i<0||j>=0&&objects[j].t>decor[i].t
   const o=obj?objects[j--]:decor[i--]
   if(o.t<=from)break
   const d=o.t-r.time
   if(d>6.7){
    // Occlude the distant base behind the crest instead of fading the tree.
    const s=scale(d),height=(o.h||65)*s
    c.save();c.beginPath();c.rect(0,0,640,horizon+span*s-height*smooth(6.7,8,d));c.clip()
    item(r,o,obj);c.restore()
   }else item(r,o,obj)
  }
 }
 function sparks(r,x,y,count,side,tool=false){
  const snow=r.time>113
  const wet=r.wet>r.time||Math.abs(r.time-marks.jump-.41)<.1
  const slip=r.slide*25+r.skid*18+r.v*7
  for(let i=0;i<count;i++){
   const a=(r.time*(tool?4.7:3.45)+i*.618+(side>0?.27:0))%1
   const px=x+a*(side*(13+(i*29%49))-slip),py=y+a*42-4*a*(1-a)*(i%26+(wet?41:snow?20:9))
   c.globalAlpha=(1-a)*.85
   const col=snow?'#f7ffff':wet?'#a0dcff':i%6===0?'#99ac38':i%3?'#dda861':'#875531'
   const l=1+a*(i%9)
   const gravel=i%7===0
   const scrape=tool&&i%4===0&&!snow&&!wet&&!onBridge(r.time)&&(r.stone>r.time||r.edge>r.time&&r.time>45)
   if(scrape){c.strokeStyle='#ffdc78';c.lineWidth=1.3;c.beginPath();c.moveTo(px,py);c.lineTo(px+side*l,py+l*.6);c.stroke()}
   else if(wet&&!snow){
    oval(px,py,l*.31,l*.63,i%2?'#afeaff':'#f4fcff')
   }else if(!snow&&i%4===1&&(r.edge>r.time||r.brush>r.time)){
    if(i===9||i===25){
     c.save();c.translate(px,py-40*a);c.rotate(i+13*a)
     c.strokeStyle='#5e3820';c.lineWidth=2;c.beginPath();c.moveTo(-7,1);c.lineTo(1,-1);c.lineTo(8,2);c.moveTo(1,-1);c.lineTo(5,-5);c.stroke()
     c.restore();continue
    }
    c.save();c.translate(px,py-26*a);c.rotate(i+9*a);blit(assets.leaf,0,0,l*1.8,side);c.restore()
   }else if(snow&&gravel){
    c.fillStyle='#b8e4ff';c.beginPath();c.moveTo(px-l,py);c.lineTo(px,py-l*.6);c.lineTo(px+l*.6,py+l*.3);c.fill()
   }else oval(px,py,l*.55,l*.33,gravel&&!snow?'#645550':col)
  }
  c.globalAlpha=1
 }
 // Distances from trimmed sprite edges measured at the eye and lower soundboard.
 const eyesR=[.398,.354,.382,.382,.364,.348,.393,.343,.4]
 const eyesL=[.393,.36,.38,.37,.366,.373,.376,.34,.382]
 const highR=[.795,.781,.767,.795,.769,.758,.795,.761,.716]
 const highL=[.8,.79,.78,.785,.797,.79,.765,.753,.754]
 const contactR=[0,0,0,.15,.08,.063,.085,.053,.025]
 const contactL=[0,0,0,.127,.084,.07,.053,.05,.024]
 const strideHeight=[144,139,130,128,124,119,139,159,136]
 const bankHeight=[140,136,129,133,128,127,132,129,126]
 const beat=[0,1,2,1]
 function stance(r){
  const t=r.time,j=jumpAge(r),phase=beat[Math.floor(t*14.2)%4]
  const side=r.hand,force=Math.abs(r.slide)
  let frame=phase,bank=false
  if(j>-.51&&j<.52)frame=j<-.37?3:j<.37?4:5
  else if(r.hit-t>1.17)frame=r.hit-t>1.27?6:5
  else if(t-r.swap<.095)frame=7
  else if(r.plant*side>.35||r.slide*side>.55&&t-r.swap>.18){
   bank=true
   frame=phase+(force>.79&&(Math.abs(r.skid)>.29||Math.abs(r.v)>.75||Math.abs(sample(curve,t))>.57)?6:3)
  }else if(Math.max(Math.abs(r.turn),force)>.44){
   bank=true;frame=phase
  }else if(Math.abs(r.turn)>.12||force>.14)frame=8
  if(!bank&&frame<3){
   // Asymmetric push, gathering and forepaw support between the original poses.
   // Keep the 400 ms stride. Weight the left and right support phases,
   // with just one 40 ms gathered interval between them.
   const u=t*2.5%1
   const k=u<.24?0:u<.37?1:u<.47?2:u<.72?3:u<.88?4:5
   const img=assets[['g0','g1','r2','g2','g1','r0'][k]]
   const h=[148,142,137,148,142,145][k]
   return {frame,side,bank,img,h,w:h*img.width/img.height,tip:0,lift:0}
  }
  const img=assets[(bank?side>0?'b':'l':'r')+frame]
  const h=(bank?bankHeight:strideHeight)[frame],w=h*img.width/img.height
  const tip=bank&&frame>=3?side*w*(frame===3?.402:.414):0
  const lift=tip?h*(side>0?contactR:contactL)[frame]:0
  return {frame,side,bank,img,h,w,tip,lift}
 }
 function crew(r){
  const {frame,side,bank,img,h,w,tip,lift}=stance(r)
  const time=r.time,x=320+half*(r.x-.08*r.skid-r.cam*.79),y=pivot+15
  const j=jumpAge(r),leap=58*Math.max(0,1-(j/.37)**2)
  const force=Math.abs(r.slide),landing=j>=.37&&j<.52
  const u=time*2.5%1
  const bob=tip||leap?0:landing?2:1-3*smooth(.28,.4,u)*smooth(.51,.43,u)
  const base=y+bob-leap+lift*.48
  shadow(x,y-2,45-leap*.25)
  if(tip)shadow(x+tip,base-lift,12)
  if(r.hit>time&&S(time*29)>0)oval(x,y-3,49,7,"#ff794766")
  blit(img,x,base,h,bank||frame!==8?1:side);c.globalAlpha=1
  if(bank){
   const ex=x+side*w*(side>0?eyesR:eyesL)[frame],ey=base-h*(side>0?highR:highL)[frame]
   const frost=smooth(117,169,time)
   c.save();c.globalCompositeOperation='lighter'
   for(let j=0;j<2;j++){
    const dx=ex+side*(58+15*force+33*frost+5*S(time*19)),dy=ey-(12+j*4+S(time*9)*5)
    const glow=c.createLinearGradient(ex,ey,dx,dy)
    glow.addColorStop(0,'#bcff82');glow.addColorStop(.52,'#1aff68bd');glow.addColorStop(1,'#22ff6000')
    c.strokeStyle=glow;c.lineWidth=j?1.2:3+frost
    c.beginPath();c.moveTo(ex,ey);c.lineTo(dx,dy);c.stroke()
   }
   c.restore()
  }
  if(leap||onBridge(time))return
  const spray=r.wet>time||landing&&Math.abs(time-marks.jump)<.55
  const count=spray?23:r.edge>time?20:8+9*force+4*Math.abs(r.v)+6*Math.abs(r.skid)
  for(const d of [-1,1]){
   const u=x+d*19-r.slide*24
   sparks(r,u,y-5,count,d)
   if(!spray&&force>.35){
    for(let i=0;i<5;i++){
     const a=(time*3+i*.2)%1
     c.globalAlpha=(1-a)*.22*force
     oval(u+(d*20-35*r.slide)*a,y+a*28,5+a*17,4+a*11,time>113?'#edffff':'#dab381')
    }
    c.globalAlpha=1
   }
  }
  if(tip)sparks(r,x+tip,base-lift,14+14*force,side,true)
 }
 function snow(r){
  const storm=smooth(cues.cold,cues.gusts[1],r.time)
  let gust=.32*pulse(r.time,cues.white)+.45*pulse(r.time,cues.ice)
  for(const beat of cues.gusts)gust+=pulse(r.time,beat,2.1)
  if(storm>0){
   const fog=c.createLinearGradient(0,40,0,224)
   fog.addColorStop(0,'#e1efff79');fog.addColorStop(.64,'#ebf6ff2b');fog.addColorStop(1,'#f2ffff00')
   c.globalAlpha=storm;c.fillStyle=fog;c.fillRect(0,0,640,268);c.globalAlpha=1
  }
  for(let i=0;i<storm*(128+26*gust);i++){
   const z=.4+(i%11)*.1,y=(i*111+r.time*100*z)%365
   const x=((i*223-r.time*138*z-31*gust*z+69000)%660)-10
   rect(x,y,(2+gust*3)*z,z*1.6,'#f7ffffdb')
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
   const next=hurdles.find(t=>t>r.time&&t-r.time<2.35)
   if(next&&next!==r.jumped){
    const ready=jumpReady(r.time,next)
    box(205,39,230,30)
    label(ready?(touch?'Прыгай!':'ПРОБЕЛ — прыжок'):'Лоза поперёк дороги!',320,54,14,ready?gold:white)
    if(touch)button('',509,299,64,68,'jump',ready)
   }
   if(touch){
    button('',53,310,88,78,'left',keys.left);button('',587,310,88,78,'right',keys.right)
   }else{
    box(9,303,145,47);label('← →   A D   •   поворот',81,316,12)
    label('Держи для заноса',81,335,13,gold)
   }
  }
 }
 // VI only. These paintings load behind the run, never on the title screen.
 const plates=['impact','dig','thaw']
 let loadingEnd=false,failedEnd=false
 async function prefetchEnd(){
  if(loadingEnd||plates.every(k=>assets[k]))return
  loadingEnd=true;failedEnd=false
  try{
   for(const k of plates)if(!assets[k]){
    const image=await sheetImage('drift/'+k)
    if(scene!=='drift')return
    assets[k]=image
   }
  }catch(e){failedEnd=true;console.warn('VI · финал',e)}
  finally{loadingEnd=false}
 }
 // Spectral flux peaks in the supplied game recording, seconds.
 const cues={first:38.272,call:86.682,answer:92.497,quiet:96.257,
  birds:105.157,cold:110.632,white:119.527,ice:142.902,
  gusts:[147.462,166.362,174.727,179.602],reveal:175.1,close:181.692}
 function pulse(t,beat,decay=1.5){
  const age=t-beat
  return smooth(-.24,0,age)*(1-smooth(0,decay,age))
 }
 function exchange(r){
  const t=r.time
  if(t<cues.call||t>=cues.quiet)return
  const reply=t>=cues.answer,start=reply?cues.answer:cues.call,end=reply?cues.quiet:cues.answer
  const alpha=smooth(start,start+.16,t)*smooth(end,end-.19,t)
  const im=assets.call,s=im.width/2
  c.save();c.globalAlpha=alpha
  // Above the horizon (107). Never enter the dialogue/input state.
  box(122,46,396,54)
  label(reply?'НИКОДИМ':'ФЕОФАН',320,61,12,gold)
  const text=reply?'Не до того нынче! Как его остановить-то?!':'Никодим! Гляди, что с лесом делается!'
  c.font='900 15px sans-serif'
  label(text,320,82,c.measureText(text).width>374?13:15)
  const dx=(reply?505:43)+(1-alpha)*(reply?28:-28)
  c.drawImage(im,reply?s:0,80,s,735,dx,32+2*S(t*15),89,74)
  c.restore()
 }
 // The last seconds still use audio time. Camera follows steering until impact.
 function plate(id,alpha=1,zoom=1,dx=0,dy=0){
  if(alpha<=0)return
  const a=assets[plates[id>>1]],half=a.height/2
  c.save();c.globalAlpha*=alpha
  c.translate(320+dx,180+dy);c.scale(zoom,zoom)
  c.drawImage(a,6,(id%2)*half+4,a.width-12,half-8,-320,-180,640,360)
  c.restore()
 }
 function snowDust(z,amount){
  c.save()
  for(let i=0;i<58;i++){
   const k=i%4+1,x=((127*i-z*(33+17*k))%680+680)%680-20
   const y=(239*i+z*(24+7*k))%374-7
   c.globalAlpha=amount*(.25+.13*k)
   rect(x,y,k,k*.62,'#f4fcff')
  }
  c.restore()
 }
 const exitAt=19.8
 function finishVI(r){
  if(r.done)return
  r.done=true;buttons=[];focusIndex=0
  const state={location:'snowyForest',nearMountains:true,travel:'foot',bearCalm:true,
   coldCauseKnown:false,clearingBehind:true,next:7}
  if(!rehearsal){
   const first=!db.meta.discs?.includes(driftDisc221[0])
   db.complete6=true
   db.afterVI={...state,hp:r.hp,gathered:r.gathered,duration:r.time}
   delete db.snowVI
   save()
   window.dispatchEvent(new CustomEvent('drift:footpath',{detail:state}))
   if(first){
    notify('Новая пластинка «'+driftDisc221[1]+'»')
    r.discNotice=ttl
    image152(driftDisc221.coverPath)
    return
   }
  }
  if(scene==='drift'&&driftVI===r)startVII()
 }
 function advanceEnd(r,dt){
  if(r.discNotice){
   r.discNotice=Math.max(0,r.discNotice-dt)
   if(!r.discNotice&&scene==='drift'&&driftVI===r)startVII()
   return
  }
  r.endError=failedEnd
  if(!plates.every(k=>assets[k]))return
  const old=r.out
  r.out=Math.min(exitAt,r.out+dt)
  if(old<2&&r.out>=2)winterResources().catch(()=>{})
  if(old<2.65&&r.out>=2.65&&!r.buried){
   r.buried=true;window.dispatchEvent(new CustomEvent('drift:buried'))
  }
  if(old<4.2&&r.out>=4.2)noise(.68,.53,.024)
  if(old<6.45&&r.out>=6.45)noise(.95,.39,.02)
  if(old<17.15&&r.out>=17.15)sfx(86,.65,48,'sine',.018)
  if(r.out>=exitAt)finishVI(r)
 }
 function finale(r){
  if(!plates.every(k=>assets[k])){
   if(assets.impact)plate(0)
   if(failedEnd)button('Загрузить финал ещё раз',320,299,236,40,prefetchEnd)
   else label('Загружаем финал…',320,310,16)
   return
  }
  const z=r.out
  if(z<2.65){
   // Same impact, seen from the side. The original plume bridges the cut.
   const shake=4*(1-smooth(0,.42,z))
   plate(1,1,1.04+z*.014,shake*S(71*z),shake*S(49*z))
   plume(z)
   if(z<1.6){
    c.save();c.globalAlpha=smooth(1.6,1.21,z)
    label('БА-БАХ!',342,65,41,gold,'center','serif',8);c.restore()
   }
  }else if(z<4.2)plate(2,1,1+.07*smooth(2.65,4.2,z))
  else if(z<6.45)plate(3,1,1.06-.055*smooth(4.2,6.45,z))
  else if(z<9.05){
   plate(4)
   const light=1-smooth(6.6,8.85,z)
   if(light>0)for(const [x,y] of [[479,227],[544,230]]){
    const g=c.createRadialGradient(x,y,0,x,y,16)
    g.addColorStop(0,'#eeffb1');g.addColorStop(.24,'#8aff22');g.addColorStop(1,'#64ff2000')
    c.save();c.globalAlpha=light;c.fillStyle=g;c.fillRect(x-16,y-16,32,32);c.restore()
   }
  }else plate(5,1,1+.037*smooth(9.05,exitAt,z))
  // Three separate displacements of the snow, one per emergence.
  for(const [at,x,y] of [[2.78,322,227],[4.2,358,255],[6.45,221,186]]){
   const u=(z-at)/.76
   if(u<0||u>1)continue
   c.save();c.globalAlpha=.91*(1-u*u)
   for(let i=0;i<34;i++){
    const dx=((37*i)%119-59)*(1+u*1.35)
    const dy=u*(u*182-174-i%7*17)
    oval(x+dx,y+dy,1+i%5,1+i%3,'#ecf7ff')
   }
   c.restore()
  }
  const mist=smooth(1.38,2.52,z)*smooth(3.35,2.65,z)
  c.save();c.globalAlpha=mist;rect(0,0,640,360,'#effaff');c.restore()
  snowDust(z,.88-.48*smooth(2,10,z))
  if(z>=9.05&&!r.done){
   const lines=[[9.05,'НИКОДИМ','Ну что, навалились?'],[11.65,'ФЕОФАН','Знатно навалились...'],
    [14.3,'НИКОДИМ','Дальше пешком, пожалуй'],[17.15,'МЕДВЕДЬ','Ур-р-р...']]
   const i=lines.findIndex((line,j)=>z<(lines[j+1]?.[0]??exitAt))
   const [start,name,text]=lines[i]
   c.save();c.globalAlpha=smooth(start,start+.15,z)*smooth(lines[i+1]?.[0]??exitAt,(lines[i+1]?.[0]??exitAt)-.14,z)
   box(136,284,368,66);label(name,320,303,13,gold);label(text,320,328,18);c.restore()
  }
  if(r.discNotice){
   box(99,276,442,68)
   cover152(driftDisc221,107,284,52)
   label(toast,347,310,15,gold)
  }else if(r.done){
   box(103,14,434,62)
   label('VI глава пройдена',320,34,19,gold)
   label('Знатно навалились!   •   Мухоморы   '+r.gathered,320,57,15)
   button('В меню',240,323,144,42,()=>go('menu'))
   button('Заново',400,323,144,42,startVI)
  }else if(!paused)button('Ⅱ',610,24,46,41,pause)
 }
 function draw(r){
  if(r.finish==='snow'){finale(r);return}
  r.origin=sample(world,r.time)
  c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='low'
  landscape(r);bridge(r);tracks(r);scenery(r,false)
  if(r.time>=cues.reveal&&Number.isFinite(music.duration))collision(r)
  else{crew(r);scenery(r,true)}
  snow(r)
  c.restore();hud(r);exchange(r)
  if(r.finish==='lost'){
   box(140,106,360,144)
   label('Сбились с дороги!',320,137,22,gold)
   label('Мухоморы   '+r.gathered,320,168,16)
   button('Заново',244,211,136,42,startVI);button('В меню',396,211,136,42,()=>go('menu'))
  }
 }
 function leave(){
  for(const k of plates)delete assets[k]
 }
 return {prepare,begin,tick,draw,marks,leave,requestJump}
})()
