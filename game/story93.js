// Rehearsal state exists only until the player returns to the title screen.
let rehearsal=null,arrows93='',chapterVScenes=['fifth','interlude','forbidden']
function arrow93(up){
 if(!paused||panel)return false
 arrows93+=up?'U':'D'
 const code='UUUDUUUD'
 while(!code.startsWith(arrows93))arrows93=arrows93.slice(1)
 if(arrows93!==code)return false
 arrows93=''
 panel='secretVI';focusIndex=0;buttons=[];return true}
function chooseVI(){
 label('Выбор главы',320,73,21,gold)
 const titles=['I   Под драм легко','II   Ремесло','III   Везде пляшу','IV   Глухая чаща','V   А теперь поёт Медведь','VI   На Медведе','VII   Холодно в лесу','VIII   Древнерусская душа','IX   Леший','X   Притоптать']
 titles.forEach((name,i)=>{
  const x=i<5?230:410,y=106+33*(i%5)
  if(i<8)button(name,x,y,172,30,()=>visitVI(i+1),false,i===7?10:i===4?11:13)
  else label(name,x,y,11,'#b19e88')
 })
 label('Без наград и сохранения',320,258,12,gold)
 button('Назад',320,286,166,32,()=>{panel='';buttons=[];focusIndex=0})
}
function visitVI(n){
 // Isolate even nested album, purchases and route state. Do not unlock chapters.
 if(!rehearsal)rehearsal=JSON.stringify(db)
 db=JSON.parse(rehearsal);db.stage=n
 db.caseIV=db.work=db.road=db.slot=null
 delete db.finished94
 hush();clearInput86();music.pause();setLevel(0);track=target='';paused=false;panel=''
 if(n===1)start()
 if(n===2)beginWork()
 if(n===3)beginRoad()
 if(n===4)go('morning')
 if(n===5)fifth93()
 if(n===6)startVI()
 if(n===7)startVII()
 if(n===8)startVIII()
}
let winterVII,loadVII
function winterResources(){
 if(!loadVII)loadVII=new Promise((ok,fail)=>{
  const tag=document.createElement('script')
  tag.onload=ok;tag.onerror=fail
  tag.src='frost.js?v='+window.pagesVersions['frost.js'][0]
  document.head.appendChild(tag)
 }).catch(e=>{loadVII=null;throw e})
 return loadVII.then(()=>window.frostVII.prepare())
}
function startVII(resume=false){
 if(!rehearsal&&!db.complete6)return
 if(!resume)delete db.winter
 const r=winterVII={ready:false}
 db.stage=7;go('winter');save()
 winterResources().then(()=>{
  if(scene!=='winter'||winterVII!==r)return
  window.frostVII.begin(r,db.winter);r.ready=true;audio()
 }).catch(e=>{r.error=true;console.warn('VII',e)})
}
function drawVII(){
 const r=winterVII
 if(r.ready)window.frostVII.draw(r)
 else{
  c.drawImage(A.wildbear0,263,124,114,86)
  label('VII   •   Холодно в лесу',320,100,21,gold)
  if(r.error)button('Повторить загрузку',320,250,218,42,()=>startVII(true))
  else label('Прокладываем тропу…',320,244,16)
 }
}
const driftTrack='my_valim_bokom_na_medvede_16_bit'
let driftVI,loadVI
function startVI(award=false,resumeEnd=null){
 if(!rehearsal&&!db.complete5)return
 db.stage=6
 if(!rehearsal&&!resumeEnd)delete db.snowVI
 driftVI={time:0,award:award===true,resumeEnd}
 go('drift');save()
 if(!loadVI)loadVI=new Promise((ok,fail)=>{
  const tag=document.createElement('script')
  tag.onload=ok;tag.onerror=fail
  tag.src='drift.js?v='+window.pagesVersions['drift.js'][0]
  document.head.appendChild(tag)
 }).catch(e=>{loadVI=null;throw e})
 const run=driftVI
 loadVI.then(()=>window.courseVI.prepare()).then(()=>{
  if(scene!=='drift'||run!==driftVI)return
  window.courseVI.begin(run);run.ready=true;audio()
 }).catch(e=>{run.error=true;console.warn('VI',e)})
}
function soundVI(){
 const r=driftVI
 if(r.resumeEnd){music.pause();return}
 target=driftTrack
 if(track!==target){cue(target);music.loop=false}
 if(paused||sleeping||!r.ready||r.finish||music.ended){music.pause();return}
 setLevel(musicVol())
 if(music.paused&&!r.pending){
  r.pending=true
  music.play().then(()=>{r.blocked=false}).catch(e=>{
   if(!paused&&scene==='drift'&&e.name!=='AbortError')r.blocked=true
  }).finally(()=>{r.pending=false})
 }
}
function drawVI(){
 const r=driftVI
 if(r.ready)window.courseVI.draw(r)
 if(r.error||!r.resumeEnd&&(music.error||r.blocked)){
  button('Повторить запуск',320,170,215,42,()=>{track='';startVI(false,r.resumeEnd)})
 }else if(!r.ready||!r.time)label('Медведь набирает ход…',320,160,20,gold)
}
function unlockV(){return !!rehearsal||!!db.complete4}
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
let feastV
let barrelArt
function prepareBarrel(){
 const batch=barrelArt={images:[]}
 Promise.all([1,2,3,4,5].map(i=>{
  const img=new Image(),path='art/feast/barrel'+i+'.webp'
  batch.images.push(img)
  img.src=path+'?v='+window.pagesVersions[path][0]
  return img.decode()
 })).then(()=>batch.ready=true,()=>batch.failed=true)
}
function warmFeast(){
 if(!feastV)feastV=createFeast204a(canvas,(event,id)=>{
  if(scene!=='interlude')return
  if(event==='phrase'&&!rehearsal){
   const key='duet/'+id
   if(db.foundCaps.includes(key))return false
   db.foundCaps.push(key);db.balance++;save();return true
  }
  if(event==='duet'&&!rehearsal&&!db.meta.achievements.includes('duet')){
   db.meta.achievements.push('duet');save();return true
  }
  if(event==='line'){
   // Reuse the game's idle music element for the first illustrated shot.
   if(db.volume&&music.getAttribute('src')!==url('chapter_01'))cue('chapter_01')
   say([[id.who.toUpperCase(),id.words]],id.done);return}
  if(event==='reload'){if(barrelArt.failed)prepareBarrel();return}
  if(event==='advance'){
   if(speech){advance();return true}
  }
  if(event==='pause')pause()
  if(event==='purr')rumble91(1.2)
  if(event==='star'){
   if(!barrelArt.ready)return barrelArt.failed?'retry':false
   // Paint before the browser composites the newly uncovered canvas.
   if(music.getAttribute('src')===url('chapter_01')&&!music.error&&music.paused&&music.currentTime===0)track='chapter_01'
   go('forbidden')
   c.save();c.setTransform(canvas.width/640,0,0,canvas.height/360,0,0)
   drawV93();c.restore()
  }
 })
 return feastV
}
function feast204(){
 if(!warmFeast().ready){go('fifth');age=3;return}
 go('interlude')
 if(!barrelArt||barrelArt.failed)prepareBarrel()
 music.pause();setLevel(0);track=''
 warmFeast().begin(db.volume/10,db.rhythmLag||0,touch)
}
function tickV93(dt){
 const beat=n=>age>=n&&age-dt<n
 if(scene==='fifth'){
 if(beat(.88))rumble91(1.43)
 if(beat(2.12))say([['ФЕОФАН','А сперва Косолапого накормим. Вишь, как живот урчит!']],()=>{})
 if(age>2.95&&feastV.ready)feast204()}
 if(scene!=='forbidden')return
 if(!barrelArt?.ready){age=0;return}
 if(beat(2.45))say([['НИКОДИМ','Феофан... А где бочка-то особенная?'],['ФЕОФАН','Какая бочка?'],['НИКОДИМ','Та самая!'],['ФЕОФАН','Ох...']],()=>{})
 if(beat(3.43))say([['НИКОДИМ','Косолапый! Эту не трожь!']],()=>{})
 if(beat(4.64))audio()
 if(beat(5.47)){sfx(43,3.54,94,'sine',.065);sfx(51,3.6,98,'sine',.037)}
 if(beat(8.61)){roar93();noise(.48,1.66,.038)
 for(let n of [119,61,125])sfx(n,2.1,n*.55,'sawtooth',.012)}
 if(beat(9.03)){noise(.37,.95,.055);sfx(107,1.4,32,'triangle',.065)}
 if(beat(10.24))say([['НИКОДИМ','Держись, Феофанушка!']],()=>{})
 if(age>=12.85){
  const award=!rehearsal&&!db.meta.discs.includes(bearDisc204[0])
  if(!rehearsal)db.complete5=true
  startVI(award)
 }}
