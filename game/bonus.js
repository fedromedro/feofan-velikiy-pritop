const bonusScenes=['portal','patch','roll','smash','gift','return']
function tile(n,x,y,h,d=1,env=false){
 if(h<2)return
 if(env&&n===20){
  c.drawImage(A.daisy137b,R(x-h/2),R(y-h*.965),R(h),R(h));return
 }
 if(!env&&n>=8&&n<12){
 let j=[0,0,1,2][n-8],H=R(h*.78),W=R(H*528/607)
 let density=canvas.width/640
 c.drawImage(fairyAt('fairy'+j,R(H*density)),R(x-W/2),R(y-H),W,H);return}
 let foot=env?[122,111,118,110,110,121][n>>2]:[123,123,126,120,121,114,118,103][n>>2]
 if(d<0){c.save();c.scale(-1,1);x=-x}
 c.drawImage(A[(env?'garden':'festival')+n],R(x-h/2),R(y-h*foot/128),R(h),R(h));if(d<0)c.restore()}
const plant=(n,x,y,h,d)=>tile(n,x,y,h,d,true)

// Units along the course are metres. Lane coordinates stay continuous during a turn.
const routeLength=720,melonPrize=10
const course=[[53,0,12],[88,-1,16],[112,0,15],[139,1,13],[139,0,17],[167,-1,18],[191,0,24],[219,1,14],[219,0,12],[245,0,25],[275,1,16],[292,0,13],[292,-1,18],[322,1,24],[346,0,17],[368,-1,15],[368,1,12],[394,0,26],[422,0,14],[422,1,18],[448,-1,24],[473,1,17],[473,0,13],[498,-1,12],[498,1,16],[521,0,25],[547,1,24],[570,-1,15],[570,0,14],[592,1,13],[592,-1,18],[616,0,24],[641,0,26],[666,1,12],[666,0,18],[685,-1,15]]
let b,tryNo=0
function byFlower(){return !db.melonFailed&&scene=='play'&&p.on&&p.y===374&&abs(p.x-6290)<39}
function portal(){
 if(!byFlower())return
 quietStop();p.safe=6266;p.sy=374;p.v=p.attack=p.stun=0;p.dir=1
 db.forestTime=track=='chapter_01'?music.currentTime:0;save()
 go('portal')}
function startRun(){
 if(db.melonFailed)return exitRun()
 b={d:0,lane:0,to:0,hp:3,immune:0,slow:0,mud:0,splash:0,seed:++tryNo*127,obs:course.map(([at,lane,type])=>({at,lane,type}))}
 go('patch');cy=0
 say([['ФЕОФАН','Раз уж попал я в царство Феи, надобно бы попросить её об убранствах для выступлений моих.'],['ФЕОФАН','Да негоже с пустыми руками являться… Покачу-ка ей арбуз ядрёный!']],()=>{age=0})}
function exitRun(){go('return');tune([1319,988,784,523])}
function rollKey(k){
 if(scene!='roll'||b.d>routeLength-8)return
 if(k=='left'||k=='right'){
 let v=clamp(b.to+(k=='left'?-1:1),-1,1)
 if(v!=b.to){b.to=v;b.turned=true;sfx(680,.13,250,'sine')}}
}
const melonCaps=[[32,0],[100,1],[180,-1],[257,1],[334,0],[408,-1],[486,0],[559,1],[628,-1],[699,0]]
function crossingLane(a){return a.type>=25?clamp((b.d-a.at)/10,-2.5,2.5)*(a.type==25?1:-1):a.lane}
function awardFairy(){
 b.first=!db.fairyWon
 if(b.first){
 const newGift=!db.meta.flowers&&!owns133('flowers')
 db.fairyWon=db.concertFlowers=db.meta.flowers=true
 if(!db.meta.achievements.includes('fairy'))db.meta.achievements.push('fairy')
 db.balance+=melonPrize;db.lives++;save()
 if(newGift)notice134('flowers',true)}
 go('gift');tune([523,659,784,1047,1319],.14)}
function contact(a){
 a.done=true
 if(abs(b.lane-crossingLane(a))>(a.type>=25?.66:.52))return
 if(a.type==16||a.type==17){
 b.slow=a.type==16?.72:1.55;b.splash=.5;b.mud=a.type==17?3:0
 if(b.mud){noise(.24,.43,.037);sfx(92,.27,53)}else rustle(true)
 }else if(!b.immune){
 b.hp--;b.immune=1.38;sfx(115,.32,35);noise(1.7,.21,.038)
 if(!b.hp){db.melonFailed=true;save();go('smash');noise(.54,.65,.055);tune([440,330,208,110],.18)}}}
