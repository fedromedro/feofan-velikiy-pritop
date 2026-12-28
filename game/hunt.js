// Chapter IV. Coordinates are in ground space. Project only the vertical axis.
const ivScenes=['sweet','search','rider','den','reckoning','homeward','ivEnd']
const ivOpen=()=>db.cleared&&db.complete2&&db.complete3
const ivTrack='fox_chapter',riderTrack='rider_theme'
records8.push(record152([ivTrack,'Разборки с лисой',189.231,'#8e4725',null,'Началось всё с пропажи сыра да колбасы, а обернулось целым приключением! Косой тайну поведал, Косолапый лапы размял, Никодимушка драму поддал. А уж сколько всего мы в лесу разведали, пока до Рыжей добрались! Кто бы мог подумать, что с пропавшей колбаски такая история начнётся?'],'За прохождение главы IV'))
records8.push(yardDisc15)
const sleeve15=['sleeve',2052,422,'Осмотреть листья',null,'leaves',1]
function hidden15(){return !db.meta.discs?.includes(yardDisc15[0])&&!rehearsal}
function leaves15(layers,visible,cover){
 const x=sleeve15[1],y=R(sleeve15[2]*ivY)
 if(!visible(x,y,54))return
 cover.push([x,y-8])
 layers.push({y,paint(){
  const u=actIV?.a===sleeve15?ease85(actIV.z/.8):0
  shadow(x,y,25)
  if(hidden15()){
   c.save();c.translate(x-4,y-6);c.rotate(-.29);c.scale(1,.68)
   rect(-13,-12,26,26,'#efd7a1');rect(-12,-11,24,24,yardDisc15[3])
   oval(0,1,8,8,ink);oval(0,1,3,3,gold);c.restore()
  }
  for(let i=-3;i<=3;i++)sprite('leafFall'+(i+3)%6,x+4+i*(5+u*7),y+3+2*S(i*6.7),19+i%3,1,i*.76)
  sprite('introFern',x+16+u*14,y+3,33,-1)
 }})
}
const ivY=.67
const pathsIV=[
 [[180,1700],[560,1700],[820,1530],[1050,1600]],
 [[1050,1600],[1130,1260],[890,1050],[530,1080],[390,840]],
 [[890,1050],[1160,810],[1420,930],[1600,1160],[1830,1150]],
 [[1050,1600],[1300,1840],[1650,1760],[1700,1480],[1830,1150],[2070,1250]],
 [[1650,1760],[1910,2050],[2110,2000],[2110,1700],[2070,1250],[2110,890],[1960,610],[2110,450]],
 [[2110,890],[2220,890],[2280,940],[2360,890],[2470,890]],
 [[2470,890],[2520,560],[2900,390],[3270,540],[3350,900]],
 [[2470,890],[2770,1070],[3070,850],[3350,900],[3630,1180],[3970,1110],[4110,810]],
 [[2470,890],[2440,1400],[2720,1670],[3040,1580],[3290,1820],[3690,1760],[3630,1180]],
 [[3040,1580],[2930,1270],[3070,850]],
 [[3690,1760],[3940,1980],[4270,1820],[4430,1450],[4270,1230],[3970,1110]],
 [[4430,1450],[4770,1530],[4990,1300],[5260,1180]],
 [[4270,1820],[4570,2050],[4860,1910],[4770,1530]],
 [[3350,900],[3620,660],[3900,400],[4100,450],[4330,355],[4620,480]]
]
const segIV=pathsIV.flatMap((a,k)=>a.slice(1).map(([X,Y],i)=>{
 let [x,y]=a[i],u=X-x,v=Y-y
 return {x,y,u,v,len:u*u+v*v,w:k===5?37:k===9?58:k===0?122:84+((i*37+k*43)%37)}
}))
function edgeIV(x,y){
 let d=600
 for(let e of segIV){
 let a=x-e.x,b=y-e.y,l=clamp((a*e.u+b*e.v)/e.len,0,1)
 let dx=a-l*e.u,dy=b-l*e.v
 d=Math.min(d,Math.sqrt(dx*dx+dy*dy)-e.w)}
 return d}
function riverIV(y){return 2280+38*S((y-900)/192)}
function safeIV(x,y){
 if(abs(x-riverIV(y))<89&&abs(y-890-Math.max(0,50-abs(x-2280)*.79))>34)return false
 return edgeIV(x,y)<0&&!(x<327&&y<1685)&&!(x>5220&&y<1160)}
let iv,trailIV,camIV,fadeIV,actIV,tilesIV=new Map(),decorIV=[],popIV=0,adviceIV=0
function startIV(resume){
 if(!ivOpen())return go('menu')
 puzzleIV=null;db.stage=4
 iv=db.caseIV=resume&&db.caseIV||{x:380,y:1700,dir:1,dist:0,time:0,seen:{},trail:[],hint:false}
 trailIV=iv.trail
 if(!trailIV.length)for(let x=iv.x;x>=iv.x-148;x-=3)trailIV.push([x,iv.y,1])
 camIV=[iv.x,iv.y*ivY];fadeIV=new Map();actIV=null;adviceIV=iv.time;popIV=0;frogCue18=false
 if(!decorIV.length)seedIV()
 go('search');save()
 if(!iv.seen.camp)say([['НИКОДИМ','Тут, у колеи, листва примята. Приглядишься — дай Медведю взять след.'],['ЗАЯЦ',touch?'Веди пальцем по джойстику. У следа коснись кнопки с названием находки.':'Стрелки или WASD — идти. У находки нажми F.']],()=>{})}
function rngIV(n){return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)}
function seedIV(){
 let r=rngIV(915)
 for(let j=0;j<15800;j++){
 let x=R(r()*5990-300),y=R(r()*2980-350),d=edgeIV(x,y)
 if(abs(x-riverIV(y))<79||d<10||x<490&&y>1470&&y<1760||x>5060&&y<1230&&y>920)continue
 let big=j<2550&&d>48
 if(big&&decorIV.some(a=>a.big&&(a.x-x)**2+(a.y-y)**2<3200))continue
 if(!big&&d>200&&r()<.65)continue
 let n=big?[0,1,2,2,12,13][R(r()*5)]:[4,5,6,7,9,10,14,15,4,5][Math.floor(r()*10)]
 decorIV.push({id:"iv-wood-"+j,seed:j,d,x,y,n,big,h:R(big?119+r()*115:n==15?16+r()*16:22+r()*49),dir:r()<.5?1:-1})}
 compose136()
 decorIV.sort((a,b)=>a.y-b.y);partition94()}
