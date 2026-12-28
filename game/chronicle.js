// Fixed desk beneath a native scrolling reading surface. All text is in chronicle-data.
let diary18=null
function closeChronicle18(){
 if(!diary18)return
 diary18.paperObserver?.disconnect();diary18.remove();diary18=null;clearInput86();buttons=[];silence10()
 canvas.removeAttribute('aria-hidden')
}
function openChronicle18(){
 if(diary18)return
 const {roadmap,support,history}=chronicle18
 const add=(parent,tag,cls='',value='')=>{
  const n=document.createElement(tag);n.className=cls;n.textContent=value;parent.appendChild(n);return n
 }
 const root=diary18=add(document.body,'section')
 root.id='chronicle';root.setAttribute('aria-label','Дневники разработчика')
 canvas.setAttribute('aria-hidden','true')
 clearInput86();buttons=[]
 add(root,'style','',`
 #chronicle{position:fixed;top:0;left:0;right:0;bottom:0;z-index:10;background:#472311;color:#3b2013;font:17px/1.42 Georgia,serif;display:flex;flex-direction:column;isolation:isolate}
 #chronicle *{touch-action:pan-y}
 #chronicle .desk{position:absolute;top:58px;left:0;right:0;bottom:0;width:100%;height:calc(100% - 58px);object-fit:cover;object-position:left top;z-index:-3}
 #chronicle:before{content:'';position:absolute;top:0;left:0;right:0;bottom:0;pointer-events:none;z-index:-2;background:radial-gradient(ellipse at 2% 72%,#ffb63162,transparent 58%),linear-gradient(90deg,#250e0655,transparent 40%,#21090455);animation:embers18 2.7s ease-in-out infinite alternate}
 @keyframes embers18{from{opacity:.63}to{opacity:1}}
 @media(prefers-reduced-motion:reduce){#chronicle:before{animation:none}}
 #chronicle header{background:linear-gradient(#39170aec,#210e08f0);color:#ffe0a0;padding:8px max(3%,env(safe-area-inset-right)) 8px max(3%,env(safe-area-inset-left));border-bottom:3px double #c0823f;display:flex;align-items:center;justify-content:space-between;gap:8px}
 #chronicle h1{font-size:clamp(18px,2.4vw,31px);line-height:1.04;margin:0;text-shadow:1px 2px #160806}
 #chronicle button{border:2px solid #d69a4f;box-shadow:inset 0 0 0 2px #47210c;background:#733514;color:#fff0c1;font:bold 16px Georgia,serif;min-height:42px;padding:6px 15px;cursor:pointer;white-space:nowrap}
 #chronicle .pages{flex:1;overflow-y:auto;min-height:0;overscroll-behavior:contain;padding:22px max(4%,env(safe-area-inset-right)) 55px max(22%,38vh,env(safe-area-inset-left));scrollbar-color:#c78d4d #40220d}
 #chronicle .spread{display:grid;grid-template-columns:1.18fr 1fr;gap:26px;align-items:start;max-width:1180px;margin:auto}
 #chronicle .roll{position:relative;isolation:isolate;min-width:0;padding:25% 10% 22%;overflow-wrap:anywhere;filter:drop-shadow(5px 10px 6px #200902af)}
 #chronicle .paper{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1}
 #chronicle h2,#chronicle h3{line-height:1.14;margin:0;color:#752911}
 #chronicle h2{text-align:center;font-size:clamp(23px,2vw,31px)}
 #chronicle h2:after{display:block;content:'❧';font-size:22px;line-height:1.1;margin:6px auto;color:#90541e}
 #chronicle h3{font-size:21px}
 #chronicle ul{margin:.45em 0 0;padding-left:1.1em}
 #chronicle li{margin:.23em 0}
 #chronicle li::marker{color:#955221}
 #chronicle .phase{position:relative;margin-left:10px;padding:0 0 20px 21px;border-left:2px dashed #b17c42}
 #chronicle .phase:first-of-type{border-left:2px solid #54602a}
 #chronicle .phase:first-of-type h3{color:#374a1f}
 #chronicle .phase:last-child{padding-bottom:0;border-color:transparent}
 #chronicle .phase:before{content:'◇';position:absolute;left:-13px;top:0;width:24px;text-align:center;background:#f7d798;color:#812c12;font:bold 22px/24px serif}
 #chronicle .phase:first-of-type:before{content:'◆';color:#445a24}
 #chronicle .support{text-align:center}
 #chronicle .note{margin:12px 0}
 #chronicle a{color:#72290f;font-weight:bold;text-underline-offset:3px;display:inline-flex;align-items:center;justify-content:center;min-height:42px;gap:9px}
 #chronicle a:hover,#chronicle a:focus-visible{color:#154425}
 #chronicle .pay{display:flex;flex-direction:column;margin:17px auto 23px;width:fit-content}
 #chronicle img{width:min(205px,100%);height:auto;image-rendering:pixelated;box-shadow:0 2px 6px #54240966}
 #chronicle nav{display:grid;justify-items:center;margin:10px 0;border-block:1px solid #ae773a}
 #chronicle .log{grid-column:1/-1}
 #chronicle article{border-top:1px solid #a36935;padding:19px 0}
 #chronicle article h3{margin:5px 0 10px;font-size:23px}
 #chronicle small{font:bold 14px/1.4 sans-serif;color:#654321}
 #chronicle .change{display:grid;grid-template-columns:120px 1fr;gap:6px;margin-top:8px}
 #chronicle .change ul{margin:0}
 #chronicle .change li:first-child{margin-top:0}
 @media(max-width:960px),(max-aspect-ratio:6/5){#chronicle .spread{grid-template-columns:100%}}
 @media(max-aspect-ratio:4/5){
  #chronicle .desk{object-position:55% top}
  #chronicle .pages{padding:0 2% 40px}
  #chronicle .spread{padding-top:46vw}
  #chronicle .still{display:block;position:absolute;left:0;top:100%;width:100%;height:auto;z-index:-1;mask-image:linear-gradient(black 82%,transparent)}
  #chronicle header{position:relative}
 }
 @media(aspect-ratio > 4/5){#chronicle .still{display:none}}
 @media(max-width:560px){#chronicle{font-size:16px}#chronicle .change{display:block}#chronicle header{padding:6px 10px}#chronicle button{padding:6px 10px}}
 `)
 const bg=add(root,'canvas','desk')
 bg.width=A.desk18b.width;bg.height=A.desk18b.height
 bg.getContext('2d').drawImage(A.desk18b,0,0)
 const bar=add(root,'header')
 const still=add(bar,'canvas','still')
 still.width=bg.width;still.height=bg.height;still.getContext('2d').drawImage(bg,0,0)
 add(bar,'h1','','Дневники разработчика')
 const back=add(bar,'button','','В меню')
 back.onclick=closeChronicle18
 const pages=add(root,'div','pages');pages.tabIndex=0
 const spread=add(pages,'div','spread')
 // Preserve both curls at native aspect. Mirror the paper interior at
 // matching scan lines so longer histories never stretch the ornament.
 root.paperObserver=new ResizeObserver(entries=>{
  const sheet=A.scroll18b
  for(const {target} of entries){
   const paper=target.querySelector('.paper'),w=target.offsetWidth,h=target.offsetHeight
   if(!w||!h)continue
   const scale=Math.min(1.5,900/w,7000/h)
   const W=paper.width=Math.round(w*scale),H=paper.height=Math.round(h*scale)
   const ctx=paper.getContext('2d'),cap=Math.round(W*.32),mid=H-2*cap
   const count=2*Math.max(0,Math.round((mid/(W*.86)-1)/2))+1
   ctx.drawImage(sheet,0,0,900,288,0,0,W,cap)
   for(let i=0;i<count;i++){
    const a=cap+Math.round(mid*i/count),b=cap+Math.round(mid*(i+1)/count)
    ctx.save()
    if(i%2){ctx.translate(0,a+b);ctx.scale(1,-1)}
    ctx.drawImage(sheet,0,288,900,774,0,a,W,b-a)
    ctx.restore()
   }
   ctx.drawImage(sheet,0,1062,900,288,0,H-cap,W,cap)
  }
 })
 const roll=(cls,title)=>{
  const area=add(spread,'section','roll '+cls);add(area,'canvas','paper');root.paperObserver.observe(area);add(area,'h2','',title);return area
 }
 const list=(area,items)=>{const ul=add(area,'ul');for(const line of items)add(ul,'li','',line)}
 const map=roll('roadmap','Дорожная карта')
 for(const phase of roadmap){
  const node=add(map,'div','phase');add(node,'h3','',phase.title);list(node,phase.items)
 }
 const help=roll('support',support.title)
 const link=(where,url)=>{
  const a=add(where,'a');a.href=url;a.rel='noopener noreferrer'
  if(url.startsWith('https:'))a.target='_blank'
  return a
 }
 add(help,'div','note',support.intro);add(help,'div','note',support.purpose)
 const pay=link(help,support.url);pay.className='pay'
 const qr=add(pay,'img');qr.alt='QR-код сбора в Т-Банке';qr.src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAZoAAAGaCAAAAAATbdq/AAAEaElEQVR42u3bQXLjMBADQP//08kHtjYeA6Qoq3F0yhY1zRNq8vqRQ/MyAjSCBo2gQSNoBA0aQYNG0AgaNIIGjaARNGgEDRpBI2jQCBo0gkbQoBE0aAQNGkEjaNAIGjSCRmo0r0r+9XvzZ3RO+v9v7JgBGjRo0KBBgwYNGjRo0KBBcxeaDyqHYKjzX/5gCOOrs24GaNCgQYMGDRo0aNCgQYMGzdk0SSmTPKNd7bx70h0zQIMGDRo0aNCgQYMGDRo0aJ5A01muWLdwgQYNGjRo0KBBgwYNGjRo0KDpHCupRJJqZ90J0KBBgwYNGjRo0KBBgwYNmifQnFTyJN+4agZo0KBBgwYNGjRo0KBBgwbNXWh2rECc/llnBmjQoEGDBg0aNGjQoEGDBs3ZNDuS1C4fvHpQu2yZBho0aNCgQYMGDRo0aNCgQXMMzbrKZse/blx1JbYUNWjQoEGDBg0aNGjQoEGDBk2VZscLJ78yH+W6S3TZRg0aNGjQoEGDBg0aNGjQoEGzqKh59zDtsbUJ3z1V+5qgQYMGDRo0aNCgQYMGDRo0d6HZUbEkNUlyluSKJcUPGjRo0KBBgwYNGjRo0KBBcz+aTumR/DUpTJIKqPMeaNCgQYMGDRo0aNCgQYMGzdk07aGuG0xnSeSq9RM0aNCgQYMGDRo0aNCgQYPmHJr5KDs1TvtUSc3UqY/QoEGDBg0aNGjQoEGDBg2a+9EkVce6wmReEHWSlFBo0KBBgwYNGjRo0KBBgwbNXWg65U2yELLuBAl1u7JBgwYNGjRo0KBBgwYNGjRorqZZtwLRXtbonC9Z20CDBg0aNGjQoEGDBg0aNGi+gyY54Lp1jHV1TwfpJwgaNGjQoEGDBg0aNGjQoEFzIs28RJm/Zue782fMn9t5Bho0aNCgQYMGDRo0aNCgQXMOTYfh3e92htAujdpviQYNGjRo0KBBgwYNGjRo0JxN06kmkpKns46RjLdzejRo0KBBgwYNGjRo0KBBg+Z+NJ2hzguTpO7plEZtTDRo0KBBgwYNGjRo0KBBg+Y7aDplS2fNol38rCtl0KBBgwYNGjRo0KBBgwYNmrvQzD+7avgnnRkNGjRo0KBBgwYNGjRo0KC5C00789WGzoJEMujkVHMkNGjQoEGDBg0aNGjQoEGD5mqaVyVJ7TKvZ+aYnTMnIGjQoEGDBg0aNGjQoEGDBs2JNEkpM6dOLszeoqa9wIEGDRo0aNCgQYMGDRo0aNCcSNMuZZJhzf/aJkwuLxo0aNCgQYMGDRo0aNCgQfMsmk7V0SlqkhLqC4saNGjQoEGDBg0aNGjQoEGDZiNNcqqkqEn4H1LUoEGDBg0aNGjQoEGDBg2ah9N0WOdly45L1EZHgwYNGjRo0KBBgwYNGjRo7kyTpD3KDnX7aaULjQYNGjRo0KBBgwYNGjRo0FxMI7uDBo2gQSNo0AgaQYNG0KARNIIGjaBBI2gEDRpBg0bQCBo0ggaNoBE0aAQNGkGDRtAIGjSCBo2gkT/zC8aFOHLmFvEDAAAAAElFTkSuQmCC'
 add(pay,'span','','Открыть сбор в Т-Банке')
 add(help,'div','note',support.feedback)
 const nav=add(help,'nav')
 for(const [icon,title,url] of support.contacts){
  const a=link(nav,url);add(a,'span','',icon).setAttribute('aria-hidden','true');add(a,'span','',title)
 }
 add(help,'strong','',support.thanks)
 const log=roll('log','Летопись Великого притопа')
 for(const entry of history){
  const post=add(log,'article')
  add(post,'small','',[entry.date||(entry.prepared?'Подготовлено '+entry.prepared+' · до публикации':'Готовится к публикации'),entry.version].filter(Boolean).join(' — '))
  add(post,'h3','',entry.title)
  for(const [field,title] of [['added','Добавлено'],['fixed','Исправлено'],['changed','Изменено']]){
   if(!entry[field]?.length)continue
   const group=add(post,'div','change');add(group,'strong','',title);list(group,entry[field])
  }
 }
 pages.focus()
}
