const workScenes=['invite','work','loadCart']
const stations=['Бас','Рифф','Вокал','Ударные','Смеситель'],sx=[76,199,437,553,320],colors=['#e59bff','#ffbf48','#68ffeb','#ff8a75','#ffe360']
const orders=[
 null,['Лихой',[3,0,1],3],['Душевный',[2,1,2,0],4],['Разудалый',[1,3,0,2],4],['Экспериментальный',[3,2,1,0],5]]
const bonus={all:3,clean:3},seqs=['LRL','RLRRL','LLRLRR','RLLRRLRL','LRRLLRLRL']
const bassWidth=[.28,.196,.14,.105,.08],bassSpeed=[1.4,1.75,2.1,2.35,2.5]
const charts=[[1.35,2.4,3.45,4.5,5.55],[1.2,2,2.8,3.4,4,4.8,5.6],[],[1.2,1.9,2.45,3,3.7,4.15,4.6,5.3],[1.15,1.75,2.2,2.65,3.2,3.75,4.2,4.65,5.1,5.65]]
let w
function beginWork(resume=false){
 settled194=ventUntil194=stepBack194=0
 preloadBass134()
 if(!rehearsal&&!db.cleared)return
 db.stage=2
 let old=resume&&db.work
 w=old||{index:1,parts:[],paid:0,errors:0,blasts:0,time:0,hp:db.camp?.hp||maxHP(),x:81,mode:'walk',clock:0,immune:0,soot:0,dir:1}
 if(old&&!w.fiveOrders){
 // A v0.6 session may have the old station prompt or be waiting for the cart.
 if(w.mode=='ready'&&w.nextMode=='game'){w.mode='walk';w.clock=0}
 if(w.index==4&&w.mode=='final'){w.mode='walk';w.clock=0}
 }
 // Recipe ids 1..4 keep the original timing tables, 5 is the completion sentinel.
 if(w.index<1||w.delivery?.id===0)Object.assign(w,{index:1,parts:[],mode:'walk',delivery:null,clock:0})
 if(old&&(!w.beats&&(w.mode=='valve'||w.nextMode=='valve'&&w.mode=='ready'))){w.mode='steam';w.clock=0}
 w.bass134=false;w.fiveOrders=true;db.work=w;w.taught=w.taught||{}
 w.v=0;w.to=null;w.held=null;w.hp=Math.min(maxHP(),w.hp)
 if(old&&w.mode=='valve')w.grace=.85
 if(old&&w.mode=='game'){w.mode='walk';w.clock=0}
 if(old&&w.mode==='ready'&&w.nextMode==='fox'){w.mode='fox';w.clock=0;w.grace=0;w.foxX=199;w.foxD=w.x<199?1:-1;w.turnUntil=0;w.club=0}
 if(!old)w.invit=true
 go(w.invit?'invite':w.index==5&&!w.delivery?'loadCart':'work');save()}
function state(mode){
 const keepWalk=mode==='walk'&&w.mode==='cool'
 if(mode=='fox')Object.assign(w,{foxX:199,foxD:w.x<199?1:-1,turnUntil:0,club:0});w.mode=mode;w.clock=0;w.v=0;w.held=null;if(!['alarm','blast','cool'].includes(mode)){w.to=null;if(!keepWalk)clearInput86()}buttons=[];save()}
function award(id,value){
 if(db.earned.includes(id))return 0
 if(!db.meta.achievements.includes(id)){db.meta.achievements.push(id);if(id==='all')notice134(id,true)}db.earned.push(id);db.balance+=value;w.paid+=value;return value}
function dispatch(){
 stepBack194=t+.21
 w.delivery={z:0,id:w.index,paid:false}
 w.index++;w.parts=[];state(w.index==5?'final':'walk');sfx(66,.52,242);if(w.index==4)say([['НИКОДИМ','А этот особый драм я для Медведя задумал. Только силу его мы ещё не проверили. Береги крышку!']],()=>{})
}
function shipment(dt){
 let d=w.delivery;if(!d)return
 let z=d.z+=dt
 function passed(a){return z>=a&&z-dt<a}
 if(passed(.55)||passed(2.6)||passed(5.6))sfx(175,.19,63,'triangle')
 if(d.id<4&&passed(1.48)){noise(1.7,.26);tune([1174,1568,1174],.075)}
 if(!d.paid&&z>=3.28){
 d.paid=true
 let prize=award('barrel/'+[0,2,3,5,4][d.id],orders[d.id][2])
 if(d.id==4){prize+=award('all',bonus.all);if(!w.blasts)prize+=award('clean',bonus.clean)}
 w.prize=prize;save();if(prize)tune([659,831,988])
 if(d.id==3)notify('Особый драм! Береги крышку!')
 if(d.id==4)bearWarning()}
 if(z>=5.65||d.id==4&&z>=4.5){w.delivery=null;if(w.index==5)go('loadCart');save()}}
function nextStation(){return orders[w.index]?.[1][w.parts.length]??4}
function near(){return sx.findIndex(x=>abs(x-w.x)<43)}
function playable(i){return i===nextStation()&&(i!==4||!w.delivery)}
function workTap(e){
 if(w.mode=='fox'&&e.pointerType=='mouse'&&!e.button){workKey('attack');return}
 if(!['walk','alarm','blast'].includes(w.mode))return
 let b=canvas.getBoundingClientRect(),x=(e.clientX-b.left)*640/b.width,y=(e.clientY-b.top)*360/b.height
 if(w.mode!='walk'){w.to=clamp(x,26,614);return}
 if(y<138||y>294)return
 let i=sx.findIndex(v=>abs(x-v)<47);if(i<0)return
 w.to=sx[i];w.auto=true}
function startStation(i){if(w.mode!='walk'||i<0||i!==near())return;w.valveFault=false;
 if(i==4&&w.delivery)return notify('Заяц несёт бочку')
 if(!playable(i)){notify('Сейчас нужен '+stations[nextStation()].toLowerCase());return}
 w.i=i;w.step=0;w.dir=1;w.pitch=.47;w.good=w.bad=w.grace=0;w.hit=-1;state('game');sfx(360,.12,520)}
function inTune(){return abs(w.pitch-targetZone())<=widthWin()}
function singingFrame(){return inTune()?[1,2,3,2][Math.floor(w.good*7)%4]:0}
function widthWin(){return w.i==2?.145-.014*w.index:w.i==4?(.165-.018*w.index)*.7:bassWidth[w.index]/2}
function dial(){return w.i==2?w.pitch:1-abs(1-(w.clock*(w.i==4?(.56+w.index*.06)*1.4:.49*bassSpeed[w.index]))%2)}
function targetZone(){return w.i==2?.5+.105*S(w.clock*1.65):w.i==4?[.71,.27,.68][w.step]:[.6,.34,.72,.48,.64][w.index]}
function hitWindow(){return .19-w.index*.019}
const fuse=1.2,radius=106
function fail(){if(w.mode!='game')return;w.errors++;preloadBass134();w.bass134=false;state('alarm');tune([277,185,123])}
function success(){
 if(w.i==4){dispatch();return}
 w.parts.push(w.i);state('pipe')
 if(w.i==0){sfx(110,.85,44,'sawtooth',.012);sfx(82,.82,41)}
 tune([523,784],.14)}