function barrelPanels(){
 const cuts=[0,1.26,2.38,2.91,4.64,6.06,6.87,7.99,9.03,11.31,12.85]
 let i=0
 while(i<9&&age>=cuts[i+1])i++
 const u=ease85(clamp((age-cuts[i])/(cuts[i+1]-cuts[i]),0,1))
 const img=barrelArt.images[i>>1],h=img.naturalHeight/2
 const impact=age-8.61
 const shake=reduce||impact<0?0:Math.max(0,1-impact/1.05)*4
 const zoom=reduce?0:.026+(i===8?1-u:u)*.048
 c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high'
 c.translate(-320*zoom+shake*Math.sin(impact*91),-180*zoom+shake*Math.sin(impact*124))
 c.scale(1+zoom,1+zoom)
 // Start low on the rim, then travel up the muzzle to reveal the eyes.
 // Use a single native crop, so face, fur and barrel never separate.
 const rise=i===6&&!reduce?1-ease85(clamp((age-6.87)/.87,0,1)):0
 const width=(img.naturalWidth-14)*(1-.34*rise),height=width*9/16
 c.drawImage(img,(img.naturalWidth-width)/2,h*(i%2+1)-4-height,width,height,0,0,640,360)
 if(i>=6&&i<=8){
  const power=i===6?ease85(clamp((age-7.64)/.35,0,1)):1
  const lift=i===6?-251*.34*rise/(1-.34*rise):0
  c.save();c.globalCompositeOperation='lighter'
  for(const [x,y] of i===6?[[278,109],[366,109]]:i===7?[[196,130],[443,130]]:[[350,69],[403,74]]){
   const radius=(i===7?86:39)*(1+power*.22)
   const light=c.createRadialGradient(x,y+lift,0,x,y+lift,radius)
   light.addColorStop(0,'#e4ffb2');light.addColorStop(.24,'#61ff17aa');light.addColorStop(1,'#27ff0000')
   c.globalAlpha=power*(i===7?.44:.87)
   c.fillStyle=light;c.fillRect(x-radius,y+lift-radius,2*radius,2*radius)
  }
  c.restore()
 }
 if(impact>=0&&impact<.29&&!reduce){
  c.save();c.globalAlpha=1-impact/.29
  c.strokeStyle='#efffff';c.shadowColor='#69d9ff';c.shadowBlur=14;c.lineWidth=3
  c.beginPath()
  for(const [x,y] of [[487,-5],[441,43],[456,39],[420,89],[434,83],[403,150],[417,133],[379,216]])c.lineTo(x,y)
  c.stroke();c.globalAlpha*=.74;rect(0,0,640,360,'#efffea');c.restore()
 }
 if(age>12.22){c.globalAlpha=ease85((age-12.22)/.63);rect(0,0,640,360,'#100923')}
 c.restore()
}
function drawV93(){
 if(scene==='fifth'){
  storyDrawIV(false)
  if(age>2.95&&!feastV.ready&&!paused){
   box(140,268,360,56)
   if(feastV.failed)button('Повторить загрузку',320,296,260,36,feastV.retry)
   else if(feastV.audio.readyState<3&&feastV.audio.networkState===1)
    button('Коснитесь для звука',320,296,260,36,()=>feastV.audio.load())
   else label('Готовим поляну…',320,296,16)
  }
 }else if(scene==='forbidden'&&barrelArt?.ready)barrelPanels()
}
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

