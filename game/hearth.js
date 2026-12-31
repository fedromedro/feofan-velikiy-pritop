// Fixed local clock palette, interpolated when a period changes.
const dayStops=[[5,8],[8,17],[17,19],[19,21],[21,29]]
// Clock in the visiting player's system zone. No wall-clock data is persisted.
function local81(now=new Date()){
 let m=now.getHours()*60+now.getMinutes()
 return m<300?4:m<480?0:m<1020?1:m<1140?2:m<1260?3:4}
function syncHouseClock(force=false){
 if(scene!='hut'||!hut)return
 let now=new Date(),ms=now.getTime(),a=hut
 let reset=force||!a.light||Math.abs(ms-a.wallTime)>3000
 a.wallTime=ms;a.period=local81(now);a.refresh=age+.5
 if(reset){
 a.light=dayStops.map((_,i)=>+(i==a.period))
 a.night=a.light[4];a.lit=+(a.period!=1&&a.period!=2)}}
function period81(dt){
 let a=hut
 if(!a.light||age>=a.refresh)syncHouseClock()
 a.light=a.light.map((v,i)=>v+((i==a.period?1:0)-v)*Math.min(1,dt*1.35))
 a.night=a.light[4];a.lit=clamp(1-a.light[1]-a.light[2],0,1)
 a.mix+=clamp((a.disc&&!music.paused?.26:1)-a.mix,-dt*1.6,dt*.7)}
for(let event of ['focus','pageshow','visibilitychange','resume'])
 (event=='visibilitychange'||event=='resume'?document:window).addEventListener(event,()=>{if(!document.hidden)syncHouseClock(true)})
let skies=[]
function prepare81(){
 let daylight=document.createElement('canvas');daylight.width=82;daylight.height=96
 let view=daylight.getContext('2d');view.imageSmoothingQuality='high'
 view.drawImage(A.daylight,0,0)
 let daylightRGB=view.getImageData(0,0,82,96).data
 skies=dayStops.map((_,k)=>{
 let v=document.createElement('canvas');v.width=640;v.height=360
 let p=v.getContext('2d');p.drawImage(plate,0,0)
 let img=p.getImageData(171,74,82,96),d=img.data
 for(let i=0;i<d.length;i+=4){
 let x=i/4%82+171,y=74+Math.floor(i/328)
 if(x<174||x>=249||x>=210&&x<=216||y>=113&&y<=118)continue
 let a=d[i],b=d[i+1],e=d[i+2],z=clamp((y-77)/66,0,1),sky=e>b&&e>78
 let rgb=[[a*.82+65,b*.68+39,e*.64+46],[a,b,e],[a*1.04+42,b*.88+7,e*.58],[a*.91+22,b*.47,e*.73+18],[a*.19+2,b*.25+4,e*.39+13]][k]
 if(k==1){
 // Keep the near birch, flowers, lintel and greenery; replace the pink sky behind them.
 let trunk=x>=186-(y-74)*.061&&x<=196-(y-74)*.044||x>192&&x<=208&&abs(y-(98-(x-192)*1.27))<2.1
 let foliage=y<100&&b>e*.96&&b>a*.78
 let petal=y>=146&&x<207&&(a>135&&b>92||e>85&&a>e*.95)
 if(!trunk&&!foliage&&!petal&&y>=76&&y<=166&&x>174&&x<248){
 let f=clamp((y-124)/28,0,1)
 rgb=[daylightRGB[i]*(1+.17*f)+9*f,daylightRGB[i+1]*(1+.18*f)+16*f,daylightRGB[i+2]*(1-.12*f)]}
 else rgb=[a*1.06,b*1.13,e*1.12]}
 if(sky&&k!=1){
 let [hi,lo]=[[[181,124,184],[255,213,167]],[],[[248,165,83],[255,216,129]],[[91,47,135],[255,89,52]],[[10,14,57],[61,83,151]]][k]
 rgb=hi.map((a,j)=>a+(lo[j]-a)*z+(d[i+j]-136)*.16)}
 if(k==0&&y>119)rgb=rgb.map(v=>v*.79+42)
 // Retain pale petals and yellow centres, never a rectangular daylight patch.
 if(y>=146&&x<207&&k!=1){
 let petal=clamp((Math.min(a,b,e)-114)/75,0,1)*clamp((a-e+32)/30,0,1)
 let pollen=clamp((a-b-9)/36,0,1)*clamp((b-e-32)/50,0,1)
 let keep=Math.max(petal,pollen)*.69
 rgb=rgb.map((v,j)=>v*(1-keep)+d[i+j]*keep)}
 d.set(rgb,i)}
 p.putImageData(img,171,74)
 if(k==4){
 p.fillStyle='#ffedb2'
 for(let [x,y] of [[221,84],[230,79],[245,101],[239,89],[224,106],[201,91],[227,96],[242,76],[234,123],[220,130],[244,126]])p.fillRect(x,y,1,1)
 for(let i=-5;i<=5;i++){let w=R(Math.sqrt(27-i*i));p.fillRect(235-w,88+i,w*2,1)}
 p.fillStyle='#c8bdd0';p.fillRect(233,86,2,2);p.fillRect(236,90,2,1)}
 return v})}
