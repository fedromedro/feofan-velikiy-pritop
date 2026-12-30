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
const rests181={kit:8,voice:7,keys:1,paws:1,lean:0,step:0,jump:0,kick:0,left:0,right:0,beam:0}
const chorus181=[0,1,2,1,0,3,4,0,3,5,3,0,1,2,1,0]
const solos181=[6,7,8,7,6,6,7,8,7,6,7,8,8,7,6,7]
const footwork181=[3,4,5,4,6,1,8,1,0,3,4,5,2,8,6,4]
const hands181=[0,1,2,1,3,4,5,4,0,2,1,2,3,5,4,1]
const bounce181=[3,4,5,6,7,7,4,8,3,5,4,7,8,5,4,6]
function concert181(ms){
 const {parts,beats,drums,lasers,fills}=concertMap181
 const i=floor181(beats,ms),section=floor181(parts,ms,true)
 if(i<0||section<0||ms>=concertMap181.duration)return rests181
 const part=parts[section][1]
 if(part==='tail')return rests181
 const phase=(ms-beats[i])/((beats[i+1]||150200)-beats[i])
 const dance=part==='drop',sing=part==='voice'||part==='breakVoice'
 const quiet=part==='pause'||part==='break'
 const j=floor181(drums,ms,true),roll=floor181(fills,ms,true)
 const fill=roll>=0&&ms<=fills[roll][1]+80
 let kit=8,kick=0,left=0,right=0
 for(let k=j;k>=0&&ms-drums[k][0]<340;k--){
  const [stamp,kind]=drums[k],age=ms-stamp
  if(kind.includes('K')&&age<117)kick=Math.max(kick,1-age/117)
  const ring=.12*Math.sin(age*.063)*Math.exp(-age/127)
  if(kind.includes('C')&&!right)right=ring
  if(kind.includes('H')&&!left&&age<160)left=ring*.6
  if(age<(fill?72:102)&&kit===8){
   if(kind.includes('T'))kit=3+(k&1)
   else if(kind.includes('S'))kit=fill||kind.includes('C')?6:1
   else if(kind.includes('C'))kit=kind.includes('K')?7:5
   else if(kind.includes('H'))kit=2
  }
 }
 if(kit===8&&drums[j+1]&&drums[j+1][0]-ms<85&&drums[j+1][1]!=='K')kit=0
 const laser=floor181(lasers,ms),elapsed=ms-lasers[laser]
 const beam=elapsed>=0&&elapsed<650?Math.min(1,(elapsed+12)/80,(650-elapsed)/170):0
 const beat=(i+section*3)%16,pulse=Math.sin(Math.PI*phase)
 const stride=Math.sin((i+phase)*Math.PI)
 const voice=sing?chorus181[beat]:quiet?7:dance?solos181[beat]:[7,6,7,8][(i>>1)%4]
 const keys=quiet?1:dance?bounce181[beat]:hands181[(i+(phase>.62?1:0))%16]
 const paws=beam?7:quiet?1:dance?footwork181[beat]:part==='intro'||part==='bridge'?[0,1,2,1][i%4]:[3,4,5,4,0,1,2,1][i%8]
 return {kit,keys,paws,voice,kick,left,right,beam,lean:quiet?0:stride*(dance ? .048 : .027),
  step:quiet?0:pulse*(dance?4:1.6),jump:keys===6?8*pulse:0}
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
 const ms=live?music.currentTime*1000:0
 const q=reduce?rests181:concert181(ms)
 c.save();c.imageSmoothingEnabled=true
 // Rear riser, behind the singer's right shoulder.
 rect(411,244,106,16,'#4a1f19');rect(411,244,106,3,'#e29853')
 rect(413,249,102,7,'#853b24')
 for(let x=416;x<516;x+=19){rect(x,250,2,3,'#ffb964');rect(x+4,252,11,1,'#582316')}
 shadow(464,242,42)
 c.save();c.translate(419,152);c.scale(92/256,92/256)
 const kit=A['bandkit'+q.kit]
 c.drawImage(kit,0,0)
 bronze181(kit,61,q.left);bronze181(kit,195,q.right)
 if(q.kick){c.globalAlpha=q.kick*.34;c.fillStyle='#ffbc50';c.beginPath();c.arc(128,217,27,0,Math.PI*2);c.fill()}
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
