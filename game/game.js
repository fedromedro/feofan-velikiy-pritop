const gold='#ffdc63',white='#fff7da',ink='#130e29',music=new Audio(),storage='pritop.05'
music.loop=true
const fresh=()=>({version:5,meta:{flowers:false,lights:false,achievements:[]},melonFailed:false,fairyWon:false,concertFlowers:false,concertLights:false,foundCaps:[],earned:[],stage:1,album:[],legacy:0,volume:5,fx:7,best:0,balance:0,hearts:0,lives:0,lifePurchases:0,lifeAdvice:false,merchantLine:-1,chapters:[1],cleared:false})
let ctx,db=fresh(),scene='loading',age=0,paused=false,panel='',buttons=[],down={},touch=navigator.maxTouchPoints>0,fast=false,slow=false,muted=false
let level=0,musicGain,workDuck194
let volatile=false,unlocked=false,track='',target='',sleeping=false
try{
 let current=localStorage.getItem(storage)||localStorage.getItem('pritop.04')||localStorage.getItem('pritop.03'),prev=localStorage.getItem('pritop.02')
 if(current||prev){
 if(current&&!localStorage.getItem(storage+".before071"))try{localStorage.setItem(storage+".before071",current)}catch{}
 if(current&&!localStorage.getItem(storage+'.before08'))try{localStorage.setItem(storage+'.before08',current)}catch{}
 let raw=JSON.parse(current||prev)
 Object.assign(db,raw);delete db.menuVol
 db.meta??={}
 db.meta.achievements=[...new Set([...(db.meta.achievements||[]),...(raw.achievements||[]),...db.earned])]
 db.earned=[...new Set([...db.earned,...db.meta.achievements.filter(id=>/^(barrel\/\d+|all|clean)$/.test(id))])]
 // Older saves record the remaining stock, which can include a bonus life.
 if(!Number.isSafeInteger(db.lifePurchases)||db.lifePurchases<0)db.lifePurchases=0
 if(raw.version!==5){
 db.version=5
 if(db.work){let a=db.work
 a.index=[0,1,1,2,3,4][a.index]||0;a.mode='walk';a.parts=[];a.clock=0;a.delivery=null}
 }
 if(!current){db.album=[...new Set(db.album)];db.balance=raw.balance??db.album.length}
 if(!current&&db.slot&&db.slot.x>=5576&&db.slot.x<=5760){db.slot.x=5450;db.slot.y=272}}
 else{
 let old=JSON.parse(localStorage.getItem('pritop.01'))
 if(old){db.legacy=new Set(old.album||[]).size;db.best=old.best||0;db.fx=old.fx??6;db.volume=old.volume??6
 if(old.slot){let x=old.slot.x;if(chapter.pits.some(([a])=>abs(a-x)<100))x-=185
 db.slot={x:Math.max(175,x),friends:old.slot.friends,got:[],used:[],hp:3}}}}
 normalizeCampaign();if(db.complete4&&db.stage===4&&!db.caseIV)db.stage=5;save()
}catch{volatile=true}
function newAdventure(){
 return {taken:[],finds:{},trials:{melon:false,sweets:false,third:false}}
}
function fairyTrials147(){return db.adventure.trials}
function normalizeCampaign(){
 const m=db.meta
 // Before separate route flags, ownership also meant "gone from the map".
 // Preserve that map once on Continue, including a half-collected pair.
 if(!db.adventure){
  const run=db.adventure=newAdventure()
  run.taken=[...new Set(m.relics||[])]
  if(m.discs?.includes(yardDisc15[0]))run.taken.push('yardDisc')
  run.finds={...m.finds134}
  delete m.finds134
  run.trials.melon=!!(db.fairyWon||db.concertFlowers)
  run.trials.sweets=!!db.concertLights
  m.flowers=!!(m.flowers||m.fairyTrials?.melon||owns133('flowers'))
  m.lights=!!(m.lights||m.fairyTrials?.sweets||owns133('basket'))
  delete m.fairyTrials
 }
 // Old saves only tracked lights permanently. Never infer a campaign win from meta.
 db.concertFlowers=db.concertFlowers===true||db.fairyWon===true
 db.concertLights=db.concertLights===true
 db.meta.lights=!!(db.meta.lights||db.concertLights||db.meta.achievements?.includes('sweets'))
 db.meta.flowers=!!(db.meta.flowers||db.concertFlowers||db.meta.achievements?.includes('fairy'))
 // Only campaign evidence counts. Permanent trophies may belong to a prior game.
 db.cleared=!!(db.cleared||db.chapters?.includes(2)||db.camp?.caps!=null&&db.best>=9)
 db.complete2=!!(db.cleared&&(db.complete2||db.stats?.index===5))
 db.chapters=db.complete2?[1,2,3]:db.cleared?[1,2]:[1]
 if(db.complete2&&db.complete3)db.chapters.push(4)
 if(!db.complete2){db.road=null;if(db.stage==3)db.stage=db.cleared?2:1}
 if(!db.cleared){db.stage=1;db.work=null;db.camp=null}
 if(db.cleared&&!db.camp)db.camp={hp:3,caps:0,time:0,secrets:0}}
// Per-attempt statistics belong to the run, never to the spendable wallet.
// Static pickups pay once per adventure, even across chapter retries.
// Workshop paid already includes its latest prize.
function levelCaps(run){
 return (run.got?.length||0)+(run.gathered||0)+(run.paid??run.prize??0)
}
function archiveCaps(){return db.album.length+db.foundCaps.length}
function creditCaps(run,amount){
 run.gathered=(run.gathered||0)+amount
 db.balance+=amount
 // The bonus returns through start(true), which restores the forest slot.
 if(run===p&&db.slot)db.slot.gathered=run.gathered
}
function collectExtra(id,run=p){
 if(db.foundCaps.includes(id))return
 db.foundCaps.push(id);creditCaps(run,1);sfx(710,.16,1350);save()}
function save(){if(rehearsal)return;inherit8();inherit133()
 if(db.cleared&&db.complete2&&db.complete3&&!db.chapters.includes(4))db.chapters.push(4)
 if(db.cleared&&!db.meta.achievements.includes('I'))db.meta.achievements.push('I')
 if(db.complete2&&!db.chapters.includes(3))db.chapters.push(3)
 if(db.complete2&&!db.meta.achievements.includes('II'))db.meta.achievements.push('II')
 if(scene=='play')db.slot={mole:p.mole,mountain:!!p.mountain,ridge:p.ridge,metHare:p.metHare,seek:p.seek,elapsed:p.elapsed,x:p.safe,y:p.sy,hp:p.hp,used:p.used,checkpoint:p.checkpoint,gathered:p.gathered||0,got:[...p.got],friends:[...p.friends]}
 try{localStorage.setItem(storage,JSON.stringify(db))}catch{volatile=true}}