// Restore the actual surface colours around each flame after the night wash.
let litSurfaces
function castLight(n){
 if(!litSurfaces||litSurfaces.width!==canvas.width||litSurfaces.height!==canvas.height){
 litSurfaces=document.createElement('canvas');litSurfaces.width=canvas.width;litSurfaces.height=canvas.height;castLight.mask=null}
 let g=litSurfaces.getContext('2d')
 g.globalCompositeOperation='copy';g.drawImage(canvas,0,0)
 let stove=hut.lit*(.89+.025*S(5*t)+.016*S(t*9.1)),wick=.78+.09*S(t*9.3)+.045*S(18*t)
 let sources=[[213,125,94,105,.54,'116,167,255'],[153,241,129,56,.29,'102,151,248'],
 [242,208,112,91,wick,'255,146,34'],[240,241,121,39,.63*wick,'255,175,48'],
 [402,184,184,165,stove,'255,111,12'],[398,285,191,65,.56*stove,'255,139,32']]
 // Build a union of ellipses, then reveal only surfaces reached by light.
 let m=castLight.mask||(castLight.mask=litSurfaces.cloneNode(false)),q=m.getContext('2d')
 q.setTransform(canvas.width/640,0,0,canvas.height/360,0,0)
 q.clearRect(0,0,640,360)
 function pool(ctx,x,y,w,h,p,color){
 ctx.save();ctx.translate(x,y);ctx.scale(w,h)
 let grad=ctx.createRadialGradient(0,0,0,0,0,1)
 for(let [i,k] of [[0,1],[.42,.64],[.79,.11],[1,0]])grad.addColorStop(i,'rgba('+color+','+p*k+')')
 ctx.fillStyle=grad;ctx.fillRect(-1,-1,2,2);ctx.restore()}
 for(let [x,y,w,h,p] of sources)pool(q,x,y,w,h,p,'255,255,255')
 g.globalCompositeOperation='destination-in';g.drawImage(m,0,0)
 return sources}
