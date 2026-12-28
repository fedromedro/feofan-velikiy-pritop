// Controls shared only by the two free-roaming maps.
let stick91
function resetStick(){stick91={id:null,x:0,y:0}}
resetStick()
function stickInput(e,start){
 if(!touch||paused||panel||speech||!['sweet','search'].includes(scene)||actIV||puzzleIV)return false
 let a=stick91,r=canvas.getBoundingClientRect()
 if(!r.width||!r.height){resetStick();return false}
 let x=(e.clientX-r.left)*640/r.width-85,y=(e.clientY-r.top)*360/r.height-284,l=Math.hypot(x,y)
 if(start){if(a.id!=null||l>71)return false;a.id=e.pointerId}
 if(e.pointerId!==a.id)return false
 if(x< -85||y>76||l>165){resetStick();return true}
 let k=clamp((l-8)/41,0,1)/(l||1)
 Object.assign(a,{x:x*k,y:y*k,cx:e.clientX,cy:e.clientY});return true}
function axis91(){
 if(stick91.id!=null)return [stick91.x,stick91.y]
 let x=+!!keys.right-!!keys.left,y=+!!keys.down-!!keys.jump,l=Math.hypot(x,y)||1
 return [x/l,y/l]}
function drawStick(){
 c.save();c.globalAlpha=.72
 for(let [r,col] of [[60,'#291831'],[58,'#fcdb8c'],[55,'#453145'],[41,'#251935']])oval(85,284,r,r,col)
 let x=85+stick91.x*36,y=284+stick91.y*36
 oval(x,y+2,24,24,'#170e2f');oval(x,y,22,22,gold);oval(x,y,19,19,'#9b4d2b');oval(x,y-3,16,15,'#d48738');oval(x-5,y-10,7,3,'#ffec9e');c.restore()}
function portrait91(who){
 if(scene==='search'&&(who==='ЛОСЬ'||who==='КАБАН')){
  sprite(who==='ЛОСЬ'?'seat12':'crew1_0',59,342,53)
  return true
 }
 if(who==='КРОТ'){c.save();c.translate(59,342);c.scale(1.34,1.34);drawMole133(4,0,0);c.restore();return true}
 let a=({'ФЕОФАН':['strum0',94],'НИКОДИМ':['keys1',98],'МЕДВЕДЬ':['dance3',96],'ЛИСА':['vixen3',78],'ЗАЯЦ':['hop0',78],'ПУТНИК':['folk3',106],'МИХАИЛ':['festival0',75],'ПИСЬМО ОТ НИКОДИМА':['keys1',98],'БОБЁР':['act10_1',76]})[who]
 if(!a&&who!='ФЕЯ'&&who!='ТОРГОВЕЦ')return false
 c.save();c.beginPath();c.rect(27,288,64,54);c.clip();c.imageSmoothingEnabled=true
 if(who=='ФЕЯ')c.drawImage(fairyAt("fairyPortrait",54),29,288)
 else if(!a)c.drawImage(A.wagon,212,225,406,354,27,288,64,56)
 else sprite(a[0],59,287+a[1],a[1])
 c.restore();return true}
function stageLights(){
 for(let [x,y,d,col] of [[245,267,1,'255,110,184'],[611,269,-1,'109,242,252'],[349,253,1,'255,204,86'],[483,252,-1,'174,147,255']]){
 const z=t*1.25+x,dx=d*(94+80*S(z*.57)),rise=y-4-18
 shadow(x,y,17);rect(x-13,y-5,26,6,'#241831')
 // One pivot on the fixed base. The lens and beam share the barrel's local axis.
 c.save();c.translate(x,y-4);c.rotate(Math.atan2(dx,rise))
 rect(-8,-10,16,10,'#452e4b');rect(-5,-8,3,7,'#866180')
 oval(0,-10,9,4,'#291636');oval(0,-11,7,3,'rgb('+col+')')
 c.translate(0,-11)
 const length=Math.hypot(dx,rise)-11
 c.globalCompositeOperation='screen'
 const g=c.createLinearGradient(0,0,0,-length)
 for(let [p,v] of [[0,.61],[.47,.38+.1*S(z*3)],[1,0]])g.addColorStop(p,'rgba('+col+','+v+')')
 c.beginPath();c.moveTo(-6,0);c.lineTo(-50,-length);c.lineTo(50,-length);c.lineTo(6,0);c.closePath()
 c.fillStyle=g;c.fill();c.restore()
 }}