// Ground coordinates stay unprojected until partition94. Plane speeds apply at
// crown height only: sliding a whole billboard would detach its roots.
const planes136={deep:[.89,.94],grove:[.94,.97],verge:[.984,.99],overhead:[1.065,1.04],floor:[1,1]}
const glades136=[[555,1640],[875,1010],[1550,1780],[2010,700],[2810,1050],[3310,1750],[3940,1160],[4430,450],[4700,1570]]
function light136(x,y){
 let d=1
 for(const [u,v] of glades136)d=Math.min(d,((x-u)/254)**2+((y-v)/210)**2)
 return (1-d)**2
}
function compose136(){
 const flowers=decorIV.filter(a=>a.n===9||a.n===10)
 for(const a of flowers)a.sun=light136(a.x,a.y)+.16*S(a.x/61+a.y/49)-a.d/1100
 const keep=new Set(flowers.sort((a,b)=>b.sun-a.sun).slice(0,R(flowers.length/4)))
 const trees=[],out=[]
 function add(id,x,y,asset,h,dir,layer='floor',crop=null){
  const big=layer!=='floor'
  if(abs(x-riverIV(y))<109+(big?15:Math.min(32,h*.3)))return
  const o={id,x,y,asset,h,flip:dir<0,width:1,angle:0,invert:false,layer,big,crop}
  out.push(o)
  if(big)trees.push(o)
 }
 for(const a of decorIV){
  const {x,y,n,dir,id}=a,r=rngIV(717113+a.seed*32717),d=a.d
  if(a.big){
   const k=r(),layer=d>245?'deep':d>130?'grove':r()<.28?'overhead':'verge'
   const asset=n===12?'tree':k<.10?'garden1':k<.17?'garden0':k<.44?'north0':k<.68?'north1':k<.88?'north2':'north3'
   const h=12*R((a.h+(asset.startsWith('north')?32:0))/12)
   add(id,x,y,asset,h,dir,layer)
   continue
  }
  if(keep.has(a)){add(id,x,y,'garden'+n,a.h,dir);continue}
  if(n===15){add(id,x,y,'bolete'+(x%4+4)%4,a.h,dir);continue}
  // A single clump from the investigation atlas, never the interactive den.
  if(n===14){add(id,x,y,'iv_wild',a.h,dir,'floor',[0,731,631,500]);continue}
  const k=r(),patch=S(x/77)+S(y/67+x/131)
  if(d>87&&k<.038){add(id,x,y,'iv_wild',48+R(r()*24),dir,'floor',[650,282,604,412]);continue}
  let key=k<.11?'garden12':k<.15?'garden13':k<.21?'garden15':k<.29?'garden14':
   k<.44&&d>36?'hazel18b':k<.66?'introFern':patch>0?'garden4':'garden5'
  let h=key==='garden14'?a.h*.65:key==='garden12'?a.h*.78:a.h
  add(id,x,y,key,R(Math.min(h,22+d*.95)),dir)
 }
 // Fill large openings with uneven groups of younger conifers and birches.
 for(const a of trees.slice()){
  const {x,y,id}=a,r=rngIV(917+x*6191+y*31)
  if(r()<.64){
   const u=x+R(50+r()*50)*(r()<.5?1:-1),v=y-38-R(r()*56)
   if(edgeIV(u,v)>65&&!(u<490&&v>1470&&v<1760||u>5060&&v>920&&v<1230)
      &&!trees.some(b=>(b.x-u)**2+(b.y-v)**2<2704))
    add(id+'-sapling',u,v,r()<.6?'north1':'north2',120+12*R(r()*5),-1,'deep')
  }
  const u=x+R((r()-.5)*55),v=y+7+R(r()*12)
  if(edgeIV(u,v)>16)add(id+'-foot',u,v,r()<.35?'garden14':'introFern',27+R(22*r()),r()<.5?-1:1)
 }
 decorIV=out
}
// Evaluate the same fields on both sides of a tile. Only the cached soil is
// painted here. Collision widths and the ford still come from the original map.
function floor136(q,x,y){
 const tile=q.createImageData(320,320),data=tile.data
 const edges=new Float32Array(33*33),light=new Float32Array(edges.length)
 const segments=segIV.filter(e=>Math.min(e.x,e.x+e.u)<x+520&&Math.max(e.x,e.x+e.u)>x-200&&
   Math.min(e.y,e.y+e.v)<(y+320)/ivY+200&&Math.max(e.y,e.y+e.v)>y/ivY-200)
 for(let j=0,k=0;j<=32;j++)for(let i=0;i<=32;i++,k++){
  const u=x+i*10,v=(y+j*10)/ivY
  let d=68
  for(const e of segments){
   const dx=u-e.x,dy=v-e.y,l=clamp((dx*e.u+dy*e.v)/e.len,0,1)
   d=Math.min(d,Math.sqrt((dx-l*e.u)**2+(dy-l*e.v)**2)-e.w)
  }
  edges[k]=d
  light[k]=light136(u,v)*26+S(u*.019+j*.13+y*.013)*6
 }
 function sample(field,k,a,b){
  return (field[k]*(1-a)+field[k+1]*a)*(1-b)+(field[k+33]*(1-a)+field[k+34]*a)*b
 }
 const words=new Uint32Array(data.buffer)
 for(let j=0;j<320;j+=2)for(let i=0;i<320;i+=2){
  const u=x+i,v=y+j,k=((j/10)|0)*33+((i/10)|0),a=i%10*.1,b=j%10*.1
  let seed=Math.imul(u>>1,374761393)+Math.imul(v>>1,668265263)
  seed=Math.imul(seed^(seed>>>13),1274126177)
  const grain=(seed>>>24)/255-.5
  const leaf=S(u*.17+S(v*.11)*2)*S(v*.23-u*.08)
  const patch=S(u*.043+v*.035+leaf*.4)*S(v*.052-u*.018)
  const d=sample(edges,k,a,b)+6*patch+4*leaf+grain*5
  const path=clamp((-d-10)/22,0,1),moss=clamp(1-abs(d+6)/48,0,1)
  const l=grain*21+leaf*6+patch*11+sample(light,k,a,b)
  const p=j*320+i
  data[p*4]=41+136*path+53*moss+l
  data[p*4+1]=79+48*path+51*moss+l
  data[p*4+2]=48+26*path+6*moss+l*.62
  data[p*4+3]=255
  words[p+1]=words[p+320]=words[p+321]=words[p]
 }
 q.putImageData(tile,0,0)
 // Edge cells overlap so that even a leaf crossing a cache seam is complete.
 for(let j=-1;j<=20;j++)for(let i=-1;i<=20;i++){
  const r=rngIV(Math.imul((x>>4)+i,734123)^Math.imul((y>>4)+j,432743))
  const u=i*16+R(16*r()),v=j*16+R(16*r()),d=edgeIV(x+u,(y+v)/ivY)
  if(d<-32&&r()<.52)continue
  if(r()<.24){
   const w=6+R(8*r())
   q.save();q.globalAlpha=.56;q.translate(u,v);q.rotate(r()*3)
   q.drawImage(A['leafFall'+Math.floor(6*r())],-w/2,-w/4,w,w/2);q.restore()
  }else if(d<-21){
   q.fillStyle='#653e2b85';q.fillRect(u,v,4,2)
   q.fillStyle='#ffe2a8ad';q.fillRect(u,v-1,3,1)
   q.beginPath();q.moveTo(u-6,v);q.lineTo(u-2,v+2);q.strokeStyle='#65432994';q.stroke()
  }else{
   q.fillStyle='#173c2980';q.fillRect(u-3,v,7,2)
   for(let m=-2;m<=2;m++){
    q.beginPath();q.moveTo(u+m,v);q.lineTo(u+2*m,v-2-r()*5)
    q.strokeStyle=m<0?'#b4c85a99':'#618631bd';q.stroke()
   }
  }
 }
}
function shade136(q,x,y){
 // Cast onto the soil before the water, clues and walkers are painted.
 for(const a of nearby94(x,y)){
  if(!a.big)continue
  const u=a.x-x-a.w*.2,v=a.py-y+6,w=a.w*.7
  if(u+w<0||u-w>320||v-w*.35>320||v+w*.35<0)continue
  q.save();q.translate(u,v);q.scale(w,w*.35)
  const shade=q.createRadialGradient(0,0,.08,0,0,1)
  shade.addColorStop(0,'#0e24286b');shade.addColorStop(1,'#0e242800')
  q.fillStyle=shade;q.fillRect(-1,-1,2,2);q.restore()
 }
}
// Lazy ground tiles. Path widths and ford match the collision network.
function terrainIV(X,Y){
 let id=X+','+Y,g=tilesIV.get(id)
 if(g)return g
 g=document.createElement('canvas');g.width=g.height=320
 let q=g.getContext('2d'),r=rngIV(471*X+8911*Y+930),x=X*320,y=Y*320
 floor136(q,x,y);shade136(q,x,y)
 for(let v=0;v<320;v+=2){
 let h=(v+y)/ivY,u=R(riverIV(h))-x
 if(u< -120||u>440)continue
 for(let [w,k] of [[108,'#685838'],[102,'#b29b68'],[95,'#c7eacf'],[91,'#369ca6'],[70,'#207397'],[46,'#175378']]){
 q.fillStyle=k;q.fillRect(u-w+R(3*S(h/7)),v,2*w,2)}
 for(let i=0;i<4;i++){q.fillStyle='#c9fff36e';q.fillRect(u-91+181*r(),v,3+r()*14,1)}}
 if(tilesIV.size>=25)tilesIV.delete(tilesIV.keys().next().value)
 tilesIV.set(id,g);return g}
function walkIV(dt){
 let previousNik=partyIV()[2]
 let [u,v]=axis91(),l=1
 let x=iv.x,y=iv.y,step=dt*(abs(x-riverIV(y))<110?88:128)/l
 let dx=u*step,dy=v*step
 if(safeIV(x+dx,y+dy)){iv.x+=dx;iv.y+=dy}
 else if(safeIV(x+dx,y)&&dx)iv.x+=dx
 else if(safeIV(x,y+dy))iv.y+=dy
 else if(u||v)for(let s of [1,-1]){
 let a=(u-v*s)*step*.46,b=(v+u*s)*step*.46
 if(safeIV(x+a,y+b)){iv.x+=a;iv.y+=b;break}}
 let moved=Math.hypot(x-iv.x,y-iv.y)
 if(u)iv.dir=Math.sign(u)
 iv.go=moved>.001;iv.fast94=moved>dt*108
 if(iv.go){
 let last=trailIV[0]
 if(Math.hypot(iv.x-last[0],iv.y-last[1])>=2.6){trailIV.unshift([iv.x,iv.y,iv.dir]);if(trailIV.length>76)trailIV.pop()}
 if(Math.floor(iv.dist/29)!=Math.floor((iv.dist+moved)/29)){
 let bank=abs(x-riverIV(y))<145
 if(bank)sfx(184,.13,52,'triangle',.012);noise(bank?.45:1.75,.095,.013);sfx(bank?98:144,.072,60,'sine',.018)}
 iv.dist+=moved}
 if(iv.go){
 let [nx,ny]=partyIV()[2],dx=nx-previousNik[0],dy=ny-previousNik[1]
 let gait=iv.gait||(iv.gait={u:1,v:0,dist:0})
 if(dx||dy){
 gait.u=gait.u*.65+dx;gait.v=gait.v*.65+dy
 gait.dist+=Math.min(7,Math.hypot(dx,dy*ivY))
 gait.depth=abs(gait.v)>abs(gait.u)*(gait.depth?.91:1.35)?Math.sign(gait.v):0}}
 for(let i=0;i<2;i++)camIV[i]+=((i?iv.y*ivY:iv.x)-camIV[i])*(1-Math.exp(-dt*6))
}
function partyIV(){
 let a=[[iv.x,iv.y,iv.dir]],left=47,last=a[0]
 for(let p of trailIV){
 let dx=p[0]-last[0],dy=p[1]-last[1],len=Math.hypot(dx,dy)
 if(len>=left){
 let ratio=left/len
 a.push([last[0]+dx*ratio,last[1]+dy*ratio,p[2],abs(dy)>abs(dx)*1.24?-Math.sign(dy):0])
 if(a.length===4)break
 left+=47}
 left-=len;last=p}
 while(a.length<4)a.push(trailIV[trailIV.length-1])
 return a}
