// Run with Node and pngjs from project root. 12 poses per direction.
const {PNG}=require('pngjs'),fs=require('fs')
const src=PNG.sync.read(fs.readFileSync('game/art/investigation/approach.png'))
const sheet=new PNG({width:320*6,height:400*4})
const {sin,cos,hypot,min,max,floor,round,PI}=Math
const tones=['180f19','32151a','461c15','642614','783012','923e15','ae4c17','c75f1c','da7625','e98d38','f7aa51','ffd17e','ffeab0'].map(x=>parseInt(x,16))
const hash=(x,y)=>{let n=Math.imul(x,8093)^Math.imul(y,65521);n=Math.imul(n^(n>>>9),148331);return ((n^(n>>>13))&1023)/1024}
for(let n=0;n<24;n++){
 const front=n>=12,phase=n%12/12,osc=sin(phase*PI*2)
 const x=160+round(front?6*osc:0),y=round(4*cos(phase*4*PI))
 function dot(a,b,v){
  if(a<0||b<0||a>=320||b>=400)return
  let j=((floor(n/6)*400+floor(b))*sheet.width+n%6*320+floor(a))*4
  sheet.data[j]=v>>>16;sheet.data[j+1]=v>>8;sheet.data[j+2]=v;sheet.data[j+3]=255
 }
 function shape(parts,level,coat=true,chest=false){
  let x0=999,y0=999,x1=0,y1=0
  for(let [a,b,w,h] of parts){x0=min(x0,a-w);y0=min(y0,b-h);x1=max(x1,a+w);y1=max(y1,b+h)}
  for(let j=floor(y0)-6;j<y1+6;j++)for(let i=floor(x0)-6;i<x1+6;i++){
   let d=-100,angle=0
   for(let [a,b,w,h] of parts){
    const u=(i-a)/w,v=(j-b)/h,D=(1-Math.sqrt(u*u+v*v))*min(w,h)
    if(D>d){d=D;angle=-u*.65-v*.94}
   }
   let U=i-round(x0),V=j-round(y0),tuft=hash(floor((U+V*.38+2*sin(V/8))/3),floor((V+U%7)/8))
   let edge=d+(coat?tuft*3:0)
   if(edge<-3)continue
   let f=level+angle*1.86+min(0,(d-13)*.17)+(coat?(tuft-.5)*3+hash(U,V)*1.25:0)
   if(chest&&j<202+y-Math.abs(i-x-(front?0:38))*.85+tuft*13)f+=3.8
   dot(i,j,edge<=0?tones[0]:tones[max(1,min(12,floor(f)))])
  }
 }
 function chain(a,b,c,r,q,s){
  let arr=[]
  for(let [p,t,h,k] of [[a,b,r,q],[b,c,q,s]])for(let j=0;j<=7;j++){
   let u=j/7;arr.push([p[0]+u*(t[0]-p[0]),p[1]+u*(t[1]-p[1]),h+(k-h)*u,h+(k-h)*u])
  }
  return arr
 }
 function leg(side){
  const u=(phase+(side===1?.5:0))%1,lift=max(0,-sin(u*2*PI)),reach=u<.5?1-4*u:-cos((u-.5)*2*PI)
  let a=front?160+side*44:x+reach*60-11,b=390-round(lift*31+(front?(1-reach)*10:0))
  const knee=front?[a+side*lift*8,286+y-lift*25]:[x+20+reach*29+lift*31,291+y-lift*27]
  const light=front?5.7+reach:side<0?6:3.4
  shape(chain([x+(front?side*39:-10),249+y],knee,[a,b-26],42,34,26),light)
  const sole=front&&reach>.7
  shape([[a+(front?0:16),b-(sole?31:21),front?36:48,sole?30:20]],light+.4)
  if(sole)shape([[a,b-22,22,14]],1,false)
  for(let i=0;i<4;i++){
   const X=a+(front?-25+16*i:31+7*i),Y=b-(sole?47:15)+round(3*cos(i*2))
   shape([[X,Y,9,10]],light,false);shape([[X+(front?0:4),Y+5,3,5]],1,false)
  }
 }
 function arm(side){
  const swing=side*cos(phase*2*PI)
  let shoulder=[x+(front?side*79:-7),146+y],elbow=[x+(front?side*97:-19+swing*38),202+y],hand=[x+(front?side*(91-swing*10):swing*78+6),264+y-(front?22*swing:19*swing*swing)]
  shape(chain(shoulder,elbow,hand,33,30,26),!front&&side===1?3.5:6.4+swing*.82)
  for(let k=-1;k<=1;k++)shape([[hand[0]+k*11,hand[1]+20-2*k*k,3,6]],1,false)
 }
 if(!front)arm(1)
 leg(1);leg(-1)
 shape([[x-4,212+y,front?86:82,86],[x,154+y,88,73]],6.5,true,true)
 if(front)arm(1)
 arm(-1)
 const hx=x+(front?0:36),hy=85+y
 if(front){
  for(let j=80;j<239;j++)for(let i=55;i<230;i++){
   let a=(i-143)/83,b=(j-161)/74,ear=hypot(Math.abs(i-143)-50,j-107)
   if(a*a+b*b>1&&ear>24)continue
   let k=((433+j)*src.width+i)*4
   dot(hx+i-143,hy+j-161,(a*a+b*b>.94&&ear>24)||ear>21&&a*a+b*b>1?tones[0]:src.data.readUIntBE(k,3))
  }
 }else{
  shape([[hx,hy,75,68],[hx-42,hy-45,24,24]],7)
  shape([[hx-42,hy-45,14,14]],2,false)
  shape([[hx+55,hy+21,46,27]],10,true)
  shape([[hx+91,hy+10,15,12]],1,false)
  shape([[hx+94,hy+5,6,2]],8,false)
  shape([[hx+35,hy-3,11,7]],1,false)
  shape([[hx+38,hy-2,4,4]],10,false)
  for(let i=0;i<33;i++)for(let j=-2;j<3;j++){
   dot(hx+17+i,hy-14+round(i*.3)+j,tones[1])
   dot(hx+57+i,hy+31+round(2*cos(i/10))+j,tones[1])
  }
 }
}
fs.writeFileSync('game/art/march08/bear.png',PNG.sync.write(sheet))
