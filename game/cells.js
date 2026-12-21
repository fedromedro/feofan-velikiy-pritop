function pose(name,j,x,y,h=82,d=1){
 if(j==1&&(name=='strum'||name=='keys')&&scene!='menu'&&(!p?.action||name=='keys'||!['play','meet'].includes(scene))){
 let im=A[name+j],a=R(S(t*2.5+(name=='keys'?2:0))),r=h/256
 c.save();c.translate(R(x),R(y));c.scale(d,1)
 // Anchor the shoes, breathe through the chest, stagger the hem and tassel.
 let ys=[0,147,197,225,256],dy=[a,a,0,0,0]
 for(let i=0;i<4;i++){let b=ys[i],e=ys[i+1],y0=R((b-252)*r)+dy[i],y1=R((e-252)*r)+dy[i+1]
 c.drawImage(im,0,b,256,e-b,-R(h/2)+(i==2?R(S(t*3.2)):0),y0,h,y1-y0)}
 c.restore();return}
 const bottom=[251,489-256,766-512,1008-768,1245-1024,1495-1280][['strum','wake','keys','dance','hop','vixen'].indexOf(name)]
 sprite(name+j,x,y+(256-bottom)*h/256,h,d)}
function oval(x,y,rx,ry,col){c.fillStyle=col;c.beginPath();c.ellipse(R(x),R(y),Math.max(1,rx),Math.max(1,ry),0,0,Math.PI*2);c.fill()}
function shadow(x,y,w){oval(x,y,w,Math.min(5,w/4),'#20112899')}
function poly(points,color,edge='#201228',width=1){
 c.beginPath();for(let i=0;i<points.length;i+=2)c.lineTo(R(points[i]),R(points[i+1]))
 c.closePath();c.fillStyle=color;c.fill();if(edge){c.lineWidth=width;c.strokeStyle=edge;c.stroke()}}

// Baselines measured from the top of each animation, in native pixels.
const crewFeet=[183,183,184,162,0,158,159,234]
function framePose(row,i,x,y,h,d=1){
 const frame=A['crew'+row+'_'+i],r=h/200
 c.save();c.translate(R(x),R(y));c.scale(d,1)
 c.drawImage(frame,-R(frame.width*r/2),-R(crewFeet[row]*r),R(frame.width*r),R(frame.height*r));c.restore()}
function prop(i,x,y,h,d=1,w){
 const frame=A['prop'+i];if(w==null)w=h*frame.width/frame.height
 c.save();c.translate(R(x),R(y));c.scale(d,1)
 c.drawImage(frame,-R(w/2),-R(h),R(w),R(h));c.restore()}
const actorFeet=[217,207,220,205,190,206,171,186]
function act(r,i,x,y,h,d=1){
 i=Math.min(3,Math.max(0,i|0));c.save();c.translate(R(x),R(y));c.scale(d,1)
 if(r==10){c.save();c.translate(-R(h/2)+179*h/256,-R(h*.96)+150*h/256);c.rotate(w?.mode=='valve'?w.turn:Math.floor(t*1.6)*.19);c.drawImage(A.rotor,-h*.17,-h*.17,h*.34,h*.34);c.restore()}
 const frame=A['act'+r+'_'+i]
 if(r<8)c.drawImage(frame,-R(h/2),-R(h*actorFeet[r]/221),h,R(h*frame.height/221))
 else c.drawImage(frame,-R(h/2),-R(h*.96),h,h)
 c.restore()}

let analyser,spectrum=new Uint8Array(128),sampleTime=-1,voices=new Set(),noiseBuffer
function equalizer(x,y,width,height){
 rect(x,y,width,height,'#190f23')
 if(!paused&&t-sampleTime>=.05){
 sampleTime=t
 if(analyser&&!music.paused&&musicVol())analyser.getByteFrequencyData(spectrum)
 else spectrum.fill(0)}
 for(let i=0;i<11;i++){
 let h=R(height*spectrum[[1,2,3,4,5,7,10,14,20,30,44][i]]/255)
 if(h)rect(x+1+i*width/11,y+height-h,width/11-2,h,scene=='work'?'#ffcd49':'#adff42')}}
function hush(){for(let o of voices)try{o.stop()}catch{}voices.clear()}
function voice(o,len,vol,delay=0){
 let g=ctx.createGain(),now=ctx.currentTime+delay
 g.gain.value=.0001;g.gain.setValueAtTime(.0001,now);g.gain.linearRampToValueAtTime(vol*db.fx,now+.006);g.gain.exponentialRampToValueAtTime(.0001,now+len)
 o.connect(g);g.connect(ctx.destination);voices.add(o);o.onended=()=>{voices.delete(o);o.disconnect();g.disconnect()};o.start(now);o.stop(now+len);return o}
