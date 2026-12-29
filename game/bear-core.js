// Время событий и ввода задаёт запись. Частота перерисовки влияет лишь на показ.
class BearSession {
  constructor(chart, emit=()=>{}) {
    this.rounds=chart.rounds
    this.emit=emit
    this.queue=[]
    this.cursor=this.hits=this.meals=this.errors=0
    this.result=new Map()
    this.fed=new Set()
    this.window=95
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
  press(key,t){
    this.advance(t)
    const input=t-this.offset
    for(const r of this.rounds){
      if(t<r.answer-300 || t>=r.feed)continue
      for(const note of r.notes){
        const delta=Math.round(input-note[3])
        if(this.result.has(note)||Math.abs(delta)>this.window)continue
        const ok=note[0]===key
        this.verdict(note,ok,delta,!ok?'Другая стрелка':Math.abs(delta)<=40?'В точку!':'В такт!',t)
        return
      }
      this.feedback={time:t,label:'Вне ритма',good:false}
    }
  }
  advance(t){
    for(const r of this.rounds){
      if(r.answer>t)break
      for(const note of r.notes)
        if(!this.result.has(note)&&t-this.offset>note[3]+this.window)
          this.verdict(note,false,null,'Пропуск',t)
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