function ivKey(k){
 if(scene==='sweet'){if(['left','right','jump','down'].includes(k))keys[k]=true
 if(['use','enter','space'].includes(k))offerSweet()
 return}
 if(scene==='rider')return
 if(scene!='search'){if(['use','enter','space'].includes(k))skipIV();return}
 if(actIV||puzzleIV)return
 if(['left','right','jump','down'].includes(k))keys[k]=true
 if(['use','space','enter'].includes(k))investigateIV()}
const cluesIV=[
 ['camp',525,1695,'Листья у колеи','Сыр наш, а след лисий. Свежий! Гляди, к развилке ведёт.','leaves',1],
 ['stale',1100,1410,'Мелкие следы','Апчхи! Пыль одна. Эти следы ещё до дождя оставлены.','old',-1],
 ['hoof',760,1060,'Глубокая вмятина','Подкова! Да откуда здесь конь?','hoof',-1],
 ['fur',1220,1755,'Рыжая прядь','А вот и рыжий волос. Свежий запах тянется к воде.','fur',1],
 ['berries',1220,833,'Примятая трава','Здесь кабан ягоды ел. Глянь, в траве раздвоенный след.','hoof',1],
 ['meal',1680,1590,'Обрывок бечёвки','На такой бечёвке у нас колбаса висела! Запах уходит к ручью.','meat',1],
 ['bank',2110,1250,'Мокрые отпечатки','У воды запах пропал. Поищем камни выше по течению.','paw',1],
 ['mud',2125,1960,'Следы в иле','Здесь глубоко. А эти лапы с перепонками. Утки!','old',-1],
 ['ford',2150,900,'Клочок на осоке','Рыжая шерсть! Через ручей по плоским камням шла.','fur',1],
 ['print',2430,890,'След на песке','Из воды вышла с добычей. Видишь, сыр раскрошился?','cheese',1],
 ['nibble',2700,1030,'Крошки','Свежий сыр. Дальше по тропе, за большой елью, ещё следы.','cheese',1],
 ['deer',3210,518,'Парные следы','Сохатый тут бродил. Вон как кору ободрал!','hoof',-1],
 ['rush',3040,1580,'Ветка под листьями','Хрустнула ветвь под лапой. Тяжела, видно, поклажа!','leaves',1],
 ['snack',3570,1120,'Красная шкурка','Колбаса! След сворачивает под гору, к старым корням.','meat',1],
 ['burrow',4090,810,'След в мху','Беличий запас. Мы чужого не берём!','old',-1],
 ['tracks',4070,1890,'Отпечатки лап','И здесь побывала! Прыгнула на камень да повернула к бурелому.','paw',1],
 ['briar',4460,1470,'Надломленная ветка','Кора ещё сырая. За кустами к поваленному дереву пробиралась.','fur',1],
 ['last',4960,1330,'Примятый мох','Вот она где! Под корнями и сыром, и лисой пахнет.','leaves',1],
 ['root',5190,1185,'Заглянуть под корни','Вижу железное кольцо за папоротником! Отодвиньте ветки.','root',1]]
const nearIV=(x,y,r)=>Math.hypot(iv.x-x,iv.y-y)<r
function findIV(){
 if(hidden15()&&nearIV(sleeve15[1],sleeve15[2],49))return sleeve15
 if(!iv.seen.rider&&nearIV(390,840,107))return ['rider',390,840,'Раздвинуть ветви']
 if(!db.concertLights&&nearIV(4620,480,88))return ['sweet',4620,480,'Цветочная тропка']
 return cluesIV.find(([k,x,y])=>(!iv.seen[k]||k==='root')&&nearIV(x,y,k==='root'?100:71))}
function noteIV(){let s=iv.seen
 if(iv.x>2400&&s.frog)return s.last?(s.root?'Потяни за кольцо на дверце.':'Поищи тёмный лаз у корней.'):'На востоке ищи бурелом. Примятый мох выдаст лису.'
 if(!s.camp&&iv.x<800)return 'Начни у телеги. Под листьями остались крошки.'
 if(!(s.fur||s.meal||s.ford||s.print||s.nibble))return 'Свежий след пахнет сыром. Ищи рыжую шерсть у тропы.'
 if(s.frog&&!confirmedIV())return "Сравни отпечатки на песке за бродом."
 if(!s.frog)return 'У ручья ищи камни. Лягушки любят мелководье.'
 if(!s.last)return 'К востоку за ручьём две тропы сходятся у бурелома.'
 return s.root?'Потяни за кольцо на дверце.':'Пусти Косого под корни рядом с примятым мхом.'}
function investigateIV(){
 let a=findIV();if(!a)return
 if(a[0]==='rider'){iv.go=false;go('rider');return}
 if(a[0]==='sweet')return startSweet()
 if(a[0]==='root'){
 if(iv.seen.root)return go('den')
 if(!iv.seen.last||!iv.seen.frog||!confirmedIV()){
 notify(!iv.seen.last?'Сперва проверим примятый мох перед завалом.':'Сверим следы у ручья или на ветке перед буреломом.');return}}
 clearInput86();iv.go=false
 if(checkIV(a))return
 traceIV(a)}
function traceIV(a){iv.dir=a[1]<iv.x?-1:1
 actIV={a,z:0,who:a[0]=='root'?3:1};noise(1.6,.24,.033)}
function finishClueIV(){
 if(actIV.a===sleeve15){
  actIV=null
  if(hidden15()){
   db.meta.discs.push(yardDisc15[0]);save();tune([659,988,1319],.084)
   notify('Новая пластинка «На дворе»')
  }
  return
 }
 let [k,x,y,name,msg]=actIV.a
 iv.seen[k]=true;actIV=null;adviceIV=iv.time;save()
 let speaker=['fur','hoof','root','rush','burrow'].includes(k)?'ЗАЯЦ':['bank','meal','briar','deer'].includes(k)?'НИКОДИМ':'МЕДВЕДЬ'
 say([[speaker,msg]],()=>{})}
function searchTick(dt){
 iv.time+=dt;popIV-=dt;if(puzzleIV)return
 if(actIV?.find134)return tick134(dt)
 if(actIV){
 let z=actIV.z+=dt
 if(z>=.78&&z-dt<.78){noise(.95,.12,.034);sfx(172,.15,261)}
 if(z>=1.13&&z-dt<1.13)noise(.85,.15,.035)
 if(z>=1.52&&z-dt<1.52&&actIV.a[5]=='old'){noise(2,.27,.055);sfx(277,.24,72)}
 if(z>2.45)finishClueIV()
 return}
 walkIV(dt);gather94()
 if(begin134())return
 if(Math.floor(iv.time/3)!=Math.floor((iv.time-dt)/3))save()
 if(!iv.seen.frog&&abs(iv.x-2250)<60&&abs(iv.y-914)<115){iv.seen.frog=true;popIV=1.86;frogCue18=true;save()}

 if(iv.time-adviceIV>46&&!iv.hint){iv.hint=true;notify(noteIV());ttl=5}
}
function ivTick(dt){if(scene==='sweet')sweetTick(dt);else if(scene==='search')searchTick(dt);else storyTickIV(dt)}
function cropIV(img,a,x,y,w,h,d=1){
 c.save();c.translate(R(x),R(y));c.scale(d,1);c.imageSmoothingEnabled=true
 c.drawImage(A['iv_'+img],...a,-R(w/2),-h,w,h);c.restore()}
function wildIV(n,x,y,h,d=1){
 let a=[[0,0,655,694],[659,273,595,421],[0,731,631,500],[639,708,615,523]][n]
 cropIV('wild',a,x,y,R(h*a[2]/a[3]),h,d)}
function bearIV(i,x,y,h,d=1){
 let j=i%4
 cropIV('tracker',[j*443,i<4?68:422,443,i<4?268:409],x,y,R(h*1.08),i<4?R(h*.65):h,d)}
