const $=selector=>document.querySelector(selector)
const num=i=>String(i+1).padStart(2,'0')
const esc=text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const labels=['Бриф','Концепция','Сториборд','Vibe Images','Vibe Shots','Плавность','Монтаж','Выдача']
const roles=['Вы · Запуск','С1 · Выбор','С2 · План','Codex','С3 · Запуск','При сбое','С4 · Просмотр','После С4']
const pages=[
 ['Запустите полный цикл',
  'В GPT Hub выберите «Выполнить полный цикл». Добавьте бриф, исходные виды и пожелания клиента. В чате можно отправить сообщение ниже. Достаточно одного способа запуска.',
  'Укажите площадку показа, обязательные зоны и то, что нельзя менять. Для тура дайте ссылку, точку и направление взгляда. Если уже есть музыка, приложите файл или ссылку.',
  'Где смотреть результат',
  'Codex пришлёт ссылку на Vibe-review.html. Открывайте её к каждому из четырёх просмотров. После обновления нажмите Ctrl + R. Выбор на странице остаётся черновиком, пока вы не отправите ответ в чат.',
  'Как продолжить начатый проект?',
  'Укажите рабочую папку и последнее решение. Попросите восстановить закреплённую версию, принятые кадры и статус запусков. Повторно отправлять задания на генерацию не нужно.',
  'Поля запуска'],
 ['Выберите историю и музыку',
  'Откройте С1. Сравните, что зритель увидит в начале и конце каждого варианта. Проверьте обязательные зоны, список пропущенных видов и объём новых кадров. Прослушайте треки до выбора.',
  'В ответе укажите версию, вариант и конкретный трек. Ответ можно скопировать со страницы, приложить как TXT или написать своими словами в чате проекта.',
  'Как сравнить объём',
  'При открытом выборе Codex предложит три истории. В компактной новых кадров меньше, чем готовых видов, в средней их поровну, в насыщенной новых больше. Если идея уже принята, развивайте её сразу.',
  'Музыки пока нет?',
  'Попросите пять прослушанных вариантов с прямыми ссылками и одной рекомендацией. Пока трек не выбран, можно обсудить виды и предварительный хронометраж. Для аниматика понадобится рабочий фрагмент с метками.',
  'С1 · Вечер у воды'],
 ['Посмотрите аниматик целиком',
  'Аниматик показывает статичные кадры в порядке монтажа под выбранный трек. Сначала посмотрите его без остановок. Затем откройте нужный ID и проверьте время, действие и направление камеры.',
  'Готовые рендеры можно поставить в сториборд напрямую. Недостающие черновики Codex подготовит в ImageGen. Для двух форматов проверьте обе композиции.',
  'Что согласовать на С2',
  'Назовите версию сториборда, границы музыки, порядок и движение шотов. Укажите способ монтажа, титры, размер финальных изображений и лимит запусков. Решение по видео будет на С3.',
  'Как изменить один кадр?',
  'Например, «В S02 покажи фактуру кресла крупнее. Сохрани свет, длительность и соседние кадры. Обнови аниматик до подготовки финалов».',
  'С2 · Аниматик на 9 секунд'],
 ['Сверьте финальные изображения',
  'Vibe Image — отдельная композиция на основе исходных видов. После С2 Codex подготовит согласованные финалы в Figma Weave, проверит их и обновит сториборд. Откройте каждый файл в полном размере.',
  'Для замечания назовите ID и версию. Обведите участок на исходном рендере. Перед следующим платным запуском сверьте остаток лимита.',
  'На что смотреть',
  'Проверьте геометрию, количество предметов и материалы. Сверьте кадр с замыслом, соседними планами и референсом стиля. Убедитесь, что выбранный ракурс действительно получился, а предметы остались на своих местах.',
  'Как передать кадр в видео?',
  'В карточке укажите принятый полноразмерный файл и его роль. Превью из сториборда служит для просмотра. Входы и движение согласуются вместе на С3.',
  'Проверка кадра S02'],
 ['Проверьте карточку до запуска',
  'Vibe Shot — клип с заданным движением. На С3 откройте стартовый кадр, прочитайте полный промпт и отдельно проверьте движение камеры и действие в кадре. Сверьте модель, режим, длительность, формат, звук, стоимость дубля и всей серии.',
  'Для первого клипа нужен явный ответ в чате. Можно разрешить один контрольный шот или перечислить разрешённую серию и её лимит. При неизвестной цене сначала запросите расчёт.',
  'Когда запускать серию',
  'Codex проверит контрольный клип целиком. При успешной проверке продолжит только в согласованных пределах. Если нужен повтор, укажите, что поменять и сколько дополнительных запусков допускается.',
  'Как разделить Draft и финал?',
  'Для Seedance укажите отдельно разрешённые черновики, финализацию и лимиты. Удачный Draft подтверждает черновой этап. Перед серией финалов нужен проверенный контрольный финал 1080p и разрешение на этот объём.',
  'С3 · Проверка запуска'],
 ['Откройте проблемное место',
  'До монтажа Codex проверит каждый клип и даст ссылку на его файл. При сбое откройте конкретную версию по таймкоду. Сравните исходный участок с соседними кадрами.',
  'Когда движение плавное, монтаж продолжается без дополнительного согласования. При сбое выберите действие в чате. Для пробы исправления или интерполяции нужен отдельный явный выбор.',
  'Как дать точную правку',
  'Назовите ID, версию файла, границы фрагмента и один способ исправления. Попросите показать исходник и пробу рядом. После изменения скорости, реверса или экспорта проверьте этот участок снова.',
  'Если нужен повтор генерации?',
  'Соберите замечания по шотам в один список. Уточните модель, число повторов и дополнительную стоимость до запуска.',
  'Диагностика · S02'],
 ['Просмотрите мастер со звуком',
  'На С4 откройте каждую заказанную версию от первого кадра до конца. Проверьте ритм склеек, завершение музыки, цвет, логотип и титры. На вертикальной версии отдельно посмотрите, что осталось у краёв кадра.',
  'Для правки укажите формат, версию и таймкод от начала мастера. Для замечания по исходному шоту добавьте его ID. Отправьте собранный список одним сообщением.',
  'Что проверить повторно',
  'После замены одного шота посмотрите обе соседние склейки и совпадение с музыкальными акцентами. При смене длины проверьте обновлённые таймкоды и финальную заставку.',
  'Что делать, если всё подходит?',
  'Назовите принятые версии и форматы в чате. На следующем шаге есть шаблон ответа для сборки выдачи.',
  'С4 · Замечание по мастеру'],
 ['Примите и проверьте комплект',
  'Подтвердите выбранные мастера в чате. Откройте единую ссылку на выдачу, сверьте состав и проверьте, что загружаются именно принятые версии.',
  'Vibe-review.html содержит внутренние решения и комментарии. Для клиента подготовьте отдельный комплект без рабочих дублей и черновиков.',
  'Что передать',
  'Ролики в заказанных форматах, выбранные Vibe Shots, финальные Vibe Images, актуальный сториборд и документ лицензии на музыку. Монтажный проект и графику добавляйте по договорённости.',
  'В каком формате отдавать сториборд?',
  'Откройте автономный HTML и проверьте встроенные кадры. Если запрошен клиентский PDF, проверьте утверждённые страницы. Аудиофайл включайте только по договорённости и при наличии прав на передачу.',
  'Проверка папки delivery']
]
const single=[
 ['Брейншторм по концепции','Разбери [бриф и виды]. Предложи три концепции для [аудитория и длительность]. Покажи ключевые шоты, количество готовых и новых кадров и рекомендацию.'],
 ['Подготовить сториборд','По [концепция, виды и трек] собери визуальный сториборд и аниматик на [длительность]. Укажи ID, время, действие и камеру. Без видеогенерации.'],
 ['Подготовить музыку','Из [трек] подготовь фрагмент на [секунды]. Проверь стыки и завершение на слух. Верни аудиофайл, границы и монтажные метки.'],
 ['Написать промпт для изображения или видео','Для [модель] напиши промпт для [задача]. Укажи роль каждого файла [входы] и отдельные настройки. Генерацию не запускай.'],
 ['Создать Vibe Images','Подготовь Vibe Image для [ID] по [рендер и бриф], формат [формат]. Сохрани [детали]. Покажи план и стоимость до платного запуска.'],
 ['Создать Vibe Shots','Для [ID и файл] подготовь карточку Vibe Shot. Камера — [движение], действие — [действие]. Покажи параметры, полный промпт и стоимость. Дождись разрешения на видео.'],
 ['Смонтировать ролик','Смонтируй [принятые клипы] под [музыка]. Длина — [секунды], формат — [формат]. Проверь плавность без коррекции. Покажи мастер со звуком и отчёт.']
]
const shots=[
 ['S01','Камень и свет','matter','Крупный план. Камера медленно скользит вдоль прожилок.'],
 ['S02','Кресло у окна','chair','Плавное приближение к креслу. Мебель неподвижна.'],
 ['S03','Дом у воды','night','Общий план. Камера неподвижна, по воде расходится рябь.']
]
const pic=(i,cls='hero')=>`<img class="${cls}" src="../${shots[i][2]}.png" alt="${shots[i][1]}">`
const promptBox=(text,label='Текст сообщения')=>`<div class="promptBox"><div><span>${label}</span><button class="promptCopy" aria-live="polite">Копировать</button></div><p>${esc(text).replace(/\[.*?\]/g,'<mark>$&</mark>')}</p></div>`
const strip=()=>'<div class="strip">'+shots.map(([id,title],i)=>`<button data-shot="${i}">${pic(i,'thumb')}${id} · ${title}</button>`).join('')+'</div>'
const field=(label,value)=>`<label>${label}<input value="${value}"></label>`
const row=(a,b)=>`<div class="row"><span>${a}</span><span>${b}</span></div>`
const switches=items=>'<div class="switch">'+items.map((s,i)=>`<button data-option="${i}">${s}</button>`).join('')+'</div>'
function options(fn){
  const buttons=[...document.querySelectorAll('[data-option]')]
  buttons.forEach((b,i)=>b.onclick=()=>{
    buttons.forEach(x=>x.setAttribute('aria-pressed',x===b))
    fn(i)
  })
  buttons[0].click()
}
function checklist(items,finish){
  $('#demo').insertAdjacentHTML('beforeend',items.map(text=>`<label class="check"><input type="checkbox">${text}</label>`).join('')+'<div class="sample" aria-live="polite"></div>')
  const update=()=>{
    const n=document.querySelectorAll('.check input:checked').length
    $('#demo .sample').textContent=n===items.length?finish:'Проверено '+n+' из '+items.length
  }
  document.querySelectorAll('.check input').forEach(input=>input.onchange=update)
  update()
}

