// Chapter IV. Coordinates are in ground space. Project only the vertical axis.
const ivScenes=['sweet','search','rider','den','reckoning','homeward','ivEnd']
const ivOpen=()=>!!rehearsal||db.cleared&&db.complete2&&db.complete3
const ivTrack='fox_chapter',riderTrack='rider_theme'
records8.push(record152([ivTrack,'Разборки с лисой',189.231,'#8e4725',null,'Началось всё с пропажи сыра да колбасы, а обернулось целым приключением! Косой тайну поведал, Косолапый лапы размял, Никодимушка драму поддал. А уж сколько всего мы в лесу разведали, пока до Рыжей добрались! Кто бы мог подумать, что с пропавшей колбаски такая история начнётся?'],'За прохождение главы IV'))
records8.push(yardDisc15)
const sleeve15=['sleeve',2052,422,'Осмотреть листья',null,'leaves',1]
function hidden15(){return !pickedThisRun('yardDisc')&&!rehearsal}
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
  for(let d of [-1,1])sprite('leaves192',x+d*(9+25*u),y+5,35,d,d*.25*u)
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
 [[3350,900],[3620,660],[3900,400],[4100,450],[4330,355],[4620,480]],
 // Keep all original segment indices, including the collectible references.
 [[1300,1840],[1310,1630],[1410,1556],[1600,1516],[1700,1480]],
 [[1310,1630],[1170,1590],[1050,1600]],
 [[2770,1070],[2755,1275],[2930,1270]],
 [[2755,1275],[2670,1340],[2650,1420]],
 [[4100,450],[4240,631],[4360,642]],
 [[3690,1760],[3732,1928],[3865,1953],[3940,1980]],
 // Keep all earlier indices stable for the trail collectibles.
 [[1110,1330],[1290,1350],[1370,1200],[1310,1090],[1160,1050],[960,1070]],
 [[2080,1220],[1930,1185],[1830,1070],[1860,948],[1990,865],[2110,890]],
 [[2460,1030],[2600,1085],[2762,1210],[2600,1405],[2440,1440]],
 [[3630,1230],[3490,1235],[3360,1370],[3380,1510],[3590,1580],[3690,1710]],
 [[4300,1800],[4520,1770],[4640,1640],[4590,1540],[4430,1450]],
 [[4270,1820],[4120,1670],[4160,1520],[4380,1420]]
]
const segIV=pathsIV.flatMap((a,k)=>a.slice(1).map(([X,Y],i)=>{
 let [x,y]=a[i],u=X-x,v=Y-y
 return {x,y,u,v,len:u*u+v*v,branch:k>=14,w:k>=14?(k===14?65:52):k===5?37:k===9?58:k===0?122:84+((i*37+k*43)%37)}
}))
function edgeIV(x,y,original=false){
 let d=600
 for(let e of segIV){
 if(original&&e.branch)continue
 let a=x-e.x,b=y-e.y,l=clamp((a*e.u+b*e.v)/e.len,0,1)
 let dx=a-l*e.u,dy=b-l*e.v
 d=Math.min(d,Math.sqrt(dx*dx+dy*dy)-e.w)}
 return d}