function foodIV(x,y,meat=false){shadow(x,y,13);stamp('food',meat?4:3,x,y,21)}
function pawIV(x,y,angle,alpha=1,hoof=false){
 c.save();c.globalAlpha*=alpha;c.translate(R(x),R(y));c.rotate(angle)
 if(hoof){for(let i of [-1,1])oval(i*3,0,2.4,6,'#4e3025')}
 else{oval(0,1,4,3,'#61341a');for(let i of [-4,0,4])oval(i,-5+abs(i)*.45,1.6,2,'#59301d')}
 c.restore()}
function clueIV(a){
 let [k,x,y,,,kind]=a;y=R(y*ivY)
 let z=actIV?.a===a?actIV.z:0
 if(k==='root')return
 c.save();if(iv.seen[k])c.globalAlpha=.46
 if(kind==='fur'){
 poly([x-18,y,x+12,y-21,x+5,y-9,x+19,y-11,x+3,y-5,x-8,y+1],'#7e4920','#422217')
 for(let j=0;j<6;j++)poly([x+j,y-12,x+6+j,y-19,x+9+j,y-20-j%3,x+6+j,y-12],j%2?'#ffcd70':'#ec5d13',null)
 }else if(kind==='meat'||kind==='cheese')foodIV(x,y,kind==='meat')
 else for(let j=-1;j<2;j++)pawIV(x+j*18,y+j*4+(j%2)*4,k==='stale'?-.25:1.9,kind==='old'?.53-j*.21:1,kind==='hoof')
 if(kind==='leaves'){
 let open=iv.seen[k]?1:ease85(z/.78)
 for(let j=-4;j<=4;j++)sprite('leafFall'+((j+6)%6),x+j*(4+open*6),y+5+7*S(j*19)-9*open,13)
 if(k==='camp')foodIV(x+32,y+4)
 else{
 poly([x-33,y+1,x-16,y-8,x-18,y-5,x-8,y-6,x-16,y-2,x-34,y+4],'#8b4e24','#432819')
 rect(x-34,y,3,3,'#fbd991')}}
 c.restore()}
function walkerIV(i,p){
 let [x,y,d]=p,fr=Math.floor(iv.dist/11),moving=iv.go,z=actIV?.z||0
 if(i===actIV?.who){
 let a=actIV.a,v=ease85(z/.78)*(1-ease85((z-1.72)/.73))
 let tx=a[1]+(i===3?46:37)*iv.dir
 x+=(tx-x)*v;y+=(a[2]+(i===3?-38:10)-y)*v
 if(i===1)y-=43*S(Math.PI*v)
 d=i===3?iv.dir:-iv.dir;moving=v<.98;fr=Math.floor(z*12)
 if(z>1.56&&z<1.82)d=a[6]}
 y*=ivY
 return {y:i===3&&actIV?.who===3&&z>.76&&z<1.78?760:y,paint(){
 let sw=[18,22,17,11][i]
 oval(x,y+1,sw+3,5,'#182c2529');oval(x,y,sw,4,'#1c1b2f6b');oval(x,y,sw*.58,2,'#19102073')
 if(actIV?.find134){
  if(!i)return hero134(x,y,d)
  const ac=actIV.find134==='acorn',n=actIV.beat,look=ac&&n===3&&actIV.elapsed>.6
  const side=(look?partyIV()[i===1?2:1][0]:iv.x)<x?-1:1
  if(i===1)return bearIV(look?2:ac&&n===0||!ac&&n===2?1:0,x,y,74,side)
  if(i===2)return walkFrame92(look||ac&&n===0?'depth5':'depth1',x,y,55,406,side)
 }
 if(!i){if(actIV&&z<.86)tile(z<.22?4:6,x,y,68,d)
 else if(moving)run(x,y,fr%8,d,70);else talk93(x,y,64,d)}
 if(i===1){if(z>.71&&z<1.8&&i===actIV?.who)bearIV(z<1.29?1:z>1.52&&actIV.a[5]=='old'?3:2,x,y,74,d)
 else if(moving)free94(x,y,68,d,iv.dist/12,p[3],iv.fast94)
 else bearIV(t%5>4.1?1:t%7>6.48?2:0,x,y,76,d)}
 if(i===2){
 let g=iv.gait,depth=g?.depth||0
 if(moving)nikWalk92(x,y,55,g?.dist||iv.dist,Math.sign(g?.u)||d,depth)
 else walkFrame92(depth<0?'depth1':'depth5',x,y,55,406,1)}
 if(i===3){let f=moving||t%3<.5?Math.floor(t*9)%4:0;pose('hop',f,x,y-(moving?abs(S(t*7))*8:0),39,d)}
 }}}