const gifts91=[[185,238],[436,127],[684,328],[321,521],[134,830],[587,895],[1008,823],[1322,914],[1574,688],[1070,477],[1264,162],[1590,286]]
const islands91=[[453,330,106,82],[395,737,130,79],[1157,640,103,71],[1412,364,91,65]]
let basket
function startSweet(){
 if(db.concertLights)return
 iv.go=false;save();basket={x:148,y:514,dir:1,items:[],count:[0,0,0,0],walk:0,give:0}
 go('sweet');say([['ФЕОФАН','Знакомая тропинка! К Феечке ведёт. Айда ещё раз её навестим, да не с пустыми руками — сладостей ей насобираем!']],()=>notify('Собери по три сладости каждого вида'))}
function leaveSweet(){basket=null;go('search');save()}
function offerSweet(){
 let a=basket
 if(!a||a.give||Math.hypot(a.x-1520,a.y-519)>105)return
 if(a.items.length<12)return notify('Осталось собрать сладостей — '+(12-a.items.length))
 clearInput86();a.give=.01;tune([523,659,784])}
function free91(x,y){
 return x>=54&&y>=78&&x<=1662&&y<=988&&(abs(x-850)>88||abs(y-243)<52||abs(y-794)<52)&&!islands91.some(([u,v,r,s])=>((x-u)/r)**2+((y-v)/s)**2<1)}
function sweetTick(dt){
 let a=basket,[dx,dy]=axis91(),l=dt*143
 if(age<=dt||Math.floor(age/3)>Math.floor((age-dt)/3)){noise(.43,3.2,.012);sfx(1410,.13,2120,'sine',.009);sfx(2010,.16,1580,'sine',.009,.16)}
 if(a.give){
 let f=Math.min(1,dt*6)
 a.x+=(1427-a.x)*f;a.y+=(519-a.y)*f;a.dir=1
 if((a.give+=dt)>2.1)say([['ФЕОФАН','Здравствуй, Феечка! Гостинцев тебе принёс. Коли выступать доведётся, поможешь мне с убранствами?'],['ФЕЯ',db.concertFlowers
 ?'Вот уж порадовал ты меня, Феофанушка! Цветами я тебя уж не обделю, а нынче ещё и огоньков разноцветных добавлю!'
 :'Вот уж порадовал ты меня, Феофанушка! Будет у тебя празднество огоньками разноцветными сиять!']],()=>{
 const firstLights=!db.meta.lights
 db.concertLights=db.meta.lights=true;if(!db.meta.achievements.includes('sweets'))db.meta.achievements.push('sweets')
 leaveSweet();notify(firstLights?'Открыта светомузыка на главном экране!':'Разноцветные огоньки для концерта!');tune([392,523,659,784])})
 return}
 let x=a.x,y=a.y
 if(free91(x+dx*l,y))a.x+=dx*l
 if(free91(a.x,y+dy*l))a.y+=dy*l
 a.moving=Math.hypot(a.x-x,a.y-y);a.walk+=a.moving;if(dx)a.dir=Math.sign(dx)
 gifts91.forEach(([u,v],i)=>{
 if(!a.items.includes(i)&&Math.hypot(u-a.x,v-a.y)<40){
 a.items.push(i);a.count[i%4]++;sfx(550+i%4*80,.23,990,'sine',.027)
 if(a.items.length==12)notify('Отнеси корзинку Фее у восточной опушки!')}})}
function candy(i,x,y,s=1){let h=R(s*[27,21,21,20][i]);stamp('food',5+i,x,y+h*.45,h)}
function hamper(a,x,y){
 c.save();c.translate(x,y)
 c.strokeStyle='#6c3629';c.lineWidth=3;c.beginPath();c.arc(0,-6,13,Math.PI,2*Math.PI);c.stroke()
 a.items.forEach((v,i)=>candy(v%4,i%4*7-10,-7-4*Math.floor(i/4),.37))
 poly([-18,-7,18,-7,13,8,-13,8],'#a85026','#471f35',2)
 for(let j=0;j<3;j++)for(let i=-2;i<3;i++)rect(i*5-3+j%2*2,-4+j*4,4,2,'#ffc056')
 rect(-18,-8,36,3,'#fecd75');c.restore()}
