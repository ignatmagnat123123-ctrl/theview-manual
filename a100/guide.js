const $ = selector => document.querySelector(selector)
const number = i => ('0'+(i+1)).slice(-2)
const displayName = name => name.replaceAll('_','_<wbr>')
const arrow = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor"><path d="m3 6 5 5 5-5"/></svg>'
const copyIcon = '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor"><rect x="5" y="5" width="9" height="10" rx="2"/><path d="M3 11H2V2h9v1"/></svg>'
const promptBox = (text,label='') => `<div class="promptBox"><div>${label}<button class="promptCopy">${copyIcon}<span aria-live="polite">Копировать</span></button></div><p>${text.replace(/\[.*?\]/g,'<mark>$&</mark>')}</p></div>`
const response = (label,text) => `<details class="stepPrompt"><summary>${arrow} Промпт · ${label}</summary>${promptBox(text)}</details>`
$('nav').innerHTML=skills.map(({id,name},i)=>`<button data-id="${id}" aria-controls="guide" class="card ${id}">${drawing(id)}<span class="num">${number(i)}</span><span class="select">↗</span><strong>${displayName(name)}</strong><small>${lessons[id].result}</small></button>`).join('')
let current
const drafts = new Map()
function quickGuide(skill,lesson,next){
  const {id,prompt}=skill
  const sampleIndex=id==='house'?1:3
  return '<ol class="quickGuide" aria-label="Краткая инструкция">'+quickSteps[id].map(([where,title,action],i)=>{
    const [,,,,label,text]=lesson.steps[i]
    const link=i===sampleIndex?'<button type="button" id="quickExample">Пример · '+lesson.sample[0]+' ↘</button>':''
    const land=id==='land'&&i===0?`<div class="quickChoices">
      <div><h4>Детально проработать одну зону</h4><p>Обведите её на генплане и приложите скриншот к сообщению.</p></div>
      <div><h4>Весь участок одинаково подробно</h4><p>Замените фразу о скриншоте на «Зона детальной проработки — весь участок».</p></div>
    </div>`:''
    const start=i===0?promptBox(prompt,'Замените текст в скобках и отправьте в Codex'):''
    const reply=text?`<details class="stepPrompt"><summary>${arrow}${label}</summary>${promptBox(text)}</details>`:''
    const partial=id==='maf'&&i===1?`<details class="stepPrompt"><summary>${arrow}Принять часть образцов</summary><p>${lesson.extra}</p></details>`:''
    const proceed=next&&i===quickSteps[id].length-1?`<button class="quickNext" data-next="${next.id}">Перейти к ${next.id==='land'?'Land':'MAF'} →</button>`:''
    return `<li><div class="quickStage"><small><span class="stageNum">Этап ${number(i)}</span>${where}</small><h3>${title}</h3>${link}</div>
       <div class="quickAction"><p>${action}</p>${land}${start}${partial}${reply}${proceed}</div></li>`
  }).join('')+'</ol>'
}
function render(){
  const skill=skills.find(s=>s.id===location.hash.slice(1))||skills[0]
  if(current===skill.id)return
  if(current)drafts.set(current, Array.from(document.querySelectorAll('.fields input'),field=>
    field.type==='checkbox'?field.checked:field.value))
  current=skill.id
  const {name,id,scenario,pdf,prompt}=skill
  const {intro,steps,extraTitle,extra,sample,local}=lessons[id]
  const [when,purpose,saving,conditions]=guideIntros[id]
  const next=skills[skills.indexOf(skill)+1]
  document.title=name+' · '+$('h1').textContent
  document.querySelectorAll('.card').forEach(el=>el.setAttribute('aria-pressed',el.dataset.id===id))
  $('#guide').innerHTML=`
    <div class="guideTitle"><h2 id="name">${displayName(name)}</h2><small>Создано 21 декабря 2026 г.</small></div>
    <dl class="guideIntro">
      <div><dt>Когда использовать</dt><dd>${when}</dd></div>
      <div><dt>Назначение</dt><dd>${purpose}</dd></div>
      <div><dt>Потенциальная экономия времени</dt><dd><strong>${saving}</strong><small>Предварительная оценка ${conditions}.</small></dd></div>
    </dl>
    ${quickGuide(skill,lessons[id],next)}
    <div class="guideActions"><button class="cta" id="more" aria-controls="full" aria-expanded="false">Подробнее ${arrow}</button><a href="${pdf}" target="_blank" rel="noopener">Памятка PDF ↗</a></div>`
  $('#full').hidden=true
  $('#full').innerHTML=`
    <article><small>GPT Hub · ${displayName(name)}</small><h2>${scenario}</h2><p>${intro} Замените текст в квадратных скобках своими данными и отправьте стартовый промпт в чат проекта.</p>
    <details class="inputPanel"><summary>Подставить данные в промпт</summary>
    <div class="fields"></div>${promptBox(prompt,'Сообщение для Codex')}</details></article>
    ${steps.map(([title,action,files,detail,label,text],i)=>`<article><div class="step"><small>${number(i)}</small><h3>${title}</h3></div>
      <div><p>${detail}</p>${text?promptBox(text,label):''}</div></article>
      ${i===1&&id==='house'||i===3&&id!=='house'?`<article class="example">
        <div><small>Пример</small><h3>${sample[0]}</h3>
        <div class="switch"><button data-mode="0" aria-pressed="true">Ошибка</button><button data-mode="1" aria-pressed="false">После правки</button></div>
        <p id="caption" aria-live="polite"></p>${response('Запросить правку',sample[3])}</div><div class="drawing"></div></article>`:''}`).join('')}
    <article><h3>${extraTitle}</h3><div><p>${extra}</p>${response('Локальная правка',local)}</div></article>
    <div class="end"><button id="collapse">Свернуть ↑</button>${next?`<button class="cta" data-next="${next.id}"><span>${displayName(next.name)} →</span></button>`:''}</div>`
  const parts=prompt.split(/(\[.*?\])/g)
  const fields={house:['Папка с ТЗ','Модель SKP или RVT','Папка результата'],land:['ТЗ и генплан','Участок SKP или MAX','Готовый дом','Папка результата'],maf:['Общая сцена','Расстановка SKP','Папка с ТЗ','Перечень оборудования','Папка результата']}
  $('.fields').innerHTML=fields[id].map((label,i)=>`<label>${label}<input placeholder="${parts[i*2+1]}" autocomplete="off"></label>`).join('')+(id==='land'?'<label><input type="checkbox"> Весь участок без скриншота</label>':'')
  $('.fields').oninput=()=>{
    const inputs=$('.fields').querySelectorAll('input')
    const all=id==='land'&&inputs[4].checked
    const output=$('.inputPanel .promptBox p')
    output.replaceChildren()
    parts.forEach((part,i)=>{
      if(i%2===0)output.append(all?part.replace('отмечена на скриншоте','— весь участок'):part)
      else {
        const val=inputs[(i-1)/2].value.trim()
        if(val)output.append(val)
        else {const mark=document.createElement('mark');mark.textContent=part;output.append(mark)}
      }
    })
  }
  if(drafts.has(id)){
    document.querySelectorAll('.fields input').forEach((field,i)=>{
      if(field.type==='checkbox')field.checked=drafts.get(id)[i]
      else field.value=drafts.get(id)[i]
    })
    $('.fields').oninput()
  }
  function showExample(fixed){
    $('.drawing').innerHTML=drawing(id,true,fixed)
    $('#caption').textContent=sample[fixed?2:1]
    document.querySelectorAll('[data-mode]').forEach(btn=>btn.setAttribute('aria-pressed',Boolean(+btn.dataset.mode)===fixed))
  }
  showExample(false)
  $('.switch').onclick=e=>{if(e.target.matches('button'))showExample(Boolean(+e.target.dataset.mode))}
  $('#more').onclick=()=>{
    const open=$('#full').hidden
    $('#full').hidden=!open
    $('#more').setAttribute('aria-expanded',open)
    $('#more').firstChild.textContent=open?'Свернуть ':'Подробнее '
    if(open)$('.guideActions').scrollIntoView()
  }
  $('#collapse').onclick=()=>{$('#more').click();$('#more').focus();$('#guide').scrollIntoView()}
  $('#quickExample').onclick=()=>{
    if($('#full').hidden)$('#more').click()
    requestAnimationFrame(()=>requestAnimationFrame(()=>$('.example').scrollIntoView({block:'start'})))
  }
  if(next)document.querySelectorAll('[data-next]').forEach(button=>button.onclick=()=>{location.hash=next.id;$('nav').scrollIntoView()})
}
$('#setup').onclick=()=>{
  $('#hub').hidden=!$('#hub').hidden
  $('#setup').setAttribute('aria-expanded',!$('#hub').hidden)
  $('#setup span').textContent=$('#hub').hidden?'＋':'−'
}
$('nav').onclick=e=>{
  const card=e.target.closest('button')
  if(card)location.hash=card.dataset.id
}
document.addEventListener('click',async e=>{
  const button=e.target.closest('.promptCopy')
  if(!button)return
  const p=button.closest('.promptBox').querySelector('p')
  const label=button.querySelector('span')
  try {
    try {await navigator.clipboard.writeText(p.textContent)}
    catch {
      const selection=getSelection()
      selection.selectAllChildren(p)
      if(!document.execCommand('copy'))throw Error()
      selection.removeAllRanges()
    }
    label.textContent='Скопировано'
  }catch{label.textContent='Нажмите Ctrl + C'}
  setTimeout(()=>label.textContent='Копировать',2000)
})
$('footer a').onclick=e=>{e.preventDefault();window.scrollTo(0,0);$('#setup').focus()}
window.addEventListener('hashchange',render)
if(window.parent!==window){
  document.body.classList.add('embedded')
  new ResizeObserver(([entry])=>{
    parent.postMessage({a100Height:entry.contentRect.height},'*')
  }).observe(document.body)
}
render()
