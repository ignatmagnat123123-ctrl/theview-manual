const $=s=>document.querySelector(s)
const num=i=>String(i+1).padStart(2,'0')
const steps=qaGuide.steps
const reportLink='<a class="primary" href="report.html" target="_blank" rel="noopener">Открыть пример отчёта ↗</a>'
const picture=(inside='')=>'<div class="picture"><img src="cover.png" width="1536" height="1024" alt="Лобби с зелёным креслом и выходом на террасу">'+inside+'</div>'
const promptBox=(text,label)=>`<div class="promptBox"><div><span>${label}</span><button class="promptCopy" aria-live="polite">Копировать</button></div><p>${text.replace(/\[.*?\]/g,'<mark>$&</mark>')}</p></div>`
const special={
 setup:{title:'Запуск из GPT Hub',where:'TheView_QA · 1.0.1',heading:'Откройте «Проверка визуализаций»',
  action:'В «Рабочем месте» нажмите «Проверить обновления». Установите TheView_QA или обновите его, если требуется. Во вкладке «Скиллы» выберите проект, профиль, ревизию и кадры. Приложите исходники и укажите путь к документам в заметках.',
  detail:'Для сборки отчёта и проверки полноты нужен Python 3.9 или новее. Откройте полученный HTML в браузере с JavaScript. Для гайдлайна на Google Drive достаточно доступа к документу. Проверка исправлений требует новых изображений.',
  question:'Что указать в поле «Ревизия»?',answer:'Возьмите номер или дату, по которым команда различает наборы файлов. Например, Draft 1 v03. В случае исправлений назовите также прошлую версию и укажите путь к её отчёту.',
  label:'Проверить готовность',prompt:'Проверь, доступен ли $theview-qa и работает ли Python для сборки локального отчёта. Укажи, какие файлы в [папка] доступны и чего не хватает для проверки. Ничего не меняй в проекте.',demo:'Перед запуском'},
 panorama:{title:'Панорамы и виртуальные туры',where:'TheView_QA · 360°',heading:'Назовите точки тура',
  action:'Передайте полные файлы панорам или ссылку с доступом и список точек. Приложите план с их расположением. Для каждой точки укажите помещение и зону. Уточните, нужно ли дополнительно проверить переходы и загрузку.',
  detail:'Codex проверит полный круг, пол, потолок и стык развёртки. Сравнит объекты из соседних точек. Если прямые линии выглядят изогнутыми на развёртке, их нужно проверить в перспективном виде.',
  question:'Что делать, если тур не открывается?',answer:'Приложите экспорт панорам в исходном разрешении. Передайте названия точек и план. Проверить навигацию по отдельным изображениям нельзя.',
  label:'Сообщение для проверки 360°',prompt:'$theview-qa Проверь визуальное содержание тура [путь или ссылка], версия [номер], точки [ID]. План и ТЗ — [путь]. Осмотри полный круг, пол, потолок и стык панорамы. Сверь общие объекты в соседних точках. В отчёте перечисли недоступные точки и ограничения.',demo:'Проверка панорамы'}
}
const cards=[
 ['Ошибка','Обивка кресла',38,69,'#ac4137','В кадре ткань оливковая.','В ведомости из примера для кресла F-01 указана терракотовая ткань.','Заменить обивку во всех ракурсах. Сохранить форму кресла.'],
 ['Спорно','Форма столика',59,67,'#775595','Справа от кресла круглая столешница.','На плане столик круглый, в спецификации — квадратный. Оба документа одной ревизии.','Уточнить у автора проекта, какой вариант принят. До ответа сохранить текущую форму.'],
 ['Перепроверить','Порог террасы',78,71,'#966414','В проёме виден стык покрытий.','По одному общему виду нельзя определить разницу отметок пола.','Запросить разрез и крупный план порога сбоку.']
]
function choose(labels,fn){
 const demo=$('#demo')
 demo.innerHTML=labels.map((s,k)=>'<button class="choice" data-k="'+k+'">'+s+'</button>').join('')+'<div class="sample" aria-live="polite"></div>'
 const buttons=[...demo.querySelectorAll('button')]
 buttons.forEach((b,k)=>b.onclick=()=>{
  buttons.forEach(x=>x.setAttribute('aria-pressed',x===b))
  demo.querySelector('.sample').textContent=fn(k)
 })
 buttons[0].click()
}
function checklist(labels,finish){
 const demo=$('#demo')
 demo.innerHTML=labels.map(s=>'<label><input type="checkbox"><span>'+s+'</span></label>').join('')+'<div class="sample" aria-live="polite"></div>'
 const update=()=>{
  const n=demo.querySelectorAll('input:checked').length
  demo.querySelector('.sample').textContent=n===labels.length?finish:'Отмечено '+n+' из '+labels.length
 }
 demo.querySelectorAll('input').forEach(el=>el.onchange=update)
 update()
}
function preview(){
 const box=$('#demo')
 const buttons=pins=>cards.map(([category,title,x,y,color],k)=>`<button data-index="${k}" aria-label="${category} · ${title}" style="--pin:${color};left:${x}%;top:${y}%">${num(k)}${pins?'':' · '+category}</button>`).join('')
 box.innerHTML=picture(buttons(true))+'<div class="badges">'+buttons(false)+'</div><div class="card" aria-live="polite"></div>'+reportLink+'<p class="hint">Документы и требования в примере условные. В рабочем отчёте сверяйте каждое замечание с файлами проекта.</p>'
 const all=box.querySelectorAll('button')
 all.forEach(b=>b.onclick=()=>{
  all.forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.index===b.dataset.index))
  const [category,title,,,,seen,basis,action]=cards[Number(b.dataset.index)]
  box.querySelector('.card').innerHTML=`<h3>${title} · ${category}</h3><p>${seen} ${basis}</p><p><b>Действие</b> · ${action}</p>`
 })
 all[0].click()
}
function examples(key,i){
 const box=$('#demo')
 if(key==='setup')return checklist(['Выбран проект, в который сохранить отчёт.','В GPT Hub доступна «Проверка визуализаций».','Python 3.9+ готов к работе.','Кадры и документы открываются.'],'Можно передать файлы и задать объём проверки.')
 if(key==='panorama')return checklist(['Переданы полные панорамы или доступ к туру.','ID точек совпадают с обозначениями на плане.','Названы помещения и исключения.','Уточнено, нужна ли проверка навигации.'],'Сверьте число доступных точек с заданием.')
 if(i===0){
  choose(['Кухня в квартире','Клубная кухня для жильцов','Открытая терраса','Лобби и терраса'],k=>['Model Unit · Сверьте мебель, технику и отделку с проектом квартиры.','Interior Amenities · Это общее помещение. Проверьте комплектацию и отделку по документации общих зон.','Exterior · Проверьте покрытия, ограждения, мебель и посадки.','Interior Amenities + Exterior · Укажите обе зоны и отдельно попросите проверить порог между ними.'][k])
  box.insertAdjacentHTML('afterbegin',picture())
 }
 if(i===1)checklist(['L01 и L02 · Два оригинала лобби одной версии.','A-01 · План с направлениями камер.','A-12 · Развёртки и узел порога.','F-01 · Ведомость мебели и отделки.','Актуальные комментарии и исключения.'],'В этом примере готовы два кадра и документы для их сверки.')
 if(i===2){
  choose(['L01 · Лобби','L02 · Выход на террасу','L03 · Вид с улицы'],k=>['Доступен. Видны кресло и столик. Проверьте форму и материал.','Доступен. Для проверки высоты порога потребуется дополнительный вид.','Файл не открывается. Запросите новый оригинал L03 и сохраните эту точку в списке.'][k])
  box.insertAdjacentHTML('afterbegin','<h3>Осмотрено 2 из 3 кадров</h3><p>Выберите строку, чтобы увидеть причину ограничения.</p>')
 }
 if(i===3)preview()
 if(i===4){
  choose(['01 · Обивка','02 · Столик','03 · Порог'],k=>['L01, кресло F-01. Замени оливковую обивку на терракотовую по ведомости. Геометрию сохрани. Пришли тот же вид.','L01, столик. В спецификации столешница квадратная, на плане круглая. Подтверди актуальную форму до правки.','L01, выход на террасу. Пришли разрез и вид сбоку у порога, чтобы сверить высоты.'][k])
  box.insertAdjacentHTML('beforeend',reportLink+'<p class="hint">Попробуйте перейти по номеру, поставить галочку и сохранить копию. Действия в примере остаются на вашем устройстве.</p>')
 }
 if(i===5){
  choose(['Исполнитель поставил галочку','Прислали кадр, но кресло скрыто','На новом виде заметна нужная обивка'],k=>['Запросите новую версию кадра. Галочка показывает, что исполнитель отметил задачу выполненной.','Попросите ракурс, где видна обивка. Исправление пока нельзя подтвердить.','Сверьте материал с ведомостью на всех связанных ракурсах. После этого проверьте остальные позиции и новые дефекты.'][k])
  box.insertAdjacentHTML('afterbegin','<p>В прошлой версии замечание 01 касалось обивки кресла. Выберите, что прислал исполнитель.</p>')
 }
}
function render(){
 const hash=location.hash.slice(1)
 const i=/^step[1-6]$/.test(hash)?Number(hash.slice(-1))-1:0
 const extra=Object.hasOwn(special,hash)
 const key=extra?hash:'step'+(i+1)
 const page=extra?special[hash]:steps[i]
 document.querySelectorAll('header a').forEach(a=>a.hash==='#'+key?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
 $('h1').textContent=page.title
 document.title=page.title+' · TheView_QA'
 $('#where').textContent=(extra?'':'Этап '+num(i)+' из 06 · ')+page.where
 const heading=extra?page.heading:['Передайте задание в чат','Соберите одну ревизию','Проверьте список исходников','Начните с номера на кадре','Разделите правки и вопросы','Укажите обе версии'][i]
 $('#guide').innerHTML=`<div class="panel"><h2>${heading}</h2><p>${page.action}</p>${promptBox(page.prompt||qaGuide.startPrompt,page.label)}</div>
  <h3>${extra?(key==='setup'?'Что понадобится':'Как проверяется обзор') : page.heading}</h3><p class="explain">${page.detail}</p><details><summary>${page.question}</summary><p>${page.answer}</p></details>`
 $('#example').textContent=page.demo
 examples(key,i)
 $('.pager').innerHTML=(extra?'<a target="_top" href="../qa.html">← К инструкции</a>':i?'<a href="#step'+i+'">← '+steps[i-1].nav+'</a>':'<a href="#setup">← Запуск из GPT Hub</a>')+
  (extra||i===steps.length-1?'<a class="primary" href="#step1">К началу ↑</a>':'<a class="primary" href="#step'+(i+2)+'">Далее · '+steps[i+1].nav+' →</a>')
 window.scrollTo(0,0)
}
$('nav').innerHTML=steps.map(({nav},i)=>`<a href="#step${i+1}"><small>${num(i)}</small>${nav}<small>${['Проект','Файлы','Зоны','Метки','Исполнитель','Новая версия'][i]}</small></a>`).join('')

$('#read').onclick=()=>{
  const reading=document.body.classList.toggle('reading')
  $('#read').textContent=reading?'Показать навигацию':'Режим чтения'
  $('#read').setAttribute('aria-pressed',String(reading))
}
document.addEventListener('click',async e=>{
  const button=e.target.closest('.promptCopy')
  if(!button)return
  const p=button.closest('.promptBox').querySelector('p')
  try{await navigator.clipboard.writeText(p.textContent);button.textContent='Скопировано'}
  catch{
    getSelection().selectAllChildren(p)
    if(document.execCommand('copy')){getSelection().removeAllRanges();button.textContent='Скопировано'}
    else button.textContent='Нажмите Ctrl + C'
  }
  setTimeout(()=>button.textContent='Копировать',1800)
})
addEventListener('hashchange',render)
render()