function workKey(k){
 let use=['space','enter','use'].includes(k)
 if(w.mode=='ready'){
 if(use){w.taught[w.lesson]=true;state(w.nextMode);sfx(360,.12,520)}
 return}
 if(w.mode=='valve'){
 if(!['left','right'].includes(k)||w.grace>0)return
 let n=w.beats[w.step]
 if(!n||w.clock<(w.lockBeat||0))return
 if(w.clock<n.at-.205){w.lockBeat=w.clock+.17;valveError();return}
 valveHit(k==n.key);return}
 if(w.mode=='fox'&&k=='attack'){
 if(!(w.club>0)){w.club=.47;w.face=+!!keys.right-!!keys.left||w.dir;sfx(230,.13,65)}
 return}
 if(w.mode=='walk'&&use){if(near()===-1)notify('Подойди к станции');else startStation(near());return}
 if(['walk','alarm','blast','cool','fox'].includes(w.mode)&&['left','right'].includes(k)){keys[k]=true;w.to=null;return}
 if(w.mode!='game'||w.grace>0)return
 if(w.i==1){
 if(k!='left'&&k!='right')return
 if((k=='left'?'L':'R')!=seqs[w.index][w.step])return fail()
 let f=(k=='left'?330:495)*(w.step%3==2?1.125:1);sfx(f,.36);sfx(2*f,.13,f*2.02,'square',.004);w.hit=w.clock
 if(++w.step==seqs[w.index].length)success()
 }else if(use){
 if(w.i==2){w.held=k;return}
 if(w.i==3){
 let notes=charts[w.index]
 if(abs(w.clock-notes[w.step])>hitWindow())return fail()
 let n=w.step%4;w.hit=w.clock
 if(n==0)sfx(143,.3,36)
 if(n==1){noise(1.1,.24,.046);sfx(232,.14,152)}
 if(n==2)sfx(180,.28,71)
 if(n==3)noise(2.8,.35,.035)
 if(++w.step==notes.length)success()
 }else if(abs(dial()-targetZone())<=widthWin()){
 if(w.i==4)vent194()
 if(w.i==4&&++w.step<(w.index==4?3:2)){sfx(337,.16,528);noise(.42,.17)}else success()
 }else fail()}}
function workUp(k){if(w.mode=='game'&&w.i==2&&w.held===k)w.held=null}
function blast(){if(w.mode=='blast'||w.mode=='cool')return
 w.blasts++;if(w.i===0){if(!w.bass134)bassBoom09(0);w.bass134=false}else{sfx(126,.48,31);rustle(false);noise(1.3,.8,.04);sfx(99,.65,28,"sawtooth",.015)}
 if(abs(w.x-sx[w.i])<=radius&&w.immune<=0){
 w.hp--;w.soot=2.6;w.immune=2;w.x=clamp(w.x+(w.x>sx[w.i]?39:-39),28,612)
 if(!w.hp){if(db.lives){db.lives--;notify('Использована жизнь')}else{w.x=78;notify('К началу цеха • заказы сохранены')}
 w.hp=maxHP()}}
 if(w.i===3)w.throw09={at:w.time,x:w.x}
 state('blast')}
function tickWork(dt){
 if(scene=='invite'){
 if(age>=1&&age-dt<1)say([['ФЕОФАН','А поведай-ка, брат Никодим, как ты драм создаёшь?'],['НИКОДИМ','Айда, Феофанушка! Сам всё увидишь. Да вместе и сделаем!']],()=>{})
 if(age>1.15&&age-dt<=1.15)doorSound()
 if(age>3.1){w.invit=false;go('work');save();say([['НИКОДИМ','Подсоби нам с Михаилом, брат, драму наделать! Заказов нынче столько, что вдвоём не управиться.'],['НИКОДИМ','Я тебе сказывать буду, чего да сколько надобно, а ты уж следуй моим указаниям.']],()=>{})}
 return}
 if(scene=='loadCart'){
 if(age>.15&&age-dt<=.15)doorSound()
 if(age>=2.95&&age-dt<2.95)say([['НИКОДИМ','В телеге уже наш запас. Теперь погрузим свежий драм!'],['МЕДВЕДЬ','Грузите, братцы, всё, что сготовили! Уж я-то довезу!']],()=>{})
 if(age>=8.3&&age-dt<8.3)say([['ФЕОФАН','Всё на месте. В путь, к Ивану!']],()=>{})
 if(age>11.8){db.stats={...w};db.complete2=true;db.camp={...db.camp,hp:w.hp};db.work=null;go('result');save()}
 return}
 if(w.mode=='ready')return
 if(w.grace>0){w.grace-=dt;return}
 shipment(dt);if(scene!='work'||speech)return
 if(w.mode=='walk'&&Math.floor((t-dt)/14)!=Math.floor(t/14))sfx(244,.12,118)
 w.time+=dt;w.clock+=dt;artistTick09(dt);w.immune=Math.max(0,w.immune-dt);w.soot=Math.max(0,w.soot-dt)
 let z=w.clock
 switch(w.mode){
 case 'pipe':if(z>1.12){
 if(w.index==1&&w.parts.length==2){state('steal')}
 else if(w.index==3&&w.parts.length==2){w.step=0;w.pressure=.5;w.turn=0;w.startX=w.x;state('steam');noise(.65,.55)}
 else state('walk')}break
 case 'steal':
 if(z>=.62&&z-dt<.62)sfx(810,.25,327)
 if(z>1.18)teach('fox');break
 case 'steam':
 w.pressure=.48+.12*clamp(z/1.4,0,1);w.x=w.startX+(242-w.startX)*clamp(z/1.38,0,1)
 if(z>1.4){w.x=242;w.dir=1;startValve()}break
 case 'give':w.club=Math.max(0,(w.club||0)-dt);if(z>=1.5-1e-8){tune([587,784]);state('walk');notify('Рифф вернулся! За дело!')}break
 case 'valve':
 if(w.clock>w.beats[w.step]?.at+.205)valveHit(false)
 if(w.step==w.beats.length&&z>9.75){w.relief=t;state('walk');notify('Давление в норме!');tune([440,660])}
 break
 case 'game':
 if(w.i==2){
 w.pitch=clamp(w.pitch+dt*(w.held?.43:-.35),0,1)
 if(inTune())w.good+=dt
 else w.bad+=dt
 if(Math.floor(z*5)!=Math.floor((z-dt)*5)){
 let f=165+w.pitch*135;sfx(f,.36,f+9);sfx(3*f,.21,3*f+6,'sine',.006)}
 if(w.bad>1.45)fail();else if(w.good>=4+w.index*.6)success()}
 else if(w.i==3&&z>charts[w.index][w.step]+hitWindow())fail()
 else if(w.i==4&&w.index==4&&z>6)fail()
 break
 case 'blast':if(z>.47)state('cool');break
 case 'cool':if(z>1.45)state('walk');break
 case 'alarm':
 if(w.i===0&&!w.bass134&&z>=fuse-.18)w.bass134=bassBoom09(Math.max(0,fuse-z))
 if(z>=fuse-1e-8)blast();else if(Math.floor(z*5)!=Math.floor((z-dt)*5))sfx(430+z*250,.14,580+z*260);break}
 if(['walk','cool','alarm','blast','fox'].includes(w.mode)){
 let dx=w.to==null?+!!keys.right-!!keys.left:Math.sign(w.to-w.x)
 w.v=dx*(w.mode=='fox'?173:144);if(dx)w.dir=dx;w.x=clamp(w.x+w.v*dt,26,614)
 if(w.to!=null&&abs(w.to-w.x)<1.21){w.x=w.to;w.to=null;if(w.mode=='walk')startStation(near())}}
 if(w.mode=="fox")chaseTick(dt)
 if(Math.floor(w.time)!=Math.floor(w.time-dt))workAutosave137()}