function sweetDraw(){
 let a=basket,X=R(clamp(a.x-320,0,1080)),Y=R(clamp(a.y-187,0,714))
 c.save();c.translate(-X,-Y);rect(0,0,1720,1074,'#92bf50')
 let r=rngIV(771)
 for(let j=0;j<108;j++)oval(r()*1720,r()*1074,50+r()*90,25+r()*60,j%2?'#9ac852':'#8aba4c')
 let route=[[145,514],[185,238],[436,127],[680,241],[1030,245],[1264,162],[1590,286],[1520,519],[1574,688],[1322,914],[1008,794],[690,794],[587,895],[134,830],[145,514],[321,521],[684,521],[680,241],[684,794]]
 for(let w of [86,77]){c.beginPath();c.lineJoin='round';c.lineCap='round';for(let p of route)c.lineTo(...p);c.moveTo(1030,245);c.lineTo(1070,477);c.lineTo(1520,519);c.moveTo(1070,477);c.lineTo(1008,794);c.strokeStyle=w===86?'#708d43':'#f3d288';c.lineWidth=w;c.stroke()}
 // Pebbled banks and small clumps of leaves follow the edge of each trail.
 for(let i=1;i<route.length;i++){
 let [x,y]=route[i-1],[u,v]=route[i],l=Math.hypot(u-x,v-y)
 for(let j=0;j<l;j+=4)for(let d of [-1,1]){
 let k=(39+r()*12)*d,X=x+((u-x)*j+(v-y)*k)/l,Y=y+((v-y)*j-(u-x)*k)/l
 if(X<0||Y<0||abs(X-850)<88)continue
 oval(X,Y,4+r()*6,3+r()*3,j%3?'#8fbd4c':'#76a441');rect(X-2,Y-2,6,2,'#d7e76c')
 if(r()<.1)plant(j%3?6:9,X,Y,15+r()*19)}}
 for(let j=0;j<6400;j++){let x=r()*1720,y=r()*1074;if(abs(x-X-320)>325||abs(y-Y-180)>190)continue
 rect(x,y,3+j%5,2,j%3?'#fff69462':'#60421a33');if(j%12==0)rect(x+2,y-2,2,6,'#fffdc3')}
 for(let [x,y] of [[322,295],[656,146],[552,630],[252,681],[1010,378],[1330,820],[1580,130],[1188,372],[1160,886]]){
 shadow(x,y,18);rect(x-4,y-56,9,57,'#784052');rect(x-2,y-55,5,55,'#fffada')
 for(let j=1;j<=6;j++)rect(x-2,y-8*j,5,4,'#e34056')
 candy(0,x,y-50,1.95);plant(6,x-13,y+4,30);plant(10,x+12,y+6,30)}
 for(let j=0;j<1080;j+=4){
 let w=78+6*S(j*.032);rect(850-w-7,j,2*w+14,4,'#437652');rect(850-w,j,2*w,4,'#46c9cd');rect(856-w,j,2*w-12,4,'#309aca');rect(807+44*S(j*24+t*.8),j,24,2,'#94f4ec')}
 for(let j=0;j<56;j++){
 let y=j*20;if(abs(y-243)<62||abs(y-794)<62)continue
 for(let d of [-1,1]){let x=850+d*(80+6*S(y*.032))
 oval(x,y,10,5,'#216257');oval(x,y-2,9,4,'#668568');oval(x-2,y-3,6,2,'#b3b684')
 if(j%2)plant(j%4==1?4:9,x+9*d,y,22)}}
 for(let y of [243,794]){
 for(let j=0;j<19;j++){let x=755+10*j;rect(x,y-49,10,100,'#a43d50');rect(x,y-47,9,94,j%2?'#ff8b79':'#ffdfaa');rect(x,y-39,8,5,'#fff6cf')}
 for(let d of [-1,1]){
 let v=y+48*d;rect(753,v-2,194,12,'#722839')
 for(let j=0;j<24;j++){rect(754+8*j,v,8,7,j%2?'#ffefcd':'#e52d58');rect(754+8*j,v,8,2,j%2?'white':'#ff829a')}
 for(let x of [756,944]){rect(x-4,v-19,9,25,'#943346');rect(x-2,v-19,4,23,'#ffd991');candy(0,x,v-18,.9)}}}
 for(let [x,y,w,h] of islands91){
 shadow(x,y,w);oval(x,y,w,h,'#558e40')
 for(let j=-2;j<=2;j++)plant(abs(j),x+34*j,y-18,124-abs(j)*23,j<0?-1:1)
 for(let j=0;j<13;j++)plant([4,6,8,9,10][j%5],x+w*S(j*4),y+h*.61+10*S(j*7),35+j%4*10)}
 for(let j=0;j<130;j++){
 let x=j*103%1720,y=j*79%1074
 if(abs(x-850)<91||abs(x-X-320)>385||abs(y-Y-180)>295)continue
 plant([6,9,10,4,8][j%5],x,y,22+j%5*5);if(j%6==0)flutter(x+24*S(t+j),y-37+12*S(t*2+j),t+j,.8)}
 for(let j=0;j<16;j++)for(let x of [13,1710])plant(j%4,x,80+j*64,119+j%4*11)
 for(let j=0;j<25;j++)for(let y of [59,1080])plant(j%4,j*73,y,114+j%4*19)
 gifts91.forEach(([x,y],i)=>{if(!a.items.includes(i)){shadow(x,y,15);hutGlow(x,y-16,30,.56);candy(i%4,x,y-18+3*S(t*3+i),1.32)}})
 let q=ease85((a.give-.38)/.94)
 for(let d of [-1,1]){
 plant(8,1520+d*57,496,75,d);plant(6,1520+d*38,505,37);plant(10,1520+d*86,501,47)}
 shadow(1520,519,24);tile(a.give? (q<1?11:10):8+(t%4<1?2:0),1520,519-abs(S(a.give*7))*5,84)
 shadow(a.x,a.y,24)
 if(a.moving&&!a.give)run(a.x,a.y,Math.floor(a.walk/13)%8,a.dir,84)
 else talk93(a.x,a.y,90,a.dir,a.give&&!speech?2:null)
 hamper(a,a.x+27*a.dir+(1495-a.x-27*a.dir)*q,a.y-27-14*S(q*Math.PI))
 if(q===1)for(let i=0;i<8;i++)flutter(1520+59*S(i*3+t),475-70*S(i+t),t+i,.84)
 c.restore()
 if(speech||paused||a.give)return
 box(10,9,385,38);hamper(a,35,32)
 for(let j=0;j<4;j++){candy(j,77+j*59,29,.82);label(a.count[j]+'/3',103+j*59,29,12,white)}
 label('Ещё '+(12-a.items.length),349,29,13,gold);button('II',607,25,46,39,pause)
 if(ttl>0)label(toast,320,69,14)
 if(touch)drawStick()
 if(Math.hypot(a.x-1520,a.y-519)<=105)button((touch?'':'F   ·   ')+'Вручить',touch?484:320,322,211,45,'use',true,15)}