function musicVol(){return (target?db.volume:0)/10}
// Decode the menu and road track before their first playable frame.
// One output chain. Remember the forest cursor only across the optional encounter.
let forestCursor92=null
const menuTheme151=dramaDisc151[0]
// Read the actual length from the same media element in both contexts.
music.addEventListener('durationchange',()=>{
 if(track===dramaDisc151[0]&&Number.isFinite(music.duration)&&music.duration>0)
  dramaDisc151[2]=music.duration
})
const merchantTheme151='menu'
const melon137b='redvid_io_giant_watermelon_roll'
let playRequest137=0,melonRetry137=false
function melonActive137(){
 return (scene==='patch'||scene==='roll')&&track===melon137b&&target===track&&
  unlocked&&!gate&&!paused&&!sleeping&&musicVol()>0
}
function retryMelon137(){
 if(!melonActive137()||melonRetry137)return
 melonRetry137=true
 if(music.error)cue(melon137b)
 audio()
}
music.addEventListener('error',()=>{
 if(music.error&&[1,2].includes(music.error.code))retryMelon137()
})
music.addEventListener('canplay',()=>{
 if(melonActive137()&&music.paused&&!muted)retryMelon137()
})
// A browser can suspend playback without changing the route or the source.
music.addEventListener('pause',()=>{
 if(melonActive137()&&music.paused&&!music.ended&&!music.error&&!muted)retryMelon137()
})
music.addEventListener('playing',()=>{
 if(melonActive137())melonRetry137=false
})
function cue(key){
 playRequest137++
 if(key===riderTrack&&track===ivTrack)forestCursor92=music.currentTime

 music.pause();setLevel(0);music.preload='auto';music.loop=key!='Neon'&&key!==riderTrack
 track=key;music.src=url(key);music.load()
 if(key===ivTrack&&forestCursor92!=null){
 music.currentTime=forestCursor92;forestCursor92=null}}
function marchCue194(){
 return scene==='march'||scene==='promise'||scene==='morning'&&speech?.lines.length===1&&speech.lines[0][0]==='НИКОДИМ'
}
function audio(){
 forestAudio()
 if(scene==='drift')return soundVI()
 target=scene==='grove'?(groveVIII?.song||''):scene==='winter'?(winterVII.ready?(winterVII.song||'holodno_v_lesu_16_bit'):''):scene==='dawn'||scene==='intro'&&wakeTime(age)<4.96?'':chapterVScenes.includes(scene)?(scene==='forbidden'&&age<4.64?'chapter_01':''):marchCue194()?'steel08':scene==='morning'?'':ivScenes.includes(scene)?(scene=='search'?ivTrack:scene=='rider'?riderTrack:''):scene=='hut'?(hut?.disc?.[0]||''):scene=='ride'?(trip.started&&!trip.finished?'Neon':''):(scene=='roadEnd'||cuts86[scene]&&scene!='dawn'||scene=='promise')?'':bonusScenes.includes(scene)?(['patch','roll'].includes(scene)?melon137b:''):scene=='menu'?menuTheme151:stops.includes(scene)?merchantTheme151:workScenes.includes(scene)?'Remeslo':'chapter_01'
 if(flare193A>0)target=''
 if(paused||sleeping||scene=='hut'&&hut?.disc&&!hut.playing){music.pause();return}
 if(gate&&scene=='menu'){if(track!==menuTheme151)cue(menuTheme151);return}
 if(scene=='ride'&&!trip.started&&!trip.finished){
 if(track!='Neon')cue('Neon')
 return}
 if(!target||!musicVol()){
  if(!target&&level>.005)return
  music.pause();setLevel(0)
  // Prepare the next source once the forest has faded, while the portal runs.
  if(scene==='portal'&&unlocked&&db.volume){
   if(track!==melon137b)cue(melon137b)
  }else if(!target)track=''
  return
 }
 if(!unlocked||scene=='loading'||gate)return
 if(track!=target){
 if(!music.paused&&level>.006&&target!="Neon")return
 cue(target)
 if(track=='chapter_01'&&db.forestTime){music.currentTime=db.forestTime;db.forestTime=0}}
 if(scene==='ride'&&track=='Neon'&&music.paused){
 if(abs(music.currentTime-trip.q)>.12)music.currentTime=Math.min(161,trip.q)
 if(!level)setLevel(musicVol()*.36)}
 if((track===menuTheme151||track===merchantTheme151)&&!level)setLevel(musicVol()*.2)
 if(track===riderTrack&&music.ended)return
 if(melonActive137()){
  if(music.error&&!melonRetry137)return retryMelon137()
  if(ctx&&ctx.state!=='running')ctx.resume().catch(()=>{muted=true})
  if(!music.paused)return
 }
 const request=++playRequest137
 music.play().then(()=>{if(request===playRequest137)muted=false}).catch(e=>{
  if(request!==playRequest137)return
  if(e.name==='AbortError'){if(music.paused)retryMelon137()}
  else muted=true
 })
}
function setLevel(v){
 level=v
 if(musicGain)musicGain.gain.value=v
 else try{music.volume=v}catch{}}
function fade(dt){
 if(paused||sleeping||!unlocked)return
 let vol=track==target?musicVol()*clamp((music.duration-music.currentTime||3)/2,0,1):0
 if((track===menuTheme151||scene==='drift')&&target===track)vol=musicVol()
 if(scene=='hut'&&hut?.disc&&!hut.playing)vol=0
 if(scene==='ride'&&track=='Neon'&&target=='Neon'&&db.volume){
 vol=musicVol()*clamp(Math.min(.36+trip.q*2.7,(travel-trip.q)/3),0,1)
 if(music.readyState>=2&&abs(music.currentTime-trip.q)>.68&&!music.seeking)music.currentTime=trip.q}
 if(scene==='forbidden')vol*=.43*(1-ease85((age-3.46)/1.16))
 if(track==='steel08'&&target===track)vol=musicVol()*.82
 if(scene==='winter'&&track==='shards'&&winterVII)vol*=(.15+.85*(winterVII.resonance??1))*[.14,.24,.36,.5,.66,.82,1][winterVII.hits||0]
 if(track===riderTrack)vol*=.62
 if(track===ivTrack&&scene==='search'){
 let pos=music.currentTime
 vol=musicVol()*.82*clamp((pos-.15)/.33,0,1)*clamp((music.duration-pos||1)/.48,0,1)}

 if(vol!=level)setLevel(clamp(level+clamp(vol-level,-dt*([riderTrack,ivTrack].includes(track)?1.8:.49),dt*(track=="Neon"?2.7:.85)),0,1))
 if(track!=target&&level<.006&&(musicVol()||!target)&&!(scene==='portal'&&track===melon137b&&db.volume))audio()}
function sfx(f,len=.1,end=f,type=f<150?'sine':'triangle',vol=f<150?.026:.012,delay=0){
 if(!ctx||!db.fx||paused||sleeping||voices.size>=14)return
 let o=ctx.createOscillator(),now=ctx.currentTime+delay
 o.type=type;o.frequency.setValueAtTime(f,now);o.frequency.exponentialRampToValueAtTime(end,now+len)
 return voice(o,len,vol,delay)}
function notify(m){toast=m;ttl=2.3}
let focusIndex=0,speech=null,choice=false,typed=0,hints={}
function say(lines,done){speech={lines,done};typed=0;clearInput86();buttons=[]}
function advance(){
 if(!speech||speech.rest133>t)return
 if(speech.peek&&typed>=speech.lines[0][1].length&&t-speech.start<2.74){speech.finish=true;return}
 const page=page12()
 if(typed<page.end){typed=speech.page+1===speech.pages.length?999:page.end;return}
 if(speech.page+1<speech.pages.length){
  speech.page++;typed=page12().start;return
 }
 speech.pages=null
 typed=0;speech.lines.shift()
 if(scene==='morning'&&speech.lines[0]?.[0]==='МЕДВЕДЬ')rumble08()
 if(scene==='morning'&&marchCue194())audio()
 if(scene==='morning'&&speech.lines.length)plates08(6-speech.lines.length)
 if(!speech.lines.length){let f=speech.done;speech=null;buttons=[];f()}}