let pendingWork137=false
function workAutosave137(){
 if(pendingWork137)return
 const owner=w
 pendingWork137=true
 const flush=()=>{
  pendingWork137=false
  if(scene==='work'&&w===owner&&db.work===owner)save()
 }
 if(window.requestIdleCallback)window.requestIdleCallback(flush,{timeout:500})
 else setTimeout(flush,0)
}
function panorama(){
 c.save();if(scene!='loadCart')c.translate(0,-7)
 forestVista(chapter.end-420);sprite('tree',35,290,380);sprite('tree',622,290,370,-1);home(330,278,true,scene=='invite'?clamp((age-1.13)*2,0,1):scene=='loadCart'?clamp(Math.min((age-.15)*2,(2.75-age)*2),0,1):0);ground(0,279,660,'land');c.restore()}
function journey(){
 panorama()
 if(scene=='invite'){
 let z=clamp((age-1.52)*.85,0,1)
 outdoorPets();if(!z)porchHeroes()
 else{let q=clamp(z*1.48,0,1);entering(287+50*q,272-22*q,q,true);entering(233+104*z,272-22*z,z,false)}
 if(age<1)label('Глава II   •   Ремесло',320,61,29,gold,'center','serif')
 if(age>2.65)rect(0,0,640,360,'rgba(24,12,39,'+clamp((age-2.65)*2,0,1)+')')
 return}
 let dist=-505*(1-clamp(age/2.95,0,1))**2+670*clamp((age-8.5)/3.2,0,1)**2,x=336+dist
 let seated=age>=8.3
 if(age<2.6){
 let q=clamp((age-.55)/1.62,0,1),b=clamp((age-1)/1.6,0,1)
 if(q>0&&q<1)run(337-195*q,253+23*q,Math.floor(t*10)%8,-1,83)
 if(q==1)talk93(142,276,89)
 if(b>0)nikWalk92(337-132*b,253+23*b,84,134*b,-1,b<.17?1:0)}
 else if(!seated){
 let u=clamp(age-7.3,0,1)
 if(speech)talk93(142,276,89);else pose('strum',1,142+147*u,276-80*u-30*S(u*Math.PI),86)
 pose('keys',1,205+171*u,276-72*u-30*S(u*Math.PI),81)}
 cartScene(x,280,1,dist,dist!==0,seated,true)
 animal(3,60+Math.max(0,dist),282,1,true);animal(7,223+Math.max(0,dist),289,1,true)
 bird(206+S(t*3)*63+Math.max(0,dist),122+S(t*5)*11,25,Math.cos(t*3)>0?1:-1)}