// Keep the expensive terrain sampling out of steady scrolling frames.
// The border covers camera movement without resampling the world at a lower density.
let terrainWindowIV
function paintTerrainIV(X,Y,prepare=false){
 const sx=canvas.width/640,sy=canvas.height/360
 let cache=terrainWindowIV
 const tx=Math.floor(X/320),ty=Math.floor(Y/320)
 if(sx<=1||sx*sy>20){
 if(prepare)return
 for(let x=tx;x<=Math.floor((X+639)/320);x++)for(let y=ty;y<=Math.floor((Y+359)/320);y++)c.drawImage(terrainIV(x,y),x*320,y*320)
 return}
 if(!cache||cache.sx!==sx||cache.sy!==sy||X<cache.x||X+640>cache.x+768||Y<cache.y||Y+360>cache.y+456){
 const x=X-64,y=Y-48,g=cache?.g||document.createElement('canvas')
 const W=Math.ceil(768*sx),H=Math.ceil(456*sy)
 if(g.width!==W||g.height!==H){g.width=W;g.height=H}
 const q=g.getContext('2d',{alpha:false})
 q.setTransform(sx,0,0,sy,0,0);q.imageSmoothingQuality='medium'
 for(let i=Math.floor(x/320);i<=Math.floor((x+767)/320);i++)
 for(let j=Math.floor(y/320);j<=Math.floor((y+455)/320);j++)q.drawImage(terrainIV(i,j),i*320-x,j*320-y)
 cache=terrainWindowIV={x,y,sx,sy,g}}
 if(!prepare)c.drawImage(cache.g,cache.x,cache.y,cache.g.width/sx,cache.g.height/sy)
}
function air136(X,Y){
 const clock=reduce?0:t
 for(const [x,v] of glades136){
  const y=v*ivY
  if(x<X-210||x>X+1000||y<Y-60||y>Y+700)continue
  c.save();c.translate(x,y);c.transform(1,0,-.47,1,0,0)
  const ray=c.createLinearGradient(0,-320,0,26)
  ray.addColorStop(0,'#fff9b300');ray.addColorStop(.65,'#fff3a513');ray.addColorStop(1,'#ffec8700')
  c.fillStyle=ray
  for(const [u,w] of [[-94,42],[-41,10],[5,68]]){
   const z=u+5*S(clock*.39+x)
   c.beginPath();c.moveTo(z,-320);c.lineTo(z+w*.48,-320)
   c.lineTo(z+w,26);c.lineTo(z-16,26);c.fill()
  }
  c.restore()
  if(!reduce&&y>Y-10&&y<Y+420)flutter(x+52*S(clock*.66+v),y-23+14*S(clock*1.35+x),clock+v,.45)
 }
 if(reduce)return
 for(let i=0;i<6;i++){
  const phase=((clock*.125+i*.381-Y*1.025/395)%1+1)%1
  const x=((i*389+phase*66-X*1.035)%800+800)%800-80
  c.save();c.globalAlpha=.72*S(phase*Math.PI)
  sprite('leafFall'+i,X+x+18*S(phase*13+i),Y+phase*395,5,1,phase*9+i)
  c.restore()
 }
}
function lean136(a,X,Y){
 const [kx,ky]=planes136[a.layer]
 const wind=reduce?0:1.55*S(t*1.23+a.x*.014+a.y*.005)
 const dx=clamp((X+320-a.x)*(1-kx),-52,52)+wind
 const dy=clamp((Y+180-a.py+a.foot*.65)*(1-ky),-20,20)
 c.translate(a.x,a.py);c.transform(1,0,-dx/a.foot,1-dy/a.foot,0,0)
}
function renderIV(){
 let X=R(camIV[0])-320,Y=R(camIV[1])-192
 c.save();c.translate(-X,-Y)
 paintTerrainIV(X,Y)
 if(X<2450&&X>1450){
 for(let j=0;j<90;j++){let y=Y+(j*67-Y+3600+t*23)%360,x=riverIV(y/ivY)+S(j*347)*71
 rect(x,y,5+S(t*4+j)*4,1,'#93ecff')}
 if(Y<660&&Y+360>510){
 for(let j=-5;j<=5;j++){
 let x=2280+j*20,y=(890+Math.max(0,50-abs(j)*16))*ivY
 oval(x,y+3,17,11,'#194e65');oval(x,y,16,10,'#52595e');oval(x,y-3,14,9,'#929482');oval(x-3,y-6,9,5,'#c7c394')}
 animal(6,2216,ivY*868,1,false)}}
 if(X<600&&Y<610&&Y+360>420)for(let j=-1;j<=1;j++)wildIV(2,384+j*54+2*S(t*3+j),565+11*j,94+j*13,j===1?-1:1)
 if(X>3590&&Y<355&&Y+360>85&&!db.concertLights)for(let j=0;j<10;j++){let x=4200+j*46,y=(j<3?401-j*14:355+19*(j-3))*ivY
 plant(8+j%3,x,y-22,31+j%3*13);candy(j%4,x+10,y+5+11*S(j*7),.68);if(j%3==0)flutter(x+14*S(t+j),y-37+6*S(t*2+j),t+j,.73)}
 paintLayers94(buildLayersIV(X,Y,partyIV()))
 air136(X,Y)
 c.restore()
 prepareShadeIV()
 c.save();c.resetTransform();c.drawImage(shadeIV,0,0);c.restore()
}
let shadeIV
function buildLayersIV(X,Y,actors,warm=false){
 const visible=(x,y,r=100)=>x>X-r&&x<X+640+r&&y>Y-60&&y<Y+360+r
 const layers=actors.map((p,i)=>warm?{y:p[1]*ivY}:walkerIV(i,p)),cover=actors.map(([x,y])=>[x,y*ivY-30])
 if(!warm){tracesIV(X,Y);ground134(layers,visible);leaves15(layers,visible,cover)
  for(const [key,x,y] of finds134)if(visible(x,y*ivY)&&available134(key))cover.push([x,y*ivY-6])
 }
 for(let m of caps94)if(visible(m.x,m.y*ivY,36)&&!db.foundCaps.includes(m.id)){
 let x=m.x,y=R(m.y*ivY);cover.push([x,y-12])
 layers.push({y,paint(){shadow(x,y,13);prop(0,x,y,27)}})}
 if(visible(249,1102,200))layers.push({y:1102,paint:()=>supplyWagon(249,1102)})
 for(let a of cluesIV)if(visible(a[1],a[2]*ivY)){if(!warm)clueIV(a);cover.push([a[1],a[2]*ivY])}
 if(visible(5255,798,240)){
 layers.push({y:785,paint(){wildIV(1,5310,793,168)
 let v=iv.seen.root?1:actIV?.who===3?ease85((actIV.z-1.6)/.83):0
 if(v>0){c.save();c.globalAlpha=v;wildIV(3,5230,787,87);c.restore()}
 wildIV(2,5211-56*v,802,90);wildIV(2,5251+53*v,794,96,-1)}})}
 // Quantize the guard area, not the camera. Reuse an identical list while scrolling.
 const ay=Math.floor(Y/32)*32
 for(let a of nearby94(X,Y)){
 let {x,py:y,h,big}=a
 // Offset the guard bands by depth to avoid rebuilding every row together.
 const offset=((y>>7)*19)&63,ax=Math.floor((X+offset)/64)*64-offset
 if(x+a.rx<ax-8||x-a.rx>ax+712||a.bottom<ay-8||a.top>ay+400)continue
 let hide=h>39&&cover.some(([u,v])=>v<y+6&&v>a.top-12&&abs(u-x)<a.w*.5+16+(big?abs(u-X-320)*(abs(1-planes136[a.layer][0]))+10:0))
 if(!warm&&actIV&&abs(x-actIV.a[1])<h*.48+62&&abs(y-actIV.a[2]*ivY)<h)hide=true
 let to=hide?.23:1,from=warm?to:fadeIV.get(a)??to
 let alpha=hide?Math.min(.33,from+(to-from)*.4):from+(to-from)*.18;if(!warm)fadeIV.set(a,alpha)
 layers.push({y,staticArt:!big&&alpha>.999?a:null,paint(){
 c.save();c.globalAlpha=alpha
 if(big){
  shadow(x,y,a.w*.36)
  lean136(a,X,Y)
  foliage94(a,0,0)
 }else foliage94(a,x,y)
 c.restore()}})}
 return layers.sort((a,b)=>a.y-b.y)
}
function prepareShadeIV(){
 if(!shadeIV||shadeIV.width!==canvas.width||shadeIV.height!==canvas.height){
 shadeIV=document.createElement('canvas')
 shadeIV.width=canvas.width;shadeIV.height=canvas.height
 const q=shadeIV.getContext('2d')
 q.scale(canvas.width/640,canvas.height/360)
 const shade=q.createRadialGradient(320,180,92,320,180,365)
 shade.addColorStop(0,'#ffec8100');shade.addColorStop(1,'#0c193654')
 q.fillStyle=shade;q.fillRect(0,0,640,360)}
}
// One preparation step per title frame. Skipping the title is always safe.
let preparationIV
function* prepareSearchIV(){
 const x=R(db.caseIV?.x??380)-320,y=R((db.caseIV?.y??1700)*ivY)-192
 if(!decorIV.length)seedIV()
 yield
 for(let i=Math.floor((x-64)/320);i<=Math.floor((x+703)/320);i++)
 for(let j=Math.floor((y-48)/320);j<=Math.floor((y+407)/320);j++){
 terrainIV(i,j);yield}
 paintTerrainIV(x,y,true);terrainWindowIV?.g.getContext('2d').getImageData(0,0,1,1);yield
 prepareShadeIV();shadeIV.getContext('2d').getImageData(0,0,1,1);yield
 // Only prepare the known initial party layout. Resumed games use their saved trail.
 if(!db.caseIV){
 const layers=buildLayersIV(x,y,[[380,1700],[333,1700],[286,1700],[239,1700]],true)
 const byDepth=new Map()
 for(const l of layers){
 const row=l.y>>7
 if(!byDepth.has(row))byDepth.set(row,[])
 byDepth.get(row).push(l)}
 for(const row of byDepth.values()){paintLayers94(row,true);yield}
 }
}
// Single sample clock for four pairs of bass and muted attacks.
let frogCue18=false,frogBuffer18
function frogBass18(){
 if(!ctx||!db.fx||sleeping||paused)return
 if(!frogBuffer18){
  const rate=24000,beat=4800
  frogBuffer18=ctx.createBuffer(1,4*beat,rate)
  const data=frogBuffer18.getChannelData(0)
  for(let i=0;i<beat;i++){
   const off=i>=beat/2,s=(i%(beat/2))/rate
   const phase=2*Math.PI*((off?146:78)*s+1.9*(1-Math.exp(-65*s)))
   const env=Math.min(1,s*450,(.1-s)*180)*Math.exp(-(off?43:23)*s)
   const v=env*(.7*S(phase+.98*S(phase*2)*env)+.2*S(phase*3)+.09*S(phase*7))
   for(let j=0;j<4;j++)data[i+beat*j]=v
  }
 }
 const source=ctx.createBufferSource(),gain=ctx.createGain()
 gain.gain.value=.105*db.fx;source.buffer=frogBuffer18
 source.connect(gain);gain.connect(ctx.destination);voices.add(source)
 source.onended=()=>{voices.delete(source);source.disconnect();gain.disconnect()}
 source.start(ctx.currentTime)
}
function huntHud(){
 if(speech||paused)return
 box(8,7,191,33);label(iv.x<720&&iv.y<1150?'Мшистый овраг':iv.x<650?'Старая стоянка':iv.x<1930?'Развилка':iv.x<2570?'Звонкий ручей':iv.x<4250?'Глухая чаща':'Бурелом',103,24,15,gold)
 box(207,7,90,33);prop(0,227,35,23);label(db.balance,265,24,14,gold)
 button('II',607,25,46,39,pause)
 let a=findIV()
 if(popIV>0){
  aside71(false,popIV)
  if(frogCue18){frogCue18=false;frogBass18()}
 }
 else if(ttl>0)label(toast,320,67,13,white)
 if(puzzleIV){buttons=[];puzzleDrawIV();button('II',607,25,46,39,pause);return}
 if(actIV)return
 if(touch)drawStick()
 if(a){
 let title=a[0]==='root'&&iv.seen.root?'Открыть дверцу':a[3]
 button((touch?'':'F   ·   ')+title,touch?484:320,322,260,46,'use',true,15)}
}
function ivDraw(){
 if(scene==='sweet')return sweetDraw()
 if(scene==='search'){renderIV();huntHud()}
 else storyDrawIV()}
function skipIV(){if(scene==='rider'){iv.seen.rider=true;go('search');save()}else if(scene==='den')go('reckoning');else if(scene==='reckoning')go('homeward');else if(scene==='homeward')endIV()}
function endIV(){
 let earned=rehearsal||db.complete4?0:8
 db.complete4=true;db.balance+=earned;iv.prize=earned
 if(!rehearsal&&ivTrack&&!db.meta.discs.includes(ivTrack))db.meta.discs.push(ivTrack)
 if(!rehearsal&&!db.meta.achievements.includes('IV'))db.meta.achievements.push('IV')
 db.caseStats={time:iv.time,count:Object.keys(iv.seen).length,rider:!!iv.seen.rider}
 db.stage=5;db.caseIV=null;go('ivEnd');save();tune([392,494,587,784])}