function noise(speed=1,len=.17,vol=.019){
 if(!ctx||paused||!db.fx||voices.size>=14)return
 if(!noiseBuffer){noiseBuffer=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);let v=noiseBuffer.getChannelData(0)
 for(let j=1;j<v.length;j++)v[j]=v[j-1]*.58+.42*(Math.random()*2-1)}
 let o=ctx.createBufferSource();o.buffer=noiseBuffer;o.playbackRate.value=speed;voice(o,len,vol)}
function tune(notes,gap=.11){notes.forEach((f,i)=>sfx(f,.32,f*1.005,'triangle',.014,i*gap))}
function canLook(){
 return scene=='play'&&!speech&&!panel&&!paused&&p.on&&!p.stun&&!p.attack&&!db.looked&&p.y<=163&&groundAt(p.x)[1]-cy>334&&chapter.steps.some(([x,y,w=107])=>y==p.y&&p.x>x+8&&p.x<x+w-8)}

// Tiled original timber, open railing and end posts. No pixels from the landscape.
function crossing(x,y,w){c.drawImage(A.bridge,x-7,y-50,w+14,76)}
function arch(x,y,w,h){
 c.moveTo(x,y);c.lineTo(x,y-h+w/2);c.arc(x+w/2,y-h+w/2,w/2,Math.PI,2*Math.PI);c.lineTo(x+w,y);c.closePath()}
function doorway(img,src,dst,door,u,inside=false){
 let [x,y,w,h]=door,frame=R(clamp(u,0,1)*4)
 if(!frame){c.drawImage(img,...src,...dst);return}
 c.save();c.beginPath();c.rect(...dst);arch(x,y,w,h);c.clip('evenodd');c.drawImage(img,...src,...dst);c.restore()
 c.save();c.beginPath();arch(x,y,w,h);c.clip()
 if(inside)c.drawImage(A.world,405,102,220,440,x,y-h,w,h)
 else{
 let g=c.createLinearGradient(x,y-h,x,y);g.addColorStop(0,'#1d0f29');g.addColorStop(.7,'#5b2222');g.addColorStop(1,'#ffb945');rect(x,y-h,w,h,g)
 for(let j=0;j<4;j++)rect(x,y-3-j*4,w,1,'#9b481b')
 for(let j=0;j<7;j++)rect(x+5+j*13%R(w-8),y-13-(t*15+j*19)%(h*.69),2,2,gold)}
 let [a,b,sw,sh]=src,[l,top,dw,dh]=dst
 let r=sw/dw,v=sh/dh,f=[1,.88,.61,.32,.068][frame],n=Math.ceil(w*f)
 for(let j=0;j<n;j++){
 let q=j/n,shrink=frame*q*h*.04
 c.drawImage(img,a+(x-l+w*q)*r,b+(y-top-h)*v,w*r/n,h*v,x+j,y-h+shrink,1.08,h-2*shrink)}
 rect(x+n-1,y-h,2,h,'#8e431d');c.restore()}
function doorSound(){sfx(178,.54,68,'sawtooth',.005);noise(.33,.31)}
function entering(x,y,z,nik){
 if(z>=1)return
 c.save();let h=nik?80:85
 if(z>.68){c.globalAlpha=clamp((1-z)*4,0,1);h-=24*(z-.68)/.32}
 if(nik)nikWalk92(x,y,h,z*58,1,z>.56?-1:0)
 else run(x,y,Math.floor(t*10)%8,1,R(h))
 c.restore()}

function eyes(x,y,h,d){
 // The frenzy always locks dance3.
 return [[122,49],[153,50]].map(([u,v])=>[R(x)+d*(-R(h/2)+u*h/256),R(y+16*h/256)-R(h)+v*h/256])}
function cone81(img,cx,cy,r,l,top,sx,sy){
 if(paused||!analyser||music.paused||!level||!musicVol())return
 let pulse=Math.pow((spectrum[1]+spectrum[2]) /510,2)
 if(pulse<.02)return
 let x=l+cx*sx,y=top+cy*sy,k=r*(1+pulse*.14)
 c.save();c.beginPath();c.ellipse(x,y,r*sx,r*sy,0,0,7);c.clip()
 if(img===A.workshop)studioPixels(cx-r,cy-r,r*2,r*2,x-k*sx,y-k*sy,k*2*sx,k*2*sy)
 else c.drawImage(img,cx-r,cy-r,r*2,r*2,x-k*sx,y-k*sy,k*2*sx,k*2*sy)
 c.restore()}
function speakers(x,top,s,menu=false){
 let sx=menu?R(499*s)/499:s,l=x-(menu?R(499*s/2):499*s/2)
 for(let u of [131.5,390]){
 cone81(A.studio,u,284,17,l,top,sx,s)
 cone81(A.studio,u,248,11,l,top,sx,s)}}