function tickBonus(dt){
 if(scene=='portal'){if(age>=.52&&age-dt<.52)tune([523,784,988,1319,1568,1976],.12);if(age>2.12)startRun();return}
 if(scene=='return'){if(age>1.35){start(true);b=null}return}
 if(scene=='patch'){if(age>1.36)go('roll');return}
 if(scene=='smash'){if(age>1.65)exitRun();return}
 if(scene=='gift'){
 if(age>=1.55&&age-dt<1.55){
 if(b.first){sfx(710,.16,1350);tune([784,988,1175,1568])}
 say([['ФЕОФАН','Феечка, коли с братией выступать доведётся, поможешь нам с убранствами?'],['ФЕЯ','Конечно, Феофанушка! Зови, уж я всё цветами украшу!'],['ПОДАРОК ФЕИ',b.first?'+'+melonPrize+' мухоморов   •   +1 жизнь   •   Цветы для меню и сцены':'Цветы уже в меню. До встречи!']],exitRun)}return}
 if(scene!='roll')return
 for(let k of ['slow','splash','mud','immune'])b[k]=Math.max(0,b[k]-dt)
 let old=b.d,left=routeLength-b.d
 b.d+=dt*1.1*(10+4*b.d/routeLength)*(1+.27*clamp((left-140)/122,0,1))*(b.slow?.55:1)*clamp(left/14,.22,1)
 if(left<8)b.to=0
 b.lane+=clamp(b.to-b.lane,-4.45*dt,4.45*dt)
 melonCaps.forEach(([at,l],i)=>{if(old<at&&b.d>=at&&abs(l-b.lane)<.53)collectExtra('melon/'+i)})
 if(Math.floor(old/2.5)!=Math.floor(b.d/2.5)){noise(.32,.24,.011);sfx(86,.14,49,'sine',.009)}
 for(let a of b.obs){
 if(a.done)continue
 if(a.type>=24&&!a.warn&&a.at-b.d<32){a.warn=true
 sfx(a.type==24?144:99,.38,63,'sawtooth',.008);noise(a.type==24?.48:.27,.4)}
 if(b.d>=a.at){contact(a);if(!b.hp)return}}
 if(b.d>=routeLength){b.d=routeLength;awardFairy()}}
function ball(x,y,r,spin,hp){
 
 let j=Math.floor(spin*4)%32
 c.save();c.translate(R(x),R(y));c.scale(r/40,r/40)
 c.drawImage(A['melon'+j],-40,-40,80,80)
 for(let k=3;k>hp;k--){if(k==2)c.scale(-1,1)
 poly([-27,-28,-16,-20,-22,-16,-8,-4,-18,-17,-12,-20],'#ff9770',ink,2)}
 c.restore()}
function flutter(x,y,q,s=1){
 for(let j=0;j<12;j++){
 let a=j*2.39+t*.5,r=q*(.6+.4*S(j*19+t)),l=x+Math.cos(a)*r,h=y+S(a)*r*.65
 if(j%3==0)plant(22+(Math.floor(t*9+j)%2),l,h,19*s)
 else oval(l,h,2,2,S(t*8+j)>0?white:gold)}}