function roomLight(){
 let a=hut,[d,b,e,s,n]=a.light
 c.save()
 let lights=n>.001?castLight(n):null
 let g=c.createRadialGradient(221,132,22,263,178,385)
 g.addColorStop(0,'rgba(24,16,63,'+(.11*d+.1*e+.24*s+.46*n)+')')
 g.addColorStop(1,'rgba(8,9,47,'+(.26*d+.22*e+.41*s+.68*n)+')')
 c.fillStyle=g;c.fillRect(0,0,640,360)
 if(lights){
 c.globalAlpha=n;c.drawImage(litSurfaces,0,0,640,360);c.globalAlpha=1
 c.globalCompositeOperation='overlay'
 for(let [x,y,w,h,p,color] of lights){
 c.save();c.translate(x,y);c.scale(w,h)
 let glow=c.createRadialGradient(0,0,0,0,0,1)
 glow.addColorStop(0,'rgba('+color+','+n*p*.56+')');glow.addColorStop(1,'rgba('+color+',0)')
 c.fillStyle=glow;c.fillRect(-1,-1,2,2);c.restore()}}
 c.globalCompositeOperation='screen'
 if(b>.001){
 for(let [x,y,w,h,alpha] of [[214,157,200,112,.16],[144,316,132,27,.18],[259,239,99,51,.1]]){
 c.save();c.translate(x,y);c.scale(w,h)
 let sun=c.createRadialGradient(0,0,0,0,0,1);sun.addColorStop(0,'rgba(255,251,215,'+alpha*b+')');sun.addColorStop(1,'#eafaff00')
 c.fillStyle=sun;c.fillRect(-1,-1,2,2);c.restore()}}
 hutGlow(201,157,177,.16*d+.18*e+.09*s)
 hutGlow(402,184,147,a.lit*(.085+.13*n+.18*s+.13*d)*(.96+.04*S(t*9)))
 hutGlow(241,215,95,a.lit*(.18+.01*S(t*6)))
 if(lights){
 hutGlow(404,183,161,a.lit*n*(.22+.04*S(t*8)))
 hutGlow(241,209,94,n*(.17+.035*S(t*9.3)))
 let moon=c.createRadialGradient(212,126,0,212,126,108)
 moon.addColorStop(0,'rgba(118,179,255,'+.23*n+')');moon.addColorStop(1,'#89bfff00')
 c.fillStyle=moon;c.fillRect(102,16,220,220)}
 c.restore()}
function desk81(){
 function strip(x,y,w,h,...dest){
  const desk=parts[10],sx=desk.width/253,sy=desk.height/131
  c.drawImage(desk,x*sx,y*sy,w*sx,h*sy,...dest)
 }
 let a=hut
 // Slide the separate book stack left onto the extended edge of the desktop.
 strip(0,26,253,105,170,227,253,105)
 strip(74,0,179,26,244,201,179,26)
 strip(0,0,74,26,160,201,74,26)
 strip(8,26,66,13,168,227,66,13)
 strip(78,28,12,10,233,229,12,10)}
function candles81(){
 let lit=hut.lit
 for(let [x,y,h] of [[238,237,19],[250,239,13]]){
 shadow(x,y,7)
 for(let [dy,w,col] of [[-1,7,'#4e1b10'],[-2,6,'#cf6721'],[-3,4,'#ffb74b'],[-4,2,'#763112'],[-6,6,'#552018'],[-7,6,'#df7322'],[-8,5,'#ffcc6d']])oval(x,y+dy,w,1,col)
 let top=y-8-h
 for(let j=0;j<7;j++)rect(x-3+j,top,1,h,['#9c451b','#e18c35','#ffd475','#fff3b7','#ffe697','#e5a84e','#ab602d'][j])
 oval(x,top,4,2,'#ffda80');oval(x,top,2,1,'#c58131')
 rect(x+1,top+1,2,5,'#fff2b0');rect(x-3,top,1,9,'#ffcd72');rect(x,top-4,1,5,ink)
 if(lit>.005){
 c.save();c.globalAlpha=lit
 let f=Math.floor(t*9+x)%6,u=[-1,0,1,2,0,-1][f],r=[0,1,2,0,-1,1][f]
 hutGlow(x,top-7,29,.26+.014*r)
 for(let j=0;j<11+r;j++){let w=j<3?j+1:Math.max(1,R(3*(11+r-j)/8)),xx=x+R(u*j/10)
 rect(xx-w,top-3-j,w*2,1,j<3?'#ff8612':'#ffb413')
 if(w>1)rect(xx-w+1,top-3-j,w*2-2,1,'#fffaad')}
 c.restore()}}}
function cup81(){
 shadow(340,237,10)
 c.drawImage(A.ceramic12,327,215,23,23)
 for(let i=0;i<9;i++){let v=(t*.42+i/9)%1;rect(340+3*S(v*9+t*2),213-v*18,2,2,'rgba(255,244,206,'+(.39-v*.37)+')')}}