function storyTickIV(dt){
 function beat(z){return age>=z&&age-dt<z}
 if(scene==='rider')return riderTick94(dt)
 if(scene==='den'){
 if(beat(.35)){sfx(113,1.52,423,'triangle',.02);noise(.32,.68,.018)}
 if(beat(1.87))noise(1.64,.42,.04)
 if(beat(3.14))say([['ФЕОФАН','А ну, рыжая, выходи! Где припасы наши?'],['ЛИСА','Не мните мои телеса! Всё верну, честное слово!']],()=>go('reckoning'))}
 if(scene==='reckoning'){
 if(beat(.83)||beat(1.63)){sfx(155,.16,73);sfx(723,.32,1087,'sine',.016,.03)}
 if(beat(2.4))say([['НИКОДИМ','Чужое брать негоже.'],['ЛИСА','Вот ваш сыр, вот колбасы. Всё до крошечки!']],()=>{})
 if(beat(4.32))say([['ФЕОФАН','На что тебе столько припасов, рыжая?'],['ЛИСА','А вы дальше своей поляны давно глядели? Скоро сами за припасами побежите!'],['НИКОДИМ','Ты о чём это?'],['ЛИСА','Ступайте в дальнюю чащу — сами увидите!']],()=>{})
 if(age>6.58)skipIV()}
 if(scene==='homeward'){
 if(beat(2.1))say([['ЗАЯЦ','И припасы на месте, и бочка со звездой целёхонька!'],['ФЕОФАН','Что ж там, в дальней чаще? Не дают мне покоя Лисины слова…']],()=>{})
 if(age>3.1)endIV()}}
function backdropIV(){
 vistaPixels(310,0,640,360,0,0,640,360)
 for(let i=0;i<17;i++)plant(i%3?2:0,i*43-18,202+23*S(i*11),131+49*S(i*15))
 c.drawImage(terrainIV(1,3),0,189);c.drawImage(terrainIV(2,3),320,189)
 for(let i=0;i<20;i++)plant([4,7,10,5][i%4],i*35,208+6*S(i),34+29*S(i*4)**2)
 for(let [x,h] of [[-5,315],[631,276]])sprite('tree',x,254,h)
 for(let x of [18,85,553,640])wildIV(2,x,384,100)}