function meadow(){
 if(cam<5550||cam>6560)return
 for(let j=0;j<4;j++)anchor17('wing'+j,(x,y)=>plant(22+Math.floor(t*7+j)%2,x+S(t*2+j)*10,y+S(t*3+j)*10,25,j%2?-1:1))


 c.save();c.beginPath();c.moveTo(6210,377)
 for(let y=377;y>314;y-=3)c.lineTo(6212+6*S(y*.19),y)
 for(let x=6216;x<6530;x+=3)c.lineTo(x,298+4*S(x*.08)+3*S(x*.19))
 for(let y=306;y<378;y+=3)c.lineTo(6535+4*S(y*.19),y)
 c.closePath();c.clip()
 c.drawImage(A.world,420,150,500,165,6210,300,330,113)
 rect(6210,300,330,113,'#10252570')
 for(let j=0;j<17;j++){anchor17('hedge'+j,(x,y)=>plant(7,x,y,54));anchor17('plant'+j,(x,y)=>plant([4,6,9,7][j%4],x,y,37+14*S(j*14)))}
 plant(8,6299,374,76);flutter(6300,329,scene=='portal'?76+Math.max(0,age-.55)*320:45)
 c.restore()
 c.save();c.globalAlpha=clamp(1-cy/65,0,1);c.beginPath();c.rect(6210,300,330,100);c.ellipse(6300,348,57,45,0,0,2*Math.PI);c.clip("evenodd")
 soil34(6200,272,360);c.restore()
 if(cy<65){
 c.save();c.translate(6450,274);c.globalAlpha=clamp(1-cy/65,0,1)
 // The soil texture shows through the shadow, leaving the grassy lip intact.
 let shade=c.createLinearGradient(0,0,0,97)
 shade.addColorStop(0,'#1c112126');shade.addColorStop(.21,'#140c1cec');shade.addColorStop(.72,'#181125b9');shade.addColorStop(1,'#150c2100')
 poly([-30,8,-11,6,14,7,29,9,35,22,29,33,30,44,21,59,12,72,-4,94,-46,93,-36,70,-31,48,-37,37,-35,19],shade,null)
 poly([-19,13,-8,10,14,13,21,20,17,39,9,46,3,61,-20,80,-25,67,-16,48,-23,34,-23,21],'#100b1b62',null)
 for(let [x,h,d] of [[-26,25,1],[-20,14,-1],[9,9,-1],[23,21,-1],[30,12,1]]){
 poly([x,7,x+4,7,x+d*4+2,14,x+d*3,h+8,x+d*4-1,15],'#92502a','#341929')
 rect(x+1,8,2,5,'#da8444')}
 c.restore()}}
let bouquets
function flowerFrame(){
 if(!bouquets)bouquets=[0,1,2].map(layer=>{
 let g=document.createElement('canvas');g.width=canvas.width;g.height=canvas.height
 let pen=g.getContext('2d');pen.scale(g.width/640,g.height/360)
 function spr(i,x,y,h,d=1){
 pen.save();pen.translate(R(x),R(y));pen.scale(d,1)
 pen.drawImage(A['garden'+i],-R(h/2),-R(h*.93),h,h);pen.restore()}
 // Lower centre at the stage lip, taller arrangements framing the performers.
 for(let i=0;i<42;i++){
 let x=i*16-7,side=Math.pow(abs(x-413)/224,3),edge=x>204?Math.min(1,side):0
 let y=376-11*edge+R(3*S(i*11)),h=R((x<185?43:68)+9*S(i*7)+edge*19)
 if(!layer){spr(7,x,y,h+10);spr(i%3?4:5,x-8,y+5,h+12,i%2?1:-1)}
 if(layer==1&&i%2==0)spr([9,10,9,6,10,8,9][(i/2)%7],x,y,h,i%4?1:-1)
 if(layer==2)spr([10,6,9,4,9,10][i%6],x+6,383,h*.76)}
 for(let side of [-1,1])for(let j=0;j<6;j++){
 let x=side<0?202+j*9:641-j*9,y=351+j*5,h=(side<0?78:106)-j*6
 if(!layer)spr(4,x,y,h+6,side)
 if(layer==1)spr([8,10,9,10,8,9][j],x,y,h,side)
 if(layer==2)spr(j%2?6:9,x+5,368,49,side)}
 return g})
 bouquets.forEach((g,j)=>c.drawImage(g,j==1?R(S(t*1.6)):0,0,640,360))}
function glow(q){
 rect(0,0,640,360,'rgba(255,230,139,'+clamp(q,0,1)+')')
 for(let i=0;i<64;i++){let r=q*(170+8*i);oval(320+r*S(i*19),170+r*Math.cos(i*19),3+q*7,3+q*3,i%2?white:gold)}}
