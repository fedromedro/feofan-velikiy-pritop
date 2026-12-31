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
 // Additional shelves form continuous climbing lines above the hollows.
 ledges.push([1290,1440,-103],[1480,1650,-144],[1690,1840,-177],[1870,1990,-137],
  [2530,2670,-54],[2700,2860,-104],[2890,3020,-59],
  [9820,9970,-228],[9990,10170,-276],[10200,10370,-236],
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
 const floors=[...ground,...ledges].sort((a,b)=>a[2]-b[2])
 const base=x=>ground.find(a=>x>=a[0]&&x<a[1])||ground.find(a=>a[0]>x)||ground.at(-1)
 const sites={fox:12420,glade:11902,grotto:8925,wall:14000,pass:end}
 const fires=[615,3110,5360,8010,10835,sites.glade,12810,14452,16320]
 const fireY=x=>x===sites.glade?-380:at(base(x),x)
 const arches=[1530,7310,10232,12690]
 const caves=[2710,5250,7950,10460,15520]
 const drifts=[[0,488,1],[763,1360,.9],[1930,2300,.78],[2380,2780,.9],[2810,3010,.7],
  [7216,7520,.88],[9130,9345,.7],[9790,10320,.92],[10380,10730,1],
  [10950,11200,.77],[11720,12160,.96],[12175,12372,.68],[12500,12690,.8],
  [12950,13370,1],[14236,14357,.72],[15390,15620,.93],[15700,16050,.86]]
 function depth(x,a){
  if(!a?.solid||x<a[0])return 0
  for(const [l,h,k] of drifts)if(x>=l&&x<h){
   const w=Math.min(96,(h-l)*.31)
   return k*between(x,l+w,h-w,w)*(.82+.13*S(x*.027)+.05*S(x*.095))
  }
  return 0
 }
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
  const ys=rows===1?[0,img.height]:name==='banks'?[0,314,619,941,1254]:[0,R(img.height/2),img.height]
  for(let row=0;row<rows;row++){
   const xs=Array.from({length:cols+1},(_,i)=>R(i*img.width/cols))
   for(let j=0;j<cols;j++){
    const w=el.width=xs[j+1]-xs[j],h=el.height=ys[row+1]-ys[row]
    q.drawImage(img,-xs[j],-ys[row])
    const pixels=q.getImageData(0,0,w,h),a=pixels.data
    let l=w,r=0,u=h,b=0
    for(let i=3;i<a.length;i+=4){
     if(name==='pines')a[i]=clamp((a[i]-130)*2.1,0,255)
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
   const jobs=[['pines',4,1,'pine'],['boulders',2,2,'shore'],['powder',1,1,'powder'],['guest',3,1,'guest'],['horizon',1,1,'sky'],['north',4,2,'tree'],['banks',2,4,'bank'],
    ['crags',2,2,'crag'],['rock',1,1,'stone'],['glass',4,2,'ice'],['nik',4,2,'nik']]
   const worker=async()=>{while(jobs.length)await atlas(...jobs.shift())}
   await Promise.all([worker(),worker()])
   let seed=21701
   const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
   for(let j=0;j<4;j++)art['tree'+(j+8)]=art['pine'+j]
   function species(z,group){
    const choices=(z===3?[6,8,2,7,9,10,11,0]:z===4?[7,11,2,9,10,6]:[0,1,2,8,9,10,11]).filter(k=>!group.slice(-3).some(a=>a[2]===k))
    return choices[Math.floor(rand()*choices.length)]
   }
   for(let x=-80;x<end+640;x+=68+rand()*93){
    const z=zone(x),a=base(x)
    if(x<a[0]||a[3]==='ice'||z===4&&rand()<.31||Math.abs(x-sites.wall)<240)continue
    trees.push([x,at(a,x),species(z,trees),200+rand()*186,rand()<.5?-1:1])
   }
   for(let x=-130;x<end*.55+740;x+=35+rand()*64)distant.push([x,104+rand()*133,species(0,distant)])
  })().catch(e=>{pending=null;throw e})
  return pending
 }
 function storeRun(r){
  if(rehearsal)return
  if(r.end)db.complete7=true
  db.winter={rounds:r.rounds.slice(),free:r.free,left:r.left,fox:!!r.fox,roar:!!r.roar,heading:r.end||db.winter?.arrived?'forgottenForest':null,gathered:levelCaps(r),camp:r.camp,hp:r.hp,wall:r.wall,arrived:r.end||db.winter?.arrived||false}
  save()
 }
 function spawn(r){
  const x=r.camp,y=fireY(x)
  Object.assign(r,{x,y,v:0,vy:0,dir:1,on:true,rescue:0,depth:0,floor:floors.find(a=>at(a,x)===y&&x>=a[0]&&x<a[1]),safeY:y,heat:100,immune:2.4,
   frozen:false,cracks:0,buffer:0,grace:.09,ice:false,fire:false,shelter:false,
   cam:clamp(x-216,0,end-400),top:y-248,prints:[],dust:[],drops:[],friends:[1,5],party:[],trail:[]})
  for(let i=0;i<100;i++){
   const u=x-i*2
   r.trail.push({x:u,y:x===sites.glade?y:at(base(u),u),d:1})
  }
  r.party[1]={...r.trail[28]};r.party[5]={...r.trail[61]}
  r.stopped=r.time-.4;r.shatter=0;r.swing=0;r.duck=false
 }
 function begin(r,data){
  Object.assign(r,{rounds:data?.rounds?.slice()||[],free:!!data?.free,left:data?.left||0,gathered:db.foundCaps.filter(id=>String(id).startsWith("frost/")).length,time:0,fox:!!data?.fox,roar:!!data?.roar,camp:data?.camp>sites.fox&&!data.fox?10835:fires.includes(data?.camp)?data.camp:fires.filter(u=>u<=data?.camp&&u!==sites.glade).at(-1)||190,hp:clamp(data?.hp||maxHP(),1,maxHP()),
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
 const [greet,yes,won,lost,heard,freed]=[[["ФЕОФАН", "Здрав будь, путница! Не замёрзла ли одна средь такой стужи?"], ["Drummatix", "Покуда огонь горит, да в душе покой живёт — никакая стужа не страшна"], ["ФЕОФАН", "Мудрёно молвишь. А чем занимаешься?"], ["Drummatix", "Сижу, огонь берегу, да палочки перебираю. Не желаешь ли со мною сыграть?"]], ["ФЕОФАН", "Отчего ж не сыграть? Отогреюсь малость, да и уму-разуму поучусь!"], [["Drummatix", "Вижу, Феофан, не одной лишь балалайкой ты горазд управляться"], ["ФЕОФАН", "Эх, хитрая наука! Тут иной раз надобно хорошенько подумать, прежде чем руку протянуть"], ["Drummatix", "Вот и запомни: всему своё время. И действию, и покою. Возьми на память"]], [["Drummatix", "Иной раз полезно и проиграть. Посиди малость, отогрейся, да ступай с миром"], ["ФЕОФАН", "Благодарствую за тепло да за науку добрую!"]], "Эвон как лёд звенит! Будто песнопение могучее внутри него заточено", "Вот это силушка! Эдаким песнопением и горы ледяные сокрушить можно!"]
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
 function nearSecrets(r){
  const warm=Math.abs(r.x-sites.glade)<70&&r.y===-380
  const cold=r.x>=8845&&r.x<=8910&&r.y===-399
  if(Math.abs(r.x-sites.glade)>100&&Math.abs(r.x-8893)>64&&r.on)r.visiting=false
  if(r.song==='shards'&&r.free&&Math.abs(r.x-sites.grotto)>210){r.song='';audio()}
  if(!r.on||r.frozen||r.visiting)return
  if(warm&&r.rounds.length<3){
   prepareBoard();r.visiting=true;r.dir=1;r.heat=100;r.camp=sites.glade
   mode(r,'offer');storeRun(r)
   if(!r.rounds.length&&!r.left)say(greet.slice(),()=>{})
  }else if(cold&&!r.free){
   r.visiting=true;r.dir=1;r.impact=-10;r.hits=0;r.strike=0;r.song='shards'
   mode(r,'approach');audio()
  }
 }
 let boardReady
 function prepareBoard(){
  if(!boardReady)boardReady=Promise.all([atlas('ground',1,1,'ground'),atlas('hands',3,2,'hand'),atlas('sticks',6,1,'twig')])
   .then(()=>true).catch(()=>{boardReady=null;return false})
  return boardReady
 }
 function deal(r){
  if(!art.ground||!art.hand5||!art.twig5){
   mode(r,'loading')
   prepareBoard().then(ok=>{
    if(winterVII!==r||r.secret!=='loading')return
    if(ok)deal(r)
    else{mode(r,'offer');r.notice='Повтори загрузку или иди дальше';r.until=r.time+5}
   })
   return
  }
  r.left=r.left||20;r.count=1;r.ai=false;r.heat=100
  mode(r,'pick');r.song='zamir';audio()
 }
 function respond(r,exit){
  if(r.secret==='score'&&r.rounds.length===3){
   const ok=r.rounds.includes(true)
   mode(r,'farewell')
   say((ok?won:lost).slice(),()=>leave(r));return
  }
  if(exit){storeRun(r);leave(r);return}
  if(r.secret==='offer'&&!r.rounds.length&&!r.left){
   mode(r,'rules')
   say([yes,['Drummatix','Вот двадцать палочек. Бери по одной, по две аль по три. Кто последнюю возьмёт, тот и проиграл. Тебе начинать!']],()=>deal(r))
  }else deal(r)
 }
 function take(r){
  if(r.secret!=='pick')return
  r.ai=false;mode(r,'reach');noise(.65,.32,.022)
 }
 function sticksAI(n){return (n-1)%4||Math.min(n,1+Math.floor(Math.random()*3))}
 function secretTick(r,dt){
  r.clock+=dt
  if(r.secret==='approach'){
   const step=clamp(8892-r.x,-dt*95,dt*95)
   r.x+=step;r.v=step/dt||0;r.travel+=Math.abs(step);r.cam+=(r.x-219-r.cam)*dt*5
   if(Math.abs(r.x-8892)<.01){
    mode(r,'ice');say([['ФЕОФАН',heard]],()=>{})
   }
   return
  }
  if(r.secret==='ice'){
   if(r.strike>0){
    const was=r.strike;r.strike=Math.max(0,was-dt)
    if(was>.28&&r.strike<=.28){
     r.hits++;r.impact=r.time
     sfx(455+r.hits*132,.36,1540,'triangle',.026);noise(1.7,.24,.048)
     if(r.hits===3){
      r.free=true;award(r,'discs','shards','Пластинка  •  Осколки');storeRun(r)
      tune([760,1240,1680])
     }
    }
   }
   if(r.free&&r.time-r.impact>1.65){
    mode(r,'');r.immune=2
    say([['ФЕОФАН',freed]],()=>{})
   }
   return
  }
  r.heat=100
  if(r.time>(r.ember||0)){
   noise(.34,1.3,.014);noise(1.6,.044,.035)
   r.ember=r.time+.38+Math.random()*.56
  }
  if(r.secret==='think'&&r.clock>=r.wait){
   r.count=sticksAI(r.left);mode(r,'reach');noise(.74,.37,.017)
  }
  if(r.secret!=='reach')return
  if(r.clock-dt<.48&&r.clock>=.48)sfx(286,.088,119,'triangle',.022)
  if(r.clock<1.04)return
  r.left-=r.count
  if(!r.left){
   r.rounds.push(r.ai)
   if(r.ai)award(r,'discs','zamir','Пластинка  •  Замиренье')
   if(r.rounds.filter(Boolean).length===3)award(r,'achievements','sticks','Достижение  •  Палочки ведают')
   storeRun(r);mode(r,'score')
  }else if(r.ai){
   r.ai=false;r.count=1;mode(r,'pick');storeRun(r)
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
   if(shift)r.count=clamp(r.count+shift,1,Math.min(3,r.left))
   if(go)take(r)
   if(k==='down')respond(r,true)
  }else if(r.secret==='ice'&&!r.free){
   if(go&&!r.strike)r.strike=.53
   if(k==='down'&&!r.strike)leave(r)
  }
 }
 function notice(r){
  if(r.until>r.time){box(187,55,266,31);label(r.notice,320,70,14,gold)}
 }
 function options(r){
  const result=r.secret==='score',final=result&&r.rounds.length===3
  box(115,210,410,111)
  label(result?(r.rounds.at(-1)?'Победа':'Поражение')+'   •   Выиграно '+r.rounds.filter(Boolean).length+' из '+r.rounds.length:'Сыграть с путницей?',320,236,18,gold)
  button(final?'Завершить встречу':result?'Ещё партию':'Сыграть',final?320:223,282,181,43,()=>respond(r,false),final||!r.alt)
  if(!final)button('В путь',416,282,177,43,()=>respond(r,true),r.alt)
 }
 function board(r){
  const t=r.time,moving=r.secret==='reach',ai=r.ai,d=ai?-1:1
  const p=moving?r.clock:0,back=mix(.52,1.04,p),reach=mix(0,.42,p)-back
  const grab=moving&&p>=.46
  c.save()
  c.drawImage(art.ground,0,0,640,360)
  // Cloth breathing at the outside edges, clear of the playing surface.
  for(const y of [0,280]){
   c.save();c.beginPath();c.rect(170,y,300,80);c.clip()
   c.drawImage(art.ground,0,.68*S(t*2+y),640,360);c.restore()
  }
  haze(49,178,132+8*S(11*t),'#ff93164c')
  for(let i=0;i<34;i++){
   const h=(i*.373+t*.64)%1
   oval(52+S(i*9+h*3)*14,177-h*94,1-h,2-h,'#ffd991')
   if(i<7){
    haze(48+S(i*17+h)*13,172-h*36,13-h*9,'#ffb31496')
    haze(54+16*S(i+h*2),136-h*100,9+h*12,'#ddd4c11c')
   }
   oval(i%2?i*3:635-i*3,(i*45+t*21)%360,1,1,'#e1efffbb')
  }
  for(let i=0;i<3;i++){
   const x=143+24*S(t*.81+i*3),y=230+10*S(i+t*2)
   oval(x,y,2,1.4,'#291619');oval(x+2,y,1,1,'#140c09')
  }
  const bug=(t%17)*60
  oval(bug,119+6*S(t*6),1,1,ink);oval(bug,117+6*S(t*6),2,.7,'#eee9')
  const target=139+(r.left-(r.count+1)/2)*19
  const palm=ai?254:385,xx=palm+(target-palm)*reach,yy=180+d*(98-98*reach+130*back)
  for(let j=0;j<r.left;j++){
   const chosen=j>=r.left-r.count&&(moving||r.secret==='pick')
   const x=139+19*j
   c.save();c.translate(x,180)
   if(chosen&&grab)c.translate(xx-target,yy-180)
   const img=art['twig'+[0,2,4,1,3,5,0][j%7]]
   c.globalAlpha=.44;c.transform(1,0,-.08,1,3+S(t*4),4);paint(img,0,34,69)
   c.restore()
   c.save();c.translate(x,180)
   if(chosen&&grab)c.translate(xx-target,yy-180)
   if(chosen){haze(0,0,45,'#ffbd2991');c.shadowColor='#ffbc23';c.shadowBlur=9}
   paint(img,0,34,69,j%2?-1:1)
   if(chosen){c.globalCompositeOperation='lighter';paint(img,0,34,69);oval(0,39,3,2,gold)}
   c.restore()
  }
  for(const side of [-1,1]){
   const active=moving&&side===d
   const x=active?xx:side===1?385:254,y=active?yy:180+side*(98+S(t*2))
   const a=active?Math.atan2(side*((side===1?385:254)-x),190)*.66:0
   c.save();c.translate(x,y);c.rotate((side===1?0:Math.PI)-a)
   const frame=active?(grab?2:p>.29?1:0):0
   const hand=art['hand'+(frame+(side<0?3:0))]
   // Extend the dark sleeve past the edge without scaling the fingers.
   const w=226*hand.width/hand.height
   c.drawImage(hand,0,hand.height*.8,hand.width,hand.height*.2,-w/2,191,w,90)
   paint(hand,0,192,226)
   c.restore()
  }
  c.restore()
  box(9,8,189,37);label('Партия '+Math.min(3,r.rounds.length+(r.secret==='score'?0:1))+' / 3    •    Осталось '+r.left,104,26,13)
  notice(r)
  if(paused)return
  button('Ⅱ',610,24,46,41,pause)
  if(r.secret==='score')return options(r)
  if(r.secret==='pick'){
   button('В путь ↓',59,331,100,41,()=>respond(r,true))
   for(let j=1;j<=Math.min(r.left,3);j++){
    button(String(j),410+(j-1)*46,331,42,45,()=>{r.count=j},r.count===j,19)
    hitArea(139+(r.left-j)*19,180,19,80,()=>{r.count=j})
   }
   button('Подтвердить',575,331,119,45,()=>take(r),false,14)
   if(!touch)label('← →   выбрать     Enter   взять',246,333,14)
  }else label(ai?'Ход путницы':'Ход Феофана',493,333,16,gold)
 }
 function portrait(){paint(art.guest1,59,344,60)}
 function sideArt(r,inView){
  if(inView(sites.glade,200)){
   const talking=speech?.lines[0][0]==='Drummatix'
   const gift=r.secret==='farewell'&&r.rounds.includes(true)&&speech?.lines.length===1
   oval(11983,-380,37,5,'#18284299')
   paint(art['guest'+(gift?2:talking?1:0)],11983,-379,76,1,.014*S(r.time*2))
  }
  if(!inView(sites.grotto,250))return
  const age=r.time-(r.impact??-10),x=8950,y=-399
  c.save();c.translate(x,y)
  for(const [u,v,d] of [[-111,-65,1],[57,-31,-1],[-38,-115,-1]]){
   c.save();c.translate(u,v);c.beginPath();c.moveTo(-26,-98);c.lineTo(26,-54);c.lineTo(8,0);c.lineTo(-29,-18);c.closePath()
   c.fillStyle='#98e6ff41';c.fill();c.strokeStyle='#d5faff9e';c.stroke();c.clip()
   c.globalAlpha=.35;paint(A.strum1,(r.x-x+58)*.28*d,-7,77,-r.dir)
   c.restore();haze(u,v-53,21,'#ad132f45')
  }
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
    c.save();c.globalAlpha=.66;paint(art['ice'+(r.hits||0)],0,3,118);c.restore()
    for(let i=0;i<r.hits;i++){
     c.save();c.translate(-30,-41-i*13)
     c.scale(mix(0,.29,i===r.hits-1?age:1),i?-1:1)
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
  if(r.secret==='ice'&&!r.free){
   button('В путь ↓',73,321,121,52,()=>secretKey(r,'down'))
   button(touch?'Ударить':'Ударить  •  E',534,321,180,52,()=>secretKey(r,'attack'),!!r.strike,17)
  }
  button('Ⅱ',610,24,46,41,pause)
 }
 function key(r,k){
  if(r.secret)return secretKey(r,k)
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
  }else if(!r.shatter){
   if(k==='jump'||k==='space')r.buffer=.14
   else if(k==='attack'&&!r.swing&&!r.duck){r.swing=.42;sfx(1020,.14,132)}
   // F is contextual. Offers, conversation and the grotto handle it above.
  }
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
  if(r.rescue){rescue(r,dt);return}
  climate(r,dt);hazards(r,dt)
  const oldX=r.x,oldY=r.y,dir=+!!keys.right-!!keys.left
  const root=arches.find(x=>Math.abs(x-r.x)<69&&Math.abs(at(base(x),x)-r.y)<92)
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
   // Compare the feet with the terrain at their own abscissa on each
   // side of a seam. Only an actual lake gap may be entered from above.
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
  nearSecrets(r)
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
 // A small rolling cache of world-space relief, independent of the party.
 // Each chunk has a bleed on both sides. Sample the identical height field
 // used by collision, including the downhill grade and the three lake holes.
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
  // Continuous granite below the banks. A serrated diagonal boundary
  // runs down into the ice beneath each lip, independent of sprite edges.
  function strata(lake){
   q.save();q.beginPath()
   for(let x=left;x<right;x++){
    const a=base(x)
    if(x<a[0])continue
    const y=lip(x)
    let wet=a[3]==='ice',start=0,stop=260
    for(const [u,d] of iceEdges){
     const dist=(x-u)*d
     if(Math.abs(dist)>175)continue
     const bank=dist+11*S(x*.09)+4*S(x*.29)
     start=clamp(245-bank*1.72,0,260)
     wet=true
     break
    }
    if(!wet&&lake)continue
    const h=y-2+(wet?.6:1.55)*S(x*.067)+.65*S(x*.25)
    if(!lake)q.rect(x,h,1,stop+4)
    else if(start<stop)q.rect(x,h,1,stop-start)
   }
   q.clip()
   // World-locked texture strips wrap at mirrored source edges.
   const img=art.stone,w=1024
   for(let x=left;x<right;){
    const u=((x%w)+w)%w,n=Math.min(6,w-u,right-x)
    const mirror=Math.floor(x/w)&1
    const y=lip(x),dy=(lip(x+n)-y)/n
    q.save();q.translate(x,y-6);q.transform(1,dy,0,1,0,0)
    if(mirror){q.translate(n,0);q.scale(-1,1)}
    q.drawImage(img,(mirror?w-u-n:u)*img.width/w,lake?449:1,(n+.5)*img.width/w,436,0,0,n+.5,252)
    q.restore();x+=n
   }
   q.restore()
  }
  strata(false);strata(true)
  if(front){
   const rim=u=>lip(u)-depth(u,base(u))*(25+3*S(.12*u)+1.4*S(.44*u))
   front.beginPath()
   for(let u=left;u<=right;u++){
    const y=rim(u)
    if(u===left)front.moveTo(u,y);else front.lineTo(u,y)
   }
   for(let u=right;u>=left;u--)front.lineTo(u,lip(u)+14*depth(u,base(u)))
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
    chunks.set(id,terrainChunk(id))
   }
   const part=chunks.get(id),img=part[layer]
   if(img)c.drawImage(img,4,0,length224*2+1,img.height,part.left+2,part.top,length224+.5,img.height/2)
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
  for(const [u,h,id] of distant){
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
  for(const u of [6690,9460,15850])if(inView(u))paint(art.tree4,u,at(base(u),u)+87,382)
  for(const u of caves)if(u!==10460&&inView(u,210))paint(art.tree5,u,at(base(u),u)+6,279,u===sites.glade?-1:1)
  if(inView(sites.grotto,260)){
   paint(art.tree7,sites.grotto+33,-76,396)
   paint(art.crag1,sites.grotto,-381,251)
  }
  if(inView(sites.fox,255))paint(art.crag3,sites.fox,-169,241)
  if(inView(10410,290)){paint(art.tree5,10410,lip(10410)+12,385);haze(10410,-210,148,'#67deff8c')}
  if(inView(sites.glade,250)){
   paint(art.tree7,sites.glade+76,lip(sites.glade+76)+16,265,-1)
   paint(art.crag2,sites.glade,-368,246)
  }
  for(const [u,id,h] of [[443,2,67],[2175,3,111],[2715,2,60],[6640,3,84],[7380,2,98],[9750,3,120],[11050,2,80],[12754,3,76],[14170,2,83],[15465,3,109],[16525,2,86]])
   if(inView(u,230))paint(art['shore'+id],u,lip(u)+11,h,u%2?-1:1)
  for(const u of arches)if(inView(u))paint(art.bank4,u,at(base(u),u)+7,124)
  for(const u of [810,1980,2910,6410,10120,11120,12298,13210,14790,16280])
   if(inView(u))paint(art.bank1,u,at(base(u),u)+6,61+17*S(u),u%3?1:-1)
  // Overhanging branches are rooted in the bank behind the trail.
  for(const [i,u] of spikes.entries())if(inView(u,220)){
   const d=i%2?1:-1,anchor=u+32*d
   paint(art['tree'+[3,10,2,8][i%4]],anchor,lip(anchor)+9,268+17*S(u),d)
  }
  // The ledges sit against rock or fallen timber behind the lower path.
  for(const [a,b,v] of ledges)if(inView((a+b)/2,(b-a)/2+80)){
   const mid=(a+b)/2,w=b-a,baseY=lip(mid)
   const shelf=a%3||a===11805?art.bank2:art.shore2
   const h=w*shelf.height/shelf.width
   if(baseY-v>h*.64&&baseY-v>51){
    const height=baseY-v+30
    paint(art.crag0,mid,baseY+19,height,a%2?-1:1)
   }
   paint(shelf,mid,v+h*(shelf===art.bank2?.92:.78),h,a%2?1:-1)
  }
  relief(x,'bed')
  for(const [u,d] of iceEdges)if(inView(u,190)){
   const h=35+13*(1+S(u*.045))
   paint(art.shore1,u-17*d,lip(u)+14,h,d)
   paint(art.bank7,u+41*d,lip(u+41*d)+6,21+6*S(u),-d)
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
  sideArt(r,inView)
  for(const u of fires)if(inView(u,126))fire(r,u,fireY(u))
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
  for(const i of [5,1])actor(r,r.party[i],i)
  actor(r,r,0)
  if(inView(sites.fox,390))drawFox(r)
  if(inView(16100,480))for(let i=0;i<5;i++){
   const u=15994+i*103,v=at(base(u),u)
   c.save();c.translate(u,v+8);c.scale(1,i%2?1:-1)
   oval(0,0,19,6,'#637ba6');for(let j=-1;j<2;j++)oval(20-3*Math.abs(j),j*5,10,2.4,'#62759c');c.restore()
  }
  relief(x,'snow')
  for(const d of r.dust)oval(d.x,d.y,d.ice?3.5:2,2,d.ice?'#83e3ff':'#fff')
  c.restore()
  c.fillStyle='rgba(16,25,72,'+(.23*between(r.x,9850,13260,600))+')';c.fillRect(0,0,640,360)
  flakes(r,true)
 }
 function fire(r,x,y){
  c.save();c.translate(x,y)
  paint(art.shore0,0,24,64+4*S(x),x%3?1:-1)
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
  const walk=i?a.move:Math.abs(r.v)>4,near=fires.some(u=>Math.abs(u-x)<98&&Math.abs(at(base(u),u)-y)<30)
  const jitter=cold>.49&&!near?S(r.time*39+i)*cold*1.65:0
  const lean=(r.listen>r.time?-.14:i&&r.rescue?-.08:0)+(r.ice?.12*S(r.phase*.51):r.depth*.09*S(r.phase)) -r.wind*.055+(near?.035*S(4*r.time):0)
  c.save();c.translate(x,y)
  if(Math.abs(at(base(x),x)-y)<4)oval(0,0,i===5?32:17,3,'#21345875')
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
   if(r.strike>0)paint(A['swing'+(r.strike>.3?0:r.strike>.14?1:2)],15,0,81,1)
   else if(r.rescue&&r.rescue<2.1)paint(A['swing'+[0,1,2][Math.floor(r.rescue/.7%1*3)]],13,0,80,1)
   else if(r.frozen)pose('strum',1,0,0,79,dir)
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
 function fit(text,x,y,size,width,color=white){
  c.font='900 '+size+'px sans-serif'
  const w=c.measureText(text).width
  label(text,x,y,w>width?size*width/w:size,color)
 }
 function draw(r){
  if(['pick','think','reach','score'].includes(r.secret))return board(r)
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
  box(6,5,191,41)
  fit('VII  •  Холодно в лесу',101,17,13,170,gold)
  fit(r.x>=8160&&r.x<9130&&r.y>-310?'Ледяной спуск':r.x>10060&&r.x<10710?'Пещера под корнями':zones[zone(r.x)],101,33,12,170)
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
  if(r.frozen)note='Разбей лёд!   '+(touch?'Нажимай ↑':'Жми пробел')+'   '+r.cracks+' / 6'
  else if(r.listen>r.time)note='Из-за перевала доносится рёв…'
  else if(r.x>8040&&r.x<8460)note='Перепрыгни завалы на спуске!'
  else if(r.line>r.time)note=r.line-r.time>2.9?'Никодим   Зима близко, Феофанушка…':'Феофан   Да куда уж ближе-то!'
  else if(r.time<3.6)note='Акт III   •   Морозная напасть'
  else if(r.time<8&&r.x<1000)note='Остановись у костра, чтобы согреться'
  else if(r.x<1030&&r.x>825)note=touch?'Нажми ↑, чтобы прыгнуть':'Пробел или ↑ — прыжок'
  else if(r.ice&&r.x<3550)note='Лёд скользит! Прыгай через трещины'
  if(note){box(122,53,396,36);fit(note,320,71,15,374)}
  if(r.end){
   box(129,94,382,156)
   fit('У горной тропы   •   Мухоморы '+levelCaps(r),320,123,18,358,gold)
   label('Дальше путь лежит в забытую чащу.',320,157,15)
   button('В меню',244,208,135,43,()=>go('menu'))
   button('К костру',396,208,135,43,()=>{spawn(r);r.end=false;clearInput86()})
  }else if(!paused){
   button('Ⅱ',610,24,46,41,pause)
   if(touch){
    button('Удар',493,316,78,62,'attack',!!r.swing)
    button('',50,316,78,68,'left',keys.left);button('',137,316,78,68,'right',keys.right)
    button('',587,316,86,74,'jump',r.frozen)
   }
  }
 }
 return {prepare,begin,tick,key,draw,portrait}
})()