// One surface at output density. Keep source coordinates for the moving machinery.
let wall193
function studio193(){
 const {width,height}=canvas
 if(width*height>4200000){wall193=null;c.drawImage(A.workshop,0,0,640,360);return}
 if(!wall193||wall193.width!==width||wall193.height!==height){
  wall193=document.createElement('canvas')
  wall193.width=width;wall193.height=height
  const q=wall193.getContext('2d',{alpha:false})
  q.imageSmoothingEnabled=c.imageSmoothingEnabled
  q.imageSmoothingQuality=c.imageSmoothingQuality
  q.drawImage(A.workshop,0,0,width,height)
 }
 c.drawImage(wall193,0,0,640,360)
}
function drawWork(){
 if(scene!='work'){journey();return}
 let z=w.clock,m=w.mode,i=w.i,x=w.x,job=orders[Math.min(4,w.index)],alarm=m=='alarm',boom=m=='blast',roll=!!w.delivery,gift=w.delivery?.paid,hot=i==4&&m=='game'&&w.index==4
 c.save();if(boom&&!reduce)c.translate(R(3*S(t*120)),R(3*S(t*90)))
 studio193()
 let steam=m=='steam'||m=='valve'||m=='ready'&&w.nextMode=='valve'
 if(steam){
 let p=w.pressure,dx=R(p*4*S(t*55))
 studioPixels(260,179,112,88,260+dx,179,112,88)
 let lift=R(p*13*abs(S(t*14)))
 oval(320+dx,189,34,6,'#5b291b');oval(320+dx,187-lift,34,7,ink)
 oval(320+dx,185-lift,31,5,'#c4762e');oval(320+dx,182-lift,16,3,gold)
 if(p>.26)for(let j=0;j<11*p;j++){let v=(t*1.6+j*.32)%1;oval(343+S(j*14)*16,187-v*64,3+8*v,5+8*v,'#fff1d690')}}
 rig(steam)
 
 drummer09()
 x-=w.offset09||0
 if(hot||steam){for(let a of [266,369]){let dx=R((steam?w.pressure*4:2)*S(t*52));studioPixels(a-6,181,14,46,a-6+dx,181,14,46)}
 for(let j=0;j<6;j++)oval(292+j*11,262,3,3,S(t*26+j)>0?gold:'#f13527')}
 for(let j=0;j<18;j++){let v=(15*t+j*11)%140;rect(44+(j*127)%541,176-v,2,2,'#ffec9eaa')}
 for(let a of [50.5,107.5])cone81(A.workshop,a,221,20,0,0,1,1)
 equalizer(290,124,60,19)
 for(let [a,b,r] of [[281,190,17],[289,242,14]]){
 if(a===289&&(steam||i===4&&m==='game'))continue
 c.save();c.translate(a,b);c.rotate(t*(a==281?.9:-1.12));for(let j=0;j<6;j++){rect(0,-1,r,2,'#ffb61b');c.rotate(Math.PI/3)}c.restore()}
 const mixing=i===4&&m==='game',handling=mixing||m==='valve'
 if(mixing)settled194=(.5-.5*Math.cos(Math.PI*dial()))*Math.PI*1.48
 else if(steam)settled194=valveAngle194()
 const angle=settled194
 wheel09(steam||mixing,angle)
 if(t<ventUntil194)releaseSteam194(ventUntil194-t)
 const steppingBack=stepBack194>t&&w.delivery&&abs(w.x-316)>4
 if(steppingBack)x+=(316-x)*ease85((stepBack194-t)/.21)
 if(mixing){
  // Move only the drawing anchor. The input and blast coordinates stay in workshop space.
  x+=(316-x)*ease85(clamp(z/.21,0,1))
 }
 for(let j=0;j<4;j++){let u=(t*.63+j*.25)%1;oval(352+u*13,211-38*u,3+u*5,3+u*5,'rgba(255,244,218,'+(.35-u*.35)+')')}
 let scare=alarm||boom||hot||steam
 if(alarm){
 let px=sx[i]-45

 rect(px,184,90,82,'rgba(250,35,13,'+(.18+.13*S(t*36))+')')}
 act(3,scare?1:roll&&w.delivery.z<.6?3:t%6<1.6?[0,1,2,1][Math.floor(t%6*2.5)]:0,320,117,73)
 let u=(t*.34)%1
 framePose(2,1+Math.floor(t*7)%4,125+77*(.5-.5*Math.cos(u*6.28)),136-abs(S(u*6.28))*19,44,u<.5?1:-1)

 let jump=Math.max(0,S(t*3.9))
 framePose(3,jump>.6?2:jump>.25?1:0,398,151-jump*19,42,-1)
 let thief=m=='fox'||m=='steal'||m=='give'||m=='ready'&&w.nextMode=='fox'
 if(!thief)pose('vixen',scare?1:Math.floor(t*.92)%4,535,150,52,-1)
 bird(580,126+S(t*4)*6,31,-1,true,true)
 framePose(1,1+Math.floor(t*6)%4,93+40*S(t*.93),152,43,Math.cos(t*.93)>0?1:-1)
 shipping(x,scare,hot)
 if(m=='pipe'){let a=clamp(z/.92,0,1);for(let n=0;n<4;n++){let b=clamp(a-n*.057,0,1);label('♪',sx[i]+(320-sx[i])*b,195-45*S(b*3.14),22,colors[i])}}
 for(let j=0;j<5;j++)plaque09(j)
 shadow(x,284,26)
 let cadence=Math.floor(t*7)%4
 if(steppingBack&&!speech)run(x,284,Math.floor(t*16)%8,Math.sign(w.x-316),85)
 else if(handling&&!speech){
  if(mixing&&z<.21&&abs(w.x-316)>4)run(x,284,Math.floor(z*16)%8,Math.sign(316-w.x),85)
  else grip194(mixing?-1:1,angle)
 }
 else if(speech)talk93(x,284,87,w.dir)
 else if(w.offset09>1&&(m==='pipe'&&z>.52||m==='game'&&x>491||alarm))run(x,284,Math.floor(t*13)%8,m==='game'?-1:1,87)
 else if((m=='fox'||m=='give')&&w.club>.05){
 let k=Math.min(2,Math.floor((.47-w.club)*7)),d=w.face
 sprite('swing'+k,x+(k==1?19:5)*d,284,k==2?72:81,d)}
 else if(w.soot>0&&!steam&&m!="game"){if(w.soot<1.4)for(let k=0;k<8;k++)rect(x+19*S(k*33),234+(t*102+18*k)%49,3,3,ink);act(2,w.soot>1.3?Math.floor(t*6)%2:w.soot>.55?2:3,x,284,84,w.dir)
 for(let n=0;n<6;n++)oval(x+S(t*4+n)*17,204-(t*19+5*n)%32,5,5,'#433444b5')}
 else if(m=='game'||m=='pipe'&&z<.38){
  if(i==0)pose('strum',cadence,x,284,91)
  else if(i==2)act(0,singingFrame(),x,284,85)
  else gesture09(conduct09(),x)
 }
 else if(steam){
  if(m=='steam'&&z<1.38)run(x,284,Math.floor(t*10)%8,Math.sign(242-w.startX)||1,85)
  else gesture09(8,x)
 }
 else if(abs(w.v)>0)run(x,284,Math.floor(t*(m=="fox"?11:14))%8,w.dir,87)
 else pose('strum',gift||roll?cadence:1,x,284,87,w.dir)
 if(w.throw09)sticks09()
 if(thief)drawThief(m,z)
 if(alarm||boom){
 let edge=sx[i]-radius
 rect(edge,188,radius*2,98,boom?'#ff8b2755':'#e41b1938')
 rect(edge,282,radius*2,5,'#ff4323')
 for(let x of [edge,edge+2*radius])rect(x-1,186,3,101,'#ffe66e')
 for(let j=0;j<17;j++){let r=boom?radius*clamp(z/.24,0,1):20+30*S(t*11+j);rect(sx[i]+r*S(13*j),220+r*Math.cos(13*j),5,4,j%2?'#ff5922':gold)}
 if(boom){if(!reduce&&z<.1)rect(0,0,640,360,'#ffe9b680')
 for(let j=0;j<7;j++)oval(sx[i]+S(j*92)*z*123,223-z*(58+j*18),5+z*28,6+z*24,'#71647794')
 oval(sx[i],221,radius*clamp(z/.16,0,1),z*132,'#ffde8066');label('БУМ!',sx[i],208-z*75,29,gold)}}
 c.restore()
 box(3,4,154,43);c.drawImage(A.strum0,52,2,127,122,10,9,36,33)
 for(let j=0;j<maxHP();j++)heart(56+j%3*18,maxHP()>3?17+Math.floor(j/3)*17:25,j<w.hp,.82)
 label('×'+db.lives,125,26,15)
 box(158,4,316,43)
 if(steam){
 label('Давление   '+R(w.pressure*100)+'%',316,17,15,w.pressure>.74?'#ff7553':gold)
 rect(174,29,284,9,ink);rect(174,29,284*w.pressure,9,w.pressure>.74?'#ff4429':w.pressure<.32?'#71f65e':gold)
 }else{label((Math.min(w.index,4))+'/4   '+job[0],314,17,15,gold)
 let recipe=[...job[1],4]
 recipe.forEach((v,j)=>{let a=316+(j-(recipe.length-1)/2)*60
 if(j==w.parts.length)rect(a-28,25,56,16,'#a53521')
 label(['Бас','Рифф','Голос','Бит','Смесь'][v],a,34,12,j<w.parts.length?'#7fff89':j==w.parts.length?gold:white)})
 }
 box(474,4,78,43);prop(0,493,38,25);label(levelCaps(w),528,27,15)
 button(db.volume?'♫':'×',573,26,40,41,()=>{db.volume=db.volume?0:6;audio();save()})
 button('II',615,26,40,41,pause)
 if(gift)label(w.prize?'+'+w.prize+' мух.':'Оплачено',565,193,16,gold)
 if(!speech&&w.grace>0&&m!='ready')label('Приготовься…',320,186,19,gold)
 if(speech)return
 if(m=='ready'){instructions();return}
 if(m=='game'){challenge();return}
 if(m=='valve'){valveUI();return}
 if(m=='fox'){
 if(w.clock<3.6){box(85,68,470,44);label('Никодим  ·  Ай, плутовка! Компонент утащила!',320,81,14,gold);label('Догони её, Феофанушка!',320,99,14)}
 button('',44,324,74,60,'left');button('',126,324,74,60,'right')
 button(touch?'Удар':'E / X  Удар',557,324,148,60,'attack',true)
 label('Догони лису и ударь балалайкой!',323,325,15,gold);return}
 if(['walk','alarm','blast','cool'].includes(m)){
 button('',44,324,74,60,'left');button('',126,324,74,60,'right')
 let n=near(),ready=playable(n)
 if(m=='walk')button(touch?'Действие':'F   Действие',552,324,159,60,'use',alarm||ready,17)
 label(alarm?'Беги за красную зону!  '+(fuse-z).toFixed(1):boom?'Взрыв!':m=='cool'?'Охлаждение…':ttl>0?toast:ready?'Запустить • '+stations[n]:'Дальше • '+stations[nextStation()],318,324,16,alarm?'#ff935f':gold)
 }else{box(107,299,426,50)
 label(gift?(w.prize?'Заказ принят!   +'+w.prize+' мухоморов':'Заказ уже оплачен'):m=='steam'?'Давление растёт!':m=='steal'?'Лиса у пульта!':m=='give'?'Лиса возвращает рифф':m=='bird'?'Новый заказ • '+job[0]:roll?z<2.3?'Везём бочку на склад':'Ёж проверяет заказ…':boom?'Перегрузка!':'Звук поступает в смеситель',320,325,17,gold)}}