function go(k){hush();
 if(scene==='grove'&&k!=='grove')groveVIII=null
 if(scene==='winter'&&k!=='winter')winterVII=null
 if(scene==='drift'){
  music.pause();setLevel(0);track=target=''
  if(k!=='drift'){window.courseVI?.leave();driftVI=null}
 }
 if(inspect181)document.getElementById('concertDebug').hidden=k!=='menu'
 if(k==='menu'&&track===menuTheme151)music.loop=true
 if(k==='ivEnd'||k==='fifth')warmFeast()
 if(workScenes.includes(k)||k==='ride'||k==='hut')image152('art/feast/star.png')
 if(scene==='interlude'&&k!==scene)feastV.leave()
 if(k==='result')approach194=0
 if(k==='arrival'&&db.stage===2)approach194=scene==='result'?age*90:0
 const leavingMelon=bonusScenes.includes(scene)&&!bonusScenes.includes(k)
 flare193A=leavingMelon&&k==='play'?flareDuration193A:0
 if(leavingMelon){b=null;ribbon146=null}
 if(scene==='sweet'&&k!=='sweet')basket=null
 if(scene==='work'&&k!==scene)wall193=null
 if(k==='portal'||k==='patch'||k==='roll')melonRetry137=false
 if(k==='search')prepareFrog193()
 if(scene==='rider'&&k!=='rider')release07()
 if((scene==='march'||scene==='morning')&&k!=='march')clearMarch08()
 if(scene==='theft'&&k!=='theft')pawLayer08=null
 if(k==='exit'||k==='play'){syncPixels();warmNorth34()}
 if(k==='menu'||k==='result'){fallsPlate132=bluffPlate19=null;streams19.clear();reset34()}
 if(scene==='intro'&&k!=='intro'){roomPlate06=null;clearDawnPlates()}
 if(scene==='dawn'&&k!=='dawn')clearDawnPlates()
 if(k==='dawn')prepareDawnPlates()
 if(k!=='promise')preparationIV=null
 if((scene==='search'||scene==='rider'||scene==='promise')&&!['search','rider','promise','sweet'].includes(k))resetBands94()
 if(k==='menu'&&tilesIV.size){resetBands94();tilesIV.clear()}
 if(k==='morning'&&db.finished94){delete db.finished94;db.stage=4;save()}arrows93=''
 if(rehearsal&&k==='menu'){db=JSON.parse(rehearsal);rehearsal=null;iv=null;w=null;trip=null}

 if(k!=='rider'&&k!=='search')forestCursor92=null;
vinylShop=false;
 speech=null;choice=false;focusIndex=0;scene=k;age=0;buttons=[];selected=0;lockUntil=0;paused=false;panel='';clearInput86();fast=false;ttl=0
 if(k=='play')save()
 if(k=='menu'||stops.includes(k)||workScenes.includes(k))cy=0
 if(k=='result'&&db.stage==1)finish();if(k=='arrival')sfx(455,.31,680)
 audio()}
