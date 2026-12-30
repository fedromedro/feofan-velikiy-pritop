// Home screen input gate. Keep the first gesture out of menu selection.
let gate=true,veil=1
function welcomeInput(e){
 if(e.target?.closest?.('#concertDebug'))return
 if(scene=='loading'||e.type=='keydown'&&(e.repeat||e.isComposing)||e.type=='pointerdown'&&e.button>0)return
 if(gate||veil>0){
 e.preventDefault();e.stopImmediatePropagation()
 if(e.pointerType=='touch')touch=true
 if(gate){gate=false;unlock();return}
 }
 if(muted||ctx?.state=='suspended'||scene=='menu'&&music.paused&&musicVol())unlock()
}
for(let event of ['pointerdown','keydown','click'])window.addEventListener(event,welcomeInput,true)
function opening81(){
 if(!veil)return
 c.save();c.globalAlpha=veil
 rect(0,0,640,360,'#140c2580')
 hutWood(320,192,344,66)
 label('Нажмите любую кнопку',320,192,23,gold,'center','serif',4)
 c.restore()
}

// A touch is a trusted activation on release in some mobile browsers.
for(let kind of ['pointerup','touchend','keyup'])window.addEventListener(kind,e=>{
 if(e.target?.closest?.('#concertDebug'))return
 if(!gate&&scene=='menu'&&(ctx?.state=='suspended'||music.paused&&musicVol()))unlock()
},true)