function challenge(){
 let i=w.i
 box(4,292,632,66)
 if(i==1){
 button('',56,325,84,54,'left');button('',584,325,84,54,'right')
 label('Сыграй стрелками слева направо',320,310,14)
 let line=seqs[w.index]
 for(let j=0;j<line.length;j++){let x=320+(j-(line.length-1)/2)*44,d=line[j]=='L'?-1:1,col=j<w.step?'#82ff9b':j==w.step?gold:white;rect(x-9,333,18,5,col);poly([x+d*12,335,x+d,326,x+d,344],col,null)}
 return}
 let msg=i==0?'Пуск на зелёном • поймай бас':i==2?'Жми / отпускай • держи голос  '+Math.max(0,4+w.index*.6-w.good).toFixed(1)+' с':i==3?'Удар на белой метке   '+w.step+' / '+charts[w.index].length:w.step==2?'Закрой крышку!   '+(6-w.clock).toFixed(1)+' с':(w.index==4?'Пуск на зелёном • '+Math.max(0,6-w.clock).toFixed(1)+' с • ':'Пуск на зелёном   ')+(w.step+1)+' / '+(w.index==4?3:2)
 label(msg,217,310,14,gold)
 let a=i==3?.5:targetZone(),b=i==3?hitWindow()*.45:widthWin()
 rect(27,328,388,14,'#613143');rect(27+388*(a-b),328,776*b,14,'#2fcc76')
 if(i==2)rect(27,346,388*w.bad/1.45,3,'#ff5531')
 if(i==3){for(let j=w.step;j<charts[w.index].length;j++){let u=.5+(w.clock-charts[w.index][j])*.45;if(u>=0&&u<=1)oval(27+388*u,335,7,8,colors[j%4])}
 rect(219,324,3,22,white)}
 else rect(24+388*clamp(dial(),0,1),323,6,23,white)
 button((touch?'':'F   ')+(i==2?w.held?'Отпусти':'Держи':i==3?'Удар':'Пуск'),528,325,194,54,'use',true,18)}

function keg(x,y,id,h=39){
 if(id===4){
  const img=image152('art/feast/star.png')
  if(img){
   const width=h*img.naturalWidth/img.naturalHeight
   c.drawImage(img,x-width/2,y-h,width,h)
   return
  }
 }
 prop(1,x,y,h)
 if(id<0)oval(x,y-35,12,3,'#452133')}
function shipping(x,scare,hot){
 let d=w.delivery,z=d?.z||0,k=Math.floor(t*9)%4
 if(d&&d.id<4&&z<1.48)courier06(657-220*z,88+S(t*4)*4,43,t,-1)
 else{
 let a=d&&d.id<4?345+230*(z-1.48):176+S(t*1.7)*31
 if(a<677)bird(a,98+S(t*4)*7,25,1)
 if(d&&d.id<4&&z<2.1){rect(328,89,20,13,white);poly([328,89,338,97,348,89],gold)}}
 act(5,d&&z>2.6?Math.min(3,(z-2.6)*6):Math.floor(t*1.4)%2,610,286,56)
 if(!d){keg(379,266-(hot?abs(S(t*12))*12:0),-1);pose('hop',scare?0:Math.floor(t*2.7)%4,349,283,45);return}
 let pickup=z<.55,out=z<2.6,q=clamp((z-.55)/2.05,0,1),r=clamp((z-3.1)/2.5,0,1)
 let a=379+171*(q-r),y=266+15*(q-r)-(!pickup&&z<5.55?6:0)
 if(pickup)rect(378,224,4,13,gold)
 act(4,k,a+(out?-30:30),y+9,47,out?1:-1)
 if(out||z>=3.1&&d.id<4)keg(a,y,out?d.id:-1)
 if(z>=2.6&&z<3.28&&!db.earned.includes('barrel/'+[0,2,3,5,4][d.id])){let u=(z-2.6)/.68;prop(0,594+(x-594)*u,237-u*21-54*S(u*3.14),27)}}

function teach(mode){
 if(mode==='fox'){w.grace=0;w.nextMode=null;w.taught.fox=true;state('fox');return}
 w.lesson=mode=='game'?stations[w.i]:mode;w.nextMode=mode;w.grace=0;state('ready')
}
function instructions(){
 let mode=w.nextMode,again=w.taught[w.lesson]
 let [title,how,goal]=mode=='fox'?['Догони лису!','Стрелками беги за лисой. Подберись поближе!','Ударь балалайкой — E, X, левая кнопка мыши или «Удар».']:['Перегрузка!','Беги за красную зону!','Через 1,2 с произойдёт взрыв.']
 let short=again
 box(30,short?194:144,580,short?155:205)
 label(title,320,short?218:171,19,gold)
 label(how,320,short?253:204,14)
 if(!short){label(goal,320,231,14);label('Собранные части рецепта сохранятся.',320,259,14,gold)}
 button('Готов  •  F / А',320,306,236,48,'use',true,17)}
function rig(steam){
 // Replace the static decks with a walnut counter; both discs are in the DJ cells.
 rect(256,94,128,16,'#3b1720')
 for(let j=0;j<4;j++){rect(258,95+j*4,124,2,'#763426');rect(262+j%2*78,95+j*4,34,1,'#b8602a')}
 for(let [x,y,a,b] of [[255,137,15,54],[259,184,22,12]]){
 for(let [i,col] of [[0,ink],[2,'#82351b'],[4,'#de722b'],[5,'#ffcb64']])rect(x+i,y+i,a-i*2,b-i*2,col)}
 for(let y of [145,178,188]){rect(253,y,19,6,ink);rect(254,y+1,17,3,'#ff9b32')}
 let n=steam?(w.mode=='steam'?Math.floor(t*8)%4:w.flash>w.clock?(w.turnDir==1?3:1):Math.floor(t*3)%2*2):t-w.relief<1?0:Math.floor(t*1.6)%4
 if(!steam)act(10,n,250,151,57)
 if(steam){
 for(let j=0;j<2+11*w.pressure;j++){let v=(t*1.5+j*.17)%1;oval(275+S(j*17)*9+v*15,186-v*69,3+v*10,3+v*9,'#ffefe59a')}
 act(10,n,245,151,73)
 oval(263,181,5,5,S(t*24)>0?'#ff2400':gold)}
}

function startValve(){
 let pattern=['LRRLRLLRLR','RLLRRLRLLR','LRLRRLLRRL','RLRLLRRLRL'][Math.floor(Math.random()*4)]
 w.beats=Array.from(pattern,(v,j)=>({at:1.36+j*.89,key:v=='L'?'left':'right'}))
 w.turnDir=0;w.step=w.lockBeat=w.flash=0;w.turn=0;w.pressure=.60;state('valve')
 say([['НИКОДИМ','Феофанушка! Драм разбушевался! Подсоби бобру, покуда крышку не сорвало!']],()=>{})}
function valveError(){
 w.errors++;w.pressure+=.153;w.flash=w.clock+.29;w.turnDir=0
 noise(.76,.18);sfx(175,.21,69)
 if(w.pressure>=1){w.i=4;w.valveFault=true;w.immune=0;blast()}}
function valveHit(good){
 let n=w.beats[w.step++]
 if(!good){valveError();return}
 vent194()
 w.turnDir=n.key=='left'?-1:1;w.turn+=w.turnDir*1.06;w.pressure=Math.max(.035,w.pressure-.084)
 w.flash=w.clock+.30;sfx(w.turnDir<0?330:494,.18,660);noise(.55,.07,.01)}
