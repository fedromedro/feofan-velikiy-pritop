// Story-only scenes never change the unlocked chapter or the campaign ledger.
const cuts86={dawn:['prologue_dawn',12.58,'intro'],night:[null,3.8,'theft'],theft:['paw91',3.65,'roadEnd'],morning:[null,6.7,'march'],march:[null,6.25,'promise']}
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
 if(age>=.8&&age-dt<.8){
 if(scene==='theft')noise(.83,.19,.026)
 if(scene==='night')sfx(2140,.29,2460,'sine',.009)
 if(scene==='morning'||scene==='dawn')sfx(1680,.19,2410,'sine',.014)}
 if(scene==='dawn'||scene==='morning'){
 for(let v of [.25,2.1,3.65,5.64,7.36,9.12,10.48,11.67])if(age>=v&&age-dt<v){noise(.33,2.4,.01);sfx(1725,.12,2450,'sine',.009);sfx(2230,.19,1730,'sine',.008,.16)}}
 if(scene==='march'&&Math.floor(age*3.875)!==Math.floor((age-dt)*3.875)){noise(.65,.12,.016);sfx(107,.11,51,'sine',.018)}
 if(age>=cuts86[scene][1])nextCut()
}
function cutDraw(){
 rect(0,0,640,360,'#100e21')
 if(scene==='promise'){
 if(!preparationIV)preparationIV=prepareSearchIV()
 preparationIV.next()
 c.save();c.globalAlpha=ease85(age/.65)
 label('IV. Разборки с лисой',320,137,37,gold,'center','serif')
 c.restore()
 button(db.caseIV?'Продолжить поиск':'В путь!',320,232,208,42,()=>startIV(true),true,16);return}
 let [key,len]=cuts86[scene],u=ease85(age/len),v=scene==='dawn',z=1+(reduce?0:u*(v?.19:.076))
 if(scene==="night"||scene==="morning"||scene==="march")z=1
 let x=v?444:320,y=v?204:180
 c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high'
 c.translate(x,y);c.scale(z,z);c.translate(-x,-y)
 if(scene==='night'||scene==='morning')camp85(scene==='night'?8.45+age:13+age)
 else if(scene==='march')procession94()
 else if(scene==='theft'){
 let d=1-ease85(age/2.1);c.drawImage(A[key],0,0,640,360)
 let shade=c.createLinearGradient(0,0,366,0);shade.addColorStop(0,'#0e0920');shade.addColorStop(.67,'rgba(14,9,32,'+d+')');shade.addColorStop(1,'transparent');rect(0,0,640,360,shade)}
 else c.drawImage(A[key],0,0,640,360)
 if(v){
 if(age>=3.52)sunrise91(1.97+(age-3.52)*.49)
 if(age<5.35){
 let fade=ease85((age-3.52)/1.83)
 if(!fade)grove93()
 else{
 if(!dawnBlend93){dawnBlend93=document.createElement('canvas');dawnBlend93.width=canvas.width;dawnBlend93.height=canvas.height}
 dawnBlend93.getContext('2d').drawImage(canvas,0,0)
 grove93();c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=fade;c.drawImage(dawnBlend93,0,0);c.restore()}}
 else dawnBlend93=null
 flutter93()
 let a=clamp((age-8.27)/3.76,0,1),bx=-36+480*a,by=114+94*a+27*S(a*7)-18*S(a*3.14)-18*a
 c.globalAlpha=clamp((1-a)*22,0,1);bird(bx,by,38-a*16,1,false,true);envelope(bx+6,by+6)}
 c.restore()
 c.save();c.globalAlpha=1-Math.min(scene==='night'?1:ease85(age/.45),scene==='morning'?1:ease85((len-age)/.53));rect(0,0,640,360,'#100e21');c.restore()
}

// Corresponding frames have individual, hand-measured pivots on the same baseline.
function restParty(z){
 let v=z%4.2,sip=v<1.1?0:v<1.42?1:v<2.31?2:v<2.68?1:0
 function seated(row,i,x,y,w,h,flip=false){
 let sx=[[79,458,835],[76,450,834],[81,462,848],[126,497,879]][row][i]
 let sy=[5,343,641,935][row],sw=[339,343,326,257][row],sh=[335,292,290,305][row]
 let am=scene==='morning',wake=am?ease85((age-3.48)/2.77):0,nap=am?1-ease85((age-2.5)/1.33):ease85((z-5.3-row*.23)/2.46)
 if(wake>.035){
 let v=ease85((wake-.035)/.96),dx=x+([373,548,245,440][row]-x)*v,dy=y+([236,241,222,251][row]-y)*v+(row===0?36*S(Math.PI*v):0),j=Math.floor(t*9),walking=v<.998
 shadow(dx,dy,w*.3)
 if(row==0){if(walking)run(dx,dy,j%8,1,123);else talk93(dx,dy,130)}
 if(row==1){if(walking)nikWalk92(dx,dy,118,v*118,1,v<.27?-1:0);else pose('keys',1,dx,dy,126,-1)}
 if(row==2){if(walking)act(8,j%4,dx,dy,138,-1);else bearIV(4,dx,dy,146)}
 if(row==3)pose('hop',walking?j%4:0,dx,dy,73,-1)
 return}
 shadow(x,y,w*.43)
 if(nap>.28){
 let ix=nap>.76?1:0
 let [left,top,sw,sh]=[[[181,0,367,344],[649,1,423,342]],[[162,346,370,302],[648,348,404,312]],[[178,649,367,291],[637,678,444,259]],[[199,948,301,306],[665,1003,331,244]]][row][ix]
 let width=w*[.94,.98,1.04,1.18][row],height=width*sh/sw
 c.save();c.translate(x,y);if(flip)c.scale(-1,1);c.imageSmoothingEnabled=true
 c.drawImage(A.doze91,left,top,sw,sh,-width/2,-height,width,height);c.restore();return}
 c.save();c.translate(x,y);if(flip)c.scale(-1,1)
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high'
 c.drawImage(A.rest,sx,sy,sw,sh,-w/2,-h,w,h);c.restore()}
 seated(2,[0,1,1,2,1,0][Math.floor(z*2)%6],291,281,151,134)
 seated(0,sip,166,294,123,122)
 seated(1,[0,0,1,2,1,0][Math.floor(z*1.6)%6],451,293,136,115,true)
 seated(3,[0,1,0,1,2,0][Math.floor(z*3.1)%6],225,315,59,70)
 if(scene==="morning"&&age>3.81)return
 chestLute(93,279,-.65,.57)
 c.save();c.translate(487,292);c.rotate(-.16)
 shadow(0,12,42);rect(-43,-9,86,20,ink);rect(-41,-7,82,16,'#e1a650')
 rect(-37,-6,74,6,'#7b3821');rect(-37,0,74,8,'#fffada')
 for(let j=0;j<18;j++){rect(-37+j*4,0,1,8,'#6a392a');if(j%7!=2&&j%7!=6)rect(-37+j*4,0,3,5,ink)}
 for(let j=0;j<5;j++)rect(-35+j*6,-5,3,3,j?'#fee56a':'#d74821')
 c.restore()
 if(sip!=2)for(let i=0;i<6;i++){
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