function vinyl81(){
 let a=hut
 const records=owned()
 // Bring the selected sleeve to the exposed end, including lower-rack records.
 const active=records.indexOf(a.disc)
 if(active>=0){
  records.splice(active,1)
  records.splice(Math.min(records.length,5),0,a.disc)
 }
 // The lower rack fits between the legs beneath the turntable.
 rect(497,267,65,33,'#28141cc9')
 hutWood(530,299,74,7)
 for(let i=0;i<6;i++)rect(501+10*i,271,1,25,'#79431e')
 records.slice(6).forEach((r,i)=>spine8(r,502+i*(records.length>12?8:10),270,8,25))
 records.slice(0,6).forEach((r,j)=>{
 c.save();c.translate(495+j*(records.length>5?9:11),93);c.transform(1,0,[.18,.06,0,-.08,-.12,-.16][j],1,0,0)
 let w=j==Math.min(records.length,6)-1?28:20
 oval(w-1,-15,10,13,ink);oval(w,-15,7,9,'#292033');rect(w+6,-21,1,6,'#83758a')
 rect(-2,-30,w+3,31,'#28141c');rect(-1,-29,w+1,29,r[3]);rect(0,-29,2,29,'#ffe7c0');rect(3,-29,1,29,'#401627')
 for(let y of [-27,-5])rect(0,y,w,1,r[4]==20?'#abc9ec':gold)
 for(let i=0;i<6;i++)rect(5+i*3,-8-i*2%14,1,2,white)
 oval(16,-16,8,8,ink);oval(16,-16,4,4,r[3]);rect(15,-17,2,2,gold)
 if(r.coverPath){c.save();c.beginPath();c.rect(0,-29,w,29);c.clip();cover152(r,0,-29,29);c.restore()}
 if(r[4]&&r.coverPath)spine8(r,0,-29,7,29)
 c.restore()})
 shadow(530,262,46)
 for(let x of [496,562]){oval(x,260,5,4,'#49181a');rect(x-4,258,8,2,'#ee9235')}
 poly([484,236,493,222,571,222,579,236,579,257,484,257],'#562215','#261020',2)
 for(let j=0;j<13;j++)rect(492-j*.55,223+j,79+j*1.1,1,['#bd6328','#a7491f','#9a4319'][j%3])
 rect(484,237,95,21,'#441421');rect(486,240,91,16,'#8e2513')
 for(let y of [237,239,254,256]){rect(485,y,93,1,'#f7982f');rect(487,y,89,1,y%2?'#fabe4a':'#d26417')}
 for(let j=0;j<5;j++){
 let x=494+j*18
 for(let d of [-1,1]){poly([x,248,x+7*d,242,x+5*d,247],'#96a433','#623715')
 oval(x+3*d,249,2,2,'#ee3518')}
 oval(x,246,3,3,'#ea4812');oval(x,246,1,1,'#ffec79')}
 for(let x of [487,574]){rect(x,239,3,16,'#ea992f');rect(x,243,2,2,'#fff797');rect(x,251,2,2,ink)}
 oval(526,234,34,8,'#e1a452')
 let wobble=S(a.spin)*a.arm*.91
 c.save();c.translate(526,232+wobble);c.scale(1,.24);c.rotate(a.spin)
 for(let j=34;j>10;j-=2)oval(0,0,j,j,j%4?'#151121':'#302139')
 oval(0,0,10,10,a.disc?.[3]||'#b53528');const decal=image152(a.disc?.labelPath)
 if(decal){c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.beginPath();c.arc(0,0,10,0,Math.PI*2);c.clip();c.drawImage(decal,-10,-10,20,20);c.restore()}
 else rect(3,-3,6,5,'#fff0bd')
 oval(0,0,2,2,'#efe5d3')
 c.restore()
 let x=566-a.arm*(18+10*(a.disc?music.currentTime/a.disc[2]:0)),y=236-a.arm*4+wobble
 oval(566,224,6,4,'#a65a25');oval(566,224,4,2,gold)
 poly([564,224,568,224,x+2,y,x-2,y],'#ffda88','#593518')
 rect(x-3,y-2,7,4,'#e8ae63');rect(x-2,y,4,2,'#45202a')}