// The last 128 rows repeat the head so a distant sample can straddle the join.
let ribbon146
function trail146(d){
 if(!ribbon146){
  const strip=document.createElement('canvas'),rows=[]
  strip.width=640;strip.height=259
  for(let i=0;i<259;i++){
   const s=(i+.5)/151,z=(1/s-1)/.094,w=608*s
   // Project one screen pixel back to metres on the road.
   rows.push({z,w,h:Math.min(128,24/(151*.094*s*s))})
  }
  ribbon146={strip,rows,g:strip.getContext('2d')}
 }
 const r=ribbon146
 if(r.d!==d){
  r.g.clearRect(0,0,640,259)
  for(let i=0;i<259;i++){
   const {z,w,h}=r.rows[i],v=-(d+z)*24-h*.5
   r.g.drawImage(A.trail146,0,v-1920*Math.floor(v/1920),724,h,320-w*.5,i,w,1)
  }
  r.d=d
 }
 c.drawImage(r.strip,0,101)
}
// Ground anchors in the unscaled 128px frames, independent of airborne poses.
const feet146=[120,120,120,120,122,121,121,121,107,114,114,112,115,120,118,115]
function runner146(n,x,y,h,dir=1){
 if(dir<0){c.save();c.scale(-1,1);x=-x}
 c.drawImage(A['festival'+n],R(x-h/2),R(y-h*feet146[n-12]/128),R(h),R(h))
 if(dir<0)c.restore()
}
function gardenRoad(){
 const d=b.d,remain=routeLength-d,end=scene=='gift',q=d/routeLength
 const depth=z=>1/(1+z*.094),groundY=s=>101+151*s
 const layers=[],warnings=[],add=(y,paint)=>layers.push({y,paint})
 c.drawImage(A.world,97+R(q*220),0,838,266,0,0,640,157)
 c.drawImage(A.grass,0,101)
 trail146(d)
 for(let j=0;j<11;j++){
  let x=(j*67+900-q*122)%740-50
  plant(j%4,x,110+(j%4)*2,46+j*27%35)
 }
 const k=.072+.68/(1+remain*.039),base=102+112*k
 add(base,()=>{
  oval(320,base,216*k,21*k,'#7ba729')
  shadow(320,base,109*k);plant(20,320,base,204*k)
  for(let j of [-1,1]){plant(8,320+j*112*k,base,89*k);plant(9,320+j*87*k,base+6*k,42*k)}
 })
 if(!end){
  const a=clamp(1-remain/25,0,1),y=base+11*k+79*a
  add(y,()=>tile(8+(t%4<.16?1:remain<35?2:0),320+62*k+26*a,y,79*k+45*a))
 }
 if(k>.09)for(let side of [-1,1])for(let n=0;n<6;n++){
  const y=base+(16+11*S(n))*k
  add(y,()=>plant([5,6,9,10,7,9][n],320+side*(144+28*n)*k,y,(48+19*S(n*13))*k,side))
 }
 // Scatter groups in world space. Keep the inner verge clear of the outer lanes.
 for(let j=Math.floor((d-6)/2.6);j*2.6<d+60;j++)for(let side of [-1,1]){
  const a=73*j+997*side+b.seed,r=Math.floor(999983*abs(S(a)))
  const z=j*2.6+(r%173)*.01-d
  if(z>remain+1||z< -5)continue
  const s=depth(z),y=groundY(s)
  if(r%5<2){
   const x=320+side*(368+r%177)*s,h=(195+(r>>3)%145)*s
   if(abs(x-320)<320+h/2)add(y,()=>plant((r>>6)%4,x,y,h,side))
  }
  const x=320+side*(240+(r>>4)%78)*s
  if(abs(x-320)>320+56*s||z>38&&j%2)continue
  const n=4+(r>>9)%8,h=(n==8?99:41+r%39)*s
  add(y,()=>plant(n,x+S(t*2+a)*s,y,h,side))
  if(r%3===0)add(y+5*s,()=>plant(r%2?12:9,x-side*27*s,y+5*s,(23+r%15)*s,side))
  if(r%7===1)add(y,()=>plant(22+(Math.floor(t*9+j)&1),x+side*12*s,y-(62+S(t*3+j)*20)*s,24*s))
 }
 for(const o of b.obs){
  const n=o.type,dz=o.at-d,z=n==24?dz*1.35:dz
  if(dz>63||z< -8.7||(!b.hp&&o.done))continue
  const s=depth(z),x=320+crossingLane(o)*136*s,y=groundY(s)
  if(abs(x-320)>320+60*s||y-119*s>360)continue
  if(n>=24){
   const h=(n==24?82:119)*s
   add(y,()=>{
    shadow(x,y,39*s)
    runner146((n==24?24:20)+Math.floor(t*9)%4,x,y,h,n==26?-1:1)
   })
   if(dz>6&&dz<32)warnings.push([clamp(x,22,618),y-h-8])
  }else{
   const flat=n>=16,w=(flat?113:87)*s,h=w*(flat?.49:.84)
   const pivot=[102,102,104,101,60,62,62][n-12]
   const draw=()=>{
    if(!flat)shadow(x,y,31*s)
    c.drawImage(A['garden'+n],R(x-w/2),R(y-pivot*h/128),R(w),R(h))
   }
   // Ground decals stay beneath feet even as their centres pass the player.
   if(flat)draw();else add(y,draw)
  }
 }
 melonCaps.forEach(([at,l],i)=>{
  let z=at-d;if(z< -5||z>47||db.foundCaps.includes('melon/'+i))return
  let r=depth(z),x=320+l*136*r,y=groundY(r)
  add(y,()=>{shadow(x,y,15*r);prop(0,x,y,39*r)})
 })
 if(scene=='patch')for(let x of [77,173,462,559]){
  let y=272+17*S(x)
  add(y,()=>plant(19,x,y,106))
 }
 if(end){
  if(age<.46){
   const a=age/.46,y=316-43*a
   add(273,()=>tile(10,393,273,105))
   add(y,()=>tile(a<.5?13:4,320-73*a,y,125-20*a))
   add(252+21*a,()=>ball(320-16*a,205+36*a,48-15*a,d,b.hp))
  }else{
   const u=clamp((age-.46)/.88,0,1)
   add(273,()=>{
    shadow(247,273,33);shadow(393,273,34)
    talk93(247,273,111,1,speech?null:u<.55?2:0)
    tile(8+(u<.64?2:u<1?3:t%4<.2?1:0),393,273,105)
    shadow(304+41*u,273,31);ball(304+41*u,241-10*S(Math.PI*u),33,d+u*1.4,b.hp)
   })
  }
 }else{
  const x=320+b.lane*136,air=b.immune>1?16*S((1.38-b.immune)*8.26):0
  const y0=252-air,crash=!b.hp,approach=scene=='patch'?clamp((1.36-age)*.9,0,1):0
  if(!crash)add(252,()=>{shadow(x,252,43);ball(x,y0-47,48,d,b.hp)})
  else{
   const u=clamp(age/.86,0,1)
   for(let j of [-3,-2,-1,1,2,3]){
    const foot=266+abs(j)*8,X=x+j*u*39,Y=205+u*(foot-219)-(60+abs(j)*15)*S(u*Math.PI)
    add(foot,()=>{
     shadow(X,foot,15)
     c.save();c.translate(X,Y);c.rotate(j*.68*u)
     oval(0,0,22,14,'#164920');oval(0,-3,21,12,'#cdec89');oval(0,-4,18,10,'#ed3341')
     for(let i=-1;i<=1;i++)oval(i*9,-6+i*i*4,1.5,2,ink)
     c.restore()
    })
   }
  }
  const lean=b.to-b.lane,frame=crash||b.immune>1.08?19:abs(lean)>.09?lean<0?16:17:12+Math.floor(d*.8+age*approach*7)%4
  const hx=x-88*approach,hy=316-43*approach
  add(hy,()=>{
   shadow(hx,hy,32)
   if(approach>.55)talk93(hx,hy,112,1,speech?null:2);else runner146(frame,hx,hy-air,125)
   if(scene=='roll')for(let j=0;j<7;j++){let v=(d*.32+j/7)%1;rect(x+(j%2?1:-1)*(12+v*21),309+v*22,4,3,'#ffeab588')}
  })
  if(b.mud||b.splash)add(257,()=>{
   if(b.mud)for(let i=0;i<11;i++)oval(x+S(i*51)*31,y0+S(i*19)*46,4,3,'#723b22')
   if(b.splash)for(let i=0;i<17;i++)oval(x+(1-b.splash)*93*S(i*61),257-S(b.splash*6.28)*(i*21%70),4,5,b.mud?'#6a3616':'#bdfbff')
  })
 }
 layers.sort((a,b)=>a.y-b.y)
 for(const layer of layers)layer.paint()
 for(const [x,y] of warnings)label('!',x,y,20,gold)
 if(end&&age>=.46)flutter(320,204,245)
}
function drawBonus(){
 if(scene=='portal'||scene=='return'){
 if(scene=='return'){cam=6266-228;cy=374-floor}
 woods();objects()
 if(scene=='portal'){
 let u=clamp(age*2,0,1)
 if(u<1)run(p.x+(6266-p.x)*u,374,Math.floor(t*10)%8,p.x>6266?-1:1,82)
 else talk93(6269,374,89,1,age<.82?2:3)}
 else pose('strum',1,6266,374,85)
 c.restore()
 let q=scene=='return'?1-age/1.35:(age-.8)/1.3
 if(q>0)glow(q);return}
 gardenRoad()
 if(scene=='gift'||scene=='smash'||speech)return
 box(7,7,132,44);ball(32,29,17,0,b.hp)
 for(let j=0;j<3;j++)heart(66+j*23,29,j<b.hp,1)
 box(177,8,292,34);rect(191,21,264,8,'#5e3b2b');rect(191,21,b.d*264/routeLength,8,gold);plant(20,451,36,23)
 button(db.volume?'♫':'×',560,27,42,38,()=>{db.volume=db.volume?0:6;audio();save()})
 button('II',609,27,43,38,pause)
 if(scene=='patch')label('Арбуз для Феи',320,61,23,gold,'center','serif')
 if(scene!='roll')return
 prop(0,490,34,22);label(db.foundCaps.filter(v=>v.startsWith('melon/')).length+'/10',522,24,13,gold)
 if(!b.turned&&b.d<49)label('Меняй ряд влево и вправо',320,64,16)
 else if(b.obs.some(a=>a.type>=24&&a.at-b.d>4&&a.at-b.d<30))label('Зверя объезжай!',320,65,16,gold)
 if(touch){button('',47,319,81,66,'left');button('',137,319,81,66,'right')}}