// Chapter IV, encounter. z stops for dialogue, t continues for incidental motion.
let lane07,roots07,cover07,fade07
function release07(){watch135e.clear();lane07=roots07=cover07=fade07=null}
function plate07(paint){
 const layer=document.createElement('canvas'),out=c
 layer.width=canvas.width;layer.height=canvas.height
 try{
  c=layer.getContext('2d')
  c.scale(layer.width/640,layer.height/360);c.imageSmoothingQuality='medium'
  paint()
  if(paint!==renderIV){c.globalCompositeOperation="source-atop";rect(0,0,640,360,"#10103935")}
 }finally{c=out}
 return layer
}
function lanePaint07(){
 duskForest(.28)
 if(!A.north0)splitTrees34()
 for(const [x,n,h] of [[15,1,206],[81,0,151],[137,2,193],[181,1,105],[326,0,148],[366,1,219],[435,3,179],[575,2,229],[615,0,168]])sprite('north'+n,x,159,h)
 const r=rngIV(715)
 // Rounded verge, raised lip and shaded ditch. Keep road contact at y=169.
 for(let x=0;x<640;x+=2){
  let y=143+4*S(x*.034)+2*S(x*.092),edge=180+3*S(x*.042)+r()*3
  rect(x,y,2,edge-y+15,'#443424');rect(x,y,2,edge-y,'#8e6846')
  rect(x,y,2,7+r()*4,'#645032');rect(x,edge,2,3+r()*3,'#57412d')
 }
 for(let i=0;i<1650;i++){
  const x=r()*640,y=150+r()*45
  rect(x,y,1+r()*13,1+r(),y>181?'#23162355':r()<.45?'#f7bf7344':'#40252044')
 }
 for(let x=-5;x<646;x+=11+22*r())plant(r()<.7?4:5,x,154+4*S(x*.034),14+r()*25)
 for(let x=0;x<645;x+=8+13*r()){
  let y=198+5*S(x*.042)
  sprite('introGrass',x,y,13+r()*18,r()<.5?1:-1)
 }
 for(let i=0;i<70;i++)sprite('leafFall'+i%6,r()*640,196+r()*158,3+r()*3,i%2?1:-1,r()*3)
 for(let [x,y,n,h] of [[26,226,14,86],[304,225,12,39],[344,238,4,50],[578,274,12,49],[366,311,14,78],[411,329,12,49],[499,299,4,28],[561,340,5,50]])plant(n,x,y,h)
 rect(0,0,640,360,'#16193733')
}
function rootsPaint07(){
 shadow(521,257,114);wildIV(0,521,268,306)
 wildIV(1,615,284,83,-1)
 sprite('introFern',409,270,61)
 plant(12,447,273,33);plant(5,574,265,54)
 for(let i=0;i<19;i++)sprite('leafFall'+i%6,402+i*11,265+6*S(i*4),4+i%4,1,i)
}
function coverPaint07(){
 // An irregular screen of ferns. The only berry bush is at the far edge.
 plant(7,3,327,119)
 for(const [x,y,h,d] of [[58,330,100,1],[118,325,86,-1],[177,322,59,1],[238,342,106,-1],[296,327,81,1],[338,346,75,-1]])sprite('introFern',x,y,h,d)
 for(let i=0;i<8;i++)sprite('introGrass',i*44,364+6*S(i),58+12*S(i*3),i%2?1:-1)
 wildIV(1,105,407,125);plant(5,270,382,98)
 sprite('introFern',611,380,112,-1);plant(4,519,368,73)
}
function wind07(z){
 const lull=1-.86*ease85((z-11.8)/1.1)*(1-ease85((z-14.9)/1.1))
 return ease85((z-1.6)/2.1)*lull*(1-ease85((z-15.8)/2.26))*(reduce?.34:1)
}
function riderTick94(dt){
 const b=n=>age>=n&&age-dt<n
 if(b(10.3))say([['ФЕОФАН','Не наш то след, братцы. Не будем мешать чужим разборкам…']],()=>{})
 let fast=age>=15.45,rate=fast?6.8:3.2
 if((age>2&&age<5.12||fast&&age<17.35)&&Math.floor(age*rate)!==Math.floor((age-dt)*rate)){
  sfx(fast?91:78,.16,39,'triangle',.036);noise(.44,.13,.017)}
 for(const at of [5.62,6.6,7.15,7.78,12.99,13.54,14.18,15.27])if(b(at))noise(.43,.23,.016)
 if(b(5.18)||b(14.98))noise(.25,.55,.036)
 if(age>=18.1)skipIV()
}
function breeze94(dt){
 const w=wind07(age),pulse=n=>Math.floor(t/n)!==Math.floor((t-dt)/n)
 if(pulse(.97)&&w)noise(.17,1.56,w*(.011+.006*S(t*2)))
 if(pulse(.45)&&w)noise(.69,.45,.006*w)
 if(age>=6.68&&age<14.29){
  if(pulse(5.2)){noise(.31,.43,.032);noise(.57,.21,.019)}
  if((t%5.2)>=2.92&&(t%5.2)<2.92+dt)noise(.4,.13,.024)
 }
 if(age>=9.3&&age<12.5&&pulse(3.6)){noise(.63,.19,.018);noise(.44,.26,.012)}
}
function laneWind07(w){
 const force=w*(.78+.22*S(t*3))
 for(const [x,y,h] of [[62,155,32],[114,192,21],[323,193,21],[609,168,39]]){
  sprite('introGrass',x,y,h,1,-force*(.21+.08*S(5*t+x)))
 }
 if(!w)return
 const rand=rngIV(701)
 for(let i=0;i<29;i++){
  let p=(t*(.43+.23*rand())+rand())%1
  let x=466-p*510,y=156-rand()*54-force*(24+48*rand())*S(p*Math.PI)+9*S(i+9*p)
  c.save();c.globalAlpha=w*Math.min(1,6*p,6*(1-p))*.88
  sprite('leafFall'+i%6,x,y,3+i%5,i%2?1:-1,i-t*(4+i%3));c.restore()
 }
}
const mounted07=[[130,8,461,345],[856,45,518,308],[149,374,460,359],[889,386,462,347]]
function mount07(z){
 const out=z>=15.45
 let u=clamp((z-2.05)/3.11,0,1),v=clamp((z-15.45)/1.9,0,1)
 let x=215-310*(1-ease85(u))+553*v*v
 shadow(x,169,61)
 if(z<5.52||out){
  const stride=out?9*(z-15.45):5.6*(5.16-z)
  const k=stride<=0?0:[0,2,0,3][Math.floor(stride)%4]
  const a=mounted07[k]
  cropIV('rider',a,x,169,146,R(146*a[3]/a[2]));return
 }
 const step=Math.min(z-5.52,15.45-z)
 if(step<.61){
  // Match the near forehoof instead of the centre of each padded cell.
  const k=step<.32?0:1
  cropIV('dismount',k?[876,40,551,425]:[104,26,568,434],x-(k?4:2),169,146,k?110:112);return
 }
 let phase=step<1.23?1:t%5.2
 const k=phase<.33?3:phase<.57?2:phase<.93?4:phase<2.6?0:phase<2.85?1:phase<3.12?6:phase<3.38?7:0
 stamp('horse',k,x,170,110)
 if(phase<.33)for(let i=0;i<4;i++){
  const a=(phase+i*.025)/.42
  oval(x+53-16*a,127-14*a+i*2,3+a*8,2+4*a,'rgba(215,220,255,'+.21*(1-a)+')')}
 // Finish the step off the stirrup on foot. Avoid the large lateral
 // displacement baked into the third combined horse-and-rider drawing.
 const progress=clamp((step-.61)/2.04,0,1)
 const foot=194+185*(progress+progress*progress*(1-progress)),y=173,back=z>=12.8
 let frame=4,d=1
 if(z<8.17||back){
  const stride=step-.61
  d=back?-1:1
  if(stride>.06&&stride<1.92)frame=Math.floor(stride*5.7)%4
 }else{
  const bend=Math.min(z-8.17,12.8-z)
  // 11 is a different crawling silhouette. Hold the anchored listening pose.
  frame=bend<.14?4:bend<.29?5:bend<.49?6:bend<.72?7:8
  if(bend>=.72){
   const sniff=t%3.6
   if(bend>.89&&sniff>.23&&sniff<.94)frame=9
   else if(bend>.89&&sniff>=.94&&sniff<1.48&&wind07(z)>.5)frame=10
  }
 }
 const ankle=[198,180,185,176,195,186,184,179,164,162,165][frame]
 shadow(foot,y,23)
 stamp('cloak',frame,foot-d*(ankle-154)*.34,y+1,96,d)
}
function party07(z){
 const enter=ease85(z/1.53),leave=ease85((z-10.43)/1.92)
 const peek=ease85((z-2.1)/1.12)*(1-ease85((z-10.38)/.74))
 const a=305*(enter-1)-334*leave,d=leave>0?-1:1,moving=z<1.53||leave>0
 const y=314-14*peek
 if(moving){
  nikWalk92(56+a,y,70,z*98,d);run(122+a,y,Math.floor(z*9)%8,d,76);free94(257+a,y,89,d,z*7)
 }else{
  pose('keys',1,56,y-10*peek+2*S(t*1.1),70);talk93(122,y+2*S(t*.94),76);bearIV(0,257,y-6,91)
 }
 pose('hop',moving?Math.floor(z*8)%4:0,175+a,y-24,44,d)
}
// The two original poses share one baseline. Cut along the cloak seams,
// then bake independent eye and shoulder frames at atlas resolution.
const watch135e=new Map()
const eyes135e=[
 [[253,72,275,68],[346,95,374,94],[443,59,469,57],[564,76,595,75]],
 [[914,83,936,85],[1040,104,1066,105],[1140,73,1165,75],[1274,90,1300,91]]
]
function look135e(i,side,lid,breath,gaze){
 const key=[i,side,lid,breath,gaze].join('/')
 if(watch135e.has(key))return watch135e.get(key)
 const cuts=[[[80,80,80],[293,289,305],[369,401,410],[503,518,524],[725,725,725]],
             [[80,80,80],[285,275,289],[382,388,401],[519,510,506],[725,725,725]]][side]
 const [a,b,d]=cuts[i],[e,f,g]=cuts[i+1],x=Math.min(a,b,d)-1
 const frame=document.createElement('canvas'),q=frame.getContext('2d')
 frame.width=Math.max(e,f,g)-x+1;frame.height=255
 q.translate(-x,0);q.beginPath();q.moveTo(a,0);q.lineTo(e,0);q.lineTo(f,94)
 q.lineTo(g,190);q.lineTo(g,255);q.lineTo(d,255);q.lineTo(d,190);q.lineTo(b,94);q.closePath();q.clip()
 const off=side?730:0,src=A.iv_rider
 // A short lift of the shoulders, with the feet planted.
 q.drawImage(src,x+off,759,frame.width,166+breath,x,-breath,frame.width,166+breath)
 q.drawImage(src,x+off,925,frame.width,89,x,166,frame.width,89)
 const eyes=eyes135e[side][i]
 for(let j=0;j<4;j+=2){
  const u=eyes[j]-off,v=eyes[j+1]-breath
  if(gaze&&!lid){
   q.fillStyle='#ffede1';q.beginPath();q.ellipse(u,v,6,5,0,0,7);q.fill()
   q.fillStyle='#28182b';q.fillRect(u-3+gaze*3,v-5,6,10)
   q.fillStyle='#fff9dc';q.fillRect(u-2+gaze*3,v-4,2,2)
  }
  if(lid){
   q.fillStyle='#d78f69';q.beginPath();q.ellipse(u,v-1,8,7,0,Math.PI,2*Math.PI);q.fill()
   const h=lid===2?6:1
   q.fillRect(u-8,v-1,16,h+1)
   q.fillStyle='#39202b';q.fillRect(u-7,v+h-3,14,3);q.fillRect(u-4,v+h,9,1)
  }
 }
 const part={frame,x};watch135e.set(key,part);return part
}
function shelter135e(z){
 shadow(521,251,45)
 c.save();c.translate(476,215);c.scale(89/626,37/263)
 for(let i=0;i<4;i++){
  const clock=t+i*1.27,period=4.7+i*.69,u=clock%period
  const glance=u<1.12,side=Number((z>4.5&&z<15.9)!==glance)
  const blink=(clock+.31)%(3.07+.45*i)
  const lid=blink<.052||blink>.16&&blink<.214?1:blink<.16?2:0
  const breath=R(1.6+1.6*S(clock*(2.3-.18*i)))
  const gaze=u>period-.28||u>.88&&u<1.12?(side?1:-1):0
  const {frame,x}=look135e(i,side,lid,breath,gaze)
  c.drawImage(frame,x-89,0)
 }
 c.restore()
}
function riderIV(z){
 if(!lane07||lane07.width!==canvas.width||lane07.height!==canvas.height){
  release07();lane07=plate07(lanePaint07);roots07=plate07(rootsPaint07);cover07=plate07(coverPaint07)
 }
 c.drawImage(lane07,0,0,640,360)
 mount07(z)
 laneWind07(wind07(z))
 c.drawImage(roots07,0,0,640,360)
 shelter135e(z)
 sprite('introGrass',479,266,25);sprite('introGrass',562,265,23,-1)
 party07(z)
 c.drawImage(cover07,0,0,640,360)
}
function denIV(z){
 let open=ease85((z-.32)/1.97),zoom=1+.09*ease85((z-1.6)/1.55)
 c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high'
 c.translate(320,180);c.scale(zoom,zoom);c.translate(-320,-180)
 c.drawImage(A.iv_den,0,0,640,360)
 c.fillStyle='rgba(38,13,6,'+(.94*(1-open))+')';c.fillRect(0,0,640,360)
 if(open<1){
 c.save();c.translate(570,0);c.scale(1-open,1);c.translate(-570,0)
 for(let j=-1;j<10;j++){let x=j*61
 rect(x,0,61,360,'#1d0b09');rect(x+3,0,57,360,j%2?'#502114':'#462012')
 for(let r=0;r<17;r++)rect(x+4+(r*7)%51,(r*37)%360,2,70,'#240e0850')}
 for(let y of [62,249]){rect(-40,y,605,27,'#100e16');for(let j=0;j<10;j++)oval(32+j*60,y+13,5,5,'#433339')}
 c.restore()}
 if(z<2.6){
 // The fox bolts into the side tunnel, her white-tipped tail passing close to the lens.
 let slide=ease85((z-1.42)/1.18),fr=Math.floor(z*9)%3
 c.save();c.translate(152-slide*620,371);c.scale(-1,1)
 c.drawImage(A['vixen'+fr],-377,-252,564,564);c.restore()}
 c.restore()
 if(z<1.38)rect(0,0,640,360,'rgba(8,4,10,'+(1-ease85(z/1.38))+')')}
