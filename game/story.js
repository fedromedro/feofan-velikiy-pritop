// Story-only scenes never change the unlocked chapter or the campaign ledger.
const cuts86={dawn:[null,prologueLength,'intro'],night:[null,3.8,'theft'],theft:['paw91',3.65,'roadEnd'],morning:[null,6.7,'march'],march:[null,9.6,'promise']}
function nextCut(){
 if(scene==='morning'){
 age=6.7
 say([['ФЕОФАН','Куда же сыр да колбаса подевались?'],
 ['НИКОДИМ','Вечером всё на месте было. Сам сундук укрывал!'],
 ['МЕДВЕДЬ','Ур-р-р...'],
 ['ФЕОФАН','Не на тебя, Косолапый, грешим. Не кручинься.'],
 ['ЗАЯЦ','А я ночью Лису у телеги приметил. Вон и следы её, в лес ведут!'],
 ['НИКОДИМ','Айда, братцы! Пора к рыжей наведаться.']],()=>go('march'));return}
 go(cuts86[scene][2])
}
function cutTick(dt){
 if(scene==='promise'){if(age>2.65)startIV(true);return}
 if(scene==='theft'&&age>=.8&&age-dt<.8)noise(.83,.19,.026)
 if(scene==='march'&&Math.floor(age*1.52)!==Math.floor((age-dt)*1.52)){noise(.65,.12,.016);sfx(107,.11,51,'sine',.018)}
 if(age>=cuts86[scene][1])nextCut()
}
function cutDraw(){
 if(scene==='dawn')return drawDawnIntro()
 rect(0,0,640,360,'#100e21')
 if(scene==='promise'){
 if(!preparationIV)preparationIV=prepareSearchIV()
 preparationIV.next()
 c.save();c.globalAlpha=ease85(age/.65)
 label('IV. Разборки с лисой',320,137,37,gold,'center','serif')
 c.restore()
 button(db.caseIV?'Продолжить поиск':'В путь!',320,232,208,42,()=>startIV(true),true,16);return}
 let [key,len]=cuts86[scene],u=ease85(age/len),z=1+(reduce?0:u*.076)
 if(scene==="theft"||scene==="night"||scene==="morning"||scene==="march")z=1
 let x=320,y=180
 c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high'
 c.translate(x,y);c.scale(z,z);c.translate(-x,-y)
 if(scene==='night'||scene==='morning')camp85(scene==='night'?8.45+age:13+age)
 else if(scene==='march')procession94()
 else if(scene==='theft')theft08()
 else c.drawImage(A[key],0,0,640,360)

 c.restore()
 c.save();c.globalAlpha=1-Math.min(scene==='night'||scene==='theft'||scene==='march'?1:ease85(age/.45),scene==='morning'||scene==='night'?1:ease85((len-age)/.53));rect(0,0,640,360,'#100e21');c.restore()
}