function valveUI(){
 let ok=w.flash>w.clock?(w.turnDir?'#7cff8a':'#ff5040'):gold
 box(3,291,634,68);button('',48,325,78,55,'left');button('',592,325,78,55,'right')
 label('Жми стрелку в зелёной зоне    '+w.step+' / 10',320,307,14,ok)
 rect(106,323,426,23,'#502b32');rect(179,319,62,31,'#247541');rect(209,318,2,33,white)
 for(let j=w.step;j<w.beats.length;j++){
 let n=w.beats[j],x=210+(n.at-w.clock)*150,d=n.key=='left'?-1:1
 if(x>518)break
 let col=abs(x-210)<31?'#adff74':gold;rect(x-10,331,20,6,col);poly([x+14*d,334,x+d,323,x+d,345],col,null)}}

function outdoorPets(){
 // panorama() places the turf at 279 - 7. The idle frames already
 // include their own foot pivots. Keep the low animals in the front row.
 for(const [i,x,y] of [[5,32,247],[1,156,253],[0,26,270],[3,86,269],[7,150,270],
                        [2,52,274],[6,116,274],[4,184,272],[8,211,274]])
  animal(i,x,y,1,i===1||i===5)}
function porchHeroes(){
 porchPose(true,287,272);porchPose(false,233,272)}
function cartScene(x,y,r,dist,moving,seated,loading=false){
 c.save();c.translate(R(x),R(y));c.scale(r,r)
 let sway=moving?R(2*S(dist/10)):0
 shadow(0,0,118);shadow(158,0,43)
 let phase=moving?Math.floor(abs(dist)/12)%4:0
 let hip=-42+[0,-2,1,-1][phase]
 function line(points,k,width){
 c.beginPath();c.moveTo(...points[0]);for(let a of points.slice(1))c.lineTo(...a)
 c.lineJoin=c.lineCap='round';c.lineWidth=width;c.strokeStyle=k;c.stroke()}
 function rail(y,end){let path=[[52,y+sway],[110,y],[end,hip+y+39]]
 line(path,'#321724',8);line(path,'#995129',5);line(path.map(([x,v])=>[x,v-1]),'#eda950',2)}
 rail(-55,158)
 act(8,phase,161,0,111)
 rail(-39,139)
 for(let path of [[[139,hip],[151,hip-17],[162,hip-24]],[[139,hip],[153,hip+5],[171,hip+2],[181,hip-4]]]){
 line(path,'#35151a',7);line(path,'#954728',4);line(path,'#cb7642',1)}
 oval(139,hip,6,6,ink);oval(139,hip,5,5,gold);oval(139,hip,2,2,'#633021')
 c.save();c.beginPath();c.rect(-130,-123,193,140);c.clip();prop(4,0,sway,104);c.restore()
 for(let z of [-74,33]){c.save();c.translate(z,-29);// The opaque wheel spans 196 of 204 source rows. Travel is in cart-local units.
 c.rotate(dist/(loading||db.stage!==2?26:28*196/204));prop(2,0,28,56);c.restore()}
 if(seated){
 stamp('seat',4+[0,1,2,3,2,1][Math.floor(t*(moving?7:2))%6],-47,-84+sway,86)
 stamp('seat',moving?1:0,40,-76+sway,76)}
 for(let j=0;j<2;j++)keg(-86+j*26,-83+sway,0,30)
 for(let j=1;j<=4;j++){
 let a=loading?clamp((age-3.18-(j-1)*.98)/.91,0,1):1
 if(a==0)continue
 let bx=(-28+(j-1)*31)*a,by=-31-52*a-24*S(a*Math.PI)+sway
 keg(bx,by,j,30)
 if(a<1)act(4,Math.floor(t*8)%4,bx-23,by+9,43)}
 if(!loading||age>=7.03){
 let v=loading?clamp((age-7.03)/.73,0,1):1
 pose('hop',v<1?Math.floor(v*4):0,42-129*v,-74-37*v-56*S(Math.PI*v)+sway,46,-1)}
 c.restore()}

function chaseTick(dt){
 if(w.foxX==null)Object.assign(w,{foxX:199,foxD:1,turnUntil:0})
 let z=w.clock,gap=w.foxX-w.x
 if(z>=w.turnUntil&&abs(gap)<142&&gap*w.foxD<0)w.foxD*=-1
 let speed=138+39*Math.max(0,1-z)-clamp((z-5)*7,0,38)
 w.foxX+=dt*speed*w.foxD
 if(w.foxX>=591||w.foxX<=49){
 w.foxX=clamp(w.foxX,49,591);w.foxD*=-1;w.turnUntil=z+1.12}
 w.club=Math.max(0,(w.club||0)-dt)
 let reach=(w.foxX-w.x)*w.face
 if(w.club<=.323&&w.club>.185&&reach>=-17&&reach<=78){
 state('give');noise(.08,.27);sfx(480,.23,88);sfx(840,.18,1420)}}
function drawThief(m,z){
 let stunned=m=='give',run=m=='fox',x=w.foxX||(stunned?548:199),d=w.foxD||1
 let frame=run?[0,1,2,1][Math.floor(z*12)%4]:3,y=284
 if(stunned){
 let n=Math.min(11,Math.floor(z*8))
 frame=[1,2,0,1,3,3,3,1,3,3,3,3][n];y-=[1,11,14,7,0,2,0,0,3,0,0,0][n]}
 shadow(x,284,25);pose('vixen',frame,x,y,60,m=='steal'&&z<.38?-1:d)
 if(stunned)for(let j=0;j<5;j++){
 let a=j*1.257+z*9,u=x+d*8+23*Math.cos(a),v=y-68+6*S(a)
 poly([u,v-7,u+2,v-2,u+7,v-2,u+3,v+1,u+4,v+6,u,v+3,u-4,v+6,u-3,v+1,u-7,v-2,u-2,v-2],gold,ink);rect(u-1,v-1,3,3,white)}
 let r=stunned?clamp((z-1)/.5,0,1):0,grab=m=='steal'?clamp((z-.55)/.35,0,1):1
 label('♫',199+(x+26*d-199)*grab*(1-r),204+(y-237)*grab*(1-r)-72*S(r*Math.PI),22,colors[1])}
function bearWarning(){
 say([['НИКОДИМ','Только Медведю этот драм не давай!']],()=>{})
 Object.assign(speech,{peek:true,start:t})
 sfx(147,.23,389,'sine',.032)}
function showPeek(){
 let z=t-speech.start,i=[.14,.28,.44,.78,.99,1.22,1.55,1.82,1.96,2.38,2.55,2.74].findIndex(x=>z<x)
 if(i<0)return
 let floor=272+(i==0?R(38*(1-z/.14)):i==11?R(54*(z-2.55)/.19):0)
 c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high'
 c.drawImage(A['peek'+i],508,floor-132,132,132);c.restore()}

