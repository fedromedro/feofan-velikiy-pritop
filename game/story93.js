// Rehearsal state exists only until the player returns to the title screen.
let rehearsal=null,arrows93='',chapterVScenes=['fifth','interlude','forbidden','endV']
function arrive93(){
 reset(chapter.end-26,272);p.elapsed=0;p.friends=names.map((_,i)=>i);p.metHare=true
 trail=[];seedTrail();p.friends.forEach((i,j)=>flock[i]={...trail[(j+1)*21],born:t-2})
 cam=9100;cy=0;db.stage=1;go('meet')}
function load93(){
 Object.assign(w,{index:5,invit:false,mode:'final',delivery:null,parts:[],clock:0,grace:0,v:0,to:null})
 db.work=w;go('loadCart')}
function arriveCamp93(){
 if(trip.finished)return go('night')
 Object.assign(trip,{started:true,s:metre(travel),q:travel,u:0,v:0,air:[],tanya:0,joy:0,miss:0,slip:0,immune:0,splash:0})
 age=travel;stopRoad()}
function den93(){actIV=puzzleIV=null;iv.go=false;go('den')}
function prep93(stage){
 db.cleared=true;db.camp=db.camp||{hp:maxHP(),caps:0,time:0,secrets:0}
 if(stage>=3)db.complete2=true
 if(stage>=4)db.complete3=true
 if(stage===2){beginWork();w.invit=false;go('work')}
 if(stage===3)beginRoad()
 if(stage===4)startIV(false)}
const jumps93={
 intro:arrive93,exit:arrive93,play:arrive93,meet:()=>prep93(2),enterCabin:()=>prep93(2),
 invite:load93,work:load93,loadCart:()=>prep93(3),ride:arriveCamp93,
 search:den93,rider:den93,den:()=>go('reckoning'),reckoning:()=>go('homeward'),homeward:()=>endIV(),
 sweet:()=>leaveSweet(),...Object.fromEntries(bonusScenes.map(s=>[s,()=>go('play')]))}
function arrow93(up){
 if(!paused||panel)return false
 arrows93+=up?'U':'D'
 const code='UUUDUUUD'
 while(!code.startsWith(arrows93))arrows93=arrows93.slice(1)
 if(arrows93!==code)return false
 arrows93=''
 let next=jumps93[scene];if(!next)return true
 if(!rehearsal)rehearsal=JSON.stringify(db)
 hush();clearInput86();music.pause();setLevel(0);track=target='';paused=false
 next();clearInput86();audio();return true}
function unlockV(){return !!db.complete4}
function fifth93(){if(!unlockV())return;db.stage=5;go('fifth');save()}
function roar93(){
 if(!ctx||!db.fx)return
 let hz=ctx.sampleRate,b=ctx.createBuffer(1,Math.floor(hz*1.82),hz),a=b.getChannelData(0),phase=0,hiss=0
 for(let j=0;j<a.length;j++){
 let u=j/a.length
 hiss=.81*hiss+.19*(Math.random()*2-1)
 phase+=6.283*(83+54*S(3.14*u**.56)+6*S(61*u)+17*hiss)/hz
 a[j]=Math.min(1,u*19)*(1-ease85((u-.59)/.41))*(.71+.19*S(175*u)+hiss)*Math.tanh(1.1*S(phase)+.52*S(2*phase)+.44*S(5*phase)+1.2*hiss)}
 let o=ctx.createBufferSource();o.buffer=b;voice(o,3.8,.051)}
let feastFrame204=null
function feast204(){
 go('interlude')
 music.pause();setLevel(0);track=''
 const f=feastFrame204=document.createElement('iframe')
 f.title='Глава V · А теперь поёт Медведь'
 f.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;background:#101912;z-index:100'
 f.src='bear20.html?v='+(window.pagesVersions?.['bear20.html']?.[0]||'20.4')+'&campaign=1&volume='+db.volume
 f.onload=()=>f.focus()
 document.body.append(f)
}
window.addEventListener('message',e=>{
 if(scene!=='interlude'||!feastFrame204||e.source!==feastFrame204.contentWindow||e.origin!==location.origin)return
 if(e.data==='feast:menu')go('menu')
 if(e.data==='feast:purr')rumble91(1.2)
 if(e.data==='feast:star')go('forbidden')
})
function tickV93(dt){
 const beat=n=>age>=n&&age-dt<n
 if(scene==='fifth'){
 if(beat(.88))rumble91(1.43)
 if(beat(2.12))say([['ФЕОФАН','А сперва Косолапого накормим. Вишь, как живот урчит!']],()=>{})
 if(age>2.95)feast204()}
 if(scene!=='forbidden')return
 if(beat(2.45))say([['НИКОДИМ','Феофан... А где бочка-то особенная?'],['ФЕОФАН','Какая бочка?'],['НИКОДИМ','Та самая!'],['ФЕОФАН','Ох...']],()=>{})
 if(beat(3.43))say([['НИКОДИМ','Косолапый! Эту не трожь!']],()=>{})
 if(beat(4.64))audio()
 if(beat(5.47)){sfx(43,3.54,94,'sine',.065);sfx(51,3.6,98,'sine',.037)}
 if(beat(8.61)){roar93();noise(.48,1.66,.038)
 for(let n of [119,61,125])sfx(n,2.1,n*.55,'sawtooth',.012)}
 if(beat(9.03)){noise(.37,.95,.055);sfx(107,1.4,32,'triangle',.065)}
 if(beat(9.95))say([['НИКОДИМ','Держись, Феофанушка!']],()=>{})
 if(age>11.26){
  if(!rehearsal&&!db.complete5){db.complete5=true;save()}
  go('endV')
 }}
