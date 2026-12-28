const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const showSettings=false
const startPage=!showSettings&&document.body.dataset.start==='connections'?'instructions':document.body.dataset.start
const v=3
const base='./',lesson=document.body.classList.contains('reader')
document.body.dataset.variant=v
if(v===3){
 if(!document.querySelector('link[href="collection.css"]')){
  const link=document.createElement('link')
  link.rel='stylesheet';link.href='collection.css';document.head.append(link)
 }
 if(lesson)document.querySelectorAll('#steps>section,.standalone').forEach(section=>{
  const title=section.querySelector('h1')
  if(!title)return
  const top=document.createElement('div')
  top.className='chapterTitle'
  const label=section.querySelector('.kicker')
  section.prepend(top)
  if(label)top.append(label)
  top.append(title)
 })
}
const names=['Студия','Конструктор','Коллекция','Монтаж','Пульт']
const cats={image:'Изображения',video:'Видео','3d':'3D',chat:'LLM'}
const modelTypes={image:'Изображение',video:'Видео','3d':'3D',chat:'LLM'}
const modelMarks={
 image:'<rect x="2.5" y="3.5" width="19" height="17" rx="3.5"/><circle cx="8" cy="9" r="1.6"/><path fill="currentColor" fill-opacity=".14" d="m3 17 4-4 3.2 3.1 6-6.1 5.3 5.4v1.7a3.4 3.4 0 0 1-3.4 3.4H6a3 3 0 0 1-3-3.5Z"/>',
 video:'<rect x="2" y="5" width="13.5" height="14" rx="3.5"/><path fill="currentColor" fill-opacity=".18" d="m15.5 10 5.2-3.2q1.3-.8 1.3.8v8.8q0 1.6-1.3.8L15.5 14Z"/><path d="M5.5 8.5H9"/>',
 '3d':'<path d="m12 1.8 9 5.1v10.2l-9 5.1-9-5.1V6.9Z"/><path fill="currentColor" fill-opacity=".16" d="M12 12 21 6.9v10.2l-9 5.1Z"/><path d="m3 6.9 9 5.1"/>',
 chat:'<path d="M7 3.5h10a4.5 4.5 0 0 1 4.5 4.5v6a4.5 4.5 0 0 1-4.5 4.5H10L5 22v-4a4.5 4.5 0 0 1-2.5-4V8A4.5 4.5 0 0 1 7 3.5Z"/><path d="M7.5 9h9m-9 4h6"/>'
}
const modelType=key=>'<svg class="modelType" role="img" aria-label="'+modelTypes[key]+'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">'+modelMarks[key]+'</svg>'
const paths={install:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',search:'M20 20l-5-5 M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0',models:'M3 7l9-5 9 5-9 5z M3 12l9 5 9-5M3 17l9 5 9-5',instructions:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-5-2-10 1v14',connections:'M14 9a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l2-2M10 15a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-2 2',tools:'M4 20l-2-2 12-12 3 3L5 21zM16 3h6m-3-3v6M4 5h4M6 3v4m9 10h6m-3-3v6',up:'M5 19 19 5M6 5h13v13',next:'M4 12h16M13 5l7 7-7 7',back:'M20 12H4M11 5l-7 7 7 7',close:'M5 5l14 14M19 5 5 19',save:'M6 3h12v18l-6-4-6 4z',done:'M4 12l6 6 10-12',grid:'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',list:'M3 5h18M3 12h18M3 19h18',play:'M6 3l14 9-14 9z',copy:'M9 8h11v13H9zM5 16H3V3h11v2',down:'M4 9l8 8 8-8',photo:'M2 4h20v16H2zM2 17l7-7 6 6 4-4 3 3',pin:'M12 21v-6m-6 0h12l-3-5V4h1V3H8v1h1v6z'}
const ic=(k,size=18)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const num=i=>String(i).padStart(2,'0')
const nav={instructions:'Skills Instruction',install:'Установка',models:'Actual Models',tools:'Weave Tools'}
if(showSettings)nav.connections='Settings'
const book=guide.skills.find(x=>x.manual)
const labels=['Разбор ТЗ','Подбор мебели','Изготовление','Текстурирование','Согласование','Оптимизация','Расстановка','Итоговый отчёт']
const notes=['Соберите ТЗ, план и референсы. Передайте задание в Codex и проверьте список предметов.','Сравните кандидатов с референсом. Выберите готовый вариант или передайте предмет на моделирование.','Выберите способ создания объекта и согласуйте виды для Tripo.','Проверьте масштаб рисунка, стыки и направление волокон на модели.','Сравните образцы с ТЗ и оставьте комментарии в форме 02.','Проверьте облегчённую копию перед переносом в сцену.','Сверьте положение предметов с планом и согласуйте расстановку.','Проверьте финальную сцену, комплект файлов и список изменений.']
const pics=['covers/vibe.png','chair.png','covers/hub.png','covers/materials.png',base+'reference.jpg',base+'grain.jpg',base+'overlay.jpg',base+'view.jpg']
const fromBook=(i)=>'lesson.html?v='+v+'#'+(typeof i==='number'?'step'+(i+1):i)
const manualPage=(skill,section='step1')=>(skill===vibeGuide||skill===upscaleGuide||skill===hubGuide||skill===qaGuide)?skill.manual+'#'+section:skill===book?fromBook(section):skill.manual==='../materials/index.html'?'materials.html#'+section:new URL(skill.manual+'#'+section,new URL(base+'guide/',location.href)).href
const library=(p)=>startPage?'#'+p:'app.html?v='+v+'#'+p
const dateLabel=value=>new Date(value+'T12:00:00Z').toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric'})
const date=dateLabel(guide.updated)
const created=skill=>skill.created?'<time class="created" datetime="'+skill.created+'">Создано '+dateLabel(skill.created)+'</time>':''
function getStore(key,def){try{return JSON.parse(localStorage.getItem('tv-library-'+key))??def}catch{return def}}
function setStore(key,val){try{localStorage.setItem('tv-library-'+key,JSON.stringify(val))}catch{}}
let saved=new Set(getStore('saved',[]))
let last=getStore('last',null)
let current=lesson?'instructions':location.hash.slice(1)||startPage||'instructions'
const tools=[...guide.profiles,...guide.tools],weave=tools.filter(t=>t.provider==='weavy')
let app=$('#canvas')
const anchor=(p,label,icon='up',cls='')=>'<a class="'+cls+'" href="'+p+'">'+label+ic(icon)+'</a>'
const save=id=>'<button class="save" aria-label="Сохранить в избранное" title="В избранное" data-save="'+esc(id)+'" aria-pressed="'+saved.has(id)+'">'+ic('save')+'</button>'
const btn=(page,i)=>'<a href="'+library(page)+'" data-section="'+page+'">'+ic(page)+'<span>'+nav[page]+'</span></a>'
const searchButton='<button class="find" aria-label="Поиск по справочнику" data-find>'+ic('search')+'<span>Поиск</span><kbd>Ctrl K</kbd></button>'
const logo='<a class="word" href="'+library('instructions')+'"><img src="'+base+'theview.svg" alt=""><b>THE VIEW</b></a>'
$('#shell').innerHTML=logo+'<nav>'+Object.keys(nav).map(btn).join('')+'</nav><div class="utilities">'+searchButton+'<button class="savedBtn" title="Избранное" aria-label="Избранное" data-favs>'+ic('save',20)+'</button></div>'
document.body.insertAdjacentHTML('beforeend','<dialog class="pop" id="cmd" aria-label="Быстрый поиск"><div class="inputline">'+ic('search',21)+'<input type="search" aria-label="Искать" placeholder="Модель, этап, инструмент…"><button data-close>Esc</button></div><div class="hits"></div><div class="hintline">↑ ↓ &nbsp; Выбрать &nbsp; &nbsp; ↵ &nbsp; Открыть</div></dialog><dialog class="pop" id="sheet" aria-label="Описание"><section></section></dialog><div class="toast" role="status"></div><div id="variants"></div>')
function mark(){
 $$('[data-section]').forEach(a=>a.toggleAttribute('aria-current',a.dataset.section===current))

}
$('#variants').remove()
function notify(text){
 const n=$('.toast');n.textContent=text;n.classList.add('visible')
 clearTimeout(notify.timeout);notify.timeout=setTimeout(()=>n.classList.remove('visible'),1800)
}
const items=[]
const register=(type,arr,group)=>arr.forEach((m,i)=>{
 if(m.archived)return
 const title=m.model||m.name
 const obj={type,i,m,title,id:type+'-'+(type==='model'?m.bookmarkId??m.model:m.bookmarkId??i),group:m.kind||group}
 obj.search=[title,obj.group,m.category,cats[m.category],m.purpose,m.description,m.body,m.key,m.url,m.workflowUrl,m.workflowName,...(m.models||[]),m.inputs,m.provider,m.plus,m.minus,m.usage,m.comment,m.savedName,m.savedAs,m.weaveNote,...(m.access||[]).map(x=>x.name)].join(' ').toLowerCase()
 if(type==='model'&&v===3)obj.search+=' '+[modelTypes[m.category],...Object.entries(m.settings||{}).flat(),...(m.access||[]).map(s=>s.body)].join(' ').toLowerCase()
 items.push(obj)
})
register('model',guide.models,'Модель')
register('tool',weave,'Weave Tools')
if(showSettings&&v===3){
 const settings=studioMcp.map(m=>({...m,bookmarkId:m.bookmarkId??m.connector,
  key:['MCP','МСР',m.connector,m.connector.replace(/[-_]/g,' '),mcpGroups[m.category],m.key,m.check].join(' ')}))
 register('connect',settings,'Подключение MCP')
}else if(showSettings)register('connect',Object.values(guide.connections),'Подключение')
register('step',book.steps.map((name,i)=>({name,body:notes[i],dest:fromBook(i)})),book.name)
register('route',book.routes.map(([k,name])=>({name,dest:fromBook(k)})),book.name)
const instructionSkills=guide.skills
register('skill',instructionSkills.slice(1),'Инструкция')
if(v===3){
 register('vibe',[{...vibeGuide,dest:'vibe.html'}],'Инструкция')
 register('vibeStep',vibeGuide.steps.map((name,i)=>({name,body:vibeGuide.overview[i].join(' '),dest:manualPage(vibeGuide,'step'+(i+1))})),vibeGuide.name)
 register('upscale',[upscaleGuide],'Инструкция')
 register('upscaleStep',upscaleGuide.steps.map((name,i)=>({name,body:upscaleGuide.overview[i].join(' '),dest:manualPage(upscaleGuide,'step'+(i+1))})),upscaleGuide.name)
 register('qa',[qaGuide],'Инструкция')
 register('qaStep',qaGuide.steps.map(({title,where,action,detail},i)=>({name:title,body:[where,action,detail].join(' '),dest:manualPage(qaGuide,'step'+(i+1))})),qaGuide.name)
 register('hub',[hubGuide],'Инструкция')
 register('hubStep',hubGuide.steps.map((name,i)=>({name,body:hubGuide.overview[i].join(' '),dest:manualPage(hubGuide,'step'+(i+1))})),hubGuide.name)
 register('hubUpdate',[{name:'Обновить GPT Hub',body:'Обновление плагина The View',dest:manualPage(hubGuide,'update')}],hubGuide.name)
}
const a100={name:'TheView_A100_Astra_6.3',body:'А100 Подготовка зданий Дом Ландшафт и благоустройство Участок МАФы и оборудование 3ds Max Corona TheView_A100_Astra_6.3_House TheView_A100_Astra_6.3_Land TheView_A100_Astra_6.3_MAF',dest:'a100.html'}
if(v===3)register('a100',[a100],'Инструкция')
if(v===3&&!lesson)window.addEventListener('message',event=>{
 const frame=$('#a100Guide')
 if(frame&&event.source===frame.contentWindow&&Number.isFinite(event.data?.a100Height)){
  frame.style.height=Math.ceil(event.data.a100Height)+'px'
 }
})
for(const skill of guide.skills.filter(s=>s.manual&&s!==book)){
 register('chapter',skill.steps.map((name,i)=>({name,body:skill.overview[i].join(' '),dest:manualPage(skill,'step'+(i+1))})),skill.name)
 register('help',skill.routes.filter(([k])=>k!=='step1').map(([k,name])=>({name,dest:manualPage(skill,k)})),skill.name)
}
const getItem=id=>items.find(x=>x.id===id)
function linkedTools(m){
 return tools.filter(t=>!t.archived&&(t.models||[t.model]).includes(m.model))
}
function serviceNames(m){
 return m.access||[...new Set(linkedTools(m).map(t=>t.provider))].map(provider=>({provider,name:guide.connections[provider].name}))
}
function weaveLabel(t){
 if(t.linkLabel)return t.linkLabel
 if(t.key==='banana3-two')return '2 фото с выбором разрешения'
 if(t.key==='singlefamily')return 'Первый кадр для SingleFamily'
 if(t.key==='banana2')return 'Правка · версии 2 и 2.1'
 const n=t.images?.[0]
 const ratio=t.features?.find(k=>k.includes(':'))
 return [n?n+' фото':'По референсам',ratio].filter(Boolean).join(' · ')
}
const openLink=(url,label)=>url?.startsWith('https://')?'<a class="external" target="_blank" rel="noopener" href="'+esc(url)+'">'+esc(label)+ic('up',15)+'</a>':''
function savedScreens(obj){
 const shots=(obj.screenIds||[]).map(id=>guide.screens?.[id]).filter(Boolean)
 if(!shots.length)return ''
 return '<div class="savedShots">'+shots.map(shot=>{
  const src=esc(base+'guide/'+shot.file)
  const thumb=shot.viewport?guideScreenFrame(shot,base+'guide/'+shot.file,true).outerHTML:'<img loading="lazy" src="'+src+'" alt="'+esc(shot.caption)+'">'
  return '<button class="savedShot" type="button" aria-label="Увеличить · '+esc(shot.caption)+'">'+thumb+'<span>'+esc(shot.caption)+'<small>'+dateLabel(shot.date)+'</small></span>'+ic('up',16)+'</button>'
 }).join('')+'</div>'
}
function modelSources(m){
 const linked=linkedTools(m)
 return serviceNames(m).map(s=>{
  const a=s.name==='ChatGPT'?{...guide.chatAccess,...s}:s
  const isWeave=s.provider==='weavy'
  const body=(isWeave&&m.weaveNote)||a.body||guide.connections[a.provider]?.body
  const showSaved=s.saved||(isWeave&&!s.toolsOnly)
  const saved=showSaved&&m.savedName?'<div class="savedName">Saved → Models<span>'+esc(m.savedName)+'</span></div>':''
  const manuals=a.guides?[['app.html?v=3#instructions',nav.instructions],['hub/index.html#step1','GPT Hub']].map(([href,label])=>'<a class="external" target="_blank" rel="noopener" href="'+href+'">'+label+ic('up',15)+'</a>').join(''):''
  const links=linked.filter(t=>s.provider&&t.provider===s.provider&&t.url).sort((a,b)=>(a.images?.[0]||0)-(b.images?.[0]||0))
  const rows=links.map(t=>{
   const label=isWeave?weaveLabel(t):t.description
   return '<a class="modelOption" target="_blank" rel="noopener" href="'+esc(t.url)+'"><span>'+esc(label)+'</span><small>'+esc(t.savedAs||'')+'</small>'+ic('up',16)+'</a>'+savedScreens(t)
  }).join('')
  return '<div class="resource"><b>'+esc(a.name)+'</b><p>'+esc(body)+'</p>'+manuals+saved+(showSaved?savedScreens(m):'')+openLink(a.url,a.name)+openLink(a.source,a.sourceLabel||'Подробнее')+rows+'</div>'
 }).join('')
}
function openScreen(img){
 const viewer=document.createElement('dialog')
 viewer.className='screenViewer'
 viewer.innerHTML='<header><span>'+esc(img.alt)+'</span><button aria-label="Закрыть скриншот">'+ic('close')+'</button></header><img src="'+esc(img.src)+'" alt="'+esc(img.alt)+'">'
 const shot=Object.values(guide.screens).find(s=>s.viewport&&s.caption===img.alt)
 if(shot)viewer.querySelector('img').replaceWith(guideScreenFrame(shot,img.src))
 viewer.addEventListener('close',()=>viewer.remove(),{once:true})
 viewer.onclick=e=>{if(e.target===viewer||e.target.closest('button'))viewer.close()}
 document.body.append(viewer)
 viewer.showModal()
}
function showItem(id){
 const it=getItem(id)
 if(!it)return
 const {type,m,title,group}=it
 if(m.dest){location.href=m.dest;return}
 const sheet=$('#sheet')
 const isModel=type==='model'&&v===3
 const section=type==='connect'&&v===3?mcpGroups[m.category]:cats[m.category]
 const header=isModel?'<h2>'+modelType(m.category)+esc(title)+'</h2>':'<span>'+esc(group)+(section?' &nbsp; / &nbsp; '+esc(section):'')+'</span>'
 let text='<div class="sheetHead">'+header+save(id)+'<button data-close aria-label="Закрыть">'+ic('close')+'</button></div>'+(isModel?'':'<h2>'+esc(title)+'</h2>')+(isModel?guideModelLevels(m,true):'')+'<p class="lead">'+esc(m.description||m.body)+'</p>'
 const info=(a,b)=>'<h3>'+a+'</h3>'+(Array.isArray(b)?'<ul class="modelPoints">'+b.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'<p>'+esc(b)+'</p>')
 if(type==='model'){
  text+=info('Сильные стороны',m.plus)+info('Ограничения',m.minus)+info('Когда использовать',m.usage)
  if(m.reviews?.length)text+='<details class="modelExample reviewLinks"><summary>Отзывы и тесты пользователей</summary>'+m.reviews.map(r=>openLink(r.url,r.label)).join('')+'</details>'
  if(m.settings){
   const {screenIds,shots,values}=guideSettingScreens(m)
   text+='<h3>'+(m.settingsSections?'Настройки':'Основные настройки')+'</h3>'
   if(shots.length)text+='<div class="settingsExample">'+savedScreens({screenIds})+(Object.keys(values).length?'<small>Значения под названиями полей — пример '+(shots.length>1?'со скриншотов':'со скриншота')+'.</small>':'')+'</div>'
   for(const [index,{title,fields}] of guideSettingGroups(m).entries()){
    if(title)text+='<details class="modelExample"'+(index?'':' open')+'><summary>'+esc(title)+'</summary>'
    text+='<dl class="modelSettings">'+fields.map(([name,value])=>{
     const example=values[name]
     return '<div><dt>'+esc(name)+(example?'<small>'+esc(example)+'</small>':'')+'</dt><dd>'+esc(value)+'</dd></div>'
    }).join('')+'</dl>'
    if(title)text+='</details>'
   }
  }
  text+=info('Комментарии',m.comment)
  if(m.example)text+='<details class="modelExample"><summary>Пример запроса</summary><blockquote>'+esc(m.example)+'</blockquote></details>'
  const doc=guide.documentation?.[m.doc]
  if(doc)text+=openLink(doc.url,doc.label)
  text+='<h3 class="sourcesTitle">Источники</h3>'+modelSources(m)
 }else if(type==='tool'){
  if(m.savedAs)text+=info('Название в Weave Tools',m.savedAs)+savedScreens(m)
  if(m.workflowName&&m.workflowName!==m.savedAs)text+=info('Название схемы в папке',m.workflowName)
  text+=info('Входные данные',m.inputs?.join('  ·  ')||[m.images?.[0]?m.images[0]+' фото':'Референсы',...m.features].join(' · '))+info('Подключение',guide.connections.weavy.body)+openLink(m.url,'Открыть Weave')+'<button class="pill" data-clip="'+esc(m.url)+'">'+ic('copy')+'Скопировать ссылку</button><button class="pill" data-clip="'+esc('Проверь инструмент '+m.model+' через figma-direct '+m.url+'. Уточни входы и стоимость без запуска.')+'">Запрос для Codex</button>'
  text+=openLink(m.workflowUrl,'Открыть схему')
 }else if(type==='connect'&&v===3){
  const prompt='Проверь MCP '+m.connector+' в Codex. '+m.check+' Отдельно укажи, что удалось проверить и что осталось неизвестным. Ничего не устанавливай, не меняй файлы и настройки, не отправляй файлы и не запускай генерацию.'
  text+=info('Имя в Codex',m.connector)+info('Как использовать',m.body)+info('Запрос для проверки',prompt)
  text+='<button class="pill" data-clip="'+esc(prompt)+'">'+ic('copy')+'Скопировать запрос</button>'
 }else if(type==='connect'){
  text+='<button class="pill" data-clip="'+esc('Проверь подключение '+m.connector+' без отправки файлов и запуска генерации.')+'">'+ic('copy')+'Скопировать запрос</button>'
 }else if(m.manual)text+=anchor(manualPage(m),'Подробнее','up','external')
 else text+=openLink(m.url,'Инструкция в GitHub')
 sheet.querySelector('section').innerHTML=text
 sheet.showModal();sheet.scrollTop=0
}
let pos=0,onlySaved=false
function palette(fav=false){
 onlySaved=fav
 const cmd=$('#cmd'),input=cmd.querySelector('input')
 input.value='';input.placeholder=fav?'Поиск в избранном':'Модель, этап, инструмент…'
 if($('#sheet').open)$('#sheet').close()
 cmd.showModal();hits();input.focus()
}
function hits(){
 const q=$('#cmd input').value.trim().toLowerCase()
 const source=onlySaved?items.filter(t=>saved.has(t.id)):items
 const result=source.filter(t=>q.split(/\s+/).every(w=>t.search.includes(w)))
 if(!q)result.sort((a,b)=>Number(!!b.m.dest)-Number(!!a.m.dest))
 pos=0
 $('.hits').innerHTML='<div class="overline">'+(onlySaved?'Избранное':q?'Найдено · '+result.length:'Быстрый переход')+'</div>'+result.map((r,i)=>'<button data-item="'+r.id+'" '+(i===0?'data-active':'')+'>'+ic(r.m.dest?'instructions':r.type==='tool'?'tools':'models')+'<span>'+esc(r.title)+'</span><small>'+esc(r.group)+'</small></button>').join('')+(!result.length?'<p>'+(onlySaved&&!q?'Нажмите на закладку в карточке, чтобы сохранить её здесь.':'Совпадений нет. Измените запрос.')+'</p>':'')
 $('.hits').scrollTop=0
}
$('#cmd input').oninput=hits
document.addEventListener('keydown',e=>{
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'||e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){
  if(document.querySelector('dialog[open]:not(.pop)'))return
  e.preventDefault();palette();return
 }
 if(!$('#cmd').open||!['ArrowDown','ArrowUp','Enter'].includes(e.key))return
 const bs=$$('.hits button');if(!bs.length)return
 e.preventDefault()
 if(e.key==='Enter'){bs[pos].click();return}
 bs[pos].removeAttribute('data-active')
 pos=(pos+(e.key==='ArrowDown'?1:-1)+bs.length)%bs.length
 bs[pos].toggleAttribute('data-active',true);bs[pos].scrollIntoView({block:'nearest'})
})
document.addEventListener('click',async e=>{
 const b=e.target.closest('button,a,.pop')
 if(!b)return
 if(b.classList.contains('savedShot')){openScreen(b.querySelector('img'));return}
 if(b.matches('.pop')&&e.target===b){const r=b.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)b.close()}
 if(b.hasAttribute('data-find'))palette()
 if(b.hasAttribute('data-favs'))palette(true)
 if(b.hasAttribute('data-close'))b.closest('dialog').close()
 if(b.dataset.item){$('#cmd').close();showItem(b.dataset.item)}
 if(b.dataset.save){
  let key=b.dataset.save
  if(saved.has(key))saved.delete(key);else saved.add(key)
  setStore('saved',[...saved])
  $$('[data-save="'+key+'"]').forEach(x=>x.setAttribute('aria-pressed',String(saved.has(key))))
  notify(saved.has(key)?'Добавлено в избранное':'Удалено из избранного')
 }
 if(b.classList.contains('promptCopy')){
  const prompt=b.closest('.promptBox').querySelector('p')
  try{
   await navigator.clipboard.writeText(prompt.textContent)
   b.innerHTML=ic('done',15)+'Скопировано'
   clearTimeout(b.resetCopy)
   b.resetCopy=setTimeout(()=>{b.innerHTML=ic('copy',15)+'Копировать'},1800)
  }catch{
   window.getSelection().selectAllChildren(prompt)
   notify('Текст выделен. Нажмите Ctrl+C')
  }
 }else if(b.dataset.clip){
  try{await navigator.clipboard.writeText(b.dataset.clip);if(b.classList.contains('quickCopy')){b.innerHTML=ic('done');notify('Ссылка скопирована');setTimeout(()=>b.innerHTML=ic('copy'),1450)}else b.textContent='Скопировано'}
  catch{const input=document.createElement('textarea');input.value=b.dataset.clip;b.replaceWith(input);input.select()}
 }
})
const heading=(title,desc='')=>'<div class="heading"><div><h1>'+title+'</h1>'+(desc?'<p>'+desc+'</p>':'')+'</div><span class="update">Обновлено '+date+'</span></div>'
const cover=(src)=>'<img class="cover" alt="" src="'+src+'">'
const lessonLink=(id,label,cls='')=>anchor(fromBook(id),label,'next',cls)
const resume=()=>lessonLink(last??0,last===null?'Начать с разбора ТЗ':'Продолжить · '+num(last+1),'cta')
const actions=()=>'<div class="actions">'+lessonLink('selection','Подбор мебели')+lessonLink('creation','Создание мебели')+'</div>'
const stepList=()=>'<div class="chaptersList"><div class="minor">Полный процесс <span>08 этапов</span></div>'+labels.map((n,i)=>'<a href="'+fromBook(i)+'" '+(i===last?'class="recent"':'')+'><span>'+num(i+1)+'</span>'+n+ic('next',16)+'</a>').join('')+'</div>'
const help=()=>'<div class="startlinks">'+lessonLink('setup','Установка и обновление')+lessonLink('launch','Запуск из GPT Hub')+'</div>'
const extra=()=>'<div class="related">'+instructionSkills.slice(1).map((s,i)=>'<button data-item="skill-'+i+'">'+cover(i?'covers/vibe.png':'covers/materials.png')+'<span><small>'+'3ds Max · Corona'+'</small><b>'+esc(s.name)+'</b></span>'+ic('up',20)+'</button>').join('')+'</div>'
const tag='<span class="eyebrow">3ds Max &nbsp; · &nbsp; Corona</span>'
const title=esc(book.name)
const desc='От подбора по референсу до расстановки в 3ds Max и финальной проверки сцены.'
function guideIntro(skill){
 const intro=(when,purpose,saving,question)=>`<dl class="guideIntro">
  <div><dt>Когда использовать</dt><dd>${esc(when)}</dd></div>
  <div><dt>Назначение</dt><dd>${esc(purpose)}</dd></div>
  ${saving?`<div><dt>Потенциальная экономия времени</dt><dd><strong>${esc(saving)}</strong></dd></div>`:''}
 </dl>${question?`<p class="guideConsult">После разбора ТЗ в этом же чате можно уточнять требования и задавать вопросы по чертежам. Например, «${esc(question)}»</p>`:''}`
 if(skill===hubGuide)return intro(
  'При настройке нового рабочего места, перед запуском скилла и при обновлении его компонентов.',
  'GPT Hub помогает запускать скиллы по шаблонам, проверять подключения и устанавливать обновления. Здесь же можно оставить обратную связь о работе скиллов и других инструментов Codex.')
 if(skill===book)return intro(
  'На этапе Draft1, а также при замене отдельных предметов в готовой сцене на любом этапе проекта.',
  'Подобрать мебель по ТЗ на 3DDD и CGKit. Недостающие модели создать в 3ds Max или сгенерировать с помощью AI. Расставить все предметы по плану.',
  '2–8 часов на первом драфте',
  'Какие кресла предусмотрены у окна в лобби и под какими номерами они указаны в ведомости?')
 if(skill.manual==='../materials/index.html')return intro(
  'Для предварительного текстурирования на этапе первого драфта.',
  'Подобрать и создать материалы по ТЗ, подготовить UV-развёртки и нанести текстуры на поверхности в готовой сцене 3ds Max.',
  '2–8 часов на первом драфте',
  'До какой высоты идёт плитка в лобби и на каком листе это показано?')
 if(skill===vibeGuide)return intro(
  'На этапе Vibe Animation и при создании AI-видео по индивидуальному сценарию.',
  'Создать кадры Vibe Images и клипы Vibe Shots, собрать ролик в нужных форматах и подготовить пакет файлов для отправки заказчику.',
  '1–2 дня')
 if(skill===qaGuide)return intro(
  'Для проверки первого драфта (Draft1) перед отправкой и повторной проверки после правок. Подходит для отдельных видов, панорам 360° и виртуальных туров.',
  'Сверить визуализации с ТЗ и чертежами. Собрать отчёт с метками на кадрах, фрагментами документов и списком правок для исполнителя.',
  '—')
 if(skill===upscaleGuide)return intro(
  'Когда нужно сделать рендер реалистичнее, восстановить детали после AI-генерации или вернуть чёткость снимкам Google Earth после обработки.',
  'Улучшить выбранные участки и собрать результат в Photoshop с масками и переключаемыми вариантами.',
  '—')
 return ''
}
function quickOverview(skill,promptBox){
 const message=(label,text)=>`<details class="stepPrompt"><summary>${ic('down',14)}${esc(label)}</summary>${promptBox(text,'')}</details>`
 const example=(step,label)=>`<a href="${manualPage(skill,'step'+step)}" target="_blank" rel="noopener">${label} ${ic('up',13)}</a>`
 let stage=0
 const row=(where,title,body,link='')=>`<li><div class="quickStage"><small><span class="stageNum">Этап ${num(++stage)}</span>${where}</small><h3>${title}</h3>${link}</div><div class="quickAction">${body}</div></li>`
 const start=(label='Замените текст в скобках и отправьте в Codex')=>promptBox(skill.startPrompt,label)
 const reply=(step,label)=>message(label,skill.overview[step-1][3])
 const list=rows=>`<ol class="quickGuide" aria-label="Краткая инструкция · ${esc(skill.name)}">${rows.join('')}</ol>`
 if(skill===hubGuide){
  const places=['Codex Desktop','Проводник Windows','Установщик','GPT Hub · GitHub','Рабочее место','Рабочее место','Все компоненты','Скиллы']
  const actions=['Подготовьте Codex','Распакуйте архив','Установите GPT Hub','Подключите GitHub','Проверьте рабочее место','Установите нужный скилл','Проверьте подключения','Откройте первый проект']
  return `<div class="guideStart hubStart"><p>Для Windows с Codex Desktop. Для загрузки нужен аккаунт GitHub с доступом к репозиторию студии.</p><div>
   <a class="cta" target="_blank" rel="noopener noreferrer" href="${hubGuide.zip}">Скачать ZIP для Windows ${ic('up',16)}</a>
   <a href="${manualPage(skill,'step1')}">Первая установка</a><a href="${manualPage(skill,'step7')}">Подключения</a><a href="${manualPage(skill,'update')}">Обновить GPT Hub</a>
  </div></div>`+list(skill.overview.map(([action,result],i)=>row(places[i],actions[i],
   `<p>${esc(action)}</p><p class="quickResult">${esc(result)}</p>${i===6?reply(7,'Проверить подключение в Codex'):''}`,example(i+1,'Показать как'))))
 }
 if(skill.manual==='../materials/index.html')return list([
  row('Чат Codex','Укажите зону и поверхности',`
   <p>Приложите ТЗ, план, референсы и схемы ракурсов. Укажите путь к рабочей копии сцены 3ds Max и перечислите, что отделать. Например, пол в лобби и нижнюю часть стен.</p>${start()}`),
  row('Форма 01 · Подбор','Выберите отделку',`
   <p>По ссылке от Codex откройте <b>«01 Подбор» → «Материалы»</b>. Сверьте каждый образец с ведомостью отделки.</p>
   <div class="quickChoices">
    <div><h4>Образец подходит</h4><p>Проверьте артикул, цвет, размер и рисунок. Нажмите <b>«Согласовать образец»</b>.</p></div>
    <div><h4>Нужна замена</h4><p>Укажите в комментарии, что отличается от ТЗ. Если есть точный артикул или ссылка на производителя, приложите их. Проверьте новый образец.</p></div>
   </div>`,example(2,'Пример подбора')),
  row('Форма 01 · Планы и развёртки','Уточните границы отделки',`
   <p>Откройте <b>«Планы и развёртки»</b>. Сравните каждую метку на чертеже с тем же участком в сцене. Если одна плитка идёт в зале и у входа, проверьте оба участка отдельно.</p>
   <p>Нажмите <b>«Согласовать границы»</b> у каждой верной метки. Если граница неверна, оставьте комментарий у этой метки. После сохранения сообщите Codex, с какими участками продолжить.</p>
   ${reply(3,'Передать решения из формы 01')}`,example(3,'Пример формы 01')),
  row('3ds Max · Материалы и UV','Проверьте масштаб и раскладку',`
   <p>Codex соберёт материалы и назначит их на согласованные поверхности. Сверьте размер плитки, ширину швов и направление рисунка. Если нужна другая текстура, приложите файл в чат и назовите участок.</p>
   ${reply(4,'Заменить карту материала')}`,example(5,'Пример настройки UV')),
  row('Рендеры Corona','Проверьте стыки и соседние поверхности',`
   <p>Откройте общий вид и крупные планы. Убедитесь, что отделка заканчивается по нужной линии и не заходит на двери или соседние стены. Для правки обведите место на скриншоте, укажите ID участка и запросите тот же ракурс после исправления.</p>
   ${reply(6,'Отправить замечание по участку')}`,example(6,'Пример проверки')),
  row('Папка проекта','Примите сцену',`
   <p>Откройте новую версию .max по пути от Codex. Проверьте загрузку текстур и сверьте отделку с формой 01. Подтвердите в чате принятые участки, остальные перечислите с замечаниями.</p>
   ${reply(7,'Подтвердить приёмку отделки')}`)
 ])
 if(skill===vibeGuide)return list([
  row('Чат Codex','Передайте бриф и исходники',`
   <p>Приложите рендеры, панорамы или ссылку на тур. Укажите, для кого ролик, какие зоны показать, сколько секунд он длится и в каких форматах нужен. Codex пришлёт ссылку на <b>Vibe-review.html</b>. Открывайте её для просмотра, а решения отправляйте в чат с номером версии.</p>
   ${start()}`),
  row('Vibe-review.html · С1','Выберите историю, виды и музыку',`
   <p>Сравните начало и финал каждой концепции, проверьте обязательные зоны. Прослушайте треки. Напишите в чат, какую концепцию берёте, и перечислите номера видов и название трека.</p>
   ${reply(2,'Подтвердить концепцию и трек')}`,example(2,'Пример концепции')),
  row('Vibe-review.html · С2','Согласуйте порядок кадров',`
   <p>Откройте сториборд и проиграйте аниматик — черновой монтаж под музыку. Проверьте длительность сцен и движения камеры. Если что-то нужно переставить, назовите кадры и новый порядок.</p>
   <p>Для принятых кадров укажите размер изображений, число запусков и бюджет. Видео согласуется отдельно на С3.</p>
   ${reply(3,'Принять сториборд и разрешить подготовку изображений')}`,example(3,'Пример аниматика')),
  row('Vibe Images','Проверьте изображения до анимации',`
   <p>Откройте каждый кадр в полном размере. Сравните архитектуру и детали с исходником, а цвет и свет — с соседними кадрами. Для правки укажите ID, версию и конкретную деталь. После правок назовите файлы, которые можно анимировать.</p>
   ${reply(4,'Исправить один кадр')}`,example(4,'Пример проверки кадра')),
  row('Vibe-review.html · С3','Разрешите запуск видео',`
   <p>В карточке клипа проверьте исходный кадр, движение камеры, действие, промпт, модель, режим, длительность и цену. Если цена неизвестна, сначала запросите расчёт.</p>
   <div class="quickChoices">
    <div><h4>Сначала один клип</h4><p>Укажите ID, один дубль и лимит стоимости. Посмотрите результат целиком, затем решите, запускать ли остальные клипы.</p></div>
    <div><h4>Сразу несколько клипов</h4><p>Перечислите разрешённые ID, число дублей и общий бюджет. Уточните, разрешены ли повторы и в каких пределах.</p></div>
   </div>${reply(5,'Разрешить один контрольный клип')}`,example(5,'Пример карточки')),
  row('Отчёт по клипам','Проверьте движение',`
   <p>Откройте ссылку на клип из отчёта. Если есть рывок или искажение, укажите ID и таймкод. Запросите варианты исправления и цену повтора. Для проверки без обработки используйте сообщение ниже.</p>
   ${reply(6,'Проверить плавность без нового запуска')}`,example(6,'Пример диагностики')),
  row('Vibe-review.html · С4','Примите монтаж со звуком',`
   <p>Посмотрите ролик целиком в каждом формате. Проверьте склейки, музыку, титры, логотип и финал. Для правки назовите версию, формат и таймкод. Когда всё готово, перечислите принятые версии в чате.</p>
   ${reply(7,'Передать правку монтажа')}${reply(8,'Принять монтаж и собрать комплект')}`,example(7,'Пример замечания')),
  row('Ссылка на выдачу','Проверьте комплект для клиента',`
   <p>Откройте ссылку с правами получателя. Проверьте, что скачиваются принятые ролики, клипы, изображения, актуальный сториборд и лицензия на трек. Оставьте внутренние комментарии и черновые дубли в папке проекта.</p>`,example(8,'Состав комплекта'))
 ])
 if(skill===qaGuide)return list(qaGuide.steps.map((step,i)=>{
  const choices=i===0?'<div class="quickChoices qaProfiles"><div><h4>Model Unit</h4><p>Квартира, включая собственную кухню и санузел.</p></div><div><h4>Interior Amenities</h4><p>Общие интерьеры, например лобби, клубная кухня или фитнес-зал.</p></div><div><h4>Exterior</h4><p>Фасады, участок, открытые террасы и бассейны.</p></div></div>':''
  const note=[
   'Если в кадре несколько зон, перечислите их в чате. Например, попросите отдельно проверить лобби и открытую террасу.',
   '', '',
   '<b>Ошибка</b> — расхождение подтверждено. <b>Спорно</b> — нужно уточнить требование. <b>Перепроверить</b> — не хватает данных, чтобы сделать вывод.',
   'Галочка в отчёте отмечает выполнение. Подтвердить исправление можно только по новому изображению.',
   'В новом отчёте проверьте, какие ID закрыты, что осталось исправить и какие точки не удалось осмотреть.'
  ][i]
  const link=i===4?'<a href="qa/report.html" target="_blank" rel="noopener">Пример отчёта '+ic('up',13)+'</a>':example(i+1,step.link)
  const panorama=i===1?'<a class="qaPanorama" href="qa/index.html#panorama" target="_blank" rel="noopener">Как передать панорамы и тур '+ic('up',13)+'</a>':''
  return row(step.where,step.title,'<p>'+esc(step.action)+'</p>'+choices+(note?'<p>'+note+'</p>':'')+panorama+(i?message(step.label,step.prompt):start()),link)
 }))
 if(skill===upscaleGuide)return list([
  row('Чат Codex','Укажите, что улучшить',`
   <p>Приложите исходник в полном размере или назовите открытый документ Photoshop. Укажите итоговый размер в пикселях, что сохранить и куда положить результат.</p>
   <div class="quickChoices">
    <div><h4>Увеличить весь кадр</h4><p>Используйте сообщение ниже. Укажите размеры холста и формат нового файла — PSD или PSB.</p></div>
    <div><h4>Исправить отдельные детали</h4><p>Приложите скриншот с обводкой и опишите дефект. Попросите сохранить исходное изображение за границами правки.</p>${message('Сообщение для локальной правки',upscaleGuide.localPrompt)}</div>
   </div>${start('Сообщение для всего кадра · Замените текст в скобках')}`,example(1,'Собрать сообщение')),
  row('Схема регионов','Проверьте границы квадратов',`
   <p>Откройте <b>plan.jpg</b> или доску по ссылке от Codex. При масштабе 100% проверьте проблемные места. Убедитесь, что квадраты захватывают важные объекты целиком и перекрываются на стыках. Для всего кадра проверьте ещё и края.</p>
   ${reply(2,'Запросить только анализ')}${reply(3,'Сдвинуть квадрат')}`,example(3,'Пример сетки')),
  row('Доска или чат Codex','Передайте замечания',`
   <p>На доске выберите метку или нажмите <b>«Новая метка»</b>. Укажите, что исправить и что сохранить. Нажмите <b>«Скачать правки»</b> и прикрепите полученный JSON в чат. Можно сразу написать замечания в чате с номерами квадратов.</p>
   <p>Проверьте обновлённую схему. Отправка замечаний сама по себе не разрешает генерацию.</p>
   ${reply(4,'Передать файл с правками')}`,`<a href="upscale/board.html" target="_blank" rel="noopener">Пример доски ${ic('up',13)}</a>`),
  row('Чат Codex · Figma Weave','Согласуйте объём и стоимость',`
   <p>Сверьте версию плана, номера регионов, число вариантов на каждый квадрат, количество запусков и общую цену. Подтвердите в чате только согласованный объём. Если цена изменилась, запросите новый расчёт.</p>
   ${reply(5,'Разрешить согласованные запуски')}`,example(5,'Рассчитать запуски')),
  row('Сравнение вариантов','Выберите результат для каждого квадрата',`
   <p>Codex предложит лучшие варианты. Сравните их с исходником при 100%. Если изменились форма окна, рисунок камня или свет, укажите номер квадрата и подходящего дубля. Если ни один не подходит, запросите стоимость повтора только для этого участка.</p>
   ${reply(6,'Выбрать другой готовый вариант')}`,example(6,'Пример сравнения')),
  row('Photoshop · Слои','Проверьте маски и стыки',`
   <p>Откройте группу региона. В ней должен быть виден один вариант с непрозрачностью 100%. Проверьте маску группы и стыки с соседними квадратами. Если линия двоится, укажите оба номера и приложите фрагмент при 100%.</p>
   ${reply(7,'Исправить стык')}`,example(7,'Пример слоёв')),
  row('Итоговый документ','Проверьте результат',`
   <p>Оцените весь кадр и каждую отмеченную область. Сверьте размер и цветовой профиль. Новый PSD или PSB откройте повторно и проверьте переключение вариантов. При работе в открытом документе проверьте слои в нём.</p>
   ${reply(8,'Запросить итоговую проверку')}`,example(8,'Список проверок'))
 ])
 if(skill!==book)return list(skill.steps.map((title,i)=>{
  const [action,files,label,prompt]=skill.overview[i]
  return row('',esc(title),`<p>${esc(action)}</p><p>${esc(files)}</p>${!i&&skill.startPrompt?start():''}${prompt?message(label,prompt):''}`)
 }))
 return `<ol class="quickGuide" aria-label="Полный цикл работы с мебелью">
  ${row('Чат Codex','Отправьте задание',`
   <p>Приложите ТЗ, план и референсы. Укажите зону и путь к рабочей копии сцены. Codex составит список мебели и пришлёт ссылку на форму 01.</p>
   ${start()}`)}
  ${row('Форма 01 · Подбор','Выберите модель или способ изготовления',`
   <p>По ссылке от Codex откройте <b>«01 Подбор» → «Варианты и детали»</b>. Для каждого предмета сравните модели с референсом из ТЗ.</p>
   <div class="quickChoices">
    <div><h4>Есть подходящая модель</h4>
     <p>Выберите лучший вариант. В меню укажите, что с ним сделать — «Использовать как есть», «Заменить материалы в Max» или «Изменить модель в Max».</p>
     <p>По ссылке «Скачать на 3DDD» или «Скачать на CGKit» перейдите на площадку и <b>вручную скачайте архив модели в папку проекта</b>.</p>
    </div>
    <div><h4>Ни одна модель не подходит</h4>
     <p>Для моделирования с нуля выберите «Создать заново в Max». Для генерации — «Сгенерировать в Tripo» или «Tripo + доработка в Max».</p>
     <p>В комментарии укажите, какие детали повторить по референсу. Для этой позиции архив не нужен.</p>
    </div>
   </div>
   <p>Нажмите <b>«Сохранить и вернуться»</b> и перейдите к следующему предмету.</p>`,example(2,'Пример формы 01'))}
  ${row('Чат Codex','Передайте файлы и подтвердите выбор',`
   <p>После подбора прикрепите архивы в чате или укажите путь к папке с ними. Если все модели создаются с нуля, напишите «Выбор в форме 01 сохранён. Продолжай по моим отметкам».</p>
   ${message('Сообщение с путём к архивам',book.overview[1][3])}
   <details class="stepPrompt tripoNotice"><summary>${ic('down',14)}Выбрали Tripo? Согласуйте ракурсы и стоимость до запуска</summary>
    <p>Когда Codex подготовит пакет, откройте в форме 01 «Ракурсы и стоимость Tripo». Проверьте изображения и нажмите «Сохранить стороны». Сверьте файлы и полную стоимость. Только если готовы отправить файлы и оплатить генерацию, нажмите «Согласовать сохранённый пакет».</p>
   </details>`,example(3,'Пример для Tripo'))}
  ${row('Форма 02 · Образцы','Проверьте форму и материалы',`
   <p>Сравните рендер каждого образца с референсом из ТЗ. Если всё подходит, выберите <b>«Принято»</b>. Если есть замечания, нажмите <b>«Нужны правки»</b>, опишите их и проверьте новую версию.</p>
   <p>Дождитесь отметки «Сохранено на диск». Когда примете все образцы, разрешите в чате оптимизацию и расстановку. В форме 02 сравните модели до и после упрощения.</p>
   ${message('Попросить изменить модель',book.overview[2][3])}
   ${message('Попросить поправить материал',book.overview[3][3])}
   ${message('Подтвердить все образцы',book.overview[4][3])}`,example(5,'Пример формы 02'))}
  ${row('Форма 03 · Расстановка','Сверьте мебель с планом',`
   <p>На виде сверху нажмите <b>«Показать подложку»</b>. Сверьте положение и поворот мебели с планом, проверьте проходы. Оцените каждый ракурс. Отметьте места для правок или подтвердите расстановку в чате.</p>
   ${message('Подтвердить расстановку в чате',book.overview[6][3])}`,example(7,'Пример формы 03'))}
  ${row('Папка проекта','Примите результат',`
   <p>Сверьте отчёт с ТЗ. Откройте <b>Furniture_Work.max</b> и <b>Furniture_Final.max</b>. Проверьте, что вся мебель на месте и текстуры загрузились. Подтвердите приёмку в чате или перечислите замечания.</p>
   ${message('Подтвердить приёмку в чате',book.overview[7][3])}`)}
 </ol>`
}
function skillOverview(skill){
 const panel=$('#chosen')
 const name='<h2>'+esc(skill.name).replaceAll('_','_<wbr>')+'</h2>'
 if(!skill.manual||(!skill.overview&&skill!==qaGuide)){
  panel.innerHTML='<div class="abstract">'+name+'<p>'+esc(skill.body)+'</p>'+openLink(skill.url,'Открыть в GitHub')+'</div>'
  return
 }
 const promptBox=(text,label)=>'<div class="promptBox"><div><span>'+label+'</span><button type="button" class="promptCopy" aria-live="polite">'+ic('copy',15)+'Копировать</button></div><p>'+esc(text).replace(/\[[^\]]+\]/g,'<mark>$&</mark>')+'</p></div>'
 const source=manualPage(skill)
 const overview=guideIntro(skill)+quickOverview(skill,promptBox)
 panel.innerHTML='<section class="skillGuide"><div class="guideTitle">'+name+created(skill)+'</div>'+overview+
  '<div class="guideActions"><button type="button" aria-expanded="false" aria-controls="fullManual" class="cta">Подробнее'+ic('down',16)+'</button>'+
  '<a href="'+esc(source)+'" target="_blank" rel="noopener" hidden>Открыть отдельно '+ic('up',15)+'</a></div>'+
  '<div id="fullManual" hidden></div></section>'
 const toggle=panel.querySelector('.guideActions button'),full=panel.querySelector('#fullManual')
 toggle.onclick=()=>{
  const open=full.hidden
  if(open&&!full.firstChild){
   const frame=document.createElement('iframe')
   frame.title=skill.name
   if(skill===vibeGuide||skill===upscaleGuide||skill===qaGuide)frame.allow='clipboard-write'
   frame.src=source
   full.append(frame)
  }
  if(!open&&skill===vibeGuide)full.firstChild.contentWindow.postMessage('vibe:pause','*')
  full.hidden=!open
  panel.querySelector('.guideActions a').hidden=!open
  toggle.setAttribute('aria-expanded',String(open))
  toggle.firstChild.textContent=open?'Свернуть':'Подробнее'
  if(open)toggle.parentElement.scrollIntoView({block:'start'})
  else panel.scrollIntoView({block:'start'})
 }
}
async function installIndex(){
 app.innerHTML=`<div class="sageHeading"><div><small>Установка без GPT Hub</small><h1>Скиллы для Codex</h1>
 <p>Нажмите «Для Codex» и отправьте скопированный запрос в чат. Чтобы поделиться с коллегой, скопируйте ссылку. Для установки нужен доступ к GitHub студии.</p></div></div>
 <div class="sageFilters"><label>${ic('search',19)}<input type="search" aria-label="Поиск скиллов" placeholder="Найти скилл"></label>
 <div class="sageTabs"><button aria-pressed="true" data-group="all">Все</button><button aria-pressed="false" data-group="astra">Astra 6.3</button><button aria-pressed="false" data-group="classic">Обычные</button></div></div>
 <div class="installList" aria-live="polite">Загрузка…</div>`
 const list=$('.installList'),field=$('.sageFilters input'),tabs=$$('.sageTabs button')
 let rows,group='all'
 try{
  const res=await fetch('./install/catalog.json',{cache:'no-cache'})
  if(!res.ok)throw Error()
  rows=await res.json()
  if(!Array.isArray(rows)||!rows.length)throw Error()
 }catch{
  list.innerHTML='<p>Не удалось загрузить список. <button>Повторить</button></p>'
  list.querySelector('button').onclick=installIndex
  return
 }
 if(!list.isConnected)return
 const normalize=s=>s.toLowerCase().replace(/[^\p{L}\d]+/gu,'')
 function draw(){
  const q=normalize(field.value)
  list.innerHTML=['astra','classic'].map(key=>{
   if(group!=='all' && group!==key)return ''
   const matches=rows.filter(r=>r.edition===key && normalize(r.title+' '+r.id).includes(q))
   if(!matches.length)return ''
   return `<section><h2>${key==='astra'?'Astra 6.3':'Обычные'} <small>${matches.length}</small></h2>`+
    matches.map(({id,title,version})=>`<div class="installRow">
     <a href="./install/${encodeURIComponent(id)}/">${esc(title)}<small>$${esc(id)}</small></a>
     <span>${esc(version)}</span>
     <button data-share aria-label="Скопировать ссылку на ${esc(title)}" title="Скопировать ссылку">${ic('connections',16)} Ссылка</button>
     <button class="copyPrompt" aria-label="Скопировать запрос для Codex — ${esc(title)}">${ic('copy',16)} Для Codex</button>
    </div>`).join('')+'</section>'
  }).join('')||'<p>Скиллов по этому запросу нет.</p>'
 }
 list.onclick=async e=>{
  const button=e.target.closest('button')
  if(!button)return
  const a=button.parentElement.querySelector('a'),link=button.hasAttribute('data-share')
  const value=link?a.href:'Установи или обнови только '+a.firstChild.textContent+' без установки GPT Hub. Проверь компоненты, добавь недостающие обязательные и проверь вызов '+a.querySelector('small').textContent+'. '+a.href
  try{await navigator.clipboard.writeText(value);notify(link?'Ссылка скопирована':'Запрос скопирован. Вставьте его в Codex.')}
  catch{window.prompt('Скопируйте текст',value)}
 }
 field.oninput=draw
 tabs.forEach(b=>b.onclick=()=>{
  group=b.dataset.group
  tabs.forEach(t=>t.setAttribute('aria-pressed',String(t===b)))
  draw()
 })
 draw()
}
function home(){
 let html='',bind=()=>{}
 if(v===1){
  html=heading(nav.instructions)+'<div class="one"><div class="wall">'+cover('chair.png')+'<div>'+tag+'<h2>'+title+'</h2><p>'+desc+'</p>'+resume()+'</div>'+actions()+'</div>'+stepList()+'</div>'+help()+extra()
 }else if(v===2){
  html='<div class="bench"><div class="diagram">'+cover('covers/hub.png')+'<div class="eyebrow">'+nav.instructions+' &nbsp; / &nbsp; Astra 6.3</div>'+['Подбор','Создание','Материалы'].map((name,i)=>'<button class="spot s'+i+'" data-jump="'+[1,2,3][i]+'"><i>+</i>'+name+'</button>').join('')+'</div><div class="benchCopy"><small class="eyebrow">3ds Max &nbsp; / &nbsp; Corona</small><h1>'+title+'</h1><p>'+desc+'</p><div class="seg">'+['Весь процесс','Подбор','Создание'].map((a,i)=>'<button data-mode="'+i+'">'+a+'</button>').join('')+'</div><div class="sync"></div>'+help()+'</div></div>'+extra()
  bind=()=>{
   const select=i=>{
    $$('[data-mode]').forEach((b,k)=>b.setAttribute('aria-pressed',k===i))
    const text=[null,'Сравните готовые модели с ТЗ, выберите вариант и заполните форму 01.','Подготовьте образец предмета в 3ds Max или согласуйте генерацию по нескольким видам.']
    $('.sync').innerHTML=i===0?stepList():'<div class="subset">'+cover(i===1?'chair.png':base+'chair-front.jpg')+'<p>'+text[i]+'</p>'+lessonLink(i===1?'selection':'creation','Открыть инструкцию','cta')+'</div>'
   }
   $$('[data-mode]').forEach((b,i)=>b.onclick=()=>select(i));$$('[data-jump]').forEach(b=>b.onclick=()=>+b.dataset.jump===3?location.href=fromBook(3):select(+b.dataset.jump));select(0)
  }
 }else if(v===3){
  const entries=[hubGuide,...instructionSkills]
  const tip=entries.findIndex(s=>s.kind)
  entries.splice(tip<0?entries.length:tip,0,a100,vibeGuide,upscaleGuide,qaGuide)
  const cards=entries.map(s=>{
   if(s===qaGuide)return ['qa','QA','Проверка визуализаций','covers/qa.png']
   if(s===hubGuide)return ['hub','GPT Hub','Установка и настройка','covers/hub.png']
   if(s===book)return ['furniture','Мебель','Подбор и создание','covers/furniture.png']
   if(s.manual==='../materials/index.html')return ['materials','Материалы','Отделка поверхностей','covers/materials.png']
   if(s===a100)return ['a100','A100','Дом, участок и МАФы','covers/a100.png']
   if(s===vibeGuide)return ['vibe','Vibe Animation','Архитектурный ролик','covers/vibe.png']
   if(s===upscaleGuide)return ['upscale','Апскейлер','Детализация рендера','covers/upscale.png']
   return ['instructions',s.name,s.kind||'',s.cover||'covers/vibe.png']
  })
  html=heading(nav.instructions)+'<div class="collection">'+cards.map(([id,label,task,image],i)=>
   '<button class="tile" data-tile="'+i+'" data-'+id+' title="'+esc(entries[i].name)+'" aria-controls="chosen">'+cover(image)+
   '<span class="tileTitle">'+esc(label)+'<small>'+esc(task)+'</small></span><i>'+ic('up',22)+
   '<svg class="selectedTick" aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4.5 4.5L19 7"/></svg></i></button>'
  ).join('')+'</div><div id="chosen"></div>'
  bind=()=>{
   const choose=i=>{
    $$('[data-tile]').forEach((b,k)=>b.setAttribute('aria-pressed',k===i))
    if(entries[i]===a100){
     if(!$('#a100Guide'))$('#chosen').innerHTML='<iframe id="a100Guide" title="'+esc(a100.name)+' · Дом, участок и МАФы" src="a100/index.html" allow="clipboard-write"></iframe>'
    }else skillOverview(entries[i])
   }
   $$('[data-tile]').forEach((b,i)=>b.onclick=()=>{
    history.replaceState(null,'','#'+cards[i][0])
    choose(i)
   })
   choose(Math.max(0,cards.findIndex(([id])=>id===location.hash.slice(1))))
  }
 }else if(v===4){
  html='<div class="projectbar"><h1>'+title+'</h1>'+help()+'</div><div class="scene"></div><div class="film">'+labels.map((x,i)=>'<button data-scene="'+i+'">'+cover(pics[i])+'<span>'+num(i+1)+' &nbsp; '+x+'</span></button>').join('')+'</div>'+actions()+extra()
  bind=()=>{
   let slide=last??0
   function show(i){
    slide=(i+8)%8
    $$('.film button').forEach((b,k)=>b.setAttribute('aria-pressed',k===slide))
    $('.scene').innerHTML=cover(pics[slide])+'<div class="sceneCopy"><span class="eyebrow">Этап '+num(slide+1)+' &nbsp; / &nbsp; 08</span><h2>'+labels[slide]+'</h2><p>'+notes[slide]+'</p>'+lessonLink(slide,'Открыть этап','cta')+'</div><div class="arrows"><button aria-label="Предыдущий этап">'+ic('back',20)+'</button><button aria-label="Следующий этап">'+ic('next',20)+'</button></div>'
    $$('.arrows button').forEach((b,i)=>b.onclick=()=>show(slide+(i?1:-1)))
    const film=$('.film'),thumb=film.children[slide];film.scrollLeft=thumb.offsetLeft-film.offsetLeft-30
   }
   $$('.film button').forEach((b,i)=>b.onclick=()=>show(i));show(slide)
  }
 }else{
  html='<div class="desk"><div class="deskLeft"><span class="eyebrow">'+ic('instructions')+' '+nav.instructions+'</span><h1>'+title+'</h1><p>'+desc+'</p>'+resume()+'<div class="tasks">'+['Весь процесс','Только подбор','Создание мебели','Настройка и запуск'].map((n,i)=>'<button data-task="'+i+'"><small>'+num(i+1)+'</small>'+n+ic('next')+'</button>').join('')+'</div></div><div class="board"></div></div>'+extra()
  bind=()=>{
   const task=i=>{
    $$('[data-task]').forEach((b,k)=>b.setAttribute('aria-pressed',k===i))
    const src=['chair.png',base+'chair-room.jpg','covers/hub.png','covers/vibe.png'][i]
    $('.board').innerHTML=cover(src)+(i?'<div class="floatInfo"><h2>'+['','Подбор мебели','Создание мебели','Первый запуск'][i]+'</h2><p>'+[desc,notes[1],notes[2],'Установите скилл и запустите его через панель GPT Hub.'][i]+'</p>'+(i===3?help():lessonLink(i===1?'selection':'creation','Открыть','cta'))+'</div>':stepList())
   }
   $$('[data-task]').forEach((b,i)=>b.onclick=()=>task(i));task(0)
  }
 }
 app.innerHTML=html;bind()
}
function sageIndex(data,isTool){
 const volume=(isTool?{one:'инструмент',few:'инструмента',many:'инструментов'}:{one:'модель',few:'модели',many:'моделей'})[new Intl.PluralRules('ru').select(data.length)]
 const filterNames=Object.entries({'':'Все',...(isTool?cats:modelTypes)}).filter(([key])=>!key||data.some(x=>x.m.category===key))
 const photoSelect=isTool?'<select aria-label="Количество фото"><option value="">Число фото</option><option value="1">1 фото</option><option value="2">2 фото</option><option value="3">3 фото</option></select>':''
 app.innerHTML='<div class="sageHeading"><div><small>Обновлено '+date+'</small><h1>'+nav[current]+'</h1></div></div><div class="sageFilters"><label>'+ic('search',19)+'<input type="search" aria-label="Поиск по разделу" placeholder="'+(isTool?'Название, задача или ссылка':'Модель, задача или сервис')+'"></label><div class="sageTabs">'+filterNames.map(([key,name])=>'<button data-cat="'+key+'">'+name+'</button>').join('')+'</div>'+photoSelect+'</div><div class="sageCount" aria-live="polite"></div><div class="sageBody"></div>'
 let category=''
 const root=$('.sageBody'),field=$('.sageFilters input'),select=$('.sageFilters select')
 function draw(){
  const query=field.value.trim().toLowerCase().replace(/^((?:https?:\/\/)[^?#]+).*$/,'$1').replace(/\/$/,'')
  const names=it=>[it.title,...(it.m.models||[])].map(name=>name.toLowerCase().replace(/^mcp /,''))
  const exact=query&&data.some(it=>names(it).includes(query))
  const list=data.filter(it=>{
   const m=it.m
   if(category&&category!==m.category||select?.value&&String(m.images?.[0])!==select.value)return false
   if(exact)return names(it).includes(query)
   if(isTool&&/^https?:\/\//.test(query))return [m.url,m.workflowUrl].some(url=>url&&url.toLowerCase().split(/[?#]/)[0].replace(/\/$/,'')===query)
   const words=it.search.replace(/https?:\/\/\S+/g,'')+' '+(isTool?weaveLabel(m):serviceNames(m).map(s=>s.name).join(' ')).toLowerCase()
   return query.split(/\s+/).every(w=>words.includes(w))
  })
  $$('.sageTabs button').forEach(b=>b.setAttribute('aria-pressed',category===b.dataset.cat))
  $('.sageCount').textContent=list.length===data.length?list.length+' '+volume:'Найдено '+list.length+' из '+data.length
  if(!list.length){
   root.innerHTML='<div class="noHits"><p>По этому запросу ничего не найдено.</p><button>Сбросить фильтры</button></div>'
   root.querySelector('button').onclick=()=>{category='';field.value='';if(select)select.value='';draw()}
   return
  }
  if(!isTool){
   root.innerHTML=list.map(({m,id,title})=>{
    const points=[].concat(m.purpose||m.description).map(task=>'<span role="listitem">'+esc(task)+'</span>').join('')
    const doc=guide.documentation?.[m.doc]
    const docLabel=esc(doc?.cardLabel||'Официальная документация')
    const docLink=doc?.url?.startsWith('https://')?'<a class="cardDoc" href="'+esc(doc.url)+'" target="_blank" rel="noopener" title="'+esc(doc.label)+'" aria-label="'+docLabel+' · '+esc(title)+'">'+docLabel+ic('up',14)+'</a>':''
    return '<article class="sageCard"><button class="readCard" data-item="'+id+'" aria-haspopup="dialog"><b>'+modelType(m.category)+esc(title)+guideModelLevels(m)+'</b><span class="purpose"><span role="list">'+points+'</span>'+ic('next',17)+'</span></button>'+docLink+save(id)+'</article>'
   }).join('')
   return
  }
  const groups=new Map()
  for(const it of list){
   const key=it.m.models?.length===1?it.m.models[0]:it.title.replace(/^MCP /,'')
   if(!groups.has(key))groups.set(key,[])
   groups.get(key).push(it)
  }
  root.innerHTML=[...groups].map(([key,rows])=>{
   rows.sort((a,b)=>(a.m.images?.[0]||0)-(b.m.images?.[0]||0)||Number(!a.m.key)-Number(!b.m.key))
   return '<article class="sageGroup"><div class="groupName"><h2>'+esc(key)+'</h2><small>'+esc(cats[rows[0].m.category])+'</small></div>'+rows.map(({id,m})=>{
    const n=m.images?.[0]
    const refs=n?n+' фото':m.key==='wan-ref'?'По ссылкам':'Файл'
    const label=m.linkLabel==='2 фото без выбора разрешения'?'Без выбора разрешения, с настройкой пропорций':m.description
    const aria=esc(key+' · '+refs+' · '+label)
    return '<div class="toolLine"><button data-item="'+id+'" class="toolInfo" aria-label="'+aria+'"><b>'+refs+'</b><span>'+esc(label)+'</span></button><div class="toolActions">'+save(id)+'<button class="quickCopy" title="Скопировать ссылку" aria-label="Скопировать ссылку · '+aria+'" data-clip="'+esc(m.url)+'">'+ic('copy')+'</button><a target="_blank" rel="noopener" href="'+esc(m.url)+'" aria-label="Открыть Weave · '+aria+'">Открыть '+ic('up',15)+'</a></div></div>'
   }).join('')+'</article>'
  }).join('')
 }
 field.oninput=draw
 if(select)select.onchange=draw
 $$('.sageTabs button').forEach(b=>b.onclick=()=>{category=b.dataset.cat;draw()})
 draw()
}
function catalog(){
 const type={models:'model',tools:'tool',connections:'connect'}[current]
 const data=items.filter(o=>o.type===type)
 if(type==='model'&&v===3){
  const order=Object.keys(modelTypes)
  data.sort((a,b)=>order.indexOf(a.m.category)-order.indexOf(b.m.category))
 }
 if(v===3&&type!=='connect')return sageIndex(data,type==='tool')
 const mcp=v===3&&type==='connect'
 const groups=mcp?mcpGroups:cats
 const intro=mcp?'В справочнике '+data.length+' MCP-серверов. Откройте карточку и скопируйте запрос для проверки подключения в Codex.':''
 app.innerHTML=heading(nav[current],intro)+'<div class="filterrow"><label>'+ic('search')+'<input type="search" placeholder="Найти по названию или задаче" aria-label="Поиск по разделу"></label><div class="cats">'+Object.entries({'':'Все',...groups}).filter(([k])=>!k||data.some(o=>o.m.category===k)).map(([k,name])=>'<button data-cat="'+k+'">'+name+'</button>').join('')+'</div></div><div class="results"></div>'
 let cat=''
 const run=()=>{
  const parts=$('.filterrow input').value.toLowerCase().trim().split(/\s+/)
  const list=data.filter(o=>(!cat||o.m.category===cat)&&parts.every(w=>o.search.includes(w)))
  $$('[data-cat]').forEach(b=>b.setAttribute('aria-pressed',cat===b.dataset.cat))
  $('.results').innerHTML=list.map((it,index)=>{
   const m=it.m,kind=m.category
   const symbol={video:'play','3d':'models',image:'photo',chat:'instructions',scene:'models',motion:'play',visual:'photo',extra:'tools'}[kind]||'connections'
   return '<article class="result"><button class="openRow" data-item="'+it.id+'"><i class="typeIcon">'+ic(symbol,21)+'</i><span><small>'+esc(cats[kind]||m.connector)+(m.images&&m.images[0]?' · '+m.images[0]+' фото':'')+'</small><b>'+esc(it.title)+'</b></span><span class="rdesc">'+esc(m.description||m.body)+'</span>'+ic('up')+'</button>'+save(it.id)+'</article>'
  }).join('')||'<p>Совпадений нет. Измените запрос или категорию.</p>'
 }
 $('.filterrow input').oninput=run;$$('[data-cat]').forEach(b=>b.onclick=()=>{cat=b.dataset.cat;run()});run()
}
if(lesson){
 const brand=$('.brand')
 if(window.self!==window.top){
  document.body.classList.add('embeddedLesson')
  brand.target='_top'
 }
 brand.href=library('instructions')
 brand.innerHTML=ic('back',17)+'<span>'+title.replaceAll('_','_<wbr>')+'</span>'
 if(v===3){
  $('.bar .modes')?.remove()
  brand.insertAdjacentHTML('afterend',created(book))
 }
 $('.bar').insertAdjacentHTML('beforeend','<button id="focusMode" aria-pressed="false" title="Скрыть навигацию">'+ic('list',16)+'<span>Режим чтения</span></button>')
 $('#focusMode').onclick=()=>{
  const active=document.body.classList.toggle('reading')
  $('#focusMode').setAttribute('aria-pressed',active)
  $('#focusMode span').textContent=active?'Вернуть меню':'Режим чтения'
  $('#focusMode').title=$('#focusMode span').textContent
  window.scrollTo(0,0)
 }
 $('#route').insertAdjacentHTML('afterbegin','<div class="railTitle"><img src="'+(v===2?'covers/hub.png':'chair.png')+'" alt=""><b>'+title+'</b><span>Astra 6.3</span></div>')
}
function page(){
 if(lesson){
  const step=Math.max(0,book.steps.findIndex((s,i)=>location.hash==='#step'+(i+1)))
  if(/^#step[1-8]$/.test(location.hash)||!location.hash){setStore('last',step);last=step}
  const target=document.querySelector('main section:not([hidden])')
  if(target)target.classList.add('pageIn')
  document.body.dataset.full=$('#route').hidden?'no':'yes'
  document.body.style.setProperty('--pos',(step+1)*12.5+'%')
 }else{
  if(!showSettings&&location.hash==='#connections')history.replaceState(null,'','#instructions')
  current=v===3&&['#hub','#furniture','#materials','#a100','#vibe','#upscale','#qa'].includes(location.hash)?'instructions':Object.hasOwn(nav,location.hash.slice(1))?location.hash.slice(1):startPage||'instructions'
  app.dataset.page=current
  current==='instructions'?home():current==='install'?installIndex():catalog()
  document.title='THE VIEW · '+nav[current]
  if(startPage)document.getElementById('preview')?.remove()
  window.scrollTo(0,0)
 }
 mark()
}
window.addEventListener('hashchange',page)
window.addEventListener('pageshow',e=>{if(e.persisted&&!lesson){last=getStore('last',null);saved=new Set(getStore('saved',[]));page()}})
page()