// Локальный фрагмент. Аудио создаётся только по нажатию на воспроизведение.
let disposePlayer=()=>{}
function animatic(){
  $('#demo').innerHTML='<div id="still"></div><div class="player"><button class="primary" id="play">▶ Смотреть</button><input id="seek" aria-label="Время аниматика" type="range" min="0" max="9" value="0" step=".01"><span id="time"></span></div>'+strip()+'<p id="camera"></p><p class="hint">Три статичных кадра и короткая мелодия. Выберите кадр или включите звук кнопкой воспроизведения.</p>'
  let audio,pattern,from=0,position=0,frame=-1,raf
  const play=$('#play'),seek=$('#seek')
  function show(t){
    position=Math.min(t,9)
    seek.value=position
    $('#time').textContent='0:0'+Math.floor(position)+' / 0:09'
    const i=Math.min(2,Math.floor(position/3))
    if(frame===i)return
    frame=i
    $('#still').innerHTML=pic(i)
    $('#camera').textContent=shots[i][0]+' · '+shots[i][3]
    document.querySelectorAll('[data-shot]').forEach((el,k)=>el.setAttribute('aria-pressed',k===i))
  }
  function stop(){
    cancelAnimationFrame(raf)
    if(pattern){pattern.disconnect();pattern=null}
    play.textContent=position>=9?'↻ Сначала':'▶ Смотреть'
  }
  function tick(){
    show(audio.currentTime-from)
    if(position>=9)stop()
    else raf=requestAnimationFrame(tick)
  }
  play.onclick=async()=>{
    if(pattern){stop();return}
    if(position>=9)show(0)
    audio??=new AudioContext()
    await audio.resume()
    if(!play.isConnected)return
    pattern=audio.createGain()
    pattern.gain.value=.18
    pattern.connect(audio.destination)
    from=audio.currentTime-position
    const notes=[50,57,62,66,69,66,43,50,59,62,69,66,38,57,62,64,62,50]
    notes.forEach((key,i)=>{
      const t=i*.5
      if(t+.45<position)return
      const start=Math.max(audio.currentTime,from+t),end=Math.min(from+9,start+(i%6===0?2.45:1.04))
      const osc=audio.createOscillator(),gain=audio.createGain()
      osc.frequency.value=440*2**((key-69)/12)
      gain.gain.setValueAtTime(0,start)
      gain.gain.linearRampToValueAtTime(i%6===0?.85:.44,Math.min(end,start+.03))
      gain.gain.exponentialRampToValueAtTime(.0001,end)
      osc.connect(gain).connect(pattern)
      osc.start(start);osc.stop(end)
    })
    play.textContent='Ⅱ Пауза'
    tick()
  }
  seek.oninput=()=>{show(+seek.value);stop()}
  document.querySelectorAll('[data-shot]').forEach((el,i)=>el.onclick=()=>{show(i*3);stop()})
  const pause=e=>{if(e.source===parent&&e.data==='vibe:pause')stop()}
  addEventListener('message',pause)
  disposePlayer=()=>{stop();removeEventListener('message',pause);audio?.close();disposePlayer=()=>{}}
  show(0)
}
function example(i){
  const box=$('#demo')
  if(i===0){
    box.innerHTML=field('Проект','Дом у воды')+'<div class="pair">'+field('Длительность, с','9')+'<label>Формат кадра<select><option>16:9</option><option>9:16</option><option>1:1</option></select></label></div>'+field('Материалы проекта','[путь к брифу и рендерам]')+field('Музыка','Спокойная, без вокала')+field('Обязательные зоны','Гостиная и терраса')+promptBox('','Промпт по вашим данным')
    const update=()=>{
      const values=Array.from(box.querySelectorAll('input,select'),el=>el.value.trim())
      const order=[0,3,1,2,4,5]
      box.querySelector('.promptBox p').textContent=vibeGuide.startPrompt.replace(/\[.*?\]/g,key=>values[order.shift()]||key)
    }
    box.oninput=update;update()
  }else if(i===1){
    box.innerHTML=pic(2)+switches(['Компактная','Средняя','Насыщенная'])+'<div id="story"></div><p class="hint">В примере считаем разные исходные виды и новые изображения. Один вид может дать несколько шотов.</p>'
    options(k=>{
      const stories=['Свет в доме. Отражение в воде, фасад и тёплое окно.','Возвращение. От террасы к креслу у окна, затем общий план через воду.','Вечер дома. Свет на камне, ткань кресла, отражение и общий вид виллы.']
      $('#story').innerHTML='<p>'+stories[k]+'</p>'+row('Готовые виды','2')+row('Новые Vibe Images',String(k+1))
    })
  }else if(i===2)animatic()
  else if(i===3){
    box.innerHTML=pic(1)+'<p class="hint">В примере кресло должно остаться у стены, а столик справа. Нужен крупный план фактуры в тёплом свете.</p>'
    checklist(['Положение кресла и столика сохранено.','Свет и фактура поддерживают замысел.','Крупность отличается от общего плана, края предметов читаются.'],'Кадр можно показать в составе серии на С3.')
  }else if(i===4){
    box.innerHTML=pic(2)+row('S03 · Вход','Дом у воды · финал v2')+row('Камера','Статичная, без зума')+row('Действие','Рябь на воде')+row('Длина','3 с в монтаже')+'<details><summary>Посмотреть пример промпта</summary><p>Locked camera. Small ripples travel across the pool, gently breaking the warm reflections. Keep the building, furniture, trees and window lighting still throughout the shot.</p></details><p>В примере стоимость и режим ещё не указаны. Что отправить в чат?</p>'+switches(['Разрешить серию','Запросить расчёт'])+'<div class="sample" aria-live="polite"></div>'
    options(k=>box.querySelector('.sample').textContent=k?'Верно. Запросите сервис, модель, режим, разрешение, формат, длительность генерации, звук, количество дублей и цену. До ответа запуск закрыт.':'Для запуска не хватает данных. Даже пробный клип требует отдельного решения по конкретной карточке.')
  }else if(i===5){
    box.innerHTML='<small>S02 · v2 · условный фрагмент</small>'+row('Таймкод шота','00:01.20')+row('Наблюдение','Камера замирает на два кадра')+'<p>Выберите, какой ответ подготовить для чата.</p>'+switches(['Отчёт','Проба','Без изменений'])+'<div class="sample"></div>'
    options(k=>box.querySelector('.sample').textContent=['Покажи проблемный участок S02 v2 и причину остановки на 00:01.20. Оставь исходник без изменений.','Разрешаю одну локальную пробу на копии S02 v2 в диапазоне 00:01.00–00:01.50 по предложенному способу. Покажи сравнение. В мастер пока не подставляй.','Оставь S02 v2 без коррекции. Для монтажа возьми согласованный диапазон до остановки и проверь стык.'][k])
  }else if(i===6){
    box.innerHTML=strip()+'<p class="hint">Нажмите на кадр и опишите правку. Время указано от начала мастера.</p>'+field('Таймкод','00:03.00')+'<label>Что изменить<textarea rows="2">Сделай склейку на следующую музыкальную долю.</textarea></label>'+promptBox('','Пример ответа')
    let shot=1
    const update=()=>{
      box.querySelector('.promptBox p').textContent='Мастер v2 · 16:9 · '+shots[shot][0]+' · '+box.querySelector('input').value+'. '+box.querySelector('textarea').value+' Проверь обе соседние склейки и пришли новую версию со звуком.'
      box.querySelectorAll('[data-shot]').forEach((el,k)=>el.setAttribute('aria-pressed',k===shot))
    }
    box.querySelectorAll('[data-shot]').forEach((el,k)=>el.onclick=()=>{shot=k;box.querySelector('input').value='00:0'+3*k+'.00';update()})
    box.oninput=update;update()
  }else{
    box.innerHTML='<p class="hint">Отметьте файлы, которые открылись из комплекта.</p>'
    checklist(['animation/ · мастера по форматам','shorts/ · выбранные клипы','images/ · финальные кадры','storyboard/ · актуальная версия','music/license/ · документ лицензии','Ссылка доступна получателю.'],'Комплект сверен. Отправка клиенту выполняется отдельно.')
    box.insertAdjacentHTML('beforeend','<details><summary>Пример имени файла</summary><p>0001 Дом у воды_Web animation 16x9.mp4</p></details>')
  }
}
function special(tasks){
  if(tasks){
    $('#guide').innerHTML='<div class="panel"><h2>Выберите один результат</h2><p>В поле «Что сделать» выберите нужную задачу. Передайте относящиеся к ней материалы. Можно начать с любого готового этапа.</p><label>Что сделать<select id="task">'+single.map(([title])=>'<option>'+title+'</option>').join('')+'</select></label><div id="taskPrompt"></div></div>'
    const update=()=>$('#taskPrompt').innerHTML=promptBox('$theview-vibe-animation-astra-63 '+single[$('#task').selectedIndex][1])
    $('#task').onchange=update;update()
    $('#demoTitle').textContent='Что приложить'
    $('#demo').innerHTML=row('Идея','Бриф, аудитория, виды')+row('Сториборд','История, рендеры и трек')+row('Музыка','Файл или пожелания, длина')+row('Промпт','Модель и входные файлы')+row('Vibe Images','Рендер, ТЗ и референс')+row('Vibe Shots','Полноразмерный кадр и действие')+row('Монтаж','Принятые клипы, музыка, графика')
  }else{
    $('#guide').innerHTML='<div class="panel"><h2>Откройте проект в Codex</h2><p>В GPT Hub найдите TheView_Vibe_Animation_Astra_6.3. Сверьте номер версии. В каталоге GPT Hub доступна версия 3.3.1. В выпуске 3.3.2 для имён файлов и папки выдачи используется Vibe с заглавной буквы. При продолжении проверьте, какая редакция закреплена за проектом.</p><h3>Заполните форму</h3><p>Выберите «Что сделать», добавьте пожелания в «Задачу». Перетащите бриф, кадры, видео и музыку или укажите пути. Заполните длительность, формат и пожелания по треку. Передайте задание в чат проекта.</p></div><h3>Вернулись в проект?</h3>'+promptBox('Продолжи Vibe Animation в [папка]. Восстанови закреплённую версию, последние решения, статус запусков и ссылку на Vibe-review.html. Не дублируй выполненные задания.')
    $('#demoTitle').textContent='Перед полным циклом'
    $('#demo').innerHTML='<p>В разделе обновлений GPT Hub сравните установленную и доступную версии. Перенос начатого проекта на новую редакцию согласуйте отдельно.</p>'
    checklist(['Выбран нужный проект и редакция скилла.','Python 3.9+ доступен для презентации и проверки выдачи.','Figma Weave подключён для финальных изображений.','Проверен доступ к выбранному видеосервису. Higgsfield нужен только для соответствующих моделей.'],'Теперь выберите сценарий в GPT Hub.')
  }
}
$('nav').innerHTML=labels.map((text,i)=>`<a href="#step${i+1}"><small>${num(i)}</small>${text}<small>${roles[i]}</small></a>`).join('')
function render(){
  disposePlayer()
  $('#demo').oninput=null
  const hash=location.hash.slice(1)
  const isTask=hash==='tasks',specialPage=isTask||hash==='launch'
  const i=/^step[1-8]$/.test(hash)?Number(hash.slice(4))-1:0
  const current=specialPage?hash:'step'+(i+1)
  document.querySelectorAll('header a').forEach(el=>{
    if(el.hash==='#'+current)el.setAttribute('aria-current','page')
    else el.removeAttribute('aria-current')
  })
  $('#where').textContent=specialPage?'Vibe Animation · 3.3.1':'Полный цикл · Шаг '+num(i)+' из 08 · '+roles[i]
  $('h1').textContent=specialPage?(isTask?'Отдельная задача':'Запуск из GPT Hub'):vibeGuide.steps[i]
  $('#sketch').style.backgroundPosition=(i%2*100)+'% '+[4,37,68,100][Math.floor(i/2)]+'%'
  if(specialPage)special(isTask)
  else{
    const [title,action,hint,result,description,question,answer,demo]=pages[i]
    const [,,label,prompt]=vibeGuide.overview[i]
    $('#guide').innerHTML=`<div class="panel"><h2>${title}</h2><p>${action}</p>${promptBox(prompt||vibeGuide.startPrompt,label)}</div>
      <p class="hint">${hint}</p><h3>${result}</h3><p class="explain">${description}</p><details><summary>${question}</summary><p>${answer}</p></details>
      <details><summary>Как передать решение из Vibe-review.html?</summary><p>Сверьте проект, версию и выбор. Скопируйте ответ в чат или приложите TXT. Можно написать своими словами. Кнопка копирования сама ничего не отправляет. После ответа обновите страницу проекта.</p></details>`
    $('#demoTitle').textContent=demo
    example(i)
  }
  const prev=i&&!specialPage?'#step'+i:'#launch'
  const next=specialPage?0:i+1
  $('.pager').innerHTML=(specialPage?'<a href="../vibe.html" target="_top">← К инструкции</a>':'<a href="'+prev+'">← '+(i?labels[i-1]:'Запуск из GPT Hub')+'</a>')+(next===8?'<a class="primary" href="#step1">К началу ↑</a>':'<a class="primary" href="#step'+(next+1)+'">'+(specialPage?'Полный цикл':'Далее · '+labels[next])+' →</a>')
  window.scrollTo(0,0)
}
document.addEventListener('click',async event=>{
  const button=event.target.closest('.promptCopy')
  if(!button)return
  const p=button.closest('.promptBox').querySelector('p')
  try{
    await navigator.clipboard.writeText(p.textContent)
    button.textContent='Скопировано'
  }catch{
    getSelection().selectAllChildren(p)
    if(document.execCommand('copy')){
      getSelection().removeAllRanges()
      button.textContent='Скопировано'
    }else button.textContent='Нажмите Ctrl + C'
  }
  setTimeout(()=>button.textContent='Копировать',1800)
})
$('#read').onclick=()=>{
  const reading=document.body.classList.toggle('reading')
  $('#read').textContent=reading?'Показать навигацию':'Режим чтения'
  $('#read').setAttribute('aria-pressed',String(reading))
}
addEventListener('hashchange',render)
addEventListener('pagehide',()=>disposePlayer())
render()