function drawV93(){
 if(scene==='fifth'||scene==='forbidden'&&age<2.88){storyDrawIV(scene==='forbidden');return}
 if(scene==='interlude'){rect(0,0,640,360,'#101912');return}
 if(scene==='endV'){
 vistaPixels(440,0,640,360,0,0,640,360)
 rect(0,0,640,360,'#140c2aba')
 label('Глава V пройдена',320,89,29,gold,'center','serif')
 if(!rehearsal)label('В коллекции · «А теперь поёт Медведь»',320,136,17)
 label('Далее · VI. Мы валим боком на медведе',320,194,17)
 label('Продолжение следует',320,219,14,gold)
 button('В главное меню',320,278,205,45,()=>go('menu'),true,17);return}
 c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high'
 if(age<4.64){let z=reduce?0:ease85((age-2.88)/1.76)
 c.drawImage(A.rush93,-31*z,-11*z,640+62*z,360+35*z);c.restore();return}
 let burst=age-8.61,force=reduce?0:ease85(burst*10)*(1-ease85((burst-1.42)/.76))
 c.translate(320+force*3*S(t*61),180+force*3*S(82*t));c.scale(1.02,1.02);c.translate(-320,-180)
 let panel=(i,a)=>{c.globalAlpha=a
 let recoil=reduce||i!==3?0:ease85(burst/.24)*8
 c.drawImage(A.bear93,2+836*(i%2),2+471*(i>>1),832,466,2-recoil,2,636+recoil*2,356);c.globalAlpha=1}
 panel(0,1);if(age>5.99)panel(1,ease85((age-5.99)/.35));if(age>6.81)panel(2,ease85((age-6.81)/.33))
 if(burst>=0)panel(3,1)
 if(age>7.12){
 let g=ease85((age-7.12)/1.28)
 c.globalCompositeOperation='lighter'
 for(let [x,y] of burst<0?[[292,94],[352,94]]:[[292,77],[351,76]]){
 if(!reduce&&burst>=0)x+=(x-320)*ease85(burst/.24)*8/318
 let aura=c.createRadialGradient(x,y,0,x,y,32)
 for(let [s,col] of [[0,'#caffc9'],[.25,'#25ff43'],[1,'#12f54400']])aura.addColorStop(s,col)
 c.globalAlpha=g;rect(x-32,y-32,64,64,aura)
 if(burst>=0)for(let w of [11,5,2]){
 let h=100*ease85(burst/.084)
 poly([x-w*.54,y,x+w*.54,y,x+w*1.6+(x-320)*h/290,y-h,x-w*1.6+(x-320)*h/290,y-h],w===2?'#ffffff':w===5?'#39ff45':'#00ff3654',null)}}
 c.globalAlpha=1;c.globalCompositeOperation='source-over'}
 if(burst>0){
 if(!reduce&&burst>.42&&burst<.63){poly([508,-6,474,33,486,33,434,93,468,40,458,41,497,-6],'white',null);c.globalAlpha=.54*(1-ease85((burst-.42)/.21));rect(0,0,640,360,'#dcfff6');c.globalAlpha=1}
 let rnd=rngIV(371)
 for(let i=0;i<42;i++){let x=rnd()*640,y=380+rnd()*105-burst*(142+rnd()*246)
 c.save();c.translate(x+28*S(i+4*burst),y);c.rotate(i+burst*6);oval(0,0,6,2,i%2?'#98bf1b':'#447922');c.restore()}}
 c.restore();if(age>10.23){c.save();c.globalAlpha=ease85(age-10.23);rect(0,0,640,360,'#100923');c.restore()}}
function talk93(x,y,h,d=1,force=null){
 let a=speech?.lines[0],speaking=a?.[0]==='ФЕОФАН',i=0
 if(speaking){
 let k=a[1].length%4,frames=[[0,2,3,2,0],[0,1,0,2,0],[0,4,5,4,0],[0,6,6,1,0]][k]
 i=frames[Math.min(4,Math.floor(typed/9))]||0}
 else if(t%6<.36)i=7
 stamp('talk',force??i,x,y,h,d)}
let dawnBlend93
function grove93(){
 let r=ease85(age/5.6)
 c.save();c.imageSmoothingEnabled=true
 vistaPixels(44+66*r,5,802-92*r,345-37*r,0,0,640,360)
 c.globalCompositeOperation='multiply';rect(0,0,640,360,'#a894bd')
 c.globalAlpha=1-.74*r;rect(0,0,640,360,'#484080');c.globalAlpha=1
 c.globalCompositeOperation='screen'
 for(let i=0;i<8;i++){let x=i*109-58+age*12,y=130+28*S(i*5+age*.5)
 c.save();c.translate(x,y);c.scale(1,.22)
 let fog=c.createRadialGradient(0,0,0,0,0,146);fog.addColorStop(0,'#e1deff60');fog.addColorStop(1,'#dec1ff00');rect(-146,-146,292,292,fog);c.restore()}
 hutGlow(128,113-18*r,159,.94);c.beginPath();c.rect(0,0,255,102);c.clip();oval(128,114-21*r,10,10,'#fff5b9');c.restore()}
function flutter93(){
 for(let i of [0,1]){c.save();c.translate(i*640,0);c.scale(i?1:-1,1)
 c.rotate(.05*S(1.24*age+i));prop(6,-6,16+2*S(t+i),66,1,163);c.restore()}
 for(let j=0;j<4;j++)bird(14+age*66-34*j,64-4*age+9*S(age+j)+8*j,11+j,1,false,true)
 for(let i of [0,1]){let d=i?-1:1
 c.save();c.translate(i*640,360);c.rotate(.022*S(t*1.6+i))
 plant(4,d*10,12,85,d);plant(10,d*49,9,47,d);plant(5,d*88,14,39,d);c.restore()}}
