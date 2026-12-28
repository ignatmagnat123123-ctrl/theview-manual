const $=s=>document.querySelector(s)
const number=i=>String(i+1).padStart(2,'0')
const nav=['Исходник','Дефекты','Сетка','Доска','Запуск','Отбор','Слои','Проверка']
const roles=['Вы · Задача','Codex','Вы · План','По желанию','Вы · Бюджет','Codex','Photoshop','Вы · Приёмка']
const pages=[
 ['Выберите одну версию кадра',
  'Скилл делит кадр на квадраты с перекрытием, улучшает детали в каждом и собирает результат в Photoshop. Прикрепите полноразмерный файл или назовите открытый документ. В этом случае Codex возьмёт видимое изображение со всеми правками. Укажите итоговый размер в пикселях и папку результата.',
  'По умолчанию результат собирается в новом многослойном файле. Для работы прямо в открытом документе явно назовите его и разрешите сборку в нём.',
  'С чего начать',
  'Для всего кадра используйте стартовое сообщение. Если нужно поправить только листву или одно окно, выберите «Локальная правка» в шапке. Оригинал сохраните для сравнения.',
  'Что указывать для печати или крупного экрана?',
  'Уточните у команды ширину и высоту в пикселях. Обозначение «4K» само по себе не задаёт пропорции кадра. Сверьте кадрирование и согласуйте итоговый холст.',
  'Задание для Codex'],
 ['Просмотрите кадр при 100%',
  'Сначала оцените общую композицию. Затем проверьте мелкие детали по всему кадру. Попросите Codex показать места, где прерываются линии фасада, двоятся рамы, слипаются листья или расплывается разметка.',
  'Отдельно назовите, что сохранить. Например, рисунок камня, шаг ламелей, положение людей и направление теней.',
  'Как описать замечание',
  'Укажите место, видимую проблему и ориентир для проверки. Например, «На стыке перил и окна выровняй линию поручня по соседним секциям. Сохрани высоту и число стоек».',
  'Что делать с уже искажённой геометрией?',
  'Приложите исходный рендер с той же камеры. Если его нет, отметьте достоверные линии и повторяющиеся элементы. Непроверенные участки оставьте для уточнения.',
  'Ориентиры на фасаде'],
 ['Сверьте границы регионов',
  'Для горизонтального кадра начните с шести квадратов в два ряда, для вертикального — в три ряда по два. На перекрытиях должны остаться общие ориентиры. Для длинной панорамы Codex предложит другую сетку.',
  'Координаты относятся к исходнику в той ориентации, в которой вы его смотрите. Выходной размер задаётся отдельно.',
  'Что искать на схеме',
  'Проверьте края кадра, пропуски и пересечения. Окно, машину или крону лучше видеть целиком хотя бы в одном квадрате. Если это невозможно, оставьте одинаковые опорные линии в соседних областях.',
  'Как выбрать только несколько зон?',
  'Назовите их на схеме. Объедините близкие правки, если в один квадрат помещаются и объект, и ориентиры. За пределами правки исходник можно вернуть маской.',
  'Сетка 3 × 2'],
 ['Отметьте правки на изображении',
  'Попросите Codex «Собери доску согласования с сеткой и метками для моего кадра». Откройте её, выберите метку или нажмите «Новая метка» и укажите место на кадре. Введите замечание. Чтобы сдвинуть квадрат, выберите регион, измените X, Y или сторону и нажмите «Применить к квадрату».',
  'Нажмите «Скачать правки». Прикрепите полученный JSON к сообщению или укажите путь к нему. Можно написать замечания сразу в чат, указав номер квадрата.',
  'Что передаёт JSON',
  'Он содержит привязку к исходнику и изменения плана. Codex сверит версию, координаты и перекрытия, затем покажет обновлённую схему. Отправка правок сама по себе не разрешает генерацию.',
  'Доска относится к предыдущей версии?',
  'Назовите новый исходник и попросите сверить размеры и ракурс. Проверьте положение каждой перенесённой метки на обновлённой схеме.',
  'Доска согласования'],
 ['Согласуйте объём и цену',
  'Проверьте исходник, области, приоритеты, число вариантов, итоговый размер и место сборки. Codex проверит входы инструмента Figma Weave и сообщит полную стоимость пакета. Согласуйте её в чате до запуска.',
  'Обычно запрашивают пять вариантов на квадрат. Если инструмент выдаёт их за один запуск, шесть квадратов дадут 30 изображений за шесть запусков. При другом лимите число запусков изменится.',
  'Что происходит после ответа',
  'Codex вырежет квадраты из одной согласованной версии и подготовит для каждого описание правок. Камера, перспектива, свет и цвет должны совпадать во всех регионах. Альтернативы строятся с одного исходного фрагмента.',
  'Если ответ сервиса потерялся?',
  'Попросите проверить статус по ID запуска. Если результат не найден, согласуйте повтор и его стоимость отдельно, чтобы избежать двойного списания.',
  'Расчёт объёма'],
 ['Сравните с исходником',
  'Откройте варианты в одном масштабе. Сначала проверьте, устранена ли проблема, затем сравните геометрию, материал и свет. На соседних фрагментах проверьте совпадение линий и цвета.',
  'Для каждого региона Codex выберет подходящий вариант. Если нужен другой дубль, укажите номер квадрата и варианта. Новая генерация для такого переключения не нужна.',
  'Если ни один вариант не подходит',
  'Сначала проверьте другие дубли и возможность локальной правки маски. Для повтора запросите новый план одного участка и цену. Используйте чистый исходник до предыдущей генерации.',
  'Как исправить слипшуюся листву?',
  'Попросите меньший квадрат с целыми кронами и ориентирами вокруг. Укажите, что форму, размер, вид и расположение растений нужно сохранить.',
  'Какой вариант оставить?'],
 ['Проверьте редактируемые слои',
  'В Photoshop откройте «Слои». Над основой должна быть отдельная группа на каждый квадрат. Внутри — именованные встроенные смарт-объекты. На группе — общая редактируемая маска.',
  'Оставьте видимым один выбранный вариант с непрозрачностью 100%. Чтобы сравнить два дубля, выключите первый и включите второй в той же группе.',
  'Как убрать шов',
  'Проведите переход по границе материала или контуру объекта. Если нужно вернуть исходные пиксели на перекрытии, закройте участок маской во всех группах, которые его перекрывают.',
  'Когда пригодится Corona CMasking?',
  'Для защиты здания проверьте совпадение маски с камерой, размером и объектами. Оставьте новые отражения в пределах стёкол, проверьте рамки и края маски при 100%.',
  'Панель «Слои»'],
 ['Перепроверьте итоговый файл',
  'Сначала оцените весь кадр. Затем при 100% пройдите отмеченные дефекты, стыки регионов и границы масок. Сравните с исходником окна, этажи, положение объектов, свет и тон.',
  'Для нового файла проверьте повторное открытие, маски и переключение вариантов. При сборке в открытом документе проверьте видимый результат и живые слои.',
  'Что получить от Codex',
  'Путь к PSD или PSB, фактический размер, при необходимости превью и список оставшихся проблем. Для замечания приложите фрагмент при 100% и укажите ID региона.',
  'Как вернуть на правку один стык?',
  'Например, «Между 01 и 02 двоится линия поручня. Исправь маску в перекрытии, сохрани остальные зоны и покажи исправленный фрагмент при 100%».',
  'Перед приёмкой']
]
const localPrompt=upscaleGuide.localPrompt
const promptBox=(text,label='Сообщение для Codex')=>`<div class="promptBox"><div><span>${label}</span><button class="promptCopy" aria-live="polite">Копировать</button></div><p>${text.replace(/\[.*?\]/g,'<mark>$&</mark>')}</p></div>`
const photo='<img src="cover.png" width="1536" height="1024" alt="Фасад с деревянными ламелями, светлым балконом и деревом">'
const picture=(inside='')=>'<div class="picture">'+photo+inside+'</div>'
const percent=(x,y)=>'left:'+x/1536*100+'%;top:'+y/1024*100+'%'
const boardLink='<a class="primary boardLink" href="board.html" target="_blank" rel="noopener">Открыть пример доски ↗</a>'
const row=(a,b)=>'<div class="row"><span>'+a+'</span><span>'+b+'</span></div>'
const switcher=items=>'<div class="switch">'+items.map((s,i)=>'<button data-option="'+i+'">'+s+'</button>').join('')+'</div>'
function choose(selector,fn,initial=0){
  const buttons=[...document.querySelectorAll('#demo '+selector)]
  buttons.forEach((b,i)=>b.onclick=()=>{
    buttons.forEach(x=>x.setAttribute('aria-pressed',x===b))
    fn(i)
  })
  buttons[initial].click()
}
function checks(items,done){
  $('#demo').innerHTML=items.map(s=>'<label class="check"><input type="checkbox">'+s+'</label>').join('')+'<div class="sample" aria-live="polite"></div>'
  const update=()=>{
    const n=document.querySelectorAll('.check input:checked').length
    $('#demo .sample').textContent=n===items.length?done:'Проверено '+n+' из '+items.length
  }
  $('#demo').onchange=update
  update()
}
const draft={}
function form(local){
  const fields=local?['Участок и проблема','Исходник','Что сохранить','Место сборки']:['Исходник','Итоговый размер','Что сохранить','Формат Photoshop','Папка результата']
  const values=local?['слипшиеся листья у правого края балкона','[путь к файлу]','положение ветвей, контур балкона','новый PSD в [папка]']:['[путь к файлу]','3072 × 2048 px','шаг ламелей и линию балкона','PSD','[папка]']
  const box=$('#demo')
  box.innerHTML=picture()+fields.map((field,k)=>'<label>'+field+(k===3&&!local?'<select><option>PSD</option><option>PSB</option></select>':'<input>')+'</label>').join('')+promptBox('','Промпт по вашим данным')
  const inputs=[...box.querySelectorAll('input,select')]
  inputs.forEach((el,k)=>el.value=draft[local]?.[k]??values[k])
  box.oninput=()=>{
    draft[local]=inputs.map(el=>el.value)
    let k=0
    box.querySelector('.promptBox p').textContent=(local?localPrompt:upscaleGuide.startPrompt).replace(/\[.*?\]/g,key=>draft[local][k++].trim()||key)
  }
  box.oninput()
}
function examples(i){
  const box=$('#demo')
  if(i===0){form(false);return}
  if(i===1){
    const spots=[[302,195,'Ламели','Сравните шаг и ширину вертикальных планок.'],[743,276,'Перила','Проследите линию поручня на фоне остекления.'],[1250,225,'Крона','Проверьте ветви на фоне стекла и камня.']]
    box.innerHTML=picture(spots.map(([x,y,name],k)=>`<button style="${percent(x,y)}" aria-label="${name}">${number(k)}</button>`).join(''))+'<div class="detail" role="img"></div><p id="caption"></p><p class="hint">Нажмите метку. Внизу виден участок исходника в масштабе 1 пиксель изображения на 1 CSS-пиксель.</p>'
    choose('button',k=>{
      const [x,y,name,text]=spots[k]
      $('.detail').style.backgroundPosition='calc(50% + '+(768-x)+'px) calc(50% + '+(512-y)+'px)'
      $('.detail').setAttribute('aria-label',name)
      $('#caption').textContent=name+' · '+text
    })
  }
  if(i===2){
    const squares=Array.from({length:6},(_,k)=>[k%3*448,Math.floor(k/3)*384])
    box.innerHTML=picture(squares.map(([x,y],k)=>`<span class="square" style="${percent(x,y)};width:41.66667%;height:62.5%"></span><button class="index" style="${percent(x+320,y+320)}">${number(k)}</button>`).join(''))+'<p class="sample" id="coords"></p>'+row('Исходник','1536 × 1024 px')+row('Квадрат','640 × 640 px')+row('Нахлёст по горизонтали','192 px')+row('Нахлёст по вертикали','256 px')+boardLink
    choose('button',k=>{
      box.querySelectorAll('.square').forEach((el,n)=>el.classList.toggle('active',n===k))
      const [x,y]=squares[k]
      $('#coords').textContent='Квадрат '+number(k)+' · Левый верхний угол X '+x+', Y '+y+' px'
    })
  }
  if(i===3){
    box.innerHTML=picture()+'<p>Откройте доску и выберите метку «Проверить линию перил». Напишите, что сохранить, затем нажмите «Скачать правки».</p>'+boardLink+'<p class="hint">Файл demo-review-notes.json относится к этому примеру. Для своего кадра запросите у Codex отдельную доску.</p>'
  }
  if(i===4){
    box.innerHTML='<div class="pair"><label>Квадратов<input id="count" type="number" min="1" max="999" value="6"></label><label>Вариантов на квадрат<input id="variants" type="number" min="1" max="99" value="5"></label></div><label>Максимум вариантов за запуск<input id="limit" type="number" min="1" max="99" value="5"></label><div class="sample" id="volume" aria-live="polite"></div><p class="hint">Введите лимит выбранного инструмента. Все варианты каждого квадрата получают из одного исходного фрагмента. Фактическую цену Codex проверит перед запуском.</p>'
    box.oninput=()=>{
      const inputs=[...box.querySelectorAll('input')]
      const [count,variants,limit]=inputs.map(el=>el.valueAsNumber)
      $('#volume').textContent=inputs.every(el=>el.validity.valid&&Number.isInteger(el.valueAsNumber))?'Запусков — '+count*Math.ceil(variants/limit)+'\nИзображений — '+count*variants:'Введите целые положительные значения в пределах полей.'
    }
    box.oninput()
  }
  if(i===5){
    box.innerHTML=picture()+'<p>Цель — уточнить фактуру камня и сохранить линию перил. Сравните три описания и выберите подходящий результат.</p>'+switcher(['А · Ярче','Б · Точнее','В · Резче'])+'<div class="sample" aria-live="polite"></div>'
    choose('button',k=>box.querySelector('.sample').textContent=['На стекле появился новый яркий блик, тон отличается от соседнего квадрата. Проверьте другой вариант.','Фактура читается, перила непрерывны, цвет совпадает с соседними областями. Этот вариант подходит для сборки.','Камень стал резче, но поручень раздвоился и сместились стойки. Оставьте геометрию исходника.'][k])
  }
  if(i===6){
    const eye='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>'
    box.innerHTML='<div class="stack"><details open><summary>Регион 02 · Маска группы</summary>'+Array.from({length:5},(_,k)=>'<button><span></span>'+photo+'Вариант '+number(k)+'<small>Смарт-объект</small></button>').join('')+'</details><div>Исходник</div></div><p id="selection" class="sample"></p><p class="hint">Выберите строку. В схеме меняется видимость одного слоя. Все миниатюры используют один и тот же кадр.</p>'
    choose('button',k=>{
      box.querySelectorAll('.stack button span').forEach((icon,n)=>icon.innerHTML=n===k?eye:'<svg viewBox="0 0 24 24"></svg>')
      $('#selection').textContent='Виден вариант '+number(k)+' · Непрозрачность 100%. Остальные четыре слоя скрыты.'
    },1)
  }
  if(i===7)checks(['Размер холста, профиль и кадрирование совпадают с планом.','Отмеченные дефекты проверены при 100%.','На стыках нет ореолов, двоения и разрывов.','Число окон и этажей, линии рам и швы сохранены.','В каждой группе переключаются варианты и редактируется маска.','Повторно открыт новый файл или проверены слои в рабочем документе.'],'Сверка завершена. Отметьте оставшиеся замечания в чате проекта.')
}
function render(){
  const key=location.hash.slice(1)
  const special=['setup','local'].includes(key)
  const i=/^step[1-8]$/.test(key)?Number(key.slice(-1))-1:0
  const hash=special?key:'step'+(i+1)
  const label=special?(key==='setup'?'Запуск из GPT Hub':'Локальная правка'):upscaleGuide.steps[i]
  $('h1').textContent=label
  document.title=label+' · Региональный апскейл'
  $('#where').textContent=special?'Региональный апскейл · 1.0.4':'Полный цикл · Шаг '+number(i)+' из 08 · '+roles[i]
  document.querySelectorAll('header a').forEach(a=>{
    if(a.hash==='#'+hash)a.setAttribute('aria-current','page')
    else a.removeAttribute('aria-current')
  })
  const sketch=[[0,0,0],[1,1,68],[1,0,0],[1,1,37],[0,1,33],[1,1,68],[1,1,37],[1,1,100]][i]
  $('#sketch').classList.toggle('film',Boolean(sketch[0]))
  $('#sketch').style.backgroundPosition=(sketch[1]*100)+'% '+sketch[2]+'%'
  $('#demo').oninput=$('#demo').onchange=null
  if(key==='setup'){
    $('#guide').innerHTML='<div class="panel"><h2>Проверьте версию и подключения</h2><p>В GPT Hub откройте «Рабочее место» → «Проверить обновления». Найдите «Региональный апскейл». Эта инструкция составлена для студийной версии 1.0.4. Для начатого проекта проверьте закреплённую редакцию.</p><h3>Как запустить</h3><p>Выберите скилл, добавьте полноразмерный кадр и опишите задачу. Можно сразу отправить стартовый промпт из первого шага в чат Codex.</p></div><h3>Доска согласования</h3><p>Для планировщика и доски нужны Python и Pillow. Если удобнее, согласуйте план в чате по схеме и номерам регионов.</p>'
    $('#example').textContent='Перед началом'
    checks(['Выбран нужный проект и файл.','Photoshop MCP видит рабочий Photoshop.','Для генерации доступен региональный инструмент Figma Weave.','Указаны итоговый размер и место сборки.'],'Откройте первый шаг и заполните задание.')
  }else if(key==='local'){
    $('#guide').innerHTML='<div class="panel"><h2>Укажите конкретную зону</h2><p>Приложите исходник в полном размере и скриншот с обводкой. Назовите дефект и детали, которые должны остаться на месте. Для уже начатой сборки укажите группу и ID региона.</p>'+promptBox(localPrompt)+'</div><h3>Как проверить границы</h3><p>Внутри квадрата должны быть ориентиры для совмещения. В итоговой маске откройте только область правки. Сравните соседние участки с исходником.</p>'
    $('#example').textContent='Только листва'
    form(true)
  }else{
    const [title,action,hint,result,description,question,answer,demo]=pages[i]
    const [,,promptLabel,prompt]=upscaleGuide.overview[i]
    $('#guide').innerHTML=`<div class="panel"><h2>${title}</h2><p>${action}</p>${promptBox(prompt||upscaleGuide.startPrompt,promptLabel)}</div><p class="hint">${hint}</p><h3>${result}</h3><p class="explain">${description}</p><details><summary>${question}</summary><p>${answer}</p></details>`
    $('#example').textContent=demo
    examples(i)
  }
  $('.pager').innerHTML=(special?'<a target="_top" href="../upscale.html">← К инструкции</a>':'<a href="#'+(i?'step'+i:'setup')+'">← '+(i?nav[i-1]:'Запуск из GPT Hub')+'</a>')+'<a class="primary" href="#step'+(special||i===7?1:i+2)+'">'+(special?'Полный цикл →':i===7?'К началу ↑':'Далее · '+nav[i+1]+' →')+'</a>'
  window.scrollTo(0,0)
}
$('nav').innerHTML=nav.map((label,i)=>`<a href="#step${i+1}"><small>${number(i)}</small>${label}<small>${roles[i]}</small></a>`).join('')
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