function rumble91(vol){
 if(!ctx||!db.fx||paused||voices.size>11)return
 let n=ctx.sampleRate,b=ctx.createBuffer(1,Math.floor(.79*n),n),a=b.getChannelData(0),phase=0,r=0
 for(let j=0;j<a.length;j++){
 let u=j/n;r=.96*r+.04*(Math.random()*2-1)
 phase+=6.283*(83+10*S(6*u)+3*S(25*u)+r*13)/n
 a[j]=Math.sin(Math.PI*j/a.length)**.68*(.65+.25*S(86*u+S(21*u))+r)*(.46*S(phase)+.27*S(2*phase+.3)+.12*S(3*phase)+r)}
 let o=ctx.createBufferSource();o.buffer=b;voice(o,1.66,.044*vol)}
function roots91(g){
 let v=document.createElement('canvas');v.width=560;v.height=332
 let b=v.getContext('2d');b.imageSmoothingQuality='high';b.drawImage(A.sick93,0,0,560,332)
 b.globalCompositeOperation='destination-in';b.scale(560,332)
 let m=b.createRadialGradient(.53,.57,.27,.53,.57,.428)
 m.addColorStop(0,'black');m.addColorStop(1,'transparent');b.fillStyle=m;b.fillRect(0,0,1,1)
 g.drawImage(v,801.55,96.46,278.45,165.1)}
function sunrise91(age){
 let f=ease85(age/4.15),y=144-32*f
 c.save();c.beginPath()
 for(let p of [[0,0],[640,0],[640,137],[175,135],[142,126],[132,123],[124,120],[114,126],[104,122],[90,115],[75,111],[0,136]])c.lineTo(...p)
 c.clip()
 let g=c.createRadialGradient(127,114,11,127,114,77)
 g.addColorStop(0,'#ffab71');g.addColorStop(.45,'#e28b86ef');g.addColorStop(1,'#96539a00')
 c.globalAlpha=1-ease85((f-.78)/.22);rect(48,33,164,152,g)
 c.globalAlpha=1;hutGlow(127,y,68,.49);oval(127,y,8,8,'#fffada');c.restore()
 c.save();c.globalCompositeOperation='multiply'
 let shade=c.createLinearGradient(115,72,360,360)
 for(let [n,color] of [[0,'#4e5288'],[.45,'#2f315d'],[1,'#221839']]){
 shade.addColorStop(n,color+R(255*(1-ease85((age-.45-n*1.45)/2.52))).toString(16).padStart(2,'0'))}
 rect(0,0,640,360,shade);c.restore()
 c.save();c.globalAlpha=.31*(1-f);let sh=c.createLinearGradient(427,270,627,332)
 sh.addColorStop(0,'#251935');sh.addColorStop(1,'#25193500')
 poly([360,256,505,245,640-48*f,289,573-70*f,327],sh,null);c.restore()
 c.save();c.globalCompositeOperation='screen';hutGlow(127,y,109,.45*f)
 if(f>.18)hutGlow(185+f*214,159+f*93,174,.22*S(Math.PI*f))
 c.restore()}