// Corresponding frames have individual, hand-measured pivots on the same baseline.
function restParty(z,fire){
 const wake=scene==='morning'?ease85((age-3.48)/2.77):0
 const pickup=ease85((wake-.035)/.18)
 const stride=ease85((wake-.215)/.785)
 if(wake>.035){
  sprite('seatStump194',142,293,47)
  sprite('seatLog194',476,291,45)
 }
 const foot=(row,y)=>y+([241,248,237,253][row]-y)*stride+(row===0?67*S(Math.PI*stride):row===2?-24*S(Math.PI*stride):0)
 const layers=[[282,fire]]
 function add(...args){
  layers.push([wake>.035?foot(args[0],args[3]):args[3],()=>seated(...args)])
 }
 let v=z%4.2,sip=v<1.1?0:v<1.42?1:v<2.31?2:v<2.68?1:0
 function seated(row,i,x,y,w,h,flip=false){
 let sx=[[79,458,835],[76,450,834],[81,462,848],[126,497,879]][row][i]
 let sy=[5,343,641,935][row],sw=[339,343,326,257][row],sh=[335,292,290,305][row]
 let am=scene==='morning',nap=am?1-ease85((age-2.5)/1.33):ease85((z-5.3-row*.23)/2.46)
 if(wake>.035){
 let v=stride,dx=x+([371,577,229,465][row]-x)*v,dy=foot(row,y),j=Math.floor(v*16),walking=v<.998
 if(row===3)return
 if(row<2){
  const reach=1-pickup
  dx+=(row?12:-24)*reach
  shadow(dx,dy,w*.3)
  if(row===0)chestLute(93+(dx-20-93)*pickup,279+(dy-39-279)*pickup,-.65-.88*pickup,.57)
  if(row===1&&!walking)return pose('keys',1,dx,dy,126,-1)
  if(row===0&&reach>0){
   c.save();c.translate(dx,dy);c.scale(-.85,.85)
   c.rotate(-.27*reach);dawnLetterPose(pickup<.72?2:0,0,0);c.restore()
  }
  if(row===1){
   nikWalk92(dx,dy,118,v*118,1,0)
   sprite('keytar194',487+(dx-487)*pickup,301+(dy-29-301)*pickup,27,-1,.16)
   return
  }
  if(reach)return
 }
 if(row==0){if(walking)walkFrame92('mailWalk'+j%8,dx,dy,115,431,1);else talk93(dx,dy,119)}
 if(row==2){shadow(dx,dy,w*.3);if(walking)free94(dx,dy,117,-1,v*6);else bearIV(speech?.lines[0]?.[0]==='МЕДВЕДЬ'?3:1,dx,dy,137)}
 return}
 shadow(x,y,w*.43)
 if(nap>.28){
 let ix=nap>.76?1:0
 let [left,top,sw,sh]=[[[181,0,367,344],[649,1,423,342]],[[162,346,370,302],[648,348,404,312]],[[178,649,367,291],[637,678,444,259]],[[199,948,301,306],[665,1003,331,244]]][row][ix]
 let width=w*[.94,.98,1.04,1.18][row],height=width*sh/sw
 c.save();c.translate(x,y);if(flip)c.scale(-1,1);c.imageSmoothingEnabled=true
 c.drawImage(A.doze91,left,top,sw,sh,-width/2,-height,width,height)
 if(row===3&&ix===1&&scene==='theft'){
  c.translate(-width/2,-height);c.scale(width/sw,height/sh);eye08(age)
 }
 c.restore();return}
 c.save();c.translate(x,y);if(flip)c.scale(-1,1)
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high'
 c.drawImage(A.rest,sx,sy,sw,sh,-w/2,-h,w,h);c.restore()}
 add(2,[0,1,1,2,1,0][Math.floor(z*2)%6],291,281,151,134)
 add(0,sip,166,294,123,122)
 add(1,[0,0,1,2,1,0][Math.floor(z*1.6)%6],451,293,136,115,true)
 add(3,[0,1,0,1,2,0][Math.floor(z*3.1)%6],225,315,59,70)
 for(const [,paint] of layers.sort((a,b)=>a[0]-b[0]))paint()
 if(wake<=.035){
  chestLute(93,279,-.65,.57)
  sprite('keytar194',487,301,27,-1,.16)
 }
 if(wake<=.035&&scene!=='theft'&&sip!=2)for(let i=0;i<6;i++){
 let k=(z*1.36+i/6)%1;oval(181+S(k*7+z)*3,231-sip*13-k*21,1+k*2,2,'rgba(255,235,192,'+(.35*(1-k))+')')}
}
// Clean only matte adjacent to transparency and detached fragments. Keep the in-game animated strike trail.
function trimEdges86(){
 for(let key of ['swing0','swing1','swing2',...Array.from({length:8},(_,j)=>'run'+j)]){
 let a=A[key],w=a.width,h=a.height,q=a.getContext('2d'),im=q.getImageData(0,0,w,h),d=im.data
 let done=new Uint8Array(w*h),adj=[-w-1,-w,-w+1,-1,1,w-1,w,w+1]
 for(let j=0;j<w*h;j++)if(d[j*4+3]<55)d[j*4+3]=0
 for(let j=0;j<w*h;j++){
 if(done[j]||!d[4*j+3])continue
 let stack=[j];done[j]=1
 for(let i=0;i<stack.length;i++)for(let dx of adj){
 let k=stack[i]+dx
 if(!done[k]&&d[4*k+3]&&abs(k%w-stack[i]%w)<2){stack.push(k);done[k]=1}}
 if(stack.length<(key.startsWith("swing")?600:Math.max(14,w/4)))for(let k of stack)d[k*4+3]=0}
 let alpha=d.slice()
 for(let j=0;j<w*h;j++){
 let n=j*4
 if(!d[n+3])continue
 let blank=0,dark=0
 for(let dx of adj){let k=n+4*dx;if(!alpha[k+3])blank++;else if(alpha[k]+alpha[k+1]+alpha[k+2]<208)dark++}
 if(blank>=2&&dark>=2&&d[n]>153&&d[n+1]>146&&d[n+2]>133&&Math.max(d[n],d[n+1],d[n+2])-Math.min(d[n],d[n+1],d[n+2])<40){
 d[n]=38;d[n+1]=24;d[n+2]=36;d[n+3]=Math.min(190,d[n+3])}}
 q.putImageData(im,0,0)}
}