// Chapter VIII is loaded only after the winter trail or an isolated rehearsal.
let groveVIII,loadingVIII
function startVIII(resume=false){
 if(!rehearsal&&!db.complete7)return
 if(!resume)delete db.grove
 const r=groveVIII={ready:false}
 db.stage=8;go('grove');save()
 if(!loadingVIII)loadingVIII=new Promise((ok,fail)=>{
  const tag=document.createElement('script')
  tag.onload=ok;tag.onerror=fail
  tag.src='grove.js?v='+window.pagesVersions['grove.js'][0]
  document.head.appendChild(tag)
 }).then(()=>window.grove23.prepare()).catch(err=>{loadingVIII=null;throw err})
 loadingVIII.then(()=>{
  if(scene!=='grove'||r!==groveVIII)return
  window.grove23.begin(r,db.grove);r.ready=true;audio()
 }).catch(err=>{r.error=true;console.warn('VIII',err)})
}
function drawVIII(){
 if(groveVIII.ready)return window.grove23.draw(groveVIII)
 rect(0,0,640,360,'#161a32')
 label('VIII   •   Древнерусская душа',320,144,21,gold)
 if(groveVIII.error)button('Повторить загрузку',320,218,230,42,()=>startVIII(true))
 else label('Входим в чащу…',320,218)
}