function riverIV(y){return 2280+38*S((y-900)/192)}
// Chapter IV uses ground units in both axes. Heights are visual pixels above
// that plane. IDs describe fixed supports, never movable editor decorations.
const leaps136=[
 {id:'ford',speed:88,points:[[2176,892],[2245,917],[2316,930],[2386,900]]},
 {id:'hollow',speed:128,points:[[1344,1831],[1448,1806]]},
 {id:'cut',speed:128,points:[[2788,1051],[2890,1004]]},
 {id:'banks',speed:128,points:[[3749,1815],[3850,1860]]}
]
const spans136=[
 // centre, half length, half width, projected slope, rise
 ['root-rise',894,1553,78,32,.20,16,'root'],
 ['birch',1510,1535,102,33,-.14,19,'log'],
 ['ridge',1714,1152,98,42,-.03,24,'rock'],
 ['fir',3080,463,93,33,.28,17,'log'],
 ['roots',3200,922,83,36,.28,21,'root'],
 ['bridge',3800,1144,117,30,-.14,15,'log'],
 ['windfall',4726,1517,91,36,-.18,20,'log'],
 ['lookout',2652,1415,58,32,-.12,19,'rock'],
 ['knoll',4554,1992,78,39,-.29,26,'rock']
]
const bridge136=spans136.find(o=>o[0]==='bridge')
// Horizontal obstacles share a ground ellipse with the painted base.
const barriers193=[
 ['logs193',1060,1180,166,63],
 ['granite193',2060,1050,146,61],
 ['tangle193',2539,1272,134,54],
 ['logs193',3608,1408,144,57],
 ['granite193',4360,1630,164,68]
]
const blocks136=[
 ...barriers193,
 ['snag',856,1478,28,26],['pine',906,1488,32,28],
 ['rock',1720,1218,36,26],['rock',1758,1225,24,20],
 ['snag',3150,993,32,29],['rock',3197,1009,23,20],
 ['pine',4719,1452,36,28],['snag',4779,1441,32,24],
 ['rock',4610,2040,31,24]
]
function brook136(y){
 if(y<=850||y>=2160)return null
 const neck=Math.exp(-(((y-1838)/92)**2))
 const radius=Math.min(1,(y-850)/66,(2160-y)/80)
 return [3800+17*S((y-1145)/108)+6*S(y/44),
  (50+7*S(y/39)+3*S(y/12)-22*neck-36*Math.exp(-(((y-1940)/38)**2)))*Math.sqrt(radius*(2-radius))]
}
function ravine136(i,y){
 const v=y-(i===1?1818:1027)
 if(abs(v)>=182)return null
 return [(i===1?1396:2839)+6*S(v/23)+3*S(v/8),
  (31+4*S(v/14)+2*S(v/4))*Math.sqrt(1-(v/182)**2)]
}
function span136(o,x,y){
 const u=x-o[1],v=y-o[2]-u*o[5]/ivY
 return Math.max(abs(u)/o[3],abs(v)/o[4])
}
// This stone is scenery. The normal landing on the first ford stone triggers the encounter.
const frog192=[R(riverIV(854)),854]
function fordStone136(x,y){
 for(let i=1;i<=2;i++){
  const [u,v]=leaps136[0].points[i]
  if(((x-u)/23)**2+((y-v)/21)**2<=1)return i
 }
 return 0
}
function rise136(x,y){
 const i=fordStone136(x,y)
 if(i)return i===1?9:14
 for(const o of spans136){
  const k=span136(o,x,y)
  if(k<1)return o[6]*clamp((1-k)*3,0,1)
 }
 return 0
}
function safeIV(x,y){
 if(fordStone136(x,y))return true
 if(abs(x-riverIV(y))<91)return false
 if(x>3690&&x<3910){
  const bed=brook136(y)
  if(bed&&abs(x-bed[0])<bed[1])return abs(y-1940)<=19||span136(bridge136,x,y)<=1
 }
 for(const i of [1,2]){
  const bed=ravine136(i,y)
  if(bed&&abs(x-bed[0])<bed[1])return false
 }
 for(const [,u,v,w,h] of blocks136)if(((x-u)/w)**2+((y-v)/h)**2<1)return false
 return edgeIV(x,y)<0&&!(x<327&&y<1685)&&!(x>5220&&y<1160)
}
let flight136=null,tracks136=[]
function choices136(){
 if(flight136||actIV||puzzleIV)return []
 for(const route of leaps136){
  const points=route.points
  for(let i=0;i<points.length;i++){
   const [x,y]=points[i],mid=i>0&&i<points.length-1
   if(mid?fordStone136(iv.x,iv.y)!==i:Math.hypot(x-iv.x,y-iv.y)>35)continue
   // On the east bank the cheese trail is just 45 units from the last stone.
   if(route.id==='ford'&&!mid&&i&&!iv.seen.print&&nearIV(2430,890,Math.hypot(x-iv.x,y-iv.y)))continue
   return [1,-1].filter(sign=>points[i+sign]).map(sign=>({route,i,sign}))
  }
 }
 return []
}
// Align a short approach on the same support. Gravity and launch speed are
// those of chapter I. Horizontal travel is capped at the local walking speed.
function leap136(sign){
 const options=choices136()
 const move=options.find(o=>o.sign===sign)||options[0]
 if(!move)return
 const {route,i,sign:d}=move,[x,y]=route.points[i],[u,v]=route.points[i+d]
 if(route.id==='ford')return beginFord194(route.points,i,d)
 const h=rise136(x,y),end=rise136(u,v)
 const duration=(485+Math.sqrt(485**2+2140*(h-end)))/1070
 flight136={x,y,u,v,h,duration,age:0,approach:true,d,speed:route.speed}
 iv.dir=d
}
// Reuse the ford supports and chapter I gravity. Stagger the four launches.
// Each traveller finishes on the bank before normal trail following resumes.
function beginFord194(points,i,d){
 clearInput86()
 const party=crossingParty136(),legs=[]
 for(;points[i+d];i+=d){
  const [x,y]=points[i],[u,v]=points[i+d],h=rise136(x,y)
  const duration=(485+Math.sqrt(485**2+2140*(h-rise136(u,v))))/1070
  legs.push({x,y,u,v,h,duration})
 }
 const [x,y]=points[i],b=Math.sqrt(47**2-34**2)
 const end=[[x,y,d],[x+d*34,y-b,d],[x+d*68,y,d],[x+d*34,y+b,d]]
 const [a]=legs
 const approach=Math.max(...party.map(([x,y],j)=>Math.hypot(x-a.x,y-a.y)/128-j*.51))
 flight136={ford:true,party,legs,end,d,approach,age:0,poses:party}
 iv.dir=d
}
function fordPose194(a,j){
 const [sx,sy]=a.party[j],first=a.legs[0],delay=a.approach+j*.51
 let z=a.age-delay
 if(z<0){
  const f=a.age/delay
  return [sx+(first.x-sx)*f,sy+(first.y-sy)*f,a.d,0,first.h,false,0]
 }
 for(const {x,y,u,v,h,duration} of a.legs){
  if(z<duration){
   const f=z/duration
   return [x+(u-x)*f,y+(v-y)*f,a.d,0,h+485*z-535*z*z,false,f]
  }
  z-=duration
  if(z<.09)return [u,v,a.d,0,rise136(u,v),false,0]
  z-=.09
 }
 const [x,y]=a.end[0],[u,v]=a.end[j],f=j?Math.min(1,z*128/Math.hypot(u-x,v-y)):1
 return [x+(u-x)*f,y+(v-y)*f,a.d,0,0,f===1,0]
}
function fordTick194(a,dt){
 a.age+=dt
 a.poses=a.party.map((_,j)=>fordPose194(a,j))
 const [x,y]=a.poses[0]
 iv.dist+=Math.hypot(x-iv.x,y-iv.y)
 iv.x=x;iv.y=y;iv.go=!a.poses[0][5]
 camIV[0]+=(x-camIV[0])*(1-Math.exp(-dt*6))
 camIV[1]+=(y*ivY-camIV[1])*(1-Math.exp(-dt*6))
 if(!iv.seen.frog&&nearIV(...frog192,89)){iv.seen.frog=true;popIV=1.86;frogCue18=true}
 if(a.poses.every(p=>p[5])){
  trailIV=iv.trail=a.end
  flight136=null;tracks136=[];buttons=[];save()
 }
}
function advance136(dt){
 const a=flight136
 if(a.approach){
  const dist=Math.hypot(a.x-iv.x,a.y-iv.y),f=dist<=dt*a.speed?1:dt*a.speed/dist
  iv.x+=(a.x-iv.x)*f;iv.y+=(a.y-iv.y)*f
  if(f===1){
   a.approach=false
   tracks136.unshift({...a,start:iv.dist+dist,times:[]})
   if(tracks136.length>6)tracks136.pop()
  }
  return
 }
 a.age+=dt
 const f=Math.min(1,a.age/a.duration)
 iv.x=a.x+(a.u-a.x)*f;iv.y=a.y+(a.v-a.y)*f
 if(f===1)flight136=null
}
function lift136(){
 const a=flight136
 return !a||a.approach?rise136(iv.x,iv.y):a.h+485*a.age-535*a.age*a.age
}
// Recover an old point on a removed piece of bank without resetting progress.
function support136(x,y){
 if(safeIV(x,y))return [x,y]
 for(let r=2;r<=160;r+=2)for(let j=0;j<24;j++){
  const u=x+r*Math.cos(j*Math.PI/12),v=y+r*S(j*Math.PI/12)
  if(safeIV(u,v))return [u,v]
 }
 return [x,y]
}
// Companions reach take-off along the recorded trail. Once airborne they
// complete the arc even if the player stops on the destination stone.
function crossingParty136(){
 if(flight136?.ford)return flight136.poses
 const party=partyIV()
 party[0][4]=lift136()
 for(let i=1;i<4;i++){
  const at=iv.dist-i*47
  for(const a of tracks136){
   const length=Math.hypot(a.u-a.x,a.v-a.y)
   if(at<a.start||at>a.start+length+80)continue
   if(a.times[i]==null)a.times[i]=iv.time
   const age=Math.min(a.duration,iv.time-a.times[i]),f=age/a.duration
   if(f===1&&at>=a.start+length)break
   const offset=f===1?Math.min(14,(a.start+length-at)*.4):0
   party[i]=[a.x+(a.u-a.x)*f-offset*a.d,a.y+(a.v-a.y)*f,a.d,0,
    a.h+485*age-535*age*age]
   break
  }
  if(party[i][4]==null){
   const [x,y,d,depth]=party[i], [u,v]=support136(x,y)
   party[i]=[u,v,d,depth,rise136(u,v)]
  }
 }
 return party
}
let iv,trailIV,camIV,fadeIV,actIV,tilesIV=new Map(),decorIV=[],popIV=0,adviceIV=0
function startIV(resume){
 if(!ivOpen())return go('menu')
 puzzleIV=null;db.stage=4
 iv=db.caseIV=resume&&db.caseIV||{x:380,y:1700,dir:1,dist:0,time:0,seen:{},trail:[],hint:false}
 flight136=null;tracks136=[]
 iv.gathered??=resume&&db.caseIV&&!db.complete4?db.foundCaps.filter(id=>/^(grove|trail94)\//.test(id)).length:0
 if(!safeIV(iv.x,iv.y)){
  const [x,y]=support136(iv.x,iv.y)
  iv.x=x;iv.y=y;iv.trail=[[x,y,iv.dir]]
 }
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
 let x=R(r()*5990-300),y=R(r()*2980-350),d=edgeIV(x,y,true)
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
  if(barriers193.some(([,u,v,w,b])=>abs(x-u)<w+12&&abs(y-v)<b+24))return
  out.push(o)
  if(big)trees.push(o)
 }
 for(const a of decorIV){
  const {x,y,n,dir,id}=a,r=rngIV(717113+a.seed*32717),d=a.d
  if(a.big){
   const k=r(),layer=d>245?'deep':d>130?'grove':r()<.28?'overhead':'verge'
   const asset=n===12?'tree':k<.10?'willow192':k<.17?'oak192':k<.44?'north0':k<.68?'north1':k<.88?'north2':'north3'
   const h=12*R((a.h+(asset.startsWith('north')?32:0))/12)
   add(id,x,y,asset,h,dir,layer)
   continue
  }
  if(keep.has(a)){add(id,x,y,'garden'+n,a.h,dir);continue}
  if(n===15){add(id,x,y,x%3?'bolete192':'pair192',a.h,dir);continue}
  // A single clump from the investigation atlas, never the interactive den.
  if(n===14){add(id,x,y,'iv_wild',a.h,dir,'floor',[0,731,631,500]);continue}
  const k=r(),patch=S(x/77)+S(y/67+x/131)
  if(d>87&&k<.038){add(id,x,y,'iv_wild',48+R(r()*24),dir,'floor',[650,282,604,412]);continue}
  let key=k<.11?'garden12':k<.15?'garden13':k<.21?'twig192':k<.29?'garden14':
   k<.44&&d>36?'hazel18b':k<.66?'introFern':patch>0?'garden4':'garden5'
  let h=key==='garden14'?a.h*.65:key==='garden12'?a.h*.78:a.h
  add(id,x,y,key,R(Math.min(h,22+d*.95)),dir)
 }
 // Fill large openings with uneven groups of younger conifers and birches.
 for(const a of trees.slice()){
  const {x,y,id}=a,r=rngIV(917+x*6191+y*31)
  if(r()<.64){
   const u=x+R(50+r()*50)*(r()<.5?1:-1),v=y-38-R(r()*56)
   if(edgeIV(u,v,true)>65&&!(u<490&&v>1470&&v<1760||u>5060&&v>920&&v<1230)
      &&!trees.some(b=>(b.x-u)**2+(b.y-v)**2<2704))
    add(id+'-sapling',u,v,r()<.6?'north1':'north2',120+12*R(r()*5),-1,'deep')
  }
  const u=x+R((r()-.5)*55),v=y+7+R(r()*12)
  if(edgeIV(u,v,true)>16)add(id+'-foot',u,v,r()<.35?'garden14':'introFern',27+R(22*r()),r()<.5?-1:1)
 }
 decorIV=out.filter(o=>{
  const bed=brook136(o.y)
  if(bed&&abs(o.x-bed[0])<bed[1]+(o.big?30:12))return false
  if(edgeIV(o.x,o.y)<(o.big?44:9))return false
  return ![1,2].some(i=>{
   const ravine=ravine136(i,o.y)
   return ravine&&abs(o.x-ravine[0])<ravine[1]+14
  })
 })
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
  for(const [,cx,cy,w,h] of barriers193){
   if(abs(u-cx)<w+12&&abs(v-cy)<h+12)d=Math.max(d,(1-((u-cx)/w)**2-((v-cy)/h)**2)*28)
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
 g=surface213();g.width=g.height=320
 let q=g.getContext('2d',{alpha:false,willReadFrequently:true}),r=rngIV(471*X+8911*Y+930),x=X*320,y=Y*320
 floor136(q,x,y);shade136(q,x,y)
 bed136(q,x,y)
 if(tilesIV.size>=16){
  const first=tilesIV.keys().next().value
  tilesIV.get(first).width=0;tilesIV.delete(first)
 }
 tilesIV.set(id,g);return g}
function walkIV(dt){
 let previousNik=partyIV()[2]
 let [u,v]=axis91()
 const e=inquiry136().events,l=e.hiccup>iv.time||e.sting>iv.time?1.55:1
 let x=iv.x,y=iv.y,step=dt*(abs(x-riverIV(y))<110?88:128)/l
 let dx=u*step,dy=v*step
 const flying=!!flight136
 if(flying)advance136(dt)
 else if(safeIV(x+dx,y+dy)){iv.x+=dx;iv.y+=dy}
 else if(safeIV(x+dx,y)&&dx)iv.x+=dx
 else if(safeIV(x,y+dy))iv.y+=dy
 else if(u||v)for(let s of [1,-1]){
 let a=(u-v*s)*step*.46,b=(v+u*s)*step*.46
 if(safeIV(x+a,y+b)){iv.x+=a;iv.y+=b;break}}
 let moved=Math.hypot(x-iv.x,y-iv.y)
 if(!flying&&u)iv.dir=Math.sign(u)
 iv.go=moved>.001;iv.fast94=moved>dt*108
 if(iv.go){
 let last=trailIV[0]
 if(Math.hypot(iv.x-last[0],iv.y-last[1])>=2.6){trailIV.unshift([iv.x,iv.y,iv.dir]);if(trailIV.length>76)trailIV.pop()}
 if(!flying&&Math.floor(iv.dist/29)!=Math.floor((iv.dist+moved)/29)){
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
 if(!flight136&&['use','space','enter'].includes(k)){
  if((k==='space'||!findIV())&&choices136().length)leap136(Math.sign(axis91()[0])||iv.dir)
  else investigateIV()
 }}
const cluesIV=[
 ['camp',525,1695,'Листья у колеи','Сыр наш, а след лисий. Свежий! Гляди, к развилке ведёт.','leaves',1],
 ['stale',1100,1410,'Мелкие следы','Апчхи! Пыль одна. Эти следы ещё до дождя оставлены.','old',-1],
 ['hoof',760,1060,'Глубокая вмятина','Подкова! Да откуда здесь конь?','hoof',-1],
 ['fur',1220,1755,'Рыжая прядь','А вот и рыжий волос. Свежий запах тянется к воде.','fur',1],
 ['berries',1220,833,'Примятая трава','Здесь кабан ягоды ел. Глянь, в траве раздвоенный след.','hoof',1],
 ['meal',1680,1590,'Обрывок бечёвки','На такой бечёвке у нас колбаса висела! Запах уходит к ручью.','meat',1],
 ['bank',2110,1250,'Мокрые отпечатки','У воды запах пропал. Поищем камни выше по течению.','paw',1],
 ['mud',2125,1960,'Следы в иле','Здесь глубоко. А эти лапы с перепонками. Утки!','old',-1],
 ['ford',2094,900,'Осмотреть ветку с шерстью','Рыжая шерсть! Через ручей по плоским камням шла.','fur',1],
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
// Existing clues remain the source of truth for inspected objects. Choosing
// a route alone never counts as examining the evidence.
const cases136={
 fork:['У развилки два следа. Куда теперь?',[
  ['read','Сверить лапы','ЗАЯЦ','Глянь, вон лапки ровной строчкой! К рыжей прядке ведут.'],
  ['chase','По крупным','МЕДВЕДЬ','Лапища-то какая! Ну-ка, кто там выше по тропе?'],
  ['circle','Обойти ель','ФЕОФАН','А поглядим-ка за елью, братцы. Траву там кто-то пригладил.']]],
 rustle:['В кустах зашуршало. Кто там?',[
  ['check','Раздвинуть','МЕДВЕДЬ','Экая хвостатая! Да с орешком, а сыром и не пахнет.'],
  ['chase','По следочкам','ФЕОФАН','Шмыгнула вниз по тропке! Тихонько за нею, братцы.'],
  ['pass','Пройти мимо','НИКОДИМ','Пускай шуршит. Нам бы свежую крошку сыскать.']]],
 briar:['На сучке рыжий волос. Что проверим?',[
  ['read','Снять шерсть'],
  ['log','По стволу','ЗАЯЦ','На бревне кора ободрана. Пробегусь-ка по нему!'],
  ['pass','Не задерживаться','ФЕОФАН','Рыжих в лесу много. По запаху сыра верней выйдем!']]]
}
const fork136=['fork',1044,1598,'Сравнить следы','','fork',1]
const bush136=['rustle',2762,1166,'Шорох в кустах','','rustle',1]
// A branch opens only for a particular decision. Track runs are in ground
// coordinates. The last point is the observation site, not a teleport.
const runs136=[
 ['fork','read','thread',[[1044,1598],[1150,1696],[1220,1755]],'fur'],
 ['fork','chase','dust',[[1044,1598],[1080,1520],[1100,1410]],'stale'],
 ['fork','circle','grass',[[1044,1598],[1170,1590],[1310,1630],[1362,1591]],'grass'],
 ['ford','scout','reeds',[[2094,900],[2110,820],[2090,728]],'reeds'],
 ['ford','cross','shore',[[2386,900],[2430,890]],'print'],
 ['rustle','chase','shells',[[2762,1166],[2755,1275],[2670,1340],[2652,1415]],'shells'],
 ['briar','log','bark',[[4460,1470],[4600,1490],[4726,1517]],'bark']
]
const extras136={
 grass:['Примятая трава','ЗАЯЦ','Травинки-то в одну сторону легли. По берёзе выйдем к ручью!', 'grass'],
 reeds:['Осмотреть камыш','МЕДВЕДЬ','Перепонки! Уточка плыла. А вон на камнях сыр прилип.', 'web'],
 shells:['Подобрать скорлупку','ФЕОФАН','Ай да Лиса! Сама с вершок, хвост с аршин. Белочка это, други!','shells'],
 bark:['След на коре','НИКОДИМ','Четыре пальца, коготки да крошки. Гляди правее, под мох!','paw']
}
function inquiry136(){
 return iv.inquiry??={decisions:{},visited:{},events:{}}
}
function runOpen136([key,choice,,path,target]){
 return inquiry136().decisions[key]===choice&&!iv.seen[target]
}
function lead136(){
 const q=inquiry136()
 for(const a of [fork136,bush136]){
  if(!q.decisions[a[0]]&&!iv.seen[a[0]]&&nearIV(a[1],a[2],65))return a
 }
 for(const run of runs136){
  const [,,id,path,target]=run,e=extras136[target]
  if(!e||!runOpen136(run))continue
  const [x,y]=path[path.length-1]
  if(nearIV(x,y,54))return [id,x,y,e[0],e[2],e[3],1]
 }
}
function notice136(){
 const q=inquiry136()
 for(const run of runs136){
  if(!runOpen136(run))continue
  const [,,id,path]=run,[x,y]=path[path.length-1]
  if(!q.visited[id]&&nearIV(x,y,53)){
   q.visited[id]=true
   if(id==='dust')notify('Крупные следы рассыпаются в пыль.')
   if(id==='shells')notify('Под корнями хрустнула скорлупка.')
   save()
  }
 }
 if(!q.decisions.rustle&&!q.events.heard&&nearIV(bush136[1],bush136[2],115)){
  q.events.heard=true;noise(1.65,.32,.034);save()
 }
}
function choose136(menu,i){
 if(puzzleIV!==menu)return
 const a=menu.a,k=a[0],[choice,,who,line]=cases136[k][1][i]
 const q=inquiry136()
 puzzleIV=null;buttons=[];focusIndex=0;clearInput86()
 if(q.decisions[k])return
 q.decisions[k]=choice
 adviceIV=iv.time
 if(!line){traceIV(a);return}
 if(k==='fork'&&choice==='read')iv.seen.fork=true
 if(k==='rustle'&&choice==='check'){
  iv.seen.rustle=true;noise(1.34,.34,.037)
  actIV={a,z:0,squirrel:true}
  save();return
 }
 save();say([[who,line]],()=>{})
}
function caseMenu136(){
 const menu=puzzleIV,k=menu.a[0],[title,options]=cases136[k]
 box(35,68,570,241);label(title,320,105,16,gold)
 options.forEach(([choice,name],i)=>{
  const x=148+172*i
  card134(name,x,122,165,252,()=>choose136(menu,i),13)
  if(choice==='pass'||choice==='cross')run(x,201,3,1,55)
  else if(choice==='log')wildIV(1,x,194,44)
  else if(choice==='circle'||choice==='check')sprite('hazel18b',x,195,52)
  else if(choice==='scout'||k==='ford')sprite('introFern',x,194,49)
  else if(k==='briar')sprite('fur192',x,198,62)
  else{
   pawIV(x-15,173,1.1,.95,k==='rustle'?'squirrel192':'fox192',k==='fork'&&i===1?33:24)
   pawIV(x+15,157,1.1,.92,k==='rustle'?'squirrel192':'fox192',28)
  }
 })
 label(touch?'Коснись варианта':'Стрелки   •   F — выбрать',320,278,14,white)
}
function clueTrail136(layers,visible,cover){
 const q=inquiry136()
 function marks(points,old=false,scale=1,key){
  for(let i=1;i<points.length;i++){
   const [x,y]=points[i-1],[u,v]=points[i],angle=Math.atan2((v-y)*ivY,u-x)
   const steps=Math.ceil(Math.hypot(u-x,v-y)/27)
   for(let j=1;j<=steps;j++){
    const a=x+(u-x)*j/steps,b=y+(v-y)*j/steps
    if(!visible(a,b*ivY,15)||!safeIV(a,b))continue
    c.save();c.translate(a,b*ivY-rise136(a,b)+(j%2?3:-3));c.scale(scale,scale)
    pawIV(0,0,angle+Math.PI/2,old?.39:.69,key)
    c.restore()
   }
  }
 }
 if(!q.decisions.fork&&visible(1044,1598*ivY)){
  marks([[1014,1593],[1076,1625]])
  marks([[1020,1587],[1082,1545]],true,1.42)
 }
 for(const run of runs136){
  const [,,id,path,target]=run
  if(!runOpen136(run))continue
  marks(path,id==='dust'||id==='shells',id==='dust'?1.42:id==='shells'?.72:1,id==='shells'?'squirrel192':undefined)
  if(!extras136[target])continue
  const [x,y]=path[path.length-1],v=y*ivY-rise136(x,y)
  if(!visible(x,v))continue
  cover.push([x,v-4])
  if(id==='grass'){
   for(let j=-2;j<=2;j++)sprite('garden4',x+j*7,v+4,18,1,1.05)
   sprite('leaves192',x,v,18)
  }else if(id==='reeds'){
   sprite('introFern',x+18,v+1,36)
   for(let j=0;j<2;j++)pawIV(x+j*15,v-6*j,.6,1,'duck192')
  }else if(id==='shells'){
   sprite('leaves192',x,v+5,23)
   oval(x,v,5,4,'#613a1c');oval(x,v-2,4,2,'#dab979')
  }else{pawIV(x,v,1.45);foodIV(x+17,v+1)}
 }
 // A failed lead shows the return trail only while still near its end.
 if(iv.seen.shells&&nearIV(2652,1415,270))marks([[2652,1415],[2670,1340],[2755,1275],[2930,1270]])
 if(iv.seen.stale&&q.decisions.fork==='chase'&&nearIV(1100,1410,245))marks([[1100,1410],[1044,1598],[1160,1710]])
 if(q.events.mooseTrail&&!iv.seen.snack&&iv.x>3020)marks([[3344,772],[3350,900],[3460,1010],[3570,1120]])
 if(iv.seen.grass&&iv.x<1930)marks([[1362,1591],[1410,1556],[1600,1516],[1700,1480],[1830,1150]])
 if(iv.seen.reeds&&!iv.seen.frog)marks([[2090,728],[2110,815],[2094,900]])
 if(iv.seen.briar||iv.seen.bark)marks([[4726,1517],[4770,1530],[4878,1420],[4960,1330]])
 const x=bush136[1]-27,v=bush136[2]*ivY-8
 if(!visible(x,v,105))return
 cover.push([x,v-17])
 layers.push({y:v,paint(){
  const z=actIV?.squirrel?actIV.z:0
  const sway=reduce||q.decisions.rustle&&!z?0:S(t*22)*Math.max(0,S(t*3))*.055
  c.save()
  if(abs(iv.x-x)<39&&iv.y*ivY<v&&iv.y*ivY>v-46)c.globalAlpha=.48
  shadow(x,v,32);sprite('hazel18b',x,v,47,1,sway);c.restore()
  if(z){
   const f=clamp(z/1.26,0,1)
   c.save();c.globalAlpha=clamp((1.53-z)*5,0,1)
   sprite('crew2_'+Math.min(4,Math.floor(f*5)),x+93*f,v-12-52*S(f*Math.PI),35)
   c.restore()
  }
 }})
}

// Optional woodland encounters. Ground coordinates use the same projection,
// depth sort and occlusion guard as evidence. No additional walk surfaces.
const spots136g=[
 ['sweetleaf',748,1513,'Собрать землянику'],
 ['tusks',1456,965,'Окликнуть Кабана'],
 ['flock',1612,1810,''],
 ['hive',1956,1284,'Заглянуть в пень'],
 ['inkberry',2862,348,'Диковинные ягоды'],
 ['antlers',3344,772,'Поздороваться с Лосем'],
 ['meadow',4332,638,'Передохнуть на поляне']
]
const offers136g={
 inkberry:['Уж больно блестят. Как быть?',[['taste','Отведать','garden7'],['sniff','Понюхать','garden5'],['leave','Оставить','introFern']]],
 hive:['В дупле гудит. Что там?',[['tap','Постучать','twig192'],['listen','Прислушаться','crew6_0'],['leave','Обойти','introFern']]],
 tusks:['Кабан пятачком поддел корягу…',[['dig','Помочь рыть','garden14'],['yield','Уступить путь','crew1_3'],['wait','Затаиться','hazel18b']]]
}
const hive136g=spots136g.find(a=>a[0]==='hive'),flock136g=spots136g.find(a=>a[0]==='flock')
// The inquiry clock advances off camera. No per-animal timers or save migration.
function graze193(k,x,y,time){
 const elk=k==='antlers',stride=elk?4.6:3.1,pause=elk?3.5:2.6
 const half=stride+pause,phase=(time+(elk?1.5:3.4))%(2*half)
 const d=phase<half?1:-1,z=phase%half,rest=z>=stride
 const u=d*(2*ease85(Math.min(1,z/stride))-1)
 const frame=rest?[2,1,0,1,2,3,2,1][Math.min(7,Math.floor((z-stride)*8/pause))]:0
 return {x:x+u*(elk?24:48),y:y+u*(elk?64:32)+10*S(u*Math.PI),d,rest,frame,
  step:Math.floor((u+1)*(elk?5:6))}
}
function spot136g(){
 const e=inquiry136().events
 return spots136g.find(([k,x,y,name])=>{
  if(!name||e[k])return false
  if(k!=='tusks'&&k!=='antlers')return nearIV(x,y,62)
  const p=graze193(k,x,y,iv.time)
  return nearIV(p.x,p.y,62)
 })
}
function menu136g(){
 const menu=puzzleIV,[title,opts]=offers136g[menu.a[0]]
 box(35,68,570,241);label(title,320,105,16,gold)
 opts.forEach(([choice,name,key],i)=>{
  const x=148+172*i
  card134(name,x,122,165,252,()=>{
   if(puzzleIV!==menu)return
   puzzleIV=null;focusIndex=0;buttons=[];clearInput86()
   play136g(menu.a,choice,menu.arrival)
  },13)
  sprite(key,x,194,53)
 })
 label(touch?'Коснись варианта':'Стрелки   •   F — выбрать',320,278,14,white)
}
function play136g(a,choice='inspect',arrival=iv.time){
 const [k,x]=a,q=inquiry136(),e=q.events
 if(e[k])return
 if(k==='antlers'||k==='tusks'||k==='meadow'){
  iv.dir=x<iv.x?-1:1
  const p=graze193(k,x,a[2],arrival)
  if(k!=='meadow')iv.dir=p.x<iv.x?-1:1
  actIV={a,z:0,woodland:true,choice,origin:p}
  return
 }
 e[k]=choice;q.visited[k]=true
 if(offers136g[k])q.decisions[k]=choice
 iv.dir=x<iv.x?-1:1
 if(k==='sweetleaf'){
  if(db.camp&&db.camp.hp<maxHP()){
   e.picked=iv.time
   db.camp.hp=Math.min(maxHP(),db.camp.hp+1)
   notify('Земляника  •  Здоровье +1')
  }else if(!db.foundCaps.includes('grove/berries')){
   collectExtra('grove/berries',iv);notify('Под листвой нашёлся мухомор!  +1')
  }else notify('Сладка ягодка!')
  sfx(492,.19,850)
 }else if(k==='inkberry'){
  if(choice==='taste'){
   e.hiccup=iv.time+4
   notify('Ой, братцы… ик! Пошла ягода в пляс!')
   sfx(167,.15,395)
  }else if(choice==='sniff')say([['МЕДВЕДЬ','Ух, щиплет нос! Я этим носом ещё сыр искать буду.']],()=>{})
 }else if(k==='hive'){
  if(choice==='tap'){
   e.swarm=iv.time+5
   noise(1.7,.24,.046);notify('Осы! Скорей от пня!')
  }else if(choice==='listen')say([['ФЕОФАН','Экий хор! А подпевать я им, пожалуй, не стану.']],()=>{})
 }
 save()
}
function scene136g(dt){
 const a=actIV,[k]=a.a,old=a.z,z=a.z+=dt
 if(k==='tusks'&&old<.55&&z>=.55){noise(1.5,.29,.05);sfx(123,.19,72)}
 if(k==='antlers'&&old<.65&&z>=.65)sfx(147,.25,82)
 if(z<(k==='meadow'?1.65:2.55))return
 actIV=null
 const q=inquiry136(),e=q.events
 e[k]=a.choice;q.visited[k]=true
 if(k==='tusks')q.decisions[k]=a.choice
 if(k==='meadow'){
  save()
  if(!db.foundCaps.includes('grove/glade')){
   collectExtra('grove/glade',iv);notify('Мухомор под папоротником  +1')
  }
  return
 }
 if(k==='antlers'){
  e.mooseTrail=!!iv.seen.deer&&!iv.seen.snack
  save()
  say([['ЛОСЬ',e.mooseTrail?'Мои копытца узнали? Рыжая внизу прошмыгнула. Вон, под елью, обронила что-то.':'Тише, братцы! У меня на рогах синица дремлет.']],()=>{})
 }else{
  save()
  if(a.choice==='dig'&&!db.foundCaps.includes('grove/snag')){
   collectExtra('grove/snag',iv);notify('Мухомор из-под коряги  +1')
  }
  if(a.choice==='wait')return
  say([['КАБАН',a.choice==='dig'?'Вот это подмога! Гриб тебе, корешок мне.':iv.seen.berries?'Да мои то борозды! Я тут огород завожу.':'Поберегись! Пятачок уж взял разгон!']],()=>{})
 }
}
function tick136g(){
 const e=inquiry136().events,now=iv.time
 if(!e.flock&&nearIV(flock136g[1],flock136g[2],94)){
  e.flock=true;e.flight=now;noise(1.8,.24,.021);save()
 }
 if(e.denSwarm>now){
  if(!nearIV(5190,1185,117)){
   e.denSwarm=now;notify('Феофан: Уф! Вот тебе и мёд без спросу!')
  }else if(!e.denStung&&e.denSwarm-now<2.1){
   e.denStung=true
   if(db.camp?.hp>1)db.camp.hp--
   sting136d(e,now,'Феофан: Ай! Одну в лапте унёс!')
   save()
  }
 }
 if(e.swarm>now){
  if(!nearIV(hive136g[1],hive136g[2],139)){e.swarm=now;return}
  if(!e.stung&&e.swarm-now<2.6){
   e.stung=true;sting136d(e,now,'Ай! Прямо в лапоть!')
  }
 }
}
function wildCast136g(layers,visible,cover){
 const q=inquiry136(),e=q.events,now=iv.time
 for(const [k,x,y] of spots136g){
  const v=R(y*ivY),a=actIV?.woodland&&actIV.a[0]===k?actIV:null,z=a?.z||0
  if(!visible(x,v,240))continue
  if(!e[k]||a)cover.push([x,v-18])
  if(k==='tusks'||k==='antlers'){
   if(e[k]&&!a)continue
   const elk=k==='antlers',dig=a?.choice==='dig',wait=a?.choice==='wait'
   const f=clamp((z-(elk?1.12:dig?1.22:wait?.85:.22))/(elk?1.43:dig?1.33:wait?1.7:2.33),0,1)
   const p=a?.origin||graze193(k,x,y,puzzleIV?.a[0]===k?puzzleIV.arrival??now:now)
   const d=f||dig?(wait?-1:1):p.d,u=p.x+d*f*(elk?116:163),b=R(p.y*ivY)+f*(elk?62:78)
   const browse=!a&&p.rest
   cover.push([u,b-32])
   layers.push({y:b,paint(){
    c.save();c.globalAlpha=clamp((1-f)*4,0,1)
    shadow(u,b,elk?40:32)
    if(elk){
     if(browse)sprite('browse'+p.frame,u,b,105,d)
     else sprite('seat'+(12+(f?Math.floor(f*10)%4:a?0:p.step%4)),u,b,105,d)
     if(!iv.seen.deer||iv.seen.snack)sprite('festival'+(28+Math.floor(z*10)%4),u+27*d+f*18,b-88-f*105+(browse?[0,5,7,23][p.frame]:0),19)
    }else{
     if(browse||dig&&!f)sprite('rooting'+(browse?p.frame:Math.floor(z*7)%4),u,b,82,d)
     else sprite('crew1_'+(f?Math.floor(f*17)%5:a?0:p.step%5),u,b,61,d)
     if(dig||f||browse&&p.frame>=2)for(let i=0;i<6;i++){
      const p=((a?z:now)*1.6+i/6)%1
      sprite('leafFall'+i,u+d*(27-p*65),b-32*S(p*Math.PI),9,1,p*6)
     }
    }
    c.restore()
   }})
   if(elk)layers.push({y:v-47,paint(){
    sprite('hazel18b',x-72,v-46,74,-1)
   }})
   if(!elk)layers.push({y:v+6,paint(){
    sprite('garden14',x+39,v+6,42,1,z>.55&&dig?.39:0)
    if(dig&&z>.55)prop(0,p.x+59,R(p.y*ivY)-21*abs(S(Math.min(1,z-.55)*Math.PI)),21)
   }})
   continue
  }
  layers.push({y:v,paint(){
   c.save()
   if(abs(iv.x-x)<35&&iv.y*ivY<v&&iv.y*ivY>v-44)c.globalAlpha=.52
   shadow(x,v,24)
   if(k==='sweetleaf'||k==='inkberry'){
    const picked=k==='sweetleaf'?e[k]:e[k]==='taste'
    sprite(picked?'garden5':k==='sweetleaf'?'garden6':'garden7',x,v+6,48)
    if(k==='sweetleaf'&&now-e.picked<1)heart(x,v-40-18*(now-e.picked),true,.8)
   }else if(k==='hive'){
    sprite('garden13',x,v+8,57)
    oval(x-2,v-34,10,4,'#352219')
    if(!e[k]||e[k]==='listen')sprite('crew6_'+(Math.floor(t*13)%2),x+13*S(t*4),v-42+4*S(t*6),14)
   }else{
    sprite('introFern',x,v,41)
    if(k==='meadow'){
     sprite('garden13',x-24,v+5,38)
     if(a)prop(0,x+12,v-15*clamp(z-.48,0,1),22)
    }
   }
   c.restore()
  }})
  if(k==='flock'&&e.flock)for(let j=0;j<3;j++)pawIV(x-26+j*11,v+8-j*4,.6,.81,'bird192',11)
  if(k==='flock'&&(!e.flock||now-e.flight<1.7))layers.push({y:v+1,paint(){
   for(let j=0;j<4;j++){
    const f=clamp(((now-(e.flight??now))-.1*j)/1.4,0,1)
    c.save();c.globalAlpha=Math.min(1,(1-f)*5)
    sprite('festival'+(28+(f?Math.floor(f*18+j)%4:2)),x+(j-1.5)*(16+135*f),v-12-165*f-6*S(j*8+f*16),19+j,j<2?-1:1)
    c.restore()
   }
  }})
 }
}
// The choice becomes permanent at the reveal. Until then only the actors
// move, leaving the traversable trail, party history and player position intact.
const actions136d=['push','call','scout']
function start136d(a,i){
 const route=actions136d[i]
 if(!route||iv.seen.root)return
 puzzleIV=null;buttons=[];focusIndex=0;clearInput86();iv.go=false
 actIV={a,route,z:0,end:[4.95,4.35,5.75][i],camera:camIV.slice()}
}
function tick136d(dt){
 const m=actIV,prev=m.z,z=m.z+=dt,beat=n=>prev<n&&z>=n
 const pan=ease85(z/.93)*ease85((m.end-z)/.95)
 camIV[0]=m.camera[0]+(5158-m.camera[0])*pan
 camIV[1]=m.camera[1]+(782-m.camera[1])*pan
 if(m.route==='push'){
  if(beat(1.34)||beat(1.78)){noise(.52,.28,.036);sfx(127,.19,65)}
  if(beat(2.15)){noise(1.7,.24,.046);sfx(410,.58,205,'sawtooth',.012)}
  if(beat(2.55)){sfx(107,.33,394);notify('Медведь: Да я ж только постучал!')}
  if(beat(3.82))notify('Никодим: Косолапый, беги зигзагом!')
  if(beat(3.1)||beat(3.7)||beat(4.4))sfx(241,.44,346,'sawtooth',.009)
 }else if(m.route==='call'){
  if(beat(1.38)){
   notify('Феофан: Ау-у-у!')
   sfx(215,.35,359,'sine',.04);sfx(359,.56,211,'sine',.033,.32)
   sfx(316,.45,186,'sine',.012,.89)
  }
  if(beat(1.69)){wings10(false);sfx(1080,.19,1860,'sine',.021)}
  if(beat(2.58)){noise(.92,.26,.04);sfx(461,.14,265)}
 }else{
  if(beat(1.27)||beat(1.68)||beat(3.42)||beat(3.86))noise(1.52,.1,.029)
  if(beat(2.67)){sfx(1134,.2,916);sfx(1642,.16,1273,'sine',.012,.1)}
  if(beat(4.26))noise(.73,.38,.04)
 }
 if(z<m.end)return
 const q=inquiry136(),e=q.events
 q.decisions.root=m.route;iv.seen.root=true;adviceIV=iv.time
 actIV=null;clearInput86()
 if(m.route==='push'){
  e.denSwarm=iv.time+4.4
  notify('Осы! Отбеги от ствола!');ttl=2.2
 }else if(m.route==='call')e.alerted=true
 save()
 if(m.route==='scout'){
  say([['ЗАЯЦ','За папоротником кольцо! Я с той стороны засов отодвинул.'],['ФЕОФАН','Ай да Косой! Веди, отмычка ушастая!']],()=>go('den'))
 }else if(m.route==='call'){
  say([['ЛИСА','Тише вы! Всю чащу на уши поставили!'],['НИКОДИМ','Ага, за дверцей! Слышишь, засовом гремит?']],()=>{})
 }
}
function actor136d(i,p,m){
 const {z,route,end}=m,push=route==='push',call=route==='call'
 const u=ease85((z-.06*i)/1.07)*ease85((end-z)/.87)
 const targets=[[5143,841],[5041,812],[5079,865],[5204,832]]
 let [tx,ty]=targets[i],d=1,lift=0,steps=0,inside=false
 if(push&&i===1){
  const effort=ease85((z-1.08)/.31)*(1-ease85((z-2.21)/.2))
  const run=ease85((z-2.36)/1.07)
  tx+=18*effort+effort*3*S(z*17)-149*run
  ty-=19*effort-58*run
  if(z>2.25)d=-1
  lift=15*Math.max(0,1-((z-2.4)/.2)**2)
  steps=z>2.37&&z<3.51?1:0
 }else if(call&&!i){
  const v=ease85((z-.65)/.71)*ease85((3.57-z)/.65)
  tx+=72*v;ty-=40*v
  steps=v>0&&v<1
 }else if(!push&&!call&&i===3){
  const v=ease85((z-1.12)/.98),back=ease85((z-3.13)/1.12)
  tx+=30*v-7*back;ty-=70*v-47*back
  inside=z>=2.1&&z<3.13
  if(z>=3.13)d=-1
  steps=(v>0&&v<1)||(back>0&&back<1)
  lift=11*abs(S(Math.PI*2*(v+back)))
 }else if(push&&z>2.37){
  d=-1;lift=(i===3?19:7)*Math.max(0,1-((z-2.66)/.29)**2)
 }else if(call&&z>1.75&&i===3)lift=17*Math.max(0,1-((z-1.98)/.25)**2)
 const x=p[0]+(tx-p[0])*u,y=p[1]*ivY+(ty-p[1]*ivY)*u
 const moving=steps||u<1
 if(u<1)d=(tx-p[0])*(z<2?1:-1)<0?-1:1
 return {y:Math.max(798,y),paint(){
  if(inside)return
  const f=Math.floor(z*11),burrow=i===3&&!push&&!call&&z>1.12&&z<4.25
  c.save()
  if(burrow){
   // The upper root masks the scout as he ducks through the opening.
   const depth=ease85((781-y)/18)
   c.beginPath();c.rect(x-35,724+depth*42,70,160);c.clip()
  }else shadow(x,y,[17,23,14,9][i])
  const foot=y-lift
  if(!i){
   if(moving)run(x,foot,f%8,d,70)
   else talk93(x,foot,64,d,call&&z>=1.38&&z<2.35?4:push&&z>2.5?6:0)
  }else if(i===1){
   if(moving)free94(x,foot,68,d,z*11,0,!!steps)
   else if(push&&z>=1.08&&z<2.26)bearIV(z<2.16?6:3,x,foot,78,d)
   else bearIV(push||call&&z>1.7?3:2,x,foot,74,d)
  }else if(i===2){
   if(moving)nikWalk92(x,foot,55,z*110,d,0)
   else walkFrame92(push&&z>2.45?'depth1':'depth5',x,foot,55,406,d)
  }else pose('hop',moving?f%4:0,x,foot-(moving&&!steps?abs(S(z*8))*7:0),39,d)
  c.restore()
 }}
}
function entrance136d(layers,cover){
 const m=actIV?.route?actIV:null,z=m?.z||0,push=m?.route==='push',call=m?.route==='call'
 const open=iv.seen.root?1:m?ease85((z-(push?2.16:call?2.46:4.08))/.73):0
 const shove=push?ease85((z-1.29)/.95):+(iv.inquiry?.decisions?.root==='push')
 cover.push([5232,754],[5135,763],[5180,703],[5220,650])
 layers.push({y:786,paint(){
  shadow(5220,787,79);wildIV(0,5220,798,215)
  if(open){
   c.save();c.beginPath();c.ellipse(5232,757,25,24,0,0,7);c.clip()
   wildIV(3,5232,786,72)
   if(call&&z>2.57&&z<3.44){
    const peek=ease85((z-2.57)/.25)*ease85((3.44-z)/.27)
    pose('vixen',3,5259-24*peek,777,54,-1)
   }
   c.restore()
  }
  if(!iv.seen.root&&(!call||z<2.6)){
   const f=call?ease85((z-1.67)/.93):0
   sprite('festival'+(f?28+Math.floor(z*18)%4:30),5191-238*f,661-120*f+8*S(f*9),26,-1)
  }
 }})
 layers.push({y:795,paint(){
  const shake=shove>0&&z<2.25?2*S(33*z):0
  shadow(5142,789,59);wildIV(1,5144+shove*6,795+shake,91)
  wildIV(2,5198-open*21,797,57);wildIV(2,5263+open*23,794,62,-1)
 }})
}

function sting136d(e,now,line){
 e.sting=now+1.6;sfx(382,.16,110);notify(line)
}
function buzz136g(){
 const e=inquiry136().events,m=actIV
 if(m?.route==='push'&&m.z>=2.15){
  const u=ease85((m.z-2.15)/.55),run=ease85((m.z-2.56)/1.12)
  const turn=ease85((m.z-3.77)/1.18)
  const x=5107-u*52-148*run,y=792+84*run
  return swarm136d(x+(iv.x-x)*turn,y+(iv.y*ivY-y)*turn,1)
 }
 if(e.denSwarm>iv.time)return swarm136d(iv.x,iv.y*ivY,e.denSwarm-iv.time)
 const left=e.swarm-iv.time
 if(!(left>0))return
 const [,x,y]=hive136g
 swarm136d(x,y*ivY,left,true)
}
function swarm136d(x,y,left,chase=false){
 for(let j=0;j<5;j++){
  const p=chase?clamp((5-left-j*.13)*.75,0,1):0,u=x+(iv.x-x)*p,v=y+(iv.y*ivY-y)*p
  c.save();c.globalAlpha=Math.min(1,left*3)
  const frame=Math.floor(t*14+j)%2
  sprite((chase?'crew6_':'denWasp')+frame,u+28*S(t*6+j*4),v-33+17*S(t*8+j),chase?14:21,chase?(j%2?-1:1):Math.sign(Math.cos(t*6+j*4))||1)
  c.restore()
 }
}

function phase136(){
 const s=iv.seen
 if(s.root)return 'door'
 if(!s.frog)return 'ford'
 if(!confirmedIV())return 'proof'
 return s.last?'roots':'moss'
}
function findIV(){
 if(inquiry136().events.denSwarm>iv.time||flight136?.ford||choices136()[0]?.route.id==='ford')return null
 if(hidden15()&&nearIV(sleeve15[1],sleeve15[2],49))return sleeve15
 if(!iv.seen.rider&&nearIV(390,840,107))return ['rider',390,840,'Раздвинуть ветви']
 if(!db.concertLights&&nearIV(4620,480,88))return ['sweet',4620,480,'Цветочная тропка']
 if(!iv.seen.yeti194){
  const step=oddTracks192[1][2].find(([x,y])=>nearIV(x,y,58))
  if(step)return ['yeti194',step[0],step[1],'Осмотреть следы']
 }
 const lead=lead136()
 if(lead)return lead
 return cluesIV.find(([k,x,y])=>(!iv.seen[k]||k==='root')&&(k==='root'||!inquiry136().decisions[k])&&nearIV(x,y,k==='root'?100:k==='ford'?46:71))||spot136g()}
function noteIV(){
 const s=iv.seen,q=inquiry136(),phase=phase136()
 if(inquiry136().events.denSwarm>iv.time)return 'Отбеги от ствола!'
 if(phase==='door')return 'Потяни за кольцо на дверце.'
 if(phase==='roots')return 'Поищи тёмный лаз под корнями у завала.'
 if(phase==='proof'){
  if(q.decisions.briar==='log')return 'Осмотри кору на поваленном стволе у бурелома.'
  if(iv.x>3350)return 'У южной тропы за ручьём поищи отпечатки лап.'
  return 'Сравни отпечатки на песке за бродом.'
 }
 if(phase==='moss')return 'На востоке ищи бурелом. Примятый мох выдаст лису.'
 if(!s.camp&&iv.x<800)return 'Начни у телеги. Под листьями остались крошки.'
 if(q.decisions.fork==='chase'&&iv.y<1510&&iv.x<1350)return 'Вернись к развилке. Свежий след уходит вправо и вниз.'
 if(!q.decisions.fork&&iv.x<1150)return 'Сравни отпечатки у развилки за старой стоянкой.'
 return 'У ручья ищи камни. Лягушки любят мелководье.'
}
function investigateIV(){
 let a=findIV();if(!a)return
 if(a[0]==='rider'){iv.go=false;go('rider');return}
 if(a[0]==='sweet')return startSweet()
 if(a[0]==='yeti194'){
  iv.go=false;iv.dir=a[1]<iv.x?-1:1;iv.seen.yeti194=true
  say([['ФЕОФАН','Эвон какие великаны по здешним окрестностям бродят!']],()=>save())
  return
 }
 if(a[0]==='root'){
 const phase=phase136()
 if(phase==='door')return go('den')
 if(phase!=='roots'){notify(noteIV());return}}
 clearInput86();iv.go=false
 if(spots136g.includes(a)){
  if(offers136g[a[0]]){puzzleIV={a,woodland:true,arrival:iv.time};buttons=[];focusIndex=0}
  else play136g(a)
  return
 }
 if(cases136[a[0]]){
  puzzleIV={a,decision:true};buttons=[];focusIndex=0;return
 }
 if(a[0]!=='ford'&&checkIV(a))return
 traceIV(a)}
function traceIV(a){iv.dir=a[1]<iv.x?-1:1
 actIV={a,z:0,who:a[0]=='root'?3:1};noise(1.6,.24,.033)}
function finishClueIV(){
 if(actIV.a===sleeve15){
  actIV=null
  if(hidden15()){
   db.adventure.taken.push('yardDisc')
   if(db.meta.discs.includes(yardDisc15[0])){save();return}
   db.meta.discs.push(yardDisc15[0]);save();tune([659,988,1319],.084)
   notify('Новая пластинка «На дворе»')
  }
  return
 }
 let [k,x,y,name,msg]=actIV.a
 iv.seen[k]=true;actIV=null;adviceIV=iv.time
 const q=inquiry136()
 if(extras136[k])q.visited[k]=true
 save()
 let speaker=['fur','hoof','root','rush','burrow'].includes(k)?'ЗАЯЦ':['bank','meal','briar','deer'].includes(k)?'НИКОДИМ':'МЕДВЕДЬ'
 if(extras136[k])speaker=extras136[k][1]
 if(k==='berries'&&q.events.tusks)msg='Знакомая работа! Опять наш огородник пятачком прошёлся.'
 if(k==='deer'&&q.events.antlers)msg='Вон какой шаг у Сохатого! Мне б такие ноги.'
 if(k==='stale'&&q.decisions.fork==='chase')msg='Апчхи! Пыль одна. Назад к развилке, там лапки помельче.'
 say([[speaker,msg]],()=>{})}
function searchTick(dt){
 iv.time+=dt;popIV-=dt;if(puzzleIV)return
 if(actIV?.route)return tick136d(dt)
 if(actIV?.woodland)return scene136g(dt)
 if(actIV?.squirrel){
  actIV.z+=dt
  if(actIV.z>1.55){
   actIV=null
   const [,,who,line]=cases136.rustle[1][0]
   say([[who,line]],()=>{})
  }
  return
 }
 if(actIV?.find134)return tick134(dt)
 if(actIV){
 let z=actIV.z+=dt
 if(z>=.78&&z-dt<.78){noise(.95,.12,.034);sfx(172,.15,261)}
 if(z>=1.13&&z-dt<1.13)noise(.85,.15,.035)
 if(z>=1.52&&z-dt<1.52&&actIV.a[5]=='old'){noise(2,.27,.055);sfx(277,.24,72)}
 if(z>2.45)finishClueIV()
 return}
 if(flight136?.ford)return fordTick194(flight136,dt)
 walkIV(dt)
 if(flight136)return
 notice136()
 tick136g()
 gather94()
 if(begin134())return
 if(Math.floor(iv.time/3)!=Math.floor((iv.time-dt)/3))save()
 if(!iv.seen.frog&&nearIV(...frog192,89)){iv.seen.frog=true;popIV=1.86;frogCue18=true;save()}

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
const spoor192={berries:'boar192',hoof:'horse192',deer:'moose192',mud:'duck192',burrow:'squirrel192'}
function pawIV(x,y,angle,alpha=1,key='fox192',h=16){
 c.save();c.globalAlpha*=alpha;c.translate(R(x),R(y));c.rotate(angle)
 c.drawImage(A[key],-h/2,-h/2,h,h)
 c.restore()}
function clueIV(a){
 let [k,x,y,,,kind]=a;y=R(y*ivY)
 let z=actIV?.a===a?actIV.z:0
 if(k==='root')return
 c.save();if(iv.seen[k])c.globalAlpha=.46
 if(kind==='fur'){
  sprite('fur192',x,y+3,32)
 }else if(kind==='meat'||kind==='cheese')foodIV(x,y,kind==='meat')
 else for(let j=-1;j<2;j++)pawIV(x+j*18,y+j*4+(j%2)*4,k==='stale'?-.25:1.9,kind==='old'?.53-j*.21:1,spoor192[k])
 if(k==='berries'){
  sprite('leaves192',x-11,y+11,26)
  pawIV(x+34,y+10,1.9,.86,'boar192')
 }
 if(k==='deer'){
  c.save();c.translate(x+33,y+10);c.scale(1.55,1.55);pawIV(0,0,2.4,.85,'moose192');c.restore()
 }
 if(k==='berries'||k==='last')for(let j=-1;j<=1;j++)sprite('garden4',x+j*12,y+5,18,1,.95)
 if(k==='rush'||k==='briar')sprite('twig192',x-19,y+6,27)
 if(kind==='leaves'){
 let open=iv.seen[k]?1:ease85(z/.78)
 if(k==='camp')foodIV(x+32,y+4)
 else if(k!=='rush')sprite('twig192',x-22,y+6,22)
 for(let d of [-1,1])sprite('leaves192',x+d*(9+25*open),y+9-7*open,30,d,d*.38*open)
 }
 c.restore()}
function walkerIV(i,p){
 if(actIV?.route)return actor136d(i,p,actIV)
 let [x,y,d]=p,fr=Math.floor(iv.dist/11),moving=flight136?.ford?!p[5]:iv.go,z=actIV?.z||0
 if(i===actIV?.who){
 let a=actIV.a,v=ease85(z/.78)*(1-ease85((z-1.72)/.73))
 let tx=a[1]+(i===3?46:37)*iv.dir
 x+=(tx-x)*v;y+=(a[2]+(i===3?-38:10)-y)*v
 if(i===1)y-=43*S(Math.PI*v)
 d=i===3?iv.dir:-iv.dir;moving=v<.98;fr=Math.floor(z*12)
 if(z>1.56&&z<1.82)d=a[6]}
 y*=ivY
 return {y:i===3&&actIV?.who===3&&z>.76&&z<1.78?760:y,paint(){
 let lift=actIV?.who===i?0:p[4]||0
 let sw=[18,22,17,11][i]
 if(!lift)oval(x,y+1,sw+3,5,'#182c2529')
 oval(x,y-Math.min(lift,26),sw,4,'#1c1b2f6b')
 y-=lift
 if(flight136?.ford){
  if(!i&&p[6])return run(x,y,p[6]<.5?4:7,d,70)
  if(i===3)return pose('hop',p[6]?2:0,x,y,39,d)
  if(i===1&&moving)return free94(x,y,68,d,iv.time*2,0,false)
  if(i===2&&moving)return nikWalk92(x,y,55,iv.time*105,d,0)
 }
 if(!i&&flight136&&!flight136.ford&&!flight136.approach)return run(x,y,flight136.age<485/1070?4:7,d,70)
 if(!i&&inquiry136().events.hiccup>iv.time){
  const bounce=Math.max(0,S(iv.time*8))
  y-=R(7*bounce)
  if(bounce>.72)return tile(4,x,y,68,d)
 }
 if(actIV?.find134){
  if(!i)return hero134(x,y,d)
  const ac=actIV.find134==='acorn',n=actIV.beat,look=ac&&n===3&&actIV.elapsed>.6
  const side=(look?partyIV()[i===1?2:1][0]:iv.x)<x?-1:1
  if(i===1)return bearIV(look?2:ac&&n===0||!ac&&n===2?1:0,x,y,74,side)
  if(i===2)return walkFrame92(look||ac&&n===0?'depth5':'depth1',x,y,55,406,side)
 }
 if(!i&&actIV?.woodland&&actIV.choice==='dig'&&z<1.22)return tile(z% .54<.27?4:6,x,y,68,d)
 if(!i){if(actIV&&!actIV.woodland&&z<.86)tile(z<.22?4:6,x,y,68,d)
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
 // Touch devices compose native tiles directly. Shared rounded edges avoid
 // fractional seams, and no opaque full-screen intermediary can go black.
 if(sx<=1||sx*sy>20||navigator.maxTouchPoints>0){
 if(prepare)return
 for(let x=tx;x<=Math.floor((X+639)/320);x++)for(let y=ty;y<=Math.floor((Y+359)/320);y++){
  const left=X+R((x*320-X)*sx)/sx,top=Y+R((y*320-Y)*sy)/sy
  const right=X+R(((x+1)*320-X)*sx)/sx,bottom=Y+R(((y+1)*320-Y)*sy)/sy
  c.drawImage(terrainIV(x,y),left,top,right-left,bottom-top)
 }
 return}
 if(!cache||cache.sx!==sx||cache.sy!==sy||X<cache.x||X+640>cache.x+768||Y<cache.y||Y+360>cache.y+456){
 const x=X-64,y=Y-48,g=cache?.g||surface213()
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
// Both banks and the floor use the collision profiles above, sampled in
// world space. The tapered ends belong to the stream, not the tile.
function bed136(q,x,y){
 for(let j=0;j<320;j++){
  const v=(j+y)/ivY
  for(let i=0;i<4;i++){
   const bed=i===0?[riverIV(v),91]:i===3?brook136(v):ravine136(i,v)
   if(!bed)continue
   const [u,w]=bed
   if(abs(u-x-160)>w+185)continue
   const water=i===0||i===3,edge=Math.min(1,w/18),grain=S(v*1.7)+S(v*.34)
   const strip=(left,right,color)=>{
    q.fillStyle=color;q.fillRect(R(u+left)-x,j,R(u+right)-R(u+left),1)
   }
   const rim=(12+grain*3)*edge
   strip(-w-rim,w+rim,'#55622c')
   strip(-w-rim*.75,w+rim*.75,'#879241')
   strip(-w-rim*.51,w+rim*.51,'#805e37')
   if(water){
    strip(-w,w,'#a5cfb4')
    strip(-w+edge*(3+grain),w-edge*(4-grain),'#488f91')
    strip(-w*.8+grain*edge,w*.79+grain*edge,'#246f82')
    strip(-w*.52+grain*edge,w*.49+grain*edge,'#1b596e')
    if(i===3&&abs(v-1940)<20)strip(-w,w,grain>0?'#99b38b':'#86aaa0')
   }else{
    strip(-w,w,'#583b28')
    strip(-w*.86,w*.69,'#382e23')
    strip(-w*.63,w*.44,'#21281e')
    if(grain>.45)strip(w*.69,w*.93,'#97683b')
   }
  }
 }
}
function current136(X,Y){
 for(const main of [true,false]){
  if(abs(X+320-(main?2280:3800))>485)continue
  const top=Math.floor(Y/12)*12
  const flow=waterTile135b||(waterTile135b=makeFlow135b())
  c.save()
  for(let y=top;y<Y+364;y+=12){
   const v=(y+6)/ivY,bed=main?[riverIV(v),91]:brook136(v)
   if(!bed||bed[1]<12||!main&&(y<850*ivY||y+12>2160*ivY))continue
   const [u,w]=bed
   c.globalAlpha=.31
   c.drawImage(flow,0,((y*2-t*64)%768+768)%768,512,24,u-w*.91,y,w*1.82,12)
  }
  c.restore()
  for(let i=0;i<66;i++){
   const y=Y+((i*73-Y+t*(21+i%9))%392+392)%392-14,v=y/ivY
   const bed=main?[riverIV(v),91]:brook136(v)
   if(!bed||bed[1]<10)continue
   let f=S(191*i)*.84
   if(main)for(const [x,h] of leaps136[0].points.slice(1,3)){
    const k=1-abs(v-h)/55
    if(k>0)f+=Math.sign(f-(x-bed[0])/91)*.19*k
   }
   if(abs(f)<.94)rect(bed[0]+f*bed[1]-2,y,3+2*S(t+i),1,'#c7f5de93')
  }
 }
}
function crossings136(X,Y){
 current136(X,Y)
 const visible=(u,v)=>abs(u-X-320)<495&&abs(v*ivY-Y-180)<320
 for(let i=1;i<=2;i++){
  const [x,y]=leaps136[0].points[i],v=y*ivY
  if(!visible(x,y))continue
  oval(x,v,30,13,'#153f4e99')
  for(let side of [-1,1])for(let n=0;n<11;n++){
   const f=((t*1.22+n*.097)%1)
   rect(x+side*(21+6*S(f*3.14)+2*S(n*73)),v-13+27*f,3,1,'#c1f3dfb0')
  }
  crag132(3,x,v+9,60,i===1?25:32,i===1?1:-1)
  for(let j=0;j<8;j++)rect(x-19+j*5,v+5+2*S(j+t*4),4,1,'#dafaf1b0')
 }
 if(visible(...frog192)){
  const [x,y]=frog192,v=R(y*ivY)
  crag132(3,x,v+6,44,15)
  for(const d of [-1,1])for(let i=0;i<6;i++){
   const u=(t*1.14+i/6)%1
   rect(x+d*(15+6*S(u*Math.PI))-2,v-8+16*u,4,1,'#d7f9ef99')
  }
  animal(6,x,v-6,1,false)
 }
 if(visible(3810,1940)){
  for(let i=-3;i<=3;i++){
   const y=1940+9*S(i*4),x=brook136(y)[0]+i*10
   crag132(3,x,y*ivY+3,16+4*S(i),8,i%2?1:-1)
   rect(x-6,y*ivY+2+S(t*4+i),11,1,'#dafff4b8')
  }
 }
 for(const [id,x,y,w,h,slope,rise,kind] of spans136){
  if(!visible(x,y))continue
  c.save();c.translate(x,y*ivY);c.transform(1,slope,0,1,0,0)
  oval(0,5,w,h*ivY*.84,'#14231c70')
  if(kind==='log'){
   // The windfall atlas has a diagonal bole. Align the bole with the walk line.
   const ratio=w/335
   c.save();c.translate(0,-rise*.47);c.rotate(-.56)
   c.drawImage(A[id==='birch'?'trunks2':'trunks3'],-299*ratio,-239*ratio,599*ratio,478*ratio)
   c.restore()
  }else if(kind==='root'){
   crag132(3,0,10,w*1.75,43)
   sprite('garden14',-w*.39,18,85,-1,-.28)
   sprite('garden14',w*.38,19,89,1,.32)
   sprite('garden13',-w*.74,7,48)
  }else{
   crag132(3,0,15,w*2.15,61)
   crag132(3,-w*.16,3,w*1.56,44,-1)
  }
  for(const dir of [-1,1]){
   sprite('introFern',dir*w*.86,17,26,dir)
   sprite('garden12',dir*w*.95,12,20,-dir)
  }
  c.restore()
 }
 for(let i=1;i<=2;i++){
  const y=i===1?1818:1027,x=i===1?1396:2839
  if(!visible(x,y))continue
  for(let j=-7;j<=7;j++){
   const v=y+j*23,[u,w]=ravine136(i,v)
   for(const d of [-1,1]){
    const a=u+d*(w+6),b=v*ivY
    if(abs(v-y)<48)continue
    sprite(j%3?'introFern':'garden14',a,b+4,18+6*S(j*13+d),d)
   }
  }
 }
}
function debris136(layers,visible,cover){
 for(const [key,x,y,w,h] of blocks136){
  const v=y*ivY
  if(key.endsWith('193')){
   if(visible(x,v,w+26))layers.push({y:v,paint(){
    sprite(key,x,v+h*ivY,2*w*242/756,x>3000?-1:1)
   }})
   continue
  }
  if(!visible(x,v))continue
  layers.push({y:v,paint(){
   c.save()
   if(cover.some(([u,b])=>abs(u-x)<w+12&&b<v&&b>v-80))c.globalAlpha=.48
   shadow(x,v,w)
   if(key==='rock')sprite('garden12',x,v+h*.65,2*w)
   else if(key==='snag')sprite('garden13',x,v+h*.65,2*w)
   else wildIV(1,x,v+h*.65,1.52*w)
   sprite('introFern',x+w*.57,v+h*.62,23)
   c.restore()
  }})
 }
}
function renderIV(){
 let X=R(camIV[0])-320,Y=R(camIV[1])-192
 c.save();c.translate(-X,-Y)
 paintTerrainIV(X,Y)
 crossings136(X,Y)

 if(X<600&&Y<610&&Y+360>420)for(let j=-1;j<=1;j++)wildIV(2,384+j*54+2*S(t*3+j),565+11*j,94+j*13,j===1?-1:1)
 if(X>3590&&Y<355&&Y+360>85&&!db.concertLights)for(let j=0;j<10;j++){let x=4200+j*46,y=(j<3?401-j*14:355+19*(j-3))*ivY
 plant(8+j%3,x,y-22,31+j%3*13);candy(j%4,x+10,y+5+11*S(j*7),.68);if(j%3==0)flutter(x+14*S(t+j),y-37+6*S(t*2+j),t+j,.73)}
 paintLayers94(buildLayersIV(X,Y,crossingParty136()))
 buzz136g()
 air136(X,Y)
 c.restore()
 prepareShadeIV()
 c.save();c.resetTransform();c.drawImage(shadeIV,0,0);c.restore()
}
let shadeIV
function buildLayersIV(X,Y,actors,warm=false){
 const visible=(x,y,r=100)=>x>X-r&&x<X+640+r&&y>Y-60&&y<Y+360+r
 const layers=actors.map((p,i)=>warm?{y:p[1]*ivY}:walkerIV(i,p)),cover=actors.map(([x,y])=>[x,y*ivY-30])
 if(visible(frog192[0],frog192[1]*ivY))cover.push([frog192[0],frog192[1]*ivY-16])
 for(const [x,y,,,lift] of actors)if(lift)cover.push([x,y*ivY-lift-32])
 for(const {points} of leaps136)for(const [x,y] of points)if(visible(x,y*ivY))cover.push([x,y*ivY-5])
 for(const [,x,y,w] of spans136)if(visible(x,y*ivY,180))for(const d of [-.7,0,.7])cover.push([x+d*w,y*ivY-8])
 if(!warm){tracesIV(X,Y,cover);clueTrail136(layers,visible,cover);wildCast136g(layers,visible,cover);ground134(layers,visible);leaves15(layers,visible,cover)
  for(const [key,x,y] of finds134)if(visible(x,y*ivY)&&available134(key))cover.push([x,y*ivY-6])
 }
 for(let m of caps94)if(visible(m.x,m.y*ivY,36)&&!db.foundCaps.includes(m.id)){
 let x=m.x,y=R(m.y*ivY);cover.push([x,y-12])
 layers.push({y,paint(){shadow(x,y,13);prop(0,x,y,27)}})}
 if(visible(249,1102,200))layers.push({y:1102,paint:()=>supplyWagon(249,1102)})
 for(let a of cluesIV)if(visible(a[1],a[2]*ivY)){if(!warm)clueIV(a);cover.push([a[1],a[2]*ivY])}
 if(visible(5255,798,307))entrance136d(layers,cover)
 debris136(layers,visible,cover)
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
 shadeIV=surface213()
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
let frogCue18=false,frogBuffer18,frogLoad193
function prepareFrog193(){
 if(!ctx||frogLoad193||frogBuffer18||!db.fx)return
 frogLoad193=fetch(url('Frog_Bass')).then(r=>{
  if(!r.ok)throw Error('Frog Bass '+r.status)
  return r.arrayBuffer()
 }).then(data=>ctx.decodeAudioData(data)).then(buffer=>{frogBuffer18=buffer})
 .catch(e=>console.warn(e)).finally(()=>{frogLoad193=null})
}
function frogBass18(){
 if(!ctx||!db.fx||sleeping||paused)return
 if(!frogBuffer18){
  prepareFrog193()
  const owner=iv
  frogLoad193?.then(()=>{if(frogBuffer18&&owner===iv&&scene==='search'&&popIV>0)frogBass18()})
  return
 }
 const source=ctx.createBufferSource(),gain=ctx.createGain()
 gain.gain.value=.047*db.fx;source.buffer=frogBuffer18
 source.connect(gain);gain.connect(ctx.destination)
 source.onended=()=>{source.disconnect();gain.disconnect()}
 source.start()
}
function huntHud(){
 if(speech||paused)return
 box(8,7,191,33);label(iv.x<720&&iv.y<1150?'Мшистый овраг':iv.x<650?'Старая стоянка':iv.x<1930?'Развилка':iv.x<2570?'Звонкий ручей':iv.x<4250?'Глухая чаща':'Бурелом',103,24,15,gold)
 box(207,7,90,33);prop(0,227,35,23);label(levelCaps(iv),265,24,14,gold)
 button('II',607,25,46,39,pause)
 let a=findIV()
 if(popIV>0){
  c.save();c.translate(0,83-(touch?250:321));aside71(false,popIV);c.restore()
  if(frogCue18){frogCue18=false;frogBass18()}
 }
 else if(ttl>0)label(toast,320,67,13,white)
 if(puzzleIV){buttons=[];puzzleDrawIV();button('II',607,25,46,39,pause);return}
 if(actIV||flight136?.ford)return
 if(touch)drawStick()
 if(flight136)return
 const options=choices136()
 if(options.length){
  const dir=Math.sign(axis91()[0])||iv.dir
  if(options[0].route.id==='ford'){
   button((touch?'':'F   ·   ')+'Перейти ручей',touch?484:320,322,260,46,'use',true,15)
   return
  }
  for(const {sign} of options){
   const active=options.length===1||dir===sign
   const prefix=touch||!active?'':a?'Пробел  ':'F  '
   const text=sign===1?'Прыжок →':'← Прыжок'
   button(prefix+text,(touch?456:320)+(options.length===1?0:sign*82),a?265:320,156,43,()=>leap136(sign),active,14)
  }
 }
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
 let earned=rehearsal||db.complete4||db.meta.achievements.includes('IV')?0:8
 db.complete4=true;db.balance+=earned;iv.prize=earned
 if(!rehearsal&&ivTrack&&!db.meta.discs.includes(ivTrack))db.meta.discs.push(ivTrack)
 if(!rehearsal&&!db.meta.achievements.includes('IV'))db.meta.achievements.push('IV')
 db.caseStats={time:iv.time,count:Object.keys(iv.seen).length,rider:!!iv.seen.rider}
 db.stage=5;db.caseIV=null;go('ivEnd');save();tune([392,494,587,784])}
function storyTickIV(dt){
 function beat(z){return age>=z&&age-dt<z}
 if(scene==='rider')return riderTick94(dt)
 if(scene==='den'){
 if(beat(.35)&&iv?.inquiry?.events?.alerted)sfx(184,.22,86)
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
 for(let i=0;i<17;i++){
  const x=i*43-18,y=202+23*S(i*11),h=131+49*S(i*15)
  if(scene==='reckoning')sprite(i%3?'north1':'oak192',x,y,h,i%2?1:-1)
  else plant(i%3?2:0,x,y,h)
 }
 c.drawImage(terrainIV(1,3),0,189);c.drawImage(terrainIV(2,3),320,189)
 for(let i=0;i<20;i++)if(scene!=='reckoning'||i<10||i>16)plant([4,7,10,5][i%4],i*35,208+6*S(i),34+29*S(i*4)**2)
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
 for(const [x,y,h] of [[114,192,21],[323,193,21],[609,168,39]]){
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
 const alert=iv?.inquiry?.events?.alerted ? .41:0
 if(z<2.6-alert){
 // The fox bolts into the side tunnel, her white-tipped tail passing close to the lens.
 let slide=ease85((z+alert-1.42)/1.18),fr=Math.floor(z*9)%3
 c.save();c.translate(152-slide*620,371);c.scale(-1,1)
 c.drawImage(A['vixen'+fr],-377,-252,564,564);c.restore()}
 c.restore()
 if(z<1.38)rect(0,0,640,360,'rgba(8,4,10,'+(1-ease85(z/1.38))+')')}
// Project the original alpha onto the ground, independent of the throw arc.
const stockShade192=new Map()
function stock192(key,x,y,h,lift=0){
 const src=A[key],w=R(h*src.width/src.height)
 let shade=stockShade192.get(key)
 if(!shade){
  shade=document.createElement('canvas');shade.width=w*3;shade.height=h*3
  const q=shade.getContext('2d')
  q.drawImage(src,0,0,w*3,h*3)
  q.globalCompositeOperation='source-in';q.fillStyle='#271620';q.fillRect(0,0,w*3,h*3)
  stockShade192.set(key,shade)
 }
 c.save();c.translate(R(x),R(y)+1);c.transform(1,0,-.12,.18,0,0)
 c.globalAlpha*=.38/(1+lift*.08)
 c.drawImage(shade,-R(w/2),-h,w,h);c.restore()
 sprite(key,x,y+R(h*(key==='stores93'?.04:.02))-lift,h)
}
const throws192=[[398,249,195,280],[421,251,210,281],[411,254,182,285],
 [434,256,201,289],[394,260,216,292],[420,263,192,296]]
function provisions192(z,front){
 for(let j=0;j<throws192.length;j++){
  const u=ease85((z-2.36-j*.16)/.68)
  if((u>0)!==front)continue
  const [x,y,a,b]=throws192[j]
  stock192(j%2?'food4':'food3',x+(a-x)*u,y+(b-y)*u,j%2?17:15,58*S(Math.PI*u))
 }
}
function storyDrawIV(atWagon=false){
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
 wildIV(1,515,232,78);wildIV(3,410,238,108)
 stock192('stores93',367,247,53)
 provisions192(z,false)
 shadow(229,274,52);shadow(338,274,33)
 let phase=z<.46||z>2.08?0:[1,2,3,0][Math.floor((z-.46)*5)%4]
 bearIV(4+phase,248,275,139)
 let flee=ease85((z-4.47)/1.85)
 if(flee<1){c.save();c.globalAlpha=1-ease85((flee-.66)/.34)
 pose('vixen',z<2.38?3:speech&&speech.lines[0][0]!=='ЛИСА'?0:Math.floor(t*7)%3,332+(z>2.38?48*S((Math.min(z,4.32)-2.38)*1.36):0)+260*flee,275-95*flee,89-35*flee,flee||z>2.38&&z<3.53?1:-1);c.restore()}
 plant(7,606,222,72)
 if(z>.81&&z<2.38)for(let j=0;j<5;j++)label('★',342+33*S(z*7+j*1.257),202+7*S(z*7+j*1.257+1.57),16,gold)
 pose('keys',1,525,288,92,-1);talk93(110,291,107);pose('hop',0,423,294,56,-1)
 provisions192(z,true)
 return}
 supplyWagon(481,244)
 let v=scene==='homeward'?ease85(z/2):1
 if(scene==='forbidden'){
 let u=atWagon?1:ease85(z/2.39),x=151+261*u,y=291-56*u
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
 label(rehearsal?'Тестовый просмотр':'Мухоморы   '+levelCaps(iv),320,219,17,gold)
 if(!rehearsal)label(iv.prize?'Включая награду   +'+iv.prize:'Награда уже получена',320,242,14)
 button('Дальше',229,283,159,44,fifth93,true,17);button('В меню',411,283,159,44,()=>go('menu'),false,17)}}
// Field observations. Player compares actual prints, chooses a scent and a helper.
let puzzleIV
function confirmedIV(){let s=iv.seen;return s.bark||s.print||s.ford||s.nibble||s.snack||s.tracks||s.briar}
function checkIV(a){
 let k=a[0],Q
 const d=inquiry136().decisions
 if(k==='fur'&&(d.fork==='read'||iv.seen.grass)||k==='stale'&&d.fork==='chase')return false
 if(k==='print'&&(iv.seen.reeds||d.ford==='cross'))return false
 if(k==='last'&&iv.seen.bark)return false
 if(k==='camp')Q=['Медведь ищет припасы. С чего взять запах?',['Сухая ветка','Крошки сыра','Лесной гриб'],1,'Нам нужен запах того, что утащила лиса.']
 if(k==='stale'&&!iv.seen.fur||k==='fur'&&!iv.seen.stale)Q=['Как отличить свежий след после дождя?',['Края чёткие','Внутри пыль','Края размыты'],0,'Старые отпечатки уже размыло водой.']
 if(!confirmedIV()&&['print','ford','nibble','snack','tracks','briar'].includes(k))
 Q=['Чей след ведёт от воды к крошкам?',['Копыто','Перепонки','Лапа с когтями'],2,'Лиса оставляет четыре пальца и подушечку.']
 if(k==='last'||k==='rush'){
 // Search three overlapping layers in any order, with keyboard or touch.
 puzzleIV={a,brush:true,cleared:[false,false,false],result:'',pos:k==='last'?2:1};buttons=[];focusIndex=0;return true}
 if(k==='root')Q=['Под корнями тесно. Как проверить лаз?',['Двинуть ствол','Громко крикнуть','Послать Зайца']]
 if(!Q)return false
 puzzleIV={a,Q};buttons=[];focusIndex=0;return true}
function answerIV(i){
 let {a,Q}=puzzleIV
 if(a[0]==='root')return start136d(a,i)
 if(i!==Q[2]){puzzleIV.wrong=Q[3];sfx(212,.21,105);return}
 puzzleIV=null;focusIndex=0;buttons=[];traceIV(a)}
function puzzleDrawIV(){
 if(puzzleIV.woodland)return menu136g()
 if(puzzleIV.decision)return caseMenu136()
 if(puzzleIV.brush)return leafSearchIV()
 const menu=puzzleIV
 let {Q,a,wrong}=menu
 box(35,68,570,241);label(Q[0],320,105,16,gold)
 for(let i=0;i<3;i++){
 let x=148+172*i
 card134(Q[1][i],x,122,165,252,()=>{if(menu===puzzleIV)answerIV(i)},14)
 c.save();c.translate(x,164);c.scale(1.65,1.65)
 if(a[0]=='camp'){
 if(i===1)foodIV(0,6);else if(!i)sprite('twig192',0,17,36)
 else sprite('bolete192',0,16,33)}
 else if(a[0]==='root'){
 if(i===0)bearIV(6,0,18,41)
 if(i===1)label('Ау-у-у!',0,0,13,gold)
 if(i===2)pose('hop',0,0,16,41)}
 else pawIV(0,0,0,Q[2]===0?1-i*.34:1,Q[2]===2?['moose192','duck192','fox192'][i]:'fox192',39)
 c.restore()
}
 label(wrong||(touch?'Коснись варианта':'Стрелки   •   F — выбрать'),320,278,14,white)}
// Two incidental trails. No interaction ID, quest flag or collision.
const oddTracks192=[
 ['dino192',39,[[1746,1900,2.22],[1805,1909,2.04],[1829,1982,2.31],[1886,1996,2.13]]],
 ['yeti192',40,[[3656,600,.88],[3707,594,1.04],[3725,522,.95],[3782,508,1.15],[3804,445,.84]]]
]
function tracesIV(X,Y,cover){
 for(const [key,h,steps] of oddTracks192){
  if(steps[0][0]>X+680||steps[steps.length-1][0]<X-40)continue
  for(let i=0;i<steps.length;i++){
   const [x,y,a]=steps[i],v=R(y*ivY)
   if(v<Y-32||v>Y+392||x<X-32||x>X+672)continue
   cover.push([x,v])
   c.save();c.translate(x,v);c.rotate(a);if(i%2===(key==='yeti192'?0:1))c.scale(-1,1)
   pawIV(0,0,0,i===steps.length-1?.65:.91,key,h)
   c.restore()
  }
 }
 for(let [j,path] of pathsIV.entries()){
 for(let i=1;i<path.length;i++){
 let [x,y]=path[i-1],[u,v]=path[i],a=Math.atan2(v-y,u-x)
 if(j===1&&i===1||j===3&&i===1)continue
 if(![0,1,3,5,7,8,10,11,12].includes(j)||j===5||j===7&&i>4)continue
 for(let k=0;k<4;k++){
 let l=.35+.05*k,xx=x+(u-x)*l,yy=y+(v-y)*l
 if(!safeIV(xx,yy)||rise136(xx,yy)>0)continue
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
 if(!m.cleared[j]){
  wildIV(2,0,22,57)
  sprite('leaves192',0,20,46,j===1?-1:1)
 }else if(j===m.pos){pawIV(-9,-3,1.5,1,'fox192',19);pawIV(12,1,1.5,1,'fox192',19)}
 else sprite(j===0?'bolete192':'twig192',0,15,34)
 c.restore()
}
 label(m.result||(touch?'Коснись зарослей':'Стрелки и F — осмотреть'),320,278,14,white)

}