// Two simultaneous views: preserve the wide camp and uncover only the paw.
let pawLayer08
function foregroundHare08(){
 const wake=ease85((age-3.48)/2.77)
 if(wake<=.035)return
 const v=ease85((wake-.035)/.96),x=225+240*v,y=315-62*v+48*S(v*Math.PI)
 shadow(x,y,18)
 pose('hop',v<.998?Math.floor(v*16)%4:0,x,y-9*abs(S(v*4*Math.PI)),73,v<.98?1:-1)
}
function theft08(){
 camp85(12.25+age)
 if(!pawLayer08){
  const g=pawLayer08=document.createElement('canvas')
  g.width=A.paw91.width;g.height=A.paw91.height
  const q=g.getContext('2d'),m=q.createLinearGradient(0,0,g.width,0)
  q.drawImage(A.paw91,0,0);q.globalCompositeOperation='destination-in'
  m.addColorStop(.04,'transparent');m.addColorStop(.25,'#000')
  q.fillStyle=m;q.fillRect(0,0,g.width,g.height)
 }
 c.save();c.globalAlpha=ease85(age/.54)*(1-ease85((age-2.67)/.55))
 c.drawImage(pawLayer08,224,0,512,360);c.restore()
}
function eye08(z){
 const phase=Math.floor(6*Math.min(ease85((z-.53)/.62),1-ease85((z-2.94)/.48)))
 if(!phase)return
 // Upper lid, iris and highlight are separate pixel drawings at native scale.
 const [lift,iris,shine]=[[0,0,0],[4,2,0],[8,5,0],[12,7,1],[16,8,2],[19,9,3],[23,9,4]][phase]
 c.save();c.translate(231,115)
 for(let x=0;x<37;x++){
  const p=x/36,b=R(29*p+3*S(p*Math.PI)),h=R(lift*S(p*Math.PI))
  rect(x,b-h-3,1,h+6,'#281522')
  if(h>4)rect(x,b-h+1,1,h-3,'#fff5dc')
  const k=iris*iris-(x-23)**2
  if(k>0){
   const a=Math.min(h-2,2*R(Math.sqrt(k)))
   rect(x,b-h,1,a,'#744031')
   if(a>4)rect(x,b-h,1,a-3,'#140f21')
  }
 }
 if(shine)oval(25,23-lift*.69,shine,shine,'#fff9e0')
 c.restore()
}
function rumble08(){
 if(!ctx||!db.fx||paused)return
 const rate=ctx.sampleRate,b=ctx.createBuffer(1,Math.floor(rate*1.36),rate),a=b.getChannelData(0)
 let phase=0,n=0
 for(let j=0;j<a.length;j++){
  const u=j/rate
  n=n*.973+(Math.random()-.5)*.11
  phase+=2*Math.PI*(68+16*S(u*9)+7*S(u*27)+18*n)/rate
  const gut=Math.exp(-((u-.35)**2)/.033)+.83*Math.exp(-((u-.91)**2)/.071)
  a[j]=gut*(.77+.2*S(u*41))*(.44*S(phase)+.28*S(2*phase)+.16*S(3*phase)+n)
 }
 const node=ctx.createBufferSource(),gain=ctx.createGain()
 node.buffer=b;gain.gain.value=.032*db.fx
 node.connect(gain);gain.connect(ctx.destination);voices.add(node)
 node.onended=()=>{voices.delete(node);node.disconnect();gain.disconnect()}
 node.start()
}