function start(resume=false){if(!resume)db.forestTime=0;
 let slot=resume&&db.slot;hints={};db.stage=1
 // Old campaign saves on the former east bank now resume on the new shore.
 if(slot&&!slot.mountain&&slot.x>=5818&&slot.x<5990&&slot.y===272)slot.x=6009
 reset(slot?slot.x:232,slot?slot.y:272)
 p.metHare=!!slot?.metHare;p.seek=slot?.seek;p.elapsed=slot?.elapsed||0;p.hp=db.camp?.hp||maxHP()
 if(slot){
 p.gathered=slot.gathered??(db.cleared?0:db.foundCaps.filter(id=>/^(falls|ridge|melon)\//.test(id)).length+(db.fairyWon?melonPrize:0))
 p.got=slot.got;p.friends=slot.friends;p.hp=slot.hp;p.used=slot.used;p.checkpoint=slot.checkpoint||175;p.mountain=!!slot.mountain;p.ridge=slot.ridge;p.mole=slot.mole
 restore135()
 seedTrail();go('play')}
 else go('dawn')}
function pause(){arrows93="";if(scene=='hut')return;if(!['dawn','morning','march','promise','drift','winter','grove','fifth','forbidden','interlude',...ivScenes.filter(k=>k!='ivEnd'),'ride','intro','play','meet','enterCabin','exit',...workScenes,...bonusScenes].includes(scene))return
 hush();if(scene=='work'){w.held=null;w.grace=['fox','ready','alarm','blast','cool'].includes(w.mode)?0:.75;w.to=null}quietStop();focusIndex=0;paused=!paused;buttons=[];clearInput86();panel='';save();audio()
 if(scene==='interlude')feastV.suspend(paused,db.volume/10,db.rhythmLag||0)}
function label(s,x,y,size=14,color=white,align='center',family='sans-serif',line=3){
 c.font='900 '+size+'px '+family;c.textAlign=align;c.textBaseline='middle';c.lineJoin='round';c.lineWidth=line;c.strokeStyle=ink
 if(typeof s=='string'&&s.includes('↓')){
 let [l,r]=s.split('↓'),lw=c.measureText(l).width,rw=c.measureText(r).width,pos=x-(lw+rw+18)/2
 label(l,pos,y,size,color,'left');label(r,pos+lw+18,y,size,color,'left')
 let a=pos+lw+9;poly([a-2,y-7,a+2,y-7,a+2,y,a+6,y,a,y+7,a-6,y,a-2,y],color);return}
 if(line)c.strokeText(s,R(x),R(y));c.fillStyle=color;c.fillText(s,R(x),R(y))}
function box(x,y,w,h,active=false){
 for(let [i,col] of [[0,'#160921'],[2,'#ac501c'],[3,gold],[5,'#5d2229'],[6,active?'#a42229':'#150f2af7']]){
 rect(x+i+4,y+i,w-i*2-8,h-i*2,col);rect(x+i,y+i+4,w-i*2,h-i*2-8,col)}
 for(let a of [x+5,x+w-8])for(let b of [y+5,y+h-8])rect(a,b,3,3,'#fff596')}
function button(s,x,y,w,h,fn,active=false,size=14){
 box(x-w/2,y-h/2,w,h,active);if(['left','right','jump','down'].includes(fn)){
 c.save();c.translate(x,y);c.rotate(fn=='left'?-Math.PI/2:fn=='right'?Math.PI/2:fn=='down'?Math.PI:0)
 for(let i=0;i<11;i++)rect(-i,-10+i,2*i+1,1,gold)
 rect(-4,0,9,9,gold);c.restore()
 }else label(s,x,y+1,size,active?gold:white)
 buttons.push({x,y,w,h,fn})}
function card134(title,x,top,width,bottom,fn,size){
 const active=focusIndex===buttons.length,h=bottom-top
 box(x-width/2,top,width,h,active)
 rect(x-width/2+8,bottom-41,width-16,1,active?gold:'#995032')
 label(title,x,bottom-22,size,active?gold:white)
 buttons.push({x,y:top+h/2,w:width,h,fn,card:true})
}
function mug(x,y){c.save();c.translate(x+13,y-17);c.scale(-1,1);c.drawImage(A.ceramic12,0,0,23,19);c.restore()}
// Logical 640 x 360 coordinates. Page offsets always refer to the unmodified
// message so speech-driven animation and narrative callbacks stay on one line.
function pages12(text){
 const rows=[]
 c.save();c.font='900 16px sans-serif'
 let start=0
 while(start<text.length){
  let end=start,space=-1
  for(const ch of text.slice(start)){
   if(ch==='\n')break
   const next=end+ch.length
   if(end>start&&c.measureText(text.slice(start,next)).width>500)break
   if(ch===' ')space=end
   end=next
  }
  if(end<text.length&&text[end]!=='\n'&&text[end]!==' '&&space>start)end=space
  rows.push({start,end})
  start=end
  if(text[start]===' '||text[start]==='\n')start++
 }
 // Leave the closing phrase together when it fits on the last row.
 if(rows.length>1){
  const a=rows[rows.length-2],b=rows[rows.length-1]
  if(text[a.end]===' '&&b.end-b.start<18){
   const phrase=text.lastIndexOf('. ',a.end)+2
   const middle=text.indexOf(' ',Math.floor((a.start+b.end)/2))+1
   const split=phrase>a.start+6?phrase:middle
   if(split>a.start&&split<b.start&&c.measureText(text.slice(split,b.end)).width<=500){
    a.end=split-1;b.start=split
   }
  }
 }
 c.restore()
 const pages=[]
 for(let i=0;i<rows.length;i+=2){
  const pair=rows.slice(i,i+2)
  pages.push({rows:pair,start:pair[0].start,end:pair[pair.length-1].end})
 }
 return pages
}
function page12(){
 if(!speech.pages){speech.pages=pages12(speech.lines[0][1]);speech.page=0}
 return speech.pages[speech.page]
}
function dialog(){
 const [who,msg]=speech.lines[0],page=page12(),n=Math.min(page.end,Math.floor(typed))
 box(18,272,604,81)
 c.save();c.translate(0,-2)
 portrait91(who==='ЕЩЁ В ЛЕСУ'?'НИКОДИМ':who==='ПОДАРОК ФЕИ'?'ФЕЯ':who)
 c.restore()
 label(who,101,292,15,gold,'left')
 const more=speech.pages.length>1
 label(more?(speech.page+1)+'/'+speech.pages.length+'  »':'»',604,292,16,gold,'right')
 page.rows.forEach(({start,end},i)=>{
  if(n>start)label(msg.slice(start,Math.min(end,n)),101,page.rows.length===1?323:313+i*20,16,white,'left')
 })
 if(n<page.end&&n%2===1&&slow!==n){sfx(355+20*(n%7),.034);slow=n}
}
// The wake atlas already contains its own pillow and quilt. Replace only
// the bedding behind it, using native bedroom coordinates throughout.
function bedLayers134(a){
 if(a<2.98){
  c.save();c.scale(640/1254,360/626)
  const bed=A.strawBed
  // Back panel of the bare bed, between the original posts.
  c.drawImage(bed,4,65,59,30,53,359,161,78)
  // The foot rail and the shadow below it follow the original joinery.
  for(let x=127;x<417;x+=72){
   const w=Math.min(72,417-x)
   c.drawImage(A.bedroom,55,474,w,67,x,474,w,67)
  }
  c.drawImage(bed,0,96,316,89,52,385,365,90)
  c.restore()
 }
 if(a<1.1)pose('wake',0,109,245,162)
 else if(a<2.58){
  const u=ease85((a-1.6)/.48)
  pose('wake',a<1.85?1:2,109+9*u,245+18*u,162)
 }else pose('wake',3,118+17*ease85((a-2.58)/.28),263+50*ease85((a-2.58)/.4),162)
}
function chestLute(x,y,angle,z){
 // Rotate around the soundboard, preserving the pickup and hand positions.
 c.save();c.translate(R(x),R(y));c.rotate(angle-.57);c.scale(z,z)
 c.drawImage(A.lute193,-32,-34,150,68.57);c.restore()}
// Empty hands and shoes belong to the same exposure. One full stride to the chest.
function walkToChest(x,y,i){
 shadow(x,y,34);dawnWalk(x,y,i)}
function intro(){
 const a=wakeTime(age)
 bedroom06(a)
 rect(415,178,36,26,'rgba(255,174,10,'+(.12+.1*S(t*18))+')')
 mug(260,211)
 if(a<4.96){shadow(296,226,31);chestLute(278,214,.57,.39)}
 messenger(age)
 if(a<3.36)bedLayers134(a)
 else if(a<3.86)dawnLetterPose(0,135,315)
 else if(a<4.8)walkToChest(135+104*(a-3.86)/.94,315,Math.floor((a-3.86)*8/.94))
 else if(age<10.9)readMail(age-8.4)
 else if(a<5.4){
 let u=clamp((a-4.96)/.44,0,1)
 let x=R(239+6*u),reach=a<5.16
 dawnLetterPose(reach?2:0,x,315)
 if(a>=4.96){
 let pull=clamp(u*1.6,0,1)
 chestLute(278-38*pull,214+55*S(pull*1.57)-8*u,.57-.57*u,.39+.19*u)
}}
 else if(a<6.45)pose('strum',Math.floor(t*7)%4,245,315,149)
 else{
 let z=clamp((a-6.45)/1.78,0,1)
 if(z<1){c.save();c.globalAlpha=clamp((1-z)*6,0,1);run(245+339*z,315-30*clamp((a-7.58)*2,0,1),Math.floor((a-6.45)/.09)%8,1,151);c.restore()}}
 c.save()
 const light=c.createRadialGradient(423,216,24,423,216,365)
 light.addColorStop(0,'#541f0a08');light.addColorStop(.58,'#3328544a');light.addColorStop(1,'#20234d85')
 rect(0,0,640,360,light);c.restore()
 if(!speech)button('Пропустить',544,24,142,38,()=>go('exit'))
 if(a>8.04)rect(0,0,640,360,'rgba(255,248,203,'+clamp((a-8.04)*3,0,1)+')')}
function newGame(){panel='confirm'}
function restart(){if(panel=='confirm'){
 go('menu')
 // Carry only the profile, inventory and one-time payout ledgers.
 const {meta,volume,fx,rhythmLag,balance,legacy,hearts,lives,lifePurchases,earned,roadPaid}=db
 db={...fresh(),adventure:newAdventure(),meta,volume,fx,rhythmLag,balance,legacy,hearts,lives,lifePurchases,earned,roadPaid}
 notices134.length=0;tryNo=0;lastQuip134=-1
 iv=actIV=puzzleIV=w=trip=b=basket=null
 save();start()}
 else if(scene==='drift')startVI()
 else if(scene==='grove')startVIII()
 else if(scene==='winter')startVII()
 else if(['fifth','forbidden'].includes(scene))fifth93()
 else if(['morning','march','promise'].includes(scene))go('morning')
 else if(scene==='interlude')feast204()
 else if(ivScenes.includes(scene))startIV(false)
 else if(scene=='ride')beginRoad()
 else if(workScenes.includes(scene))beginWork()
 else start()}
function menu(){
 back(94+S(t*.24)*46)
 sprite('tree',-37,315,346)
 sprite('tree',620,315,330,-1)
 facade09(415,32,238/491)
 stageLawn()
 for(let j=0;j<4;j++){
 let x=223-j*7,y=259+j*11
 rect(x,y,406,11,'#401a22');rect(x+1,y+1,404,7,'#ad5729');rect(x+1,y+1,404,2,'#ffb553')
 for(let i=0;i<18;i++)rect(x+6+22*i,y+4,5+S(i)*4,1,'#73342a')}
 for(let x of [239,316,394,472,550,595]){
 rect(x,263,4,35,'#713520');rect(x+1,263,1,34,'#f2973e')
 for(let j=0;j<3;j++)rect(x+1,264+j*11,2,2,ink)}
 if(db.meta.lights)stageLights()
 drawConcert181()
 let r=248+16*S(t*2),f=562+40*S(t*.95)
 shadow(r,299,16);shadow(f,300,17)
 animal(0,r,298,1,true);animal(7,f,300,Math.cos(t*.95)>0?1:-1,abs(Math.cos(t*.95))>.55)
 bird(247+54*S(t*1.8),148+12*S(t*3),24,Math.cos(t*1.8)>0?1:-1)
 front(0);if(db.meta.flowers){flowerFrame();festivalGarden()}
 label('◆   Н Е Й Р О М О Н А Х   Ф Е О Ф А Н   ◆',320,34,17,white,'center','serif',5)
 label('ВЕЛИКИЙ ПРИТОП',320,88,49,'#ac3420','center','serif',10)
 label('ВЕЛИКИЙ ПРИТОП',320,83,49,gold,'center','serif',4)
 if(gate)return
 const saved=db.slot||db.camp||db.stage===7||db.stage===8
 let row=saved?138:151
 const entry=(name,fn,size=15)=>{button(name,125,row,211,34,fn,buttons.length===focusIndex,size);row+=37}
 entry(saved?'Продолжить':'Начать игру',continueRun,17)
 if(saved)entry('Новая игра',newGame)
 entry('Дом Феофана',enterHut)
 entry('Настройки',()=>panel='settings')
 entry('Выбор главы',()=>panel='chapters')
 entry('Дневники разработчика',openChronicle18,14)
 }
function hud(){
 box(4,5,148,45);c.drawImage(A.strum0,52,2,127,122,12,10,37,35)
 for(let i=0;i<maxHP();i++)heart(60+i%3*18,maxHP()>3?18+Math.floor(i/3)*18:27,p.hp>i,.82)
 label('×'+db.lives,125,28,15,gold)
 box(153,8,90,38);sprite('cap',173,37,22);label(levelCaps(p),211,28,14)
 box(244,8,77,38);sprite('rabbit',262,42,30);label(p.friends.length+'/'+chapter.pets.length,296,28,14)
 box(322,8,209,38);label(p.mountain?(p.x<1490?'Скальный подъём':p.x<3525?'Водопад':p.x<4585?'Орлиное ущелье':'Сосновый спуск'):(chapter.areas.filter(a=>p.x>=a[0]).pop()||chapter.areas[0])[1],426,25,13)
 rect(333,36,184,2,'#633440');rect(333,36,184*(p.mountain?gate132+p.x:p.x>=gate132?p.x+width132:Math.max(0,p.x))/(chapter.end+width132),2,gold)
 if(p.seek&&missing().length&&ttl<=0){
 let i=missing().sort((i,j)=>abs(p.x-target132(i))-abs(p.x-target132(j)))[0],x=target132(i)
 label(names[i]+'   '+(x<p.x?'левее':'правее')+'   '+R(abs(x-p.x)/10)+' м',320,67,16,gold)}
 button(db.volume?'♫':'×',561,27,42,37,()=>{db.volume=db.volume?0:6;audio();save()},false,19)
 button('II',608,27,42,37,pause)
 if(ttl>0||age<2.4){box(133,56,374,39);label(ttl>0?toast:chapter.title,320,77,ttl>0?14:18,gold)}
 warnings137v(ttl>0||age<2.4||p.seek&&missing().length)
 if(touch){
 button('◀',42,320,65,58,'left',false,24);button('▶',114,320,65,58,'right',false,24)
 button('↓',185,320,61,58,'down',false,25);button('F',431,320,46,51,'use');button('Удар',497,320,72,56,'attack',false,16);button('▲',592,319,76,64,'jump',true,26)}
 if(p.mountain){
 if(p.ridge.afterUntil>t)aside71(false,p.ridge.afterUntil-t,'Короткая-то дорога короткая, да приключений на ней на целый день!')
 if(callReady132())button(touch?'Позвать Орла':'F  •  Позвать Орла',320,89,208,38,summon132,true)
 return}
 if(canMole133())button(touch?'Подбодрить Крота':'F  •  Подбодрить Крота',320,89,246,39,cheer133,true)
 let hint=p.x<625&&!hints.move?(touch?'Бег • две стрелки слева':'Бег   A / D   или стрелки'):p.x>=625&&p.x<940&&!hints.jump?(touch?'Прыжок • стрелка справа':'Прыжок   Пробел'):p.x>=940&&p.x<1350&&!hints.attack?(touch?'Нажми «Удар»':'Удар   E / У   или ЛКМ'):canLook()&&!p.duck?(touch?'Держи кнопку ↓ — осмотреться внизу':'Удерживай ↓ — осмотреться внизу'):null
 if(!canMole133()&&!p.duck&&!byFlower()&&!paused&&!panel&&!speech&&hint&&ttl<=0&&age>2.4&&!p.seek)label(hint,320,touch?82:328,15,gold)
 if(p.frogUntil>t)aside71(false,p.frogUntil-t)
 if(p.y==374&&!byFlower())label(db.melonFailed?'Арбуз разбился   •   Прыжок — наверх':'К цветам — влево   •   Прыжок — наверх',320,91,14,gold)
 if(byFlower())button(touch?'F  •  Коснуться':'F / А   •   Коснуться',320,91,193,40,portal,true)
 if(p.x>chapter.end-70)button(touch?'Постучать':'F   •   Постучать',437,138,165,40,knock,true)
 if(muted)label('Нажмите для звука',510,56,11)}
function knock(){if(scene=='play'&&p.x>chapter.end-70&&p.on){quietStop();p.duck=false;p.dir=1;p.v=p.immune=p.attack=p.stun=0;save();go('meet');sfx(120,.15,60)}}
function overlay(){
 buttons=[];rect(0,0,640,360,'#0e061a99');box(132,49,376,263)
 if(panel==='secretVI')return chooseVI()
 if(panel=='chapters'){
 label('Выбор главы',320,70,22,gold)
 button('I   Под драм легко',320,103,330,32,()=>start())
 button(db.cleared?'II   Ремесло':'II   Пройди первую',320,140,330,32,()=>{if(db.cleared)beginWork(!!db.work)})
 button(db.cleared&&db.complete2?'III   Драм для Ивана':'III   Пройди вторую',320,177,330,32,()=>{if(db.cleared&&db.complete2)beginRoad(!!db.road)})
 button(ivOpen()?'IV   Разборки с лисой':'IV   Пройди третью',320,214,330,32,()=>{if(ivOpen())go('morning')})
 button(unlockV()?'V   А теперь поёт Медведь':'V   Пройди четвёртую',320,251,330,32,fifth93,false,13)
 if(db.complete6){
  button('VI   На Медведе',203,289,132,32,startVI,false,12)
  button('VII   Холодно в лесу',348,289,150,32,()=>startVII(),false,12)
  button('Назад',463,289,73,32,()=>panel='',false,12)
 }else if(db.complete5){
  button('VI   На Медведе',235,289,155,32,startVI,false,13)
  button('Назад',405,289,140,32,()=>panel='')
 }else button('Назад',320,291,180,32,()=>panel='')
 return}
 if(panel=='confirm'||panel=='restart'){
 let full=panel=='confirm';label(full?'Новая игра?':'Повторить главу?',320,96,23,gold)
 label(full?'Сюжет и испытания начнутся заново.':'Текущий маршрут заменится.',320,145,16)
 label(full?'Коллекция, награды и мухоморы сохранятся.':'Покупки и награды сохранятся.',320,171,16)
 button('Начать заново',320,225,222,40,restart,true)
 button('Отмена',320,273,222,40,()=>panel='');return}
 let album=panel=='album',settings=panel=='settings',end=scene=='result'
 label(album?'Коллекция':settings?'Настройки':end?'Глава пройдена!':'Пауза',320,86,24,gold,'center','serif')
 if(settings){
 for(let [k,s,y] of [['volume','Главы',158],['fx','Эффекты',200]]){
 label(s,179,y,16,white,'left');label(db[k]*10+'%',378,y,15)
 for(let i of [-1,1])button(i>0?'+':'−',378+i*59,y,42,39,()=>{db[k]=clamp(db[k]+i,0,10);audio();save();sfx(550)})}
 if(scene==='interlude'){
 label('Ритм, мс',179,240,16,white,'left')
 label(String(db.rhythmLag||0),378,240,15)
 for(const i of [-1,1])button(i>0?'+':'−',378+i*59,240,42,33,()=>{db.rhythmLag=clamp((db.rhythmLag||0)+10,-150,150);save()})
 }else if(document.fullscreenEnabled)button('Во весь экран',320,239,224,34,()=>{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>{})})}
 else if(album||end){
 sprite('cap',203,147,29);label('Мухоморы    '+(album?archiveCaps():levelCaps(p)),348,133,17)
 sprite('rabbit',203,190,38);label('Звери    '+(album?db.best:p.friends.length)+' / '+chapter.pets.length,348,175,17)
 label(album?'Баланс    '+db.balance+'   •   Архив 0.1    '+db.legacy:'Коллекция    '+archiveCaps(),320,213,15,gold)
 if(album)label('Награды мастерской   '+db.earned.filter(x=>x!='barrel/1').length+' / 7',320,239,14)}
 else{
 button('Продолжить',320,133,218,40,pause,true)
 // The pad has its own hit targets, outside keyboard menu focus.
 for(const {x,y,w,h,up} of pausePad){
 box(x-w/2,y-h/2,w,h)
 const j=up?-1:1
 poly([x-12,y-j*6,x+12,y-j*6,x,y+j*9],gold,null)}
 button('Настройки',320,179,218,40,()=>panel='settings')
 if(scene=='sweet')button('Выйти из бонуса',320,225,222,40,leaveSweet);else if(bonusScenes.includes(scene))button('Вернуться в лес',320,225,218,40,exitRun);else button('Заново',320,225,218,40,()=>panel='restart')}
 button(panel?'Назад':'В меню',320,274,218,38,()=>{if(panel)panel='';else go('menu')})}
function draw(){
 if(diary18)return
 if(displayDpr!==(window.devicePixelRatio||1))syncPixels()
 if(scene==='interlude'){
  buttons=[]
  if(!paused)feastV.frame(performance.now())
  if(scene!=='interlude')return
  feastV.view.hidden=!paused&&!speech
  if(feastV.view.hidden)return
  const original=c,layer=feastV.view
  c=layer.getContext('2d')
  try{
   c.setTransform(layer.width/640,0,0,layer.height/360,0,0)
   c.clearRect(0,0,640,360)
   if(!paused){dialog();return}
   overlay()
   if(buttons.length){
    focusIndex=clamp(focusIndex,0,buttons.length-1)
    const {x,y,w,h}=buttons[focusIndex];c.strokeStyle='#fffab0';c.lineWidth=2;c.strokeRect(x-w/2+4,y-h/2+4,w-8,h-8)
   }
  }finally{c=original}
  return
 }
 c.setTransform(canvas.width/640,0,0,canvas.height/360,0,0)
 c.globalAlpha=1;c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium';rect(0,0,640,360,ink)
 buttons=[]
 if(scene=='hut')return drawHut()
 const speaking=speech&&!paused
 if(scene==='grove')drawVIII();else if(scene==='winter')drawVII();else if(scene==='drift')drawVI();else if(chapterVScenes.includes(scene))drawV93();else if(ivScenes.includes(scene))ivDraw()
 else if(cuts86[scene]||scene=='promise')cutDraw()
 else if(scene=='ride'||scene=='roadEnd')drawRoad()
 else if(bonusScenes.includes(scene))drawBonus()
 else if(stops.includes(scene))marketDraw()
 else if(scene=='menu')menu()
 else if(scene=='intro')intro()
 else if(workScenes.includes(scene))drawWork()
 else{if(scene==='play'&&p.mountain)drawPass132()
 else forest()
 if(flare193A>0)glow(flare193A/flareDuration193A)

 if(scene=='play'&&!speaking)hud()
 }
 if(speaking){
  buttons=[]
  c.save();c.setTransform(canvas.width/640,0,0,canvas.height/360,0,0)
  if(speech.peek)showPeek()
  dialog();c.restore()
 }
 if(!paused&&!panel&&!speech)drawNotice134()
 if(paused||panel)overlay()
 if(inMenu()&&buttons.length){
 focusIndex=clamp(focusIndex,0,buttons.length-1)
 let {x,y,w,h}=buttons[focusIndex];c.strokeStyle='#fffab0';c.lineWidth=2;c.strokeRect(x-w/2+4,y-h/2+4,w-8,h-8)}
 if(scene=='menu'&&veil)opening81()
 if(scene=='menu'&&!gate&&muted)label('Нажмите для звука',465,333,14)
 if(rehearsal&&paused&&!panel)label('Без сохранения',320,30,12,gold)
 if(volatile)label('Сохранение недоступно • только этот сеанс',320,scene=='play'?102:348,12,gold)}
function tick(dt){
 if(paused||sleeping)return
 if(flare193A>0){
  flare193A=Math.max(0,flare193A-dt)
  if(!flare193A)audio()
 }
 if(!gate)veil=Math.max(0,veil-dt*2.35);fade(dt);fieldTick10();noticeTick134(dt);t+=dt;ttl-=dt;if(scene==='rider')breeze94(dt);if(speech){if(speech.rest133>t)return;if(scene=='meet')idle(dt);typed+=dt*31;if(speech.finish&&t-speech.start>=2.74)advance();return}age+=dt
 if(scene=='hut')return tickHut(dt)
 if(scene==='grove'){if(groveVIII.ready)window.grove23.tick(groveVIII,dt);return}
 if(scene==='winter'){if(winterVII.ready)window.frostVII.tick(winterVII,dt);return}
 if(scene==='drift'){if(driftVI.ready)window.courseVI.tick(driftVI,dt);return}
 if(chapterVScenes.includes(scene))return tickV93(dt)
 if(ivScenes.includes(scene))return ivTick(dt)
 if(cuts86[scene]||scene=='promise')return cutTick(dt)
 if(scene=='ride')roadTick(dt)
 else if(bonusScenes.includes(scene))tickBonus(dt)
 else if(scene=='intro'){
 let a=wakeTime(age),old=wakeTime(age-dt)
 if(old<4.96&&a>=4.96)audio()
 if(age>=9.54&&age-dt<9.54)say([['ПИСЬМО ОТ НИКОДИМА','Феофанушка! Заказов на драм нынче видимо-невидимо. Вдвоём нам с драмодеем не управиться! Айда ко мне, да лесную братию прихвати. Есть у меня и задумка драма особенного!'],['ФЕОФАН','Что ж, пора братию собирать. Дело доброе затевается!']],()=>{})
 if(a>=5.65&&old<5.65){fast=false;sfx(460,.26,280)}
 if(a>=7.38&&old<7.38)doorSound();if(a>=8.4){db.seen=true;go('exit')}}
 else if(scene=='exit'){
 p.x=137+95*clamp(age/.97,0,1);p.y=252+20*clamp((age-.22)/.42,0,1);p.v=100;p.phase=age/.09
 if(age>=.97){p.v=0;p.safe=p.x;go('play')}}
 else if(scene=='arrival'&&age>=2.5&&!choice)greetMerchant()
 else if(scene=='leaving'){
 if(age-dt<.001)say([['ТОРГОВЕЦ','Доброго пути, братия!']],()=>{})
 if(age>2.75){if(db.stage==3)go("menu");else if(db.stage==2)beginRoad();else beginWork(!!db.work)}}
 else if(workScenes.includes(scene))tickWork(dt)
 else if(scene=='play'){if(!db.looked&&p.bend>.23&&p.learning){db.looked=true;save()}p.elapsed=(p.elapsed||0)+dt;if(!p.duck&&!db.looked)p.learning=canLook();collect(dt)}
 else if(scene=='enterCabin'){if(age>2.35)go('result')}
 else if(scene=='meet'){
 if(!missing().length)cam+=(9110-cam)*Math.min(1,dt*2.8);if(age>=1&&age-dt<1)doorSound();for(let a of [.28,.58,.96,1.3])if(age>=a&&age-dt<a)sfx(a<.5?120:82,.24,42)
 if(age>2.6){let left=missing().map(i=>names[i])
 if(left.length)say([['НИКОДИМ','Феофан, а где остальная братия лесная?'],... [left.slice(0,5),left.slice(5)].filter(a=>a.length).map(a=>['ЕЩЁ В ЛЕСУ',a.join('  •  ')])],()=>{quietStop();p.seek=true;go('play')})
 else say([['ФЕОФАН','Здрав будь, брат Никодим! Письмецо твоё получил. Ну, поведай, что сготовить задумал?'],['НИКОДИМ','Заказов невпроворот! Да ещё особый драм задумал. Тут без вашей помощи никак!'],['ФЕОФАН','Так чего ж стоим? Давай ядрёного наделаем!']],()=>{quietStop();go('result')})}}}
function unlock(){
 let retry=!unlocked||muted||music.paused&&!paused&&musicVol()
 unlocked=true
 try{
 if(!ctx&&(window.AudioContext||window.webkitAudioContext)){
 ctx=new (window.AudioContext||window.webkitAudioContext)()
 if(window.pack||location.protocol!='file:'){
 let gain=ctx.createGain();ctx.createMediaElementSource(music).connect(gain);analyser=ctx.createAnalyser();analyser.fftSize=256;analyser.smoothingTimeConstant=.72;workDuck194=ctx.createGain();gain.connect(workDuck194);workDuck194.connect(analyser);analyser.connect(ctx.destination);musicGain=gain;music.volume=1;setLevel(level)}}
 if(ctx&&ctx.state!='running')ctx.resume().catch(()=>{})
 }catch{}
 if(retry)audio()}
function inMenu(){return paused||scene==='winter'&&!!(winterVII.error||winterVII.end)||!!panel||scene==='drift'&&!!(driftVI.done||driftVI.finish==='lost'||driftVI.endError||driftVI.blocked||driftVI.error||music.error)||!speech&&(scene=='search'&&!!puzzleIV||['interlude','ivEnd','promise','roadEnd','menu','result','shop','done'].includes(scene)||scene=='arrival'&&choice)}
let cardUntil134=0
function activate(b){
 if(b?.card){
  if(performance.now()<cardUntil134||!buttons.includes(b))return
  cardUntil134=performance.now()+235;buttons=[]
 }
 let prior=panel,oldScene=scene
 sfx(615,.08,930);b.fn()
 if(oldScene=='hut')return
 if(scene=='shop'&&!vinylShop&&focusIndex>0&&focusIndex<=6&&goods()[selected][1]!=null)focusIndex=7; if(prior!=panel||oldScene!=scene){focusIndex=0;buttons=[]}}
function action(k){
 if(scene=='loading')return
 unlock()

 if(scene=='hut')return hutKey(k)
 if(scene=='ride'&&trip.finished&&!speech&&!paused&&['enter','space','use','attack','jump'].includes(k))return go('night')
 if(!paused&&!speech&&cuts86[scene]&&['enter','space','use','attack','jump'].includes(k))return nextCut()
 if(k=='pause'&&vinylShop){closeShop8();return}
 if(speech&&!paused&&['enter','space','use'].includes(k)){advance();return}
 if(k=='pause'){
 if(panel){arrows93='';panel='';buttons=[];focusIndex=0}
 else if(scene=='shop'||scene=='arrival'&&choice)go('leaving')
 else if(scene=='done'||scene=='roadEnd'||scene=='ivEnd')go('menu')
 else pause()
 return}
 if(speech&&!paused)return
 if(inMenu()){
 draw();let n=buttons.length;if(!n)return
 if(['space','enter','use'].includes(k)){activate(buttons[focusIndex]);return}
 if(!['jump','left','right','down'].includes(k))return
 let dir=k=='jump'||k=='left'?-1:1
 if(panel=='settings'&&focusIndex<4&&(k=='right'||k=='left')){focusIndex=(focusIndex&~1)+(dir>0?1:0);activate(buttons[focusIndex]);return}
 let step=(k=='jump'||k=='down')&&(scene=='shop'||panel=='settings')?2:1
 sfx(421,.065,556);focusIndex=(focusIndex+dir*step+n)%n
 if(scene=='shop'&&!vinylShop&&focusIndex>0&&focusIndex<=6){selected=focusIndex-1;ttl=0}
 return}
 if(scene=='intro'&&['enter','space','use'].includes(k)){go('exit');return}
 if(scene==='grove'){if(groveVIII.ready)window.grove23.key(groveVIII,k);else if(groveVIII.error)startVIII(true);return}
 if(scene==='winter'){if(winterVII.ready)window.frostVII.key(winterVII,k);return}
 if(scene==='drift'){
 if(driftVI?.ready&&!driftVI.finish&&(k==='jump'||k==='space'))courseVI.requestJump(driftVI)
 keys[k]=true;return}
 if(ivScenes.includes(scene)){ivKey(k);return}
 if(scene=='ride'){if(trip.started&&!trip.finished)roadKey(k);return}
 if(bonusScenes.includes(scene)){rollKey(k);return}
 if(scene=='work'){workKey(k);return}
 if(k=='space')k='jump'
 if(scene=='play'){
 if(p.mountain&&p.ridge.call)return
 if(k==='use'&&canMole133())return cheer133()
 if(k==='use'&&callReady132())return summon132()
 quietStop();hints[k]=true;if(k=='left'||k=='right')hints.move=true
 if(k=='attack')strike();if(k=='jump'&&!keys.jump)p.buffer=.15;if(k=='use'&&!p.mountain){if(byFlower()){portal();return}knock()};keys[k]=true}}
const map={KeyQ:'castL',KeyF:'use',ArrowDown:'down',KeyS:'down',KeyX:'attack',KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',ArrowUp:'jump',Space:'space',Escape:'pause',KeyE:'attack',Enter:'enter'}
const pausePad=[158,220].map((y,i)=>({x:175,y,w:60,h:54,up:i===0}))
let lastPauseStep=0
function pauseStep(dir,stamp){
 // Event time keeps advancing while the game clock is paused.
 if(arrows93 && (stamp-lastPauseStep>3000 || stamp<lastPauseStep))arrows93=''
 lastPauseStep=stamp
 if(arrow93(dir<0))return
 if(buttons.length)focusIndex=(focusIndex+dir+buttons.length)%buttons.length
}
function pauseDirection(e){
 if(e.key==='ArrowUp'||e.key==='Up'||e.code==='ArrowUp'||e.code==='Numpad8'||e.code==='KeyW'||e.keyCode===38)return -1
 if(e.key==='ArrowDown'||e.key==='Down'||e.code==='ArrowDown'||e.code==='Numpad2'||e.code==='KeyS'||e.keyCode===40)return 1
 return 0
}
// Keep physical aliases independent. Releasing W must not cancel ArrowUp.
const held147=new Map()
function input147(code){
 if(scene==='grove'&&code==='KeyC')return 'dram'
 if(scene==='grove'&&code==='KeyW')return 'jump'
 if(scene==='winter'&&code==='KeyE')return 'use'
 if(code==='KeyW'&&['drift','winter','sweet','search'].includes(scene))return 'jump'
 return map[code]
}
window.onkeydown=e=>{
 if(scene==='interlude'&&!paused&&!panel&&!speech&&feastV.key(e))return
 if(diary18){if(e.code==="Escape"){e.preventDefault();closeChronicle18()}return}
 if(paused&&!panel){
 const dir=pauseDirection(e)
 if(dir){
 e.preventDefault()
 if(e.repeat||e.isComposing)return
 pauseStep(dir,e.timeStamp)
 return}
 if(!e.repeat)arrows93=''}
 if(!unlocked)unlock()
 const k=input147(e.code)
 if(!k||e.code==='KeyQ'&&scene!=='ride')return
 e.preventDefault()
 if(e.repeat)return
 if((scene==='sweet'||scene==='winter'||scene==='drift'||scene==='grove')&&!speech&&!paused&&!panel&&['left','right','jump','down'].includes(k))held147.set(e.code,k)
 action(scene==='ride'&&e.code==='KeyE'?'castR':k)
}
function release(k,cancel=false){if(k=='space'&&scene=='play')keys.jump=false;keys[k]=false;if(!paused&&scene=='work')workUp(k,cancel)}
window.onkeyup=e=>{
 const k=input147(e.code)
 if(!k)return
 if(scene==='sweet'||scene==='winter'||scene==='drift'||scene==='grove'){
  held147.delete(e.code)
  for(const v of held147.values())if(v===k)return
 }
 release(k)
}
function hitButton(e){let b=canvas.getBoundingClientRect(),x=(e.clientX-b.left)*640/b.width,y=(e.clientY-b.top)*360/b.height
 const inside=a=>Math.abs(a.x-x)<a.w/2&&Math.abs(a.y-y)<a.h/2
 if(paused&&!panel){
 const pad=pausePad.find(inside)
 if(pad)return pad}
 return buttons.find(inside)}
canvas.onpointerdown=e=>{
 e.preventDefault();unlock();if(e.pointerType=='touch')touch=true
 if(e.isTrusted)try{canvas.setPointerCapture(e.pointerId)}catch{}
 if(speech&&!paused){advance();return}
 if(scene=='ride'&&trip.finished&&!speech&&!paused)return go('night')
 if(!paused&&cuts86[scene])return nextCut()
 if(scene=='hut'&&roomPointer(e))return
 if(stickInput(e,true))return
 let a=hitButton(e)
 if(paused&&!panel){
 if(a&&pausePad.includes(a)){if(e.button===0&&e.isPrimary!==false)pauseStep(a.up?-1:1,e.timeStamp);return}
 arrows93=''
 }
 if(a&&inMenu())focusIndex=buttons.indexOf(a)
 if(a){if(typeof a.fn=='string'){endPointer86(e);down[e.pointerId]=a.fn;held86[e.pointerId]={a,type:e.pointerType,x:e.clientX,y:e.clientY};action(a.fn)}else activate(a)}
 else if(ivScenes.includes(scene)&&!paused&&!panel&&scene!='search'&&scene!='sweet'&&scene!='ivEnd')ivKey('enter')
 else if(scene=='work'&&!paused&&!panel)workTap(e)
 else if(scene==='grove'&&groveVIII?.mode==='play'&&!paused&&!panel&&e.pointerType==='mouse'&&e.button===0)action('attack')
 else if(scene==='winter'&&winterVII?.ready&&!paused&&!panel&&e.pointerType==='mouse'&&e.button===0)action('attack')
 else if(scene=='play'&&e.pointerType=='mouse'&&e.button==0&&!paused&&!panel)action('attack')}
let held86={}
function clearInput86(){
 held147.clear()
 resetStick()
 keys={};down={};held86={}
 if(p)p.buffer=0
 if(w){w.held=null;w.to=null;w.auto=false}
}
function endPointer86(e){
 if(e.pointerId===stick91.id)resetStick()
 let id=e.pointerId,k=down[id]
 delete down[id];delete held86[id]
 if(k&&!Object.values(down).includes(k))release(k,e.type!=='pointerup'&&e.type!=='touchend')
}
for(let event of ['pointerup','pointercancel','lostpointercapture','pointerleave']){
 window.addEventListener(event,e=>{
 if(event!=='pointerleave'||e.target===canvas||e.target===document.documentElement)endPointer86(e)
 },true)
}
window.addEventListener('pointermove',e=>{
 if(stickInput(e,false))return
 let item=held86[e.pointerId]
 if(!item)return
 item.x=e.clientX;item.y=e.clientY
 let r=canvas.getBoundingClientRect(),a=item.a
 let x=(item.x-r.left)*640/r.width,y=(item.y-r.top)*360/r.height
 if(abs(x-a.x)>a.w/2||abs(y-a.y)>a.h/2||x<0||x>640||y<0||y>360)endPointer86(e)
},true)
// WebKit touch identifiers need not equal pointer IDs. Match surviving touches by location.
for(let event of ['touchcancel','touchend'])window.addEventListener(event,e=>{
 let active=Array.from(e.touches)
 if(stick91.id!=null&&!active.some(o=>Math.hypot(o.clientX-stick91.cx,o.clientY-stick91.cy)<26))resetStick()
 if(active.length>=Object.values(held86).filter(o=>o.type==='touch').length&&e.changedTouches?.length){
 // A non-control finger can end while other fingers are moving.
 let changed=Array.from(e.changedTouches)
 for(let [id,o] of Object.entries(held86))if(o.type==='touch'&&changed.some(k=>Math.hypot(k.clientX-o.x,k.clientY-o.y)<20)&&!active.some(k=>Math.hypot(k.clientX-o.x,k.clientY-o.y)<20))endPointer86({pointerId:id,type:event})
 return}
 for(let [id,o] of Object.entries(held86))if(o.type==='touch'&&!active.some(k=>Math.hypot(k.clientX-o.x,k.clientY-o.y)<30))
 endPointer86({pointerId:id,type:event})
},{capture:true,passive:true})
for(let event of ['pageshow','focus'])window.addEventListener(event,clearInput86)
canvas.onpointermove=e=>{if(scene=='hut'&&roomPointer(e))return;if(e.pointerType=='mouse'){const b=hitButton(e);canvas.style.cursor=b?'pointer':'default';if(b?.card)focusIndex=buttons.indexOf(b)}}
canvas.oncontextmenu=e=>e.preventDefault()
window.addEventListener('pagehide',()=>{clearInput86();save();hush();forestSound?.pause();music.pause()});window.onblur=()=>{arrows93="";hush();clearInput86();acc=last=0;if(!paused)pause()}
window.addEventListener("pageshow",()=>{if(!document.hidden){sleeping=false;audio()}})
document.onvisibilitychange=()=>{acc=last=0;sleeping=document.hidden;if(sleeping)window.onblur();else {clearInput86();fit()}audio()}
let last=0,acc=0
function frame(now){
 acc+=last&&!sleeping&&!paused?Math.min(.1,(now-last)/1000):0;last=now
 while(acc>=1/120){tick(1/120);acc-=1/120}
 draw();requestAnimationFrame(frame)}
label('Загружаем лес…',320,180,18,gold)
loadArt().then(()=>{reset();go('menu');requestAnimationFrame(now=>{frame(now);window.finishBoot18?.()})}).catch(e=>{window.finishBoot18?.();errorBox.textContent='Не загружен ресурс '+e.message+' ';const btn=document.createElement('button');btn.textContent='Повторить';btn.onclick=()=>location.reload();errorBox.appendChild(btn);console.error(e);label('Не удалось открыть графику',320,221)})