let turf84
function stageLawn(){
 if(!turf84){
 let g=turf84=document.createElement('canvas');g.width=640;g.height=115
 let q=g.getContext('2d'),seed=3391,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 let wash=q.createLinearGradient(0,0,0,115)
 ;['#345532','#638f1c','#92b529','#5c941d','#326529'].forEach((v,i)=>wash.addColorStop(i/4,v))
 q.fillStyle=wash;q.fillRect(0,8,640,107)
 for(let i=0;i<14700;i++){
 let x=rand()*640|0,y=10+rand()*105|0,h=1+rand()*y*.08|0
 q.fillStyle=['#273e2880','#99c32888','#e5dd5244','#345c2388'][i%4];q.fillRect(x,y,h+2,1+h*.18)
 if(i%2==0){
 let d=rand()>.5?1:-1
 for(let j=0;j<h;j++){q.fillStyle=j<h/2?'#385b1d':['#9ebd26','#cbd937','#558428','#8fc530'][i%5%4];q.fillRect(x+d*(j*j/h*.52|0),y-j,1+(h>5),1)}
 if(i%73==0){q.fillStyle=i%3?'#fffbd0':'#ffb326';q.fillRect(x,y-h,2+(h>4),2)}}
 }
 for(let j=0;j<770;j++){
 let x=rnd(640),y=18+rnd(99),h=1+R((y/115)**2*(5+rand()*10))
 function rnd(n){return Math.floor(rand()*n)}
 q.fillStyle='#21361970';q.fillRect(x-h,y,h*2,2)
 for(let i=-2;i<3;i++){
 let height=h*(.5+rand()*.5)
 for(let k=0;k<height;k++){
 q.fillStyle=k>height*.7?'#c5d73f':i%2?'#79aa24':'#48781c'
 q.fillRect(R(x+i*(1+k*.34)),y-k,1+Number(k<height*.5),1)}}}
 for(let x=0;x<640;x+=2)q.clearRect(x,0,2,5+rand()*8)}
 c.drawImage(turf84,0,245)
 if(db.meta.flowers){
 for(let j=0;j<21;j++){
 let x=207+j*22,y=266+4*S(j*97)
 shadow(x,y,29);plant([4,7,9,6,10,5][j%6],x,y,46+14*S(j*14),j%2?1:-1)}
 for(let [x,h] of [[15,136],[232,106],[342,76],[488,74],[606,101],[636,149]]){
 shadow(x,268,22);plant(8,x,268,h);plant(4,x+4,273,64,-1);plant(10,x-5,278,54)}}}
function festivalGarden(){
 for(let [x,y,r] of [[9,349,23],[288,353,20],[462,371,27],[605,348,26]]){
 shadow(x,y,r+3);ball(x,y-r+3,r,x*.05,3)
 plant(6,x-r*.81,y+12,r*1.83,-1);plant(4,x+r*.85,y+14,r*1.72)}
 for(let i=0;i<7;i++){
 let x=[16,228,345,480,613,366,537][i]+S(t*1.1+i)*12,y=[194,212,159,167,174,327,320][i]+13*S(2*t+i*3)
 plant(22+(Math.floor(t*9+i)%2),x,y,i<5?18:25,Math.cos(t*1.1+i)>0?1:-1)}
 for(let i=0;i<38;i++){
 let x=227+i*11+S(t+i)*7,y=i%3?339+18*S(i*19+t):173+S(i*21+t)*27
 c.save();c.globalAlpha=.4+.36*S(t*3+i*8);oval(x,y,3,3,'#ffec5266');rect(x,y,2,2,'#fffc9a');c.restore()}}