function storyDrawIV(){
 let z=age
 if(scene==='rider'){
 let f=ease85(z/.72)*(1-ease85((z-17.26)/.84))
 riderIV(z)
 if(f<1){
  if(!fade07)fade07=plate07(renderIV)
  c.save();c.globalAlpha=1-f;c.drawImage(fade07,0,0,640,360);c.restore()
 }else fade07=null
 return}
 if(scene==='den'){denIV(z);return}
 backdropIV()
 if(scene==='reckoning'){
 wildIV(1,488,225,164);wildIV(3,410,238,108)
 if(A.stores93){shadow(390,227,111);sprite('stores93',390,227,139)}
 shadow(229,274,52);shadow(338,274,33)
 let phase=z<.46||z>2.08?0:[1,2,3,0][Math.floor((z-.46)*5)%4]
 bearIV(4+phase,248,275,139)
 let flee=ease85((z-4.47)/1.85)
 if(flee<1){c.save();c.globalAlpha=1-ease85((flee-.66)/.34)
 pose('vixen',z<2.38?3:speech&&speech.lines[0][0]!=='ЛИСА'?0:Math.floor(t*7)%3,332+(z>2.38?48*S((Math.min(z,4.32)-2.38)*1.36):0)+260*flee,275-95*flee,89-35*flee,flee||z>2.38&&z<3.53?1:-1);c.restore()}
 plant(7,606,222,72)
 if(z>.81&&z<2.38)for(let j=0;j<5;j++)label('★',342+33*S(z*7+j*1.257),202+7*S(z*7+j*1.257+1.57),16,gold)
 pose('keys',1,525,288,92,-1);talk93(110,291,107);pose('hop',0,423,294,56,-1)
 for(let j=0;j<6;j++){let u=ease85((z-2.36-j*.16)/.68)
 foodIV(397+13*j-u*217,263+j*7-58*S(Math.PI*u),j%2)}
 return}
 supplyWagon(481,244)
 let v=scene==='homeward'?ease85(z/2):1
 if(scene==='forbidden'){
 let u=ease85(z/2.39),x=151+261*u,y=291-56*u
 shadow(x,y,31);if(u<1)free94(x,y,93,1,z*8);else bearIV(4,x,y,93)}
 for(let j=0;j<4;j++){let x=j*83+68-339*(1-v)
 if(j!==1||scene!=='forbidden')shadow(x,291,27)
 if(j===0)pose('hop',v<1?Math.floor(z*8)%4:0,x,291,47)
 if(j===1&&scene==='forbidden')continue
 if(j===1)v<1?free94(x,291,96,1,z*8):bearIV(scene==='fifth'&&z>.88&&z<2?5:4,x,291,93)
 if(j===2)v<1?nikWalk92(x,291,79,339*v):pose('keys',speech?.lines[0][0]==='НИКОДИМ'&&typed<24?Math.floor(typed/6)%4:1,x,291,83)
 if(j===3)v<1?run(x,291,Math.floor(z*9)%8,1,92):talk93(x,291,91,scene==='forbidden'&&age>2.41?1:-1)}
 for(let j=0;j<6;j++)foodIV(53+j*12+v*390,262-v*83-7*(j%2),j%2)
 if(scene==='ivEnd'){
 rect(0,0,640,360,'#160d2880');box(114,25,412,310)
 label('IV  ·  Разборки с лисой',320,67,24,gold,'center','serif')
 label('Припасы возвращены',320,109,19)
 if(!rehearsal)label('Находки   '+Object.keys(iv.seen).length+'     •     '+Math.floor(iv.time/60)+' мин '+Math.floor(iv.time%60)+' с',320,155,16)
 label(iv.seen.rider?'Тайная встреча в лесу':'Лес хранит свои тайны',320,192,15)
 label(rehearsal?'Тестовый просмотр':iv.prize?'Награда   +'+iv.prize+' мухоморов':'Награда уже получена',320,228,17,gold)
 button('Дальше',229,283,159,44,fifth93,true,17);button('В меню',411,283,159,44,()=>go('menu'),false,17)}}
// Field observations. Player compares actual prints, chooses a scent and a helper.
let puzzleIV
function confirmedIV(){let s=iv.seen;return s.print||s.ford||s.nibble||s.snack||s.tracks||s.briar}
function checkIV(a){
 let k=a[0],Q
 if(k==='camp')Q=['Медведь ищет припасы. С чего взять запах?',['Сухая ветка','Крошки сыра','Лесной гриб'],1,'Нам нужен запах того, что утащила лиса.']
 if(k==='stale'&&!iv.seen.fur||k==='fur'&&!iv.seen.stale)Q=['Как отличить свежий след после дождя?',['Края чёткие','Внутри пыль','Края размыты'],0,'Старые отпечатки уже размыло водой.']
 if(!confirmedIV()&&['print','ford','nibble','snack','tracks','briar'].includes(k))
 Q=['Чей след ведёт от воды к крошкам?',['Копыто','Перепонки','Лапа с когтями'],2,'Лиса оставляет четыре пальца и подушечку.']
 if(k==='last'||k==='rush'){
 // Search three overlapping layers in any order, with keyboard or touch.
 puzzleIV={a,brush:true,cleared:[false,false,false],result:'',pos:k==='last'?2:1};buttons=[];focusIndex=0;return true}
 if(k==='root')Q=['Под корнями тесно. Как проверить лаз?',['Двинуть ствол','Послать Зайца','Громко крикнуть'],1,'Тут и лапа Медведя едва поместится!']
 if(!Q)return false
 puzzleIV={a,Q};buttons=[];focusIndex=0;return true}
function answerIV(i){
 let {a,Q}=puzzleIV
 if(i!==Q[2]){puzzleIV.wrong=Q[3];sfx(212,.21,105);return}
 puzzleIV=null;focusIndex=0;buttons=[];traceIV(a)}
function puzzleDrawIV(){
 if(puzzleIV.brush)return leafSearchIV()
 let {Q,a,wrong}=puzzleIV
 box(35,68,570,241);label(Q[0],320,105,16,gold)
 for(let i=0;i<3;i++){
 let x=148+172*i
 card134(Q[1][i],x,122,165,252,()=>answerIV(i),14)
 c.save();c.translate(x,164);c.scale(1.65,1.65)
 if(a[0]=='camp'){
 if(i===1)foodIV(0,6);else if(!i)poly([-20,7,8,-9,4,-3,19,-4,7,0,-18,11],'#c68641')
 else sprite('bolete1',0,14,30)}
 else if(a[0]==='root'){
 if(i===0)wildIV(1,0,15,37)
 if(i===1)pose('hop',0,0,16,41)
 if(i===2)label('Ау!',0,0,14,gold)}
 else{
 oval(0,0,26,17,'#c09258')
 if(Q[2]===2&&i===1)poly([-13,-7,-5,-3,0,-12,4,-3,13,-8,2,10,-3,10],'#583522')
 else{c.scale(1.65,1.65);pawIV(0,0,0,Q[2]===0?1-i*.34:1,Q[2]===2&&i===0)
 if(Q[2]===2&&i===2)for(let k of [-4,0,4])rect(k,-9+abs(k)*.45,1,2,'#633621')}}
 c.restore()
}
 label(wrong||(touch?'Коснись варианта':'Стрелки   •   F — выбрать'),320,278,14,white)}
function tracesIV(X,Y){
 for(let [j,path] of pathsIV.entries()){
 for(let i=1;i<path.length;i++){
 let [x,y]=path[i-1],[u,v]=path[i],a=Math.atan2(v-y,u-x)
 if(![0,1,3,5,7,8,10,11,12].includes(j)||j===5||j===7&&i>4)continue
 for(let k=0;k<4;k++){
 let l=.35+.05*k,xx=x+(u-x)*l,yy=y+(v-y)*l
 if(xx<X||xx>X+640||yy*ivY<Y||yy*ivY>Y+360)continue
 let old=j===1,alpha=old?Math.max(.09,.56-i*.1-k*.035):.64
 pawIV(xx+S(a)*6*(k%2?1:-1),yy*ivY+Math.cos(a)*5*(k%2?1:-1),a+Math.PI/2,alpha)}
 }}
}
function leafSearchIV(){
 let m=puzzleIV
 box(40,52,560,253)
 label('Заяц заметил что-то под листьями',320,84,17,gold)
 c.drawImage(terrainIV(0,0),0,0,320,85,56,107,528,115)
 for(let j=0;j<3;j++){
 let x=154+j*166
 card134(m.cleared[j]?(j===m.pos?'Проверить след':'Осмотрено'):'Раздвинуть',x,105,159,257,()=>{
 if(!m.cleared[j]){
 noise(1.7,.3,.03);m.cleared[j]=true;m.result=j===m.pos?'Свежий след! Пусть Медведь проверит запах.':j===0?'Боровичок. Поглядим рядом.':'Просто ветка. Проверим мох.'}
 else if(j===m.pos){puzzleIV=null;focusIndex=0;buttons=[];traceIV(m.a)}
 },13)
 c.save();c.translate(x,170);c.scale(1.8,1.8)
 if(j===m.pos){pawIV(-6,-3,1.5);pawIV(12,1,1.5)}
 else if(j===0) sprite('bolete2',0,12,31)
 else poly([-21,8,7,-9,4,-3,18,-5,9,0,-13,9],'#a9632d')
 if(!m.cleared[j]){wildIV(2,0,22,57)
 for(let k=0;k<7;k++)sprite('leafFall'+k%6,-22+k*7,8+S(k*34)*5,19)}
 c.restore()
}
 label(m.result||(touch?'Коснись зарослей':'Стрелки и F — осмотреть'),320,278,14,white)

}
