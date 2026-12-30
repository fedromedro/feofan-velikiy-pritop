// Время событий и ввода задаёт запись. Частота перерисовки влияет лишь на показ.
class BearSession {
  constructor(chart, emit=()=>{}) {
    this.rounds=chart.rounds
    this.emit=emit
    this.queue=[]
    this.cursor=this.hits=this.meals=this.errors=0
    this.result=new Map()
    this.fed=new Set()
    this.window=180
    this.expired=new Set()
    this.offset=0
    this.total=0
    this.rounds.forEach((r,i)=>{
      const put=(time,type,detail={})=>this.queue.push({time,type,i,...detail})
      put(r.demo,'listen')
      put(r.answer,'holdBalalaika')
      r.conduct.forEach((t,j)=>put(t,'point',{side:j%2?'right':'left'}))
      for(const note of r.notes){
        const [key,demo,hint,answer]=note
        put(demo,'strum',{key})
        put(hint,'hint',{key})
        put(answer,'sing',{key})
        this.total++
      }
      put(r.feed,'judge')
      put(r.end,'transition')
    })
    this.queue.sort((a,b)=>a.time-b.time || (a.type==='transition'?-1:b.type==='transition'?1:0))
  }
  verdict(note,good,delta,label,time){
    this.result.set(note,good)
    if(good)this.hits++
    else this.errors++
    this.feedback={time,label,delta,good}
  }
  // The key timestamp and the last presented centre can straddle a slow frame.
  // Never consume a different arrow just because its window opened first.
  press(key,t,visible=t-this.offset){
    let best=null, distance=Infinity, delta=0
    for(const r of this.rounds){
      if(t<r.answer-350||t>=r.feed||this.cursor&&this.queue[this.cursor-1].time>=r.feed)continue
      for(const note of r.notes){
        if(note[0]!==key||this.result.has(note)&&!this.expired.has(note))continue
        let d=t-this.offset-note[3]
        if(Math.abs(d)>this.window && Math.abs(visible-(t-this.offset))<=110 &&
           Math.abs(visible-note[3])<=this.window)d=visible-note[3]
        if(Math.abs(d)>this.window||best)continue
        // Equal directions share the overlap in chart order.
        best=note;distance=Math.abs(d);delta=d
      }
    }
    if(!best){
      this.feedback={time:t,label:'Мимо',good:false}
      return false
    }
    if(this.expired.delete(best))this.errors--
    this.verdict(best,true,Math.round(delta),distance<=70?'Отлично!':distance<=140?'Хорошо!':'Есть!',t)
    return true
  }
  advance(t){
    for(const r of this.rounds){
      if(r.answer>t)break
      for(const note of r.notes)
        if(!this.result.has(note)&&t-Math.max(0,this.offset)>note[3]+this.window){
          this.expired.add(note)
          this.verdict(note,false,null,'Пропуск',t)
        }
    }
    while(this.cursor<this.queue.length && this.queue[this.cursor].time<=t){
      const event=this.queue[this.cursor++]
      if(event.type==='judge'){
        const notes=this.rounds[event.i].notes
        const count=notes.filter(n=>this.result.get(n)).length
        const earned=count>=Math.ceil(notes.length*.75)
        if(earned){this.fed.add(event.i);this.meals++}
        this.emit({...event,type:earned?'food':'retry',count})
      }else this.emit(event)
    }
  }
}
