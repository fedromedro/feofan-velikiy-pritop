// The score has no playback cursor. A seek, tab resume or native MP3 loop
// samples the same pose as uninterrupted playback at the same audio time.
function floor181(list,ms,pairs=false){
 let lo=0,hi=list.length
 while(lo<hi){
  const mid=(lo+hi)>>1
  if((pairs?list[mid][0]:list[mid])<=ms)lo=mid+1
  else hi=mid
 }
 return lo-1
}
const rests181={kit:8,voice:7,keys:1,paws:1,lean:0,step:0,jump:0,kick:0,left:0,right:0,beam:0,flip:0,pair:0}
const stride181=[3,4,5,4,6,1,8,1,0,3,4,5,2,8,6,4]
// Sample independent tracks. No timer, queued state or synthetic beat counter.
function concert181(ms,map=concertMap181){
 const {parts,beats,drums,lasers,fills,timing,vocals,keys,bear}=map
 const i=floor181(beats,ms),section=floor181(parts,ms,true)
 if(i<0||section<0||ms>=map.duration||parts[section][1]==='tail')return rests181
 const part=parts[section][1],q={...rests181}
 const phase=clamp((ms-beats[i])/Math.max(1,(beats[i+1]||150200)-beats[i]),0,1)
 const j=floor181(drums,ms+map.lookAhead,true)
 let contact=-Infinity,lead=Infinity,after=Infinity
 for(let k=j;k>=0&&ms-drums[k][0]<map.lookBack;k--){
  const [stamp,kind]=drums[k]
  for(const id of kind){
   const cfg=timing[id],age=ms-stamp-cfg.offset
   if(id==='K'){
    if(age>=0&&age<cfg.hold+cfg.release)
     q.kick=(1-Math.max(0,age-cfg.hold)/cfg.release)*Math.cos(age*.079)
    continue
   }
   if(age>0&&(id==='H'||id==='C')){
    const plate=id==='H'?'left':'right'
    if(!q[plate]&&age<cfg.ring)q[plate]=cfg.swing*Math.sin(age*.063)*Math.exp(-age/(cfg.ring*.38))
   }
   const fill=floor181(fills,stamp,true)
   const prep=fill>=0&&stamp<=fills[fill][1]?Math.min(cfg.prepare,50):cfg.prepare
   if(age<0){
    if(-age<=prep)lead=Math.min(lead,-age)
   }else if(age<cfg.hold||id==='H'&&kind.includes('S')&&age<timing.S.hold){
    if(stamp>contact){
     contact=stamp
     q.kit=id==='T'?cfg.accent+map.hand[k]:cfg.accent
     q.flip=+(id==='S'&&(kind.includes('H')||!kind.includes('C')&&map.hand[k]===1))
     q.pair=0
    }else if(stamp===contact&&/[ST]/.test(kind)){
     q.pair=cfg.accent;q.flip=+(id==='H')
    }
   }else if(age<cfg.hold+cfg.release)after=Math.min(after,age-cfg.hold)
  }
 }
 if(contact===-Infinity&&(lead<Infinity||after<Infinity&&after<35))q.kit=0

 const b=timing.bear,bt=ms-b.offset
 const laser=floor181(lasers,bt),elapsed=bt-lasers[laser]
 if(elapsed>=0&&elapsed<650)q.beam=Math.min(1,(elapsed+12)/80,(650-elapsed)/170)
 const energy=bear[floor181(bear,bt,true)]?.[2]||0
 const quiet=part==='pause'||part==='break'||energy<.108
 const dance=part==='drop'||energy>.127
 const pulse=Math.sin(Math.PI*phase)
 q.lean=Math.sin((i+phase)*Math.PI)*(quiet?.009:dance?.044:.023)
 q.step=pulse*(quiet?.55:dance?4:1.75)
 const move=i+section*3
 q.paws=q.beam?7:quiet?[0,1,2,1][(move>>1)%4]:dance?stride181[move%16]:[3,4,5,4,0,1,2,1][move%8]
 if(!q.beam&&laser>=0&&elapsed>=650&&elapsed<650+b.release)q.paws=6
 if(!q.beam&&lasers[laser+1]-bt<=b.prepare)q.paws=5
 if(dance&&!q.beam&&ms-beats[i]<b.hold&&i%8===0)q.paws=b.accent

 const n=timing.keys,kt=ms-n.offset,ki=floor181(keys,kt,true),group=keys[ki]
 const playing=group&&kt>=group[4][0][0]&&kt<group[1],solo=playing&&['solo','run'].includes(group[3])
 if(playing){
  const [start,end,art,style,notes]=group
  const idx=floor181(notes,kt,true),[at,pitch]=notes[idx]
  const hit=kt-at<n.hold,hand=(idx+pitch)%3
  q.keys=style==='accent'?hit?n.accent:2:solo?
   (style==='solo'&&end-kt<150?7:[3,4,5][idx%3]):
   art==='pluck'?(hit?3+hand:2):hand
  if(dance&&idx===0&&kt-start<n.hold&&notes.length>1)q.keys=6
  q.jump=q.keys===6?8*Math.sin(Math.PI*(kt-start)/n.hold):0
 }else if(keys[ki+1]?.[0]-kt<n.prepare)q.keys=3
 else if(group&&kt-group[1]<n.release&&group[3]==='solo')q.keys=8

 const v=timing.voice,vt=ms-v.offset,vi=floor181(vocals,vt,true),line=vocals[vi]
 const next=vocals[vi+1]?.[0]-vt
 if(line&&vt<line[1]){
  const [start,end,kind,words]=line
  const a=floor181(words,vt),age=vt-words[a]
  if(vt-start<65)q.voice=0
  else if(a>=0&&age<v.hold)q.voice=kind==='short'?1:[1,3,v.accent,4,1,5][(vi+a)%6]
  else q.voice=kind==='held'&&end-vt>300?1:0
 }else if(next<v.prepare&&vi>=0||line&&(vt-line[1]<v.release||next+vt-line[1]<490))q.voice=0
 else if(quiet)q.voice=7
 else if(solo)q.voice=phase<.38?8:6
 else q.voice=dance?[6,8,6,7,8,6,7,6][move%8]:[7,6,7,8][(move>>1)%4]
 return q
}
// The nine poses share the same riser, kick rim and tom centres.
// For two simultaneous strikes use matched halves below the shoulders.
function drawKit181(q){
 const base=A['bandkit'+q.kit]
 const hat=q.pair===2
 c.save()
 if(q.flip){c.translate(256,0);c.scale(-1,1)}
 if(!q.pair)c.drawImage(base,0,0)
 else {
  // Exclude the raised stick on the far side (starts at x=157).
  c.drawImage(base,0,0,156,99,0,0,156,99)
  c.drawImage(base,0,99,128,157,0,99,128,157)
  const other=A['bandkit'+q.pair]
  if(hat){c.translate(256,0);c.scale(-1,1)}
  c.drawImage(other,hat?0:156,87,100,12,hat?0:156,87,100,12)
  const x=hat?0:128
  c.drawImage(other,x,99,128,157,x,99,128,157)
 }
 c.restore()
 if(q.kick){
  // Only the shell and skin move. Retain the stationary outer rim.
  c.save();c.translate(128,217)
  c.beginPath();c.arc(0,0,32,0,Math.PI*2);c.clip()
  c.scale(1+q.kick*.037,1+q.kick*.048)
  c.drawImage(base,-128,-217);c.restore()
 }
 bronze181(A.bandkit8,61,q.left);bronze181(A.bandkit8,195,q.right)
}
// Redraw the actual bronze plate around the pin, with a damped return.
// The player, stands and the drum shells stay fixed in native coordinates.
function bronze181(img,x,tilt){
 if(Math.abs(tilt)<.006)return
 c.save();c.translate(x,145);c.rotate(tilt)
 c.beginPath();c.ellipse(0,0,35,10,0,0,Math.PI*2);c.clip()
 c.drawImage(img,-x,-145);c.restore()
}
function drawConcert181(){
 const live=scene==='menu'&&!gate&&!sleeping&&!paused&&track===menuTheme151&&
  target===menuTheme151&&!music.paused&&!music.ended&&music.readyState>=2&&db.volume>0
 if(debug181&&!inspect181)inspect181=inspector181()
 const ms=live||inspect181&&track===menuTheme151?music.currentTime*1000:0
 const q=reduce?rests181:concert181(ms)
 if(inspect181)inspect181(ms,q)
 c.save();c.imageSmoothingEnabled=true
 // Rear riser, behind the singer's right shoulder.
 rect(411,244,106,16,'#4a1f19');rect(411,244,106,3,'#e29853')
 rect(413,249,102,7,'#853b24')
 for(let x=416;x<516;x+=19){rect(x,250,2,3,'#ffb964');rect(x+4,252,11,1,'#582316')}
 shadow(464,242,42)
 c.save();c.translate(419,152);c.scale(92/256,92/256)
 drawKit181(q)
 c.restore()
 shadow(283,271,29);shadow(375,286,29);shadow(572,273,33)
 sprite('bandkeys'+q.keys,283,273-q.jump,113,1,-q.lean)
 sprite('bandvoice'+q.voice,375,288-q.step*.55,127,1,q.lean)
 const base=R(275-q.step)
 sprite('bandpaws'+q.paws,572,base,118,1,q.beam?0:-q.lean)
 if(q.beam){
  c.save();c.globalAlpha=q.beam;c.lineCap='round'
  for(let side of [-1,1]){
   const x=572+(side<0?-16:14)*118/256,y=base-118+54*118/256
   const end=136+side*12+10*S(ms*.012)
   c.beginPath();c.moveTo(x,y);c.lineTo(643,end)
   c.lineWidth=7;c.strokeStyle='#48ff5155';c.stroke()
   c.lineWidth=3;c.strokeStyle='#25ff47';c.stroke()
   c.lineWidth=1;c.strokeStyle='#ebffb1';c.stroke()
   const glint=c.createRadialGradient(x,y,0,x,y,8)
   glint.addColorStop(0,'#f1ffbf');glint.addColorStop(.33,'#52ff29');glint.addColorStop(1,'#10ff4000')
   c.fillStyle=glint;c.fillRect(x-8,y-8,16,16)
  }
  c.restore()
 }
 c.restore()
}