function gallery81(j){
 let a=hut,groups=[['Покой','Присесть','Бег','Прыжок','Удар','Струны','Притоп','Кружка'],[],['Покой','Клавиши','Шаг'],['Покой','Пляска','Бег','Лазеры'],['Покой','Барабаны'],['Покой','Танец']]
 let options=groups[j]||['Покой',['Прыжок','Полёт','Бег','Бег','Прыжок','Полёт','Прыжок','Бег','Работа'][j-6]]
 if(a.which!=j){a.which=j;a.choice=0;a.until=0;a.since=t}
 let z=t-a.since,one=[0,0,0,.84,.48,0,1.5,3.55][a.choice]
 if(j==3)one=a.choice==3?1.12:0
 if(one&&z>one)a.choice=0
 let k=a.choice,n=Math.floor(z*6)%4,x=320,y=201
 shadow(x,y,48)
 if(j==0){
 if(k==1)framePose(7,z<.2?0:1,x,y,96,1)
 else if(k==2)run(x,y,Math.floor(z*11)%8,1,119)
 else if(k==3)run(x,y-23*S(z/.84*Math.PI),z<.42?4:7,1,119)
 else if(k==4){let i=Math.min(2,Math.floor(z*6.25));sprite('swing'+i,x+(i==1?28:7),y,i==2?107:119)}
 else if(k==7)framePose(7,z<.5||z>3.1?2:z<1.1||z>2.6?3:4,x,y,107,1)
 else pose('strum',k==5?n:k==6?[1,2,1,2,1,0][Math.floor(z*4)%6]:1,x,y,119)}
 else if(j==2){if(k==2)nikWalk92(x,y,112,z*142);else pose('keys',k?n:1,x,y,120)}
 else if(j==3){
 if(k==2)act(8,n,x,y,119)
 else pose('dance',k==3?3:k?n:0,x,y,123)
 if(k==3&&z>.16&&z<.98){
 c.save()
 for(let [ex,ey] of eyes(x,y,123,1)){
 c.beginPath();c.moveTo(ex,ey);c.lineTo(ex+119,ey-29)
 for(let [w,color] of [[5,'#13ff5745'],[2.2,'#26ff56'],[.85,'#d7ff94']]){c.lineWidth=w;c.strokeStyle=color;c.stroke()}}
 c.restore()}}
 else if(j==4||j==5)tile((j==4?0:8)+(k?n:0),x,y,118)
 else{c.save();c.translate(x,y-3);c.scale(1.55,1.55)
 if(j==7)bird(0,k?-44+6*S(t*4):0,33,1,false,!!k)
 else animal(j-6,0,0,1,!!k);c.restore()}
 options.forEach((v,i)=>{
 let w=92,l=Math.min(4,options.length),u=x+(i%4-(l-1)/2)*98,b=options.length>4?224+31*(i>>2):239
 plaque(v,u,b,w,()=>{a.choice=i;a.since=t;let period=j==0?[0,0,0,.84,.48,0,1.5,3.55][i]:j==3&&i==3?1.12:0;a.until=period?t+period:0;if(j==3&&i==3)sfx(1380,.32,188,'triangle',.012,.16)
 if(j==0&&i==4)sfx(1020,.14,132);if(j==0&&i==6)tune([118,82,96],.36)},25,14)
 if(i==k)rect(u-23,b+9,46,1,'#ffc779')})}
// Short filtered textures. Buffer tails decay smoothly; all sources join the existing hush() pool.
let rustle81
function texture81(freq,q,duration,gain,delay=0){
 if(!ctx||!db.fx||paused||sleeping||voices.size>=12)return
 let now=ctx.currentTime+delay,source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),env=ctx.createGain()
 if(!rustle81){
 rustle81=ctx.createBuffer(1,ctx.sampleRate*6,ctx.sampleRate)
 let a=rustle81.getChannelData(0)
 for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
 source.buffer=rustle81;filter.type='bandpass';filter.frequency.value=freq;filter.Q.value=q
 source.connect(filter);filter.connect(env);env.connect(ctx.destination)
 let peak=gain*db.fx*hut.mix
 env.gain.setValueAtTime(0,now);env.gain.linearRampToValueAtTime(peak,now+duration*(duration<.1?.055:.34))
 env.gain.linearRampToValueAtTime(peak*.5,now+duration*.68);env.gain.linearRampToValueAtTime(0,now+duration)
 voices.add(source);source.onended=()=>{voices.delete(source);source.disconnect();filter.disconnect();env.disconnect()}
 source.start(now,Math.random()*(5.8-duration),duration);return source}
