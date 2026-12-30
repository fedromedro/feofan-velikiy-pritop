// One audio clock, two playable phrases per round. Each note has one identity.
class BearSession {
 constructor(chart,emit=()=>{}){
  this.rounds=chart.rounds
  this.emit=emit
  this.queue=[];this.phrases=[];this.notes=[]
  this.cursor=this.hits=this.meals=this.errors=0
  this.result=new Map();this.expired=new Set();this.fed=new Set()
  this.window=180;this.offset=0
  this.rounds.forEach((r,i)=>{
   const put=(time,type,detail={})=>this.queue.push({time,type,i,...detail})
   put(r.demo,'listen');put(r.answer,'holdBalalaika')
   r.conduct.forEach((t,j)=>put(t,'point',{side:j%2?'right':'left'}))
   for(const col of [1,3]){
    const phrase={i,col,id:i*2+(col===3?1:0),notes:[],extra:false}
    this.phrases.push(phrase)
    for(const row of r.notes){
     const key=row[0],time=row[col]
     const note={key,time,phrase}
     phrase.notes.push(note);this.notes.push(note)
     put(time,col===1?'strum':'sing',{key})
     put(col===1?time-1800:row[2],'hint',{key,col})
    }
    put(col===1?r.answer-300:r.feed,'phrase',{id:phrase.id})
   }
   put(r.feed,'judge');put(r.end,'transition')
  })
  this.total=this.notes.length
  this.queue.sort((a,b)=>a.time-b.time)
 }
 get passed(){return this.hits*100>=this.total*65}
 get perfect(){return this.phrases.filter(p=>p.clean).map(p=>p.id)}
 press(key,t,visible=t-this.offset){
  const at=t-this.offset
  for(const n of this.notes){
   if(n.key!==key||this.result.get(n)||n.phrase.closed)continue
   let d=at-n.time
   if(Math.abs(d)>this.window&&Math.abs(visible-at)<=110)d=visible-n.time
   if(Math.abs(d)>this.window)continue
   if(this.expired.delete(n))this.errors--
   this.result.set(n,true);this.hits++
   const distance=Math.abs(d)
   this.feedback={time:t,label:distance<=70?'Отлично!':distance<=140?'Хорошо!':'Есть!',delta:Math.round(d),good:true}
   return true
  }
  const p=this.phrases.find(p=>!p.closed&&at>=p.notes[0].time-this.window&&at<=p.notes.at(-1).time+this.window)
  if(p)p.extra=true
  this.feedback={time:t,label:'Мимо',good:false}
  return false
 }
 advance(t){
  for(const n of this.notes){
   if(t-Math.max(0,this.offset)<=n.time+this.window)break
   if(this.result.has(n))continue
   this.result.set(n,false);this.expired.add(n);this.errors++
   this.feedback={time:t,label:'Пропуск',good:false}
  }
  while(this.cursor<this.queue.length&&this.queue[this.cursor].time<=t){
   const event=this.queue[this.cursor++]
   if(event.type==='phrase'){
    const p=this.phrases[event.id]
    p.closed=true;p.clean=!p.extra&&p.notes.every(n=>this.result.get(n))
    if(p.clean)this.emit({...event,type:'perfect'})
   }else if(event.type==='judge'){
    // Keep the meal tied to the bear's answer, not the preceding solo.
    const notes=this.phrases[event.i*2+1].notes
    const count=notes.filter(n=>this.result.get(n)).length
    const earned=count>=Math.ceil(notes.length*.75)
    if(earned){this.fed.add(event.i);this.meals++}
    this.emit({...event,type:earned?'food':'retry',count})
   }else this.emit(event)
  }
 }
}