// Opt-in, local to the menu. Never changes the chart or playback rate.
function inspector181(){
 const box=document.createElement('section')
 box.id='concertDebug'
 box.style.cssText='position:fixed;left:1%;top:1%;z-index:10;background:#241507f5;color:#ffdf91;padding:8px;font:13px monospace;max-width:96vw'
 box.innerHTML='<output style="display:block;white-space:pre-wrap"></output><button>Пауза</button> <input aria-label="Начало, с" type="number" step=".01" min="0" value="34" style="width:72px"> — <input aria-label="Конец, с" type="number" step=".01" min="0" value="37" style="width:72px"> с <button>Перейти</button> <label><input type="checkbox">Повтор</label>'
 const [start,end,repeat]=box.querySelectorAll('input'),[play,seek]=box.querySelectorAll('button')
 const out=box.querySelector('output')
 for(const k of ['pointerdown','pointerup','keydown','keyup','click'])box.addEventListener(k,e=>e.stopPropagation())
 const position=()=>Math.min(music.duration||0,Math.max(0,+start.value))
 play.onclick=()=>music.paused?music.play():music.pause()
 let pending=false,seekURL
 async function jump(){
  if(pending||track!==menuTheme151)return
  const to=position()
  if(music.seekable.length&&music.seekable.end(0)>=to){music.currentTime=to;return}
  // Feofan.cmd can serve an MP3 without HTTP byte ranges.
  pending=true
  try{
   if(!seekURL){
    const response=await fetch(music.src)
    if(!response.ok)throw Error(response.status)
    seekURL=URL.createObjectURL(await response.blob())
   }
   if(track!==menuTheme151||scene!=='menu')return
   const resume=!music.paused
   music.src=seekURL;music.currentTime=to
   if(resume)await music.play()
  }catch(e){repeat.checked=false;console.warn('Перемотка',e)}
  finally{pending=false}
 }
 seek.onclick=jump
 document.body.append(box)
 return (ms,q)=>{
  if(!music.paused&&repeat.checked&&!music.seeking&&+end.value>position()&&ms>=1000*end.value)jump()
  play.textContent=music.paused?'Продолжить':'Пауза'
  const m=concertMap181
  function active(list){
   const a=list[floor181(list,ms,true)]
   return a&&ms<a[1]?a.slice(2,4).filter(x=>typeof x==='string').join('/')||'да':'—'
  }
  const j=floor181(m.drums,ms,true),d=m.drums[j]
  out.textContent=(ms/1000).toFixed(3)+' с  '+(m.parts[floor181(m.parts,ms,true)]?.[1]||'—')+
   '\nУдар '+(d&&ms-d[0]<135?d[1]:'—')+' → '+(m.drums[j+1]?.join(' ')||'—')+'  Сбивка '+active(m.fills)+
   '\nКадры  Михаил '+q.kit+(q.pair?'+'+q.pair:'')+'  Феофан '+q.voice+' '+active(m.vocals)+
   '\nНикодим '+q.keys+' '+active(m.keys)+'  Медведь '+q.paws+(q.beam?' лучи':'')
 }
}
const debug181=typeof location!=='undefined'&&new URLSearchParams(location.search).get('concert')==='debug'
let inspect181