// Workshop performance. All durations use the chapter clock, including pauses.
function artistTick09(dt){
 const play=w.mode==='game'&&w.i===3,finish=w.mode==='pipe'&&w.i===3
 const ready=play||w.mode==='walk'&&nextStation()===3||finish&&w.clock<.19
 w.lift09=clamp((w.lift09||0)+(ready?dt:-dt)*1.75,0,1)
 const offset=play||finish&&w.clock<.52?w.x-489:0
 w.offset09=(w.offset09||0)+clamp(offset-(w.offset09||0),-255*dt,255*dt)
 if(w.throw09&&w.time-w.throw09.at>=1.88)delete w.throw09
}
function cell09(sheet,n,x,y,size){
 const a=R((n%4)*313.5),b=R((n>>2)*313.5)
 c.drawImage(sheet,a,b,313,313,R(x),R(y),size,size)
}
function drummer09(){
 const lift=w.lift09||0,playing=w.i===3&&w.mode==='game'
 const elapsed=playing?w.clock-w.hit:w.mode==='pipe'&&w.i===3?w.clock:1
 let n=lift?R(1+lift*5):Math.floor(w.time*.55)%2,flip=false
 if(elapsed<.19)n=elapsed<.094?(w.step%2?8:10):9
 else if(playing&&charts[w.index][w.step]-w.clock<.25)n=7
 if(w.throw09){
  const u=w.time-w.throw09.at
  n=u<.16?11:u<.51?12:u<.74?13:u<1.22?14:u<1.77?15:0
  flip=n===12?w.throw09.x<561:n===14&&w.throw09.x>561
 }
 shadow(561,268,42)
 c.save();c.translate(561,268);if(flip)c.scale(-1,1)
 cell09(A.kit09,n,-49,-94,98);c.restore()
 // Leather spare holder against the kick drum.
 oval(561,265,14,3,'#321524')
 if(!w.throw09||w.time-w.throw09.at<1.22||w.time-w.throw09.at>=1.77){
  for(let j of [-1,1])stick09(561+6*j,262,j*1.45)
 }
 rect(550,259,22,6,'#532123');rect(550,259,22,1,'#da8638')
 for(let j of [-1,1])oval(561+j*8,263,1,1,gold)
}
function stick09(x,y,angle){
 c.save();c.translate(x,y);c.rotate(angle)
 rect(-10,-1,20,3,'#43201a');rect(-10,0,20,1,'#ffcb73');oval(10,0,1.3,1,gold);c.restore()
}
function sticks09(){
 const u=w.time-w.throw09.at,d=w.throw09.x>561?1:-1
 for(const j of [-1,1]){
  const p=clamp((u-.74)/(.58+j*.05),0,1)
  if(u>=.74&&u<1.65){
   c.save();c.globalAlpha*=clamp((1.65-u)*4,0,1)
   stick09(561+d*(36+p*(47+j*9)),204+j*6+(78-j*6)*p-119*p*(1-p),d*(.4+p*8.9));c.restore()
  }
  if(u>=1.22&&u<1.77){
   let q=clamp((u-1.42)/.35,0,1)
   stick09(561+j*(6+4*q),262-32*q,j*1.45*(1-q))
  }
 }
}
function gesture09(n,x){
 const centers=[166,165,161,158,159,158,158,158,151,151,151,151,151,151,151,151]
 cell09(A.gestures09,n,x-centers[n]*.29,196,91)
}
function conduct09(){
 const elapsed=w.mode==='pipe'?w.clock:w.clock-w.hit
 if(elapsed<.36)return [5,6,6,7,2,3][Math.floor(elapsed/.06)]
 if(w.i===3&&w.mode==='game'&&charts[w.index][w.step]-w.clock<.23)return 4
 return [1,2,3,4,3,2,1,0][Math.floor(w.clock*8)%8]
}
// Cache the five engraved labels only. The directional cue still moves each frame.
const plates137=[]
function plaque09(j){
 const a=sx[j],active=nextStation()===j
 const key=[canvas.width,canvas.height,active,w.mode==='alarm'&&w.i===j,w.parts.includes(j)].join('/')
 let plate=plates137[j]
 if(plate?.key!==key){
  const g=document.createElement('canvas'),out=c
  g.width=Math.ceil(116*canvas.width/640);g.height=Math.ceil(34*canvas.height/360)
  try{
   c=g.getContext('2d');c.scale(g.width/116,g.height/34);c.translate(58-a,-146)
   engrave137(j)
  }finally{c=out}
  plate=plates137[j]={key,g}
 }
 c.drawImage(plate.g,a-58,146,116,34)
 if(active&&w.mode==='walk'&&!speech){
  label(touch?'Коснись':'F / А',a,140,13,gold)
  const h=186+S(t*5)*3;poly([a-7,h-5,a+7,h-5,a,h+3],gold)
 }
}
function engrave137(j){
 const a=sx[j],b=j===4?54:j===3?48:41,y=166
 const active=nextStation()===j,alert=w.mode==='alarm'&&w.i===j
 const col=alert?'#ff5335':w.parts.includes(j)?'#92f38c':colors[j]
 const trim=active?'#ffcd68':['#bf9471','#ce8442','#99beae','#db9257','#caac66'][j]
 function bevel(r,fill,edge){
  let x=b-r,h=12-r
  poly([a-x,y-h+5,a-x+5,y-h,a+x-5,y-h,a+x,y-h+5,a+x,y+h-5,a+x-5,y+h,a-x+5,y+h,a-x,y+h-5],fill,edge,1)
 }
 for(let d of [-1,1]){rect(a+d*(b-10)-2,149,5,10,'#45211c');rect(a+d*(b-10)-1,150,2,7,trim)}
 bevel(0,'#49241a','#230f19');bevel(1,trim,'#844620')
 bevel(3,alert?'#83221a':active?'#582a19':j%2?'#361b1c':'#242031','#23121b')
 for(let d of [-1,1]){
  let x=a+d*(b-7)
  oval(x,y,3,4,'#200f18');oval(x,y,2,3,col);oval(x-.5,y-1,.8,1,white)
  rect(a-14,y+d*10,28,1,active?gold:trim)
 }
 label(stations[j],a,y,13,active?gold:col)
}
function valveProgress09(){
 return w.mode==='valve'&&w.turnDir?clamp(1-(w.flash-w.clock)/.3,0,1):1
}
function valveAngle194(){
 const u=clamp((valveProgress09()-.12)/.65,0,1)
 return (w.turn||0)-(w.turnDir||0)*1.06*(1-u*u*(3-2*u))
}
let ventUntil194=0,settled194=0,stepBack194=0
function vent194(){ventUntil194=t+.58}
function releaseSteam194(left){
 const elapsed=.58-left
 // Blow-off neck at the top flange of the copper riser.
 for(let j=0;j<14;j++){
  const u=(elapsed-j*.014)/.39
  if(u<0||u>1)continue
  const x=263-u*(20+9*S(j*13))+S(9*u+j)*u*6,y=190-u*(54+8*S(j))
  c.save();c.globalAlpha=.72*(1-u)
  oval(x,y,2+9*u,4+7*u,'#fff6dd')
  oval(x+2*u,y-3*u,1+6*u,2+4*u,white);c.restore()
 }
}
function crank194(angle){return [279+10*Math.cos(angle),241+10*S(angle)]}
// Keep the shoes planted. The shoulder leans with the weight of the
// stroke. Two fixed bone lengths solve the elbow from the moving wrist.
function arm194(dir,angle){
 const [x,y]=crank194(angle),foot=279-dir*37,scale=91/313
 const body=.15+.135*dir*Math.cos(angle)+.024*S(angle)
 const sx=scale*(34*Math.cos(body)+126*S(body))
 const sy=scale*(-45+34*S(body)-126*Math.cos(body))
 const wrist=.16*S(angle)*dir
 const wx=(x-foot)*dir-scale*(14*Math.cos(wrist)+6*S(wrist))
 const wy=y-284-scale*(14*S(wrist)-6*Math.cos(wrist))
 const dx=wx-sx,dy=wy-sy,d=Math.hypot(dx,dy)
 const upper=13.6,lower=11.6
 const lift=Math.atan2(dy,dx)+Math.acos(clamp((d*d+upper*upper-lower*lower)/(2*d*upper),-1,1))
 const ex=sx+upper*Math.cos(lift),ey=sy+upper*S(lift)
 return {foot,sx,sy,ex,ey,wx,wy,lift,fore:Math.atan2(wy-ey,wx-ex),scale,body,wrist}
}
function grip194(dir,angle){
 const [x,y]=crank194(angle),{foot,sx,sy,ex,ey,wx,wy,lift,fore,scale,body,wrist}=arm194(dir,angle)
 oval(x,y,4.3,4.3,ink);oval(x,y-.8,3.3,3.3,gold)
 c.save();c.translate(foot,284);c.scale(dir,1)
 // Sleeve cap and elbow folds, behind the embroidered cuff.
 c.save();c.translate(sx,sy);c.rotate(lift)
 const fabric=c.createLinearGradient(0,-7,0,7)
 for(const [u,col] of [[0,'#160f1b'],[.24,'#534052'],[.45,'#322634'],[.8,'#211624'],[1,'#100d17']])fabric.addColorStop(u,col)
 c.beginPath();c.moveTo(-4,-6);c.bezierCurveTo(2,-9,10,-4,15,-6)
 c.bezierCurveTo(20,-3,20,6,14,7);c.quadraticCurveTo(5,9,-4,6);c.closePath()
 c.fillStyle=fabric;c.fill();c.strokeStyle='#120c16';c.lineWidth=.85;c.stroke()
 for(const n of [6,10,13]){
  c.beginPath();c.moveTo(n,-5);c.quadraticCurveTo(n-4,0,n-2,4)
  c.strokeStyle='#170f1d';c.stroke();c.strokeStyle='#4a394a';c.translate(.8,0);c.stroke();c.translate(-.8,0)
 }
 c.restore()
 // Original cell 12: fist pivots in the sleeve independently of the cuff.
 c.save();c.translate(wx,wy);c.rotate(wrist);c.scale(scale,scale)
 c.drawImage(A.gestures09,243,941+87,46,46,-7,-29,46,46);c.restore()
 c.save();c.translate(wx,wy);c.rotate(fore+.31);c.scale(scale,scale)
 c.beginPath();c.moveTo(-43,-14);c.quadraticCurveTo(-40,-31,-2,-27)
 c.lineTo(-5,-7);c.lineTo(1,13);c.lineTo(0,49);c.lineTo(-39,49);c.closePath();c.clip()
 c.drawImage(A.gestures09,207,941+85,46,80,-43,-31,46,80);c.restore()
 c.save();c.scale(scale,scale);c.translate(-151,-303)
 c.drawImage(A.gestures09,98,941+254,118,59,98,254,118,59);c.restore()
 c.translate(0,-45*scale);c.rotate(body);c.scale(scale,scale);c.translate(-151,-258)
 c.beginPath();c.moveTo(0,0);c.lineTo(213,0);c.lineTo(206,100)
 c.lineTo(201,147);c.lineTo(210,165);c.lineTo(235,174);c.lineTo(235,266);c.lineTo(0,266)
 c.closePath();c.clip();c.drawImage(A.gestures09,0,941,313,313,0,0,313,313);c.restore()
}
function wheel09(hot,angle){
 const x=279,y=241
 for(let [a,color] of [[8,ink],[6,'#904726'],[4,'#dc8637'],[2,'#ffdb87']]){
  rect(263-a,189,2*a,52,color);rect(263,y-a,18,2*a,color)
 }
 for(let h of [198,218]){rect(254,h,18,5,ink);rect(255,h+1,16,2,gold)}
 oval(x+2,y+3,18,18,'#25131a97')
 if(hot)oval(x,y,21,22,'#ffb53565')
 for(let j=0;j<6;j++){
  const a=angle+j*Math.PI/3,dx=Math.cos(a)*14,dy=S(a)*15
  poly([x-dy*.13,y+dx*.13,x+dx-dy*.15,y+dy+dx*.15,x+dx+dy*.15,y+dy-dx*.15,x+dy*.13,y-dx*.13],'#b9421d','#462016')
 }
 for(let [dy,l,col] of [[2,6,'#42151a'],[1,5,'#7c261b'],[0,4,'#e44722'],[-1,1,hot?'#fff790':'#ff9b48']]){
  c.beginPath();c.ellipse(x,y+dy,14,15,0,0,2*Math.PI);c.strokeStyle=col;c.lineWidth=l;c.stroke()
 }
 for(let j=0;j<6;j++){
  const a=angle+j*Math.PI/3,b=x+Math.cos(a)*14,h=y+S(a)*15
  oval(b,h,1.7,1.8,'#77331a');oval(b,h-.7,1.3,1.3,j===0?white:gold)
 }
 oval(x,y,6,6,ink);oval(x,y-1,5,5,'#dc8330');oval(x,y-2,3,3,gold);rect(x-2,y-2,4,1,ink)
}
let bassBuffer134,bassLoading134,bassPeak194=1,bassVoice194
function peak194(buffer){
 let peak=0
 for(let ch=0;ch<buffer.numberOfChannels;ch++){
  const data=buffer.getChannelData(ch)
  for(let i=0;i<data.length;i++)peak=Math.max(peak,abs(data[i]))
 }
 return peak
}
function preloadBass134(){
 if(!ctx||bassLoading134||bassBuffer134)return
 bassLoading134=fetch(url('star-wars-seismic-charge')).then(r=>{
  if(!r.ok)throw Error(r.status)
  return r.arrayBuffer()
 }).then(b=>ctx.decodeAudioData(b)).then(b=>{bassPeak194=peak194(b);bassBuffer134=b})
 .catch(e=>{bassLoading134=null;console.warn('Басовый удар',e)})
}
function bassBoom09(lead){
 if(!ctx||!db.fx||paused||sleeping||!bassBuffer134)return false
 const o=ctx.createBufferSource(),g=ctx.createGain()
 if(bassVoice194)bassVoice194.stop()
 bassVoice194=o
 o.buffer=bassBuffer134
 // Leave headroom for the mix, retaining the source dynamics and FX slider.
 const peak=Math.max(.35,bassPeak194)
 g.gain.setValueAtTime(0,ctx.currentTime)
 g.gain.linearRampToValueAtTime(.070*10**(-4.5/20)*db.fx/peak,ctx.currentTime+.012)
 o.connect(g);g.connect(ctx.destination)
 if(workDuck194){
  const now=ctx.currentTime,param=workDuck194.gain
  param.cancelScheduledValues(now);param.setValueAtTime(param.value,now)
  param.linearRampToValueAtTime(1-.08*db.fx,now+.012)
 }
 voices.add(o);o.onended=()=>{
  voices.delete(o);o.disconnect();g.disconnect()
  if(bassVoice194===o){
   bassVoice194=null
   if(workDuck194){workDuck194.gain.cancelScheduledValues(ctx.currentTime);workDuck194.gain.setTargetAtTime(1,ctx.currentTime,.075)}
  }
 }
 // The supplied recording has its first transient at 1.34 s.
 o.start(0,1.34-lead);return true
}
