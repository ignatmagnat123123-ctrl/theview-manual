'use strict';
const $=s=>document.querySelector(s);
const names=['Анализ ТЗ','Подбор отделки','Материалы и границы','Создание материалов','Назначение и UV','Проверка в сцене','Сдача'];
const shortNames=['Анализ ТЗ','Подбор','Согласование','Создание материалов','Назначение и UV','Проверка','Сдача'];
const roles=[
['user','Вы · Запуск','Передайте ТЗ, сцену и укажите зону.'],
['auto','Codex сам','Проверяет источники и сравнивает варианты.'],
['user','Вы · Форма 01','Подтвердите материал и границы каждого участка.'],
['auto','Codex сам','Собирает материалы и подключает карты.'],
['auto','Codex сам','Настраивает раскладку и масштаб.'],
['ask','Вы · Правки','Проверьте результат и укажите изменения.'],
['user','Вы · Приёмка','Проверьте файлы и подтвердите приёмку.']];
const roleIcons={
  user:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2Z',
  ask:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M9 9a3 3 0 1 1 5 2.2Q12 12 12 14 M12 17v.1',
  auto:'M12 3v3 M4 9Q4 6 7 6h10q3 0 3 3v8q0 3-3 3H7q-3 0-3-3Z M9 12v2 M15 12v2 M2 11v4 M22 11v4'
};
function badge(kind,label){
  return `<span class="role ${kind}"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="${roleIcons[kind]}"/></svg><small>${label}</small></span>`;
}
$('#roleKey').innerHTML=badge('user','Ваше действие')+badge('ask','По запросу')+badge('auto','Codex сам');
$('#flow').innerHTML=shortNames.map((name,i)=>{
  const [kind,label,hint]=roles[i];
  return `<a href="#step${i+1}" aria-label="0${i+1}. ${names[i]}. ${label}. ${hint}" title="${hint}"><span>0${i+1}</span><b>${name}</b>${badge(kind,label)}</a>`;
}).join('');
const mobileSteps=$('#mobileSteps');
names.forEach((name,i)=>mobileSteps.add(new Option('0'+(i+1)+' · '+name,'step'+(i+1))));
mobileSteps.options[0].disabled=true;
mobileSteps.onchange=()=>location.hash=mobileSteps.value;


const startText='Зона — лобби. Прикладываю ТЗ, план, референсы и картинки с направлениями ракурсов. Сцена — [путь к файлу .max]. Подбери отделку пола и нижней панели стены. Покажи материалы и границы в форме 01. После согласования текстурируй эти участки, настрой UV и проверь результат. Остальные поверхности оставь без изменений.';
const request=(text,title='Текст сообщения',skill=false)=>`<div class="request"><div class="row"><h3>${title}</h3><button class="copy">Копировать</button></div><p class="prompt">${skill?'<b>$theview-materials-astra-63</b> ':''}${text}</p><div class="feedback" role="status"></div></div>`;
const action=(title,body)=>`<div class="yourAction"><h3>${title}</h3>${body}</div>`;
const detail=(title,body)=>`<details><summary>${title}</summary>${body}</details>`;
const shot=(src,alt)=>`<button class="shot" aria-label="Увеличить — ${alt}"><img src="${src}" alt="${alt}"></button>`;
const formLink='<a class="go" href="form01.html?zone=Лобби" target="_blank" rel="noopener">Открыть пример формы 01 ↗</a>';
const sampleNote=detail('Нужен образец до назначения?',`<p>Попросите об этом заранее. Согласуйте свет и укажите, нужен ли отчёт 02. Если просите дождаться решения, Codex остановится на образце.</p>${request('До назначения покажи плитку на отдельном образце под Test HDRI. Подготовь форму 02 и дождись моего решения.','Что добавить к заданию')}`);
const helper=detail('Как продолжить после перерыва?',request('Продолжай работу по лобби с последнего сохранённого шага. Проверь решения по участкам и не меняй согласованные материалы.','В том же проекте'));
const screen01=detail('Снимки рабочей формы 01',`<p class="hint">Пример из скилла. Нажмите на снимок для увеличения.</p>${shot('01-materials.jpg','Ведомость отделки')}${shot('01-areas.jpg','План пола и границы')}${shot('01-wall.jpg','Развёртка стены у входа')}`);
const pages=[
['step1',names[0],
action('Отправьте задание в Codex',`<p class="action">Приложите ТЗ, план, референсы и картинки с направлениями ракурсов («углы»). Укажите путь к рабочей копии сцены 3ds Max и назовите зону.</p>${request(startText,'Текст сообщения',true)}`)+
`<div class="startNotes"><p><b>Сцены пока нет?</b> Напишите «Сцену пришлю позже». Для проверки границ понадобятся виды из сцены.</p><p>Если отправили задание <a href="#launch">через GPT Hub</a>, повторять его в чате не нужно.</p></div>
<h3>Что вы получите</h3><p>Ведомость участков и панель Materials. На вкладке «Прогресс» видно, что уже сделано и где нужен ваш ответ.</p>`+helper+sampleNote,
'panel','Codex сверит версию ТЗ с моделью, найдёт поверхности и соберёт вопросы по спорным местам. В лобби у одной плитки два участка — основное поле пола и вход. У нижней панели стены свой материал.'],
['step2',names[1],
`<p class="action">Codex сверяет каждую позицию с данными производителя. Проверяет артикул, цвет, размер и способ укладки. Если точного совпадения нет, показывает отличия аналога.</p>
<h3>Что увидите в подборе</h3><p>Образец, источник и рекомендацию для каждого материала. В лобби из примера это плитка 300 × 600 мм и шалфейная краска.</p>`+
detail('Если важен конкретный производитель',request('Для T1 нужен именно артикул из ТЗ. Если его нет, покажи аналоги отдельно и перечисли отличия.','Уточнение в чат'))+
detail('Если данных недостаточно','<p>Пришлите карточку товара или фото этикетки. Уточните размер и направление рисунка. По другим позициям работа может идти дальше.</p>'),
'pick','Codex отделяет исходное требование от предложенного решения. Сравнение материалов не разрешает назначение в сцене. Перед текстурированием решение фиксируется в форме 01.'],
['step3',names[2],
action('В панели Materials откройте «01 Подбор»',`<p>В «Материалах» проверьте образец. Затем откройте «Планы и развёртки» и сравните чертёж с видом из сцены. Если материал подходит, нажмите «Согласовать образец». Затем проверьте каждую метку и нажмите «Согласовать границы». В примере плитка T1 лежит и в основном зале, и у входа.</p>`)+
'<!--afterBoard-->'+detail('Как оставить замечание к границе?',`<p>Откройте «Изменить решение или добавить комментарий», выберите «Вернуть на правку» и сохраните решение. Затем напишите в чат.</p>${request('У входа плитка должна заканчиваться по линии двери. Поправь только границу участка 2. Выбор плитки T1 сохрани.','Пример правки')}`)+
request('Решения в форме 01 сохранены. Продолжай по согласованным участкам. По остальным учти мои комментарии.','После сохранения'),
'approve','Codex назначит материал только там, где вы подтвердили и образец, и границы. Черновик не считается согласием. На каждом участке нужны оба решения. Форма хранит замечания, а пересмотр запускается в чате. Если меняется только граница, можно сохранить выбор материала.',screen01],
['step4',names[3],
`<p class="action">После согласования Codex сам собирает материалы для выбранных участков. Дополнительная команда не нужна.</p><ol><li>Проверяет, что уже назначено в сцене. Если подходящей основы нет, ищет её в студийной библиотеке, Corona Library и Chaos Cosmos.</li><li>Настраивает копию материала. Подключает карты цвета, шероховатости и рельефа, если они нужны.</li><li>Сверяет результат с образцом из формы 01. Если готовой основы нет, собирает материал по эталону.</li></ol>`+
detail('Что можно изменить по ходу работы?',action('Укажите зону и желаемый результат',`<div class="chips asks"><button>Заменить</button><button>Найти</button><button>Создать</button><button>Блеск</button></div>${request('Для T1 замени цветовую карту на приложенную. Сохрани размер плитки и швы.','Что написать в чат')}`))+
`<p class="hint">Отдельное согласование понадобится для передачи файлов внешнему сервису и для каждого платного запуска.</p>`+sampleNote,
'maps','Для растровых карт требуется минимум 2048 пикселей по короткой стороне. Codex проверяет масштаб, швы и повторы. Подходящие связи сохраняет, новые карты хранит локально.'],
['step5',names[4],
`<p class="action">Сначала Codex назначает плитку T1 на пол в лобби и у входа, а краску P1 — на нижнюю панель стены. Проверяет, что дверь и соседние участки не изменились.</p><h3>Что такое UV?</h3><p>Это координаты, по которым текстура ложится на модель. Codex проверяет масштаб и направление рисунка, следит, чтобы он не растягивался. Если существующая развёртка подходит, сохраняет её.</p><p>На примере справа можно повернуть рисунок камня, сохранив положение плитки.</p>`+
request('На основном поле пола T1 поверни текстуру камня на 90°. Раскладку плитки сохрани. Участок у входа не меняй.','Если нужно повернуть текстуру')+
detail('Когда снова нужна форма 01?','<p>При смене материала или границ согласуйте затронутую позицию заново. Для исправления UV по уже утверждённому решению не нужно выбирать материал повторно.</p>'),
'uv','Для плитки, паркета, кирпича и других наборных покрытий Codex сначала проверит FloorGenerator. Если раскладка поддерживается, оставит редактируемый модификатор. Если мешает техническое ограничение, объяснит его. Пригодные UV сохраняются. Для новой обычной развёртки используется UV1.'],
['step6',names[5],
`<p class="action">Codex делает контрольный рендер в Corona с проектным светом. Проверяет первый кадр, исправляет замеченные ошибки и затем рендерит остальные согласованные ракурсы.</p>`+
action('Сравните общий вид и детали',`<p>У входа проверьте линию стыка. На стене посмотрите, до какой высоты доходит краска и осталась ли дверь без изменений.</p>${request('P1, стена у входа. Убери краску с дверного наличника. Высоту панели и цвет сохрани. Покажи этот же ракурс после правки.','Пример замечания')}`)+
detail('Какие материалы приложить к правке?','<p>Отправьте скриншот с отметкой, ID участка и описание ожидаемого результата. Назовите соседние поверхности, которые нужно сохранить.</p>'),
'check','Перед тиражированием Codex сравнит первый экземпляр с образцом. После адресной правки повторит затронутые проверки и убедится, что не изменил соседний материал или общий экземпляр.'],
['step7',names[6],
`<p class="action">Codex сохранит новую версию сцены, откроет её заново и проверит карты, назначения и UV. В чате вы получите пути к файлам, результаты проверок и оставшиеся вопросы по участкам.</p>`+
action('Откройте переданную версию',`<p>Сверьте отделку с формой 01. Проверьте, что текстуры загрузились и соседние поверхности не изменились.</p>${request('Сцену проверила. Отделку пола T1 и панели P1 в лобби принимаю.','После проверки')}`)+
detail('Когда появится форма 03?',`<p>При сдаче в Pre-draft 1 доска результата обязательна. При самостоятельном запуске запросите её отдельно.</p>${request('Подготовь форму 03 по лобби. Покажи общий вид, привязки T1 и P1, согласованные образцы и крупные планы.','Запросить доску результата')}`)+helper,
'delivery','«Выполнено» означает, что операция сделана. «Проверено» означает, что результат проверили. Приёмка сотрудником фиксируется отдельно. Если результат не проверен, Codex должен назвать ограничение.']
];


pages.push(['setup','Установка и обновление',
`<p class="action">GPT Hub 0.3.55 или новее · <a href="https://github.com/ignatmagnat123123-ctrl/studio-instructions/releases/tag/theview-materials-astra-63-v1.9.13">Astra 1.9.13</a></p>`+
action('Откройте «Рабочее место»',`<ol><li>Проверьте доступ к GitHub.</li><li>Нажмите «Проверить обновления» и найдите <b>TheView_Materials_Astra_6.3</b>.</li><li>Нажмите «Установить» или «Обновить», затем «Проверить рабочее место».</li></ol>`)+
`<p>Проверьте закреплённую версию проекта. В новом чате используйте <b>$theview-materials-astra-63</b>.</p><a class="go" href="#launch">К запуску из GPT Hub →</a>`+
detail('Что потребуется для работы?',`<p>Для локальных форм нужны Node.js 22 или новее и Python 3 для панели. Для сцены — открытая копия в 3ds Max, Max Ultra MCP и Corona. Для наборных покрытий проверьте FloorGenerator.</p>${request('Назови версию и путь скилла. Проверь готовность панели, форм и подключений для текстурирования. Не меняй сцену и ничего не отправляй.','Проверочный запрос',true)}`),
'setup','Если скилл не появился, проверьте доступ к студийному репозиторию и выбранную версию. Сохраните локальные изменения перед обновлением.'],
['launch','Запуск из GPT Hub',
`<p class="action">Откройте «Скиллы» → «Общие скиллы студии» → <b>TheView_Materials_Astra_6.3</b>. В карточке появится название Materials · Astra 6.3.</p>`+
action('Выберите задачу и проект',`<p>Для полного процесса выберите <b>Texture the scene and set up UV mapping</b>. В поле «Зоны или поверхности» укажите зону, например «Лобби». Добавьте ТЗ, план, референсы, картинки с направлениями ракурсов и путь к копии сцены.</p>${request(startText,'Вставьте в «Заметки»')}`)+
`<p>Нажмите «Начать работу». Проверьте проект и вложения в черновике Codex, затем отправьте его.</p><p><a href="#step1">Открыть панель в примере →</a></p>`,
'launch','Если чат не открылся, откройте черновик вручную или скопируйте задание из GPT Hub. После отправки повторно писать стартовое сообщение не нужно.']);
const shell=(title,body,play=false)=>`<div class="demoTitle"><h3>${title}</h3>${play?'<button class="play">▶ Показать как</button>':''}</div>${body}`;
const buttons=(labels,cls='chips',idx=0)=>`<div class="${cls}">${labels.map((v,i)=>`<button aria-pressed="${idx===i}">${v}</button>`).join('')}</div>`;
const panelSteps=['Анализ ТЗ','Подбор отделки','Материалы и границы · 01','Материалы и карты','Назначение и UV','Проверка в сцене','Сдача'];
const panelHTML=shell('Панель Materials · Пример',`<div class="panelDemo"><div class="panelBox">
<div class="panelBrand">THE VIEW　/　MATERIALS</div>
${buttons(['Прогресс','<small>01</small> Подбор','<small>02</small> Образцы','<small>03</small> Результат'],'panelTabs')}
<div class="panelBody"><div class="panelProgress"><div class="row"><strong></strong><span></span></div><progress aria-label="Завершённые этапы"></progress><div class="panelNext" role="status"></div><div class="panelList"></div><button class="openForm"></button></div><div class="panelReport" hidden></div></div></div>
<label class="panelSelect">Момент в примере<select><option>Начало работы</option><option selected>Согласование</option><option>Заказан образец</option><option>Запрошена доска 03</option></select></label>
<p class="hint">02 — по запросу. 03 — по запросу или при сдаче в Pre-draft 1.</p></div>`,true);
const plans=[
 ['demo-layout.svg','План пола','T1','Матовая плитка 300 × 600 мм',[[42,42,'Основное поле'],[73,74,'У входа']]],
 ['demo-wall-layout.svg','Развёртка A','P1','Шалфейная краска',[[36,67,'Нижняя панель стены']]]
];
const plansSwitch=buttons(['T1 · Пол','P1 · Стена'],'chips surface');
const views={
 panel:panelHTML,
 pick:shell('Сравните варианты',plansSwitch+'<div class="choicesBox"></div><p class="hint">Образцы для сравнения. Выбор здесь не меняет сцену.</p>',true),
 approve:shell('Форма 01 · Лобби',`${plansSwitch}<div class="review"></div>${formLink}<p class="hint">Полная форма с примером откроется в новой вкладке. Решения в ней сохраняются только в этой вкладке.</p>`,true),
 maps:shell('Из чего состоит материал',`<div class="mapPreview"></div>${buttons(['Цвет','Шероховатость','Рельеф'],'chips mapBtns')}<div class="result" aria-live="polite"></div><p class="hint">Схема свойств плитки. Состав карт зависит от материала.</p>`,true),
 uv:shell('UV · Рисунок на плитке T1',`<div class="layout"></div>${buttons(['Исходный вид','Поворот на 90°','Крупнее'],'chips axis')}<div class="result" role="status"></div>`,true),
 check:shell('Лобби · Проверка участков',`<div class="inspection"></div>${buttons(['Общий вид','Стык у входа','Панель стены'],'chips targets')}<div class="result"></div><p class="hint">Пример. Рабочие кадры Codex получает из вашей сцены.</p>`,true),
 delivery:shell('Проверка комплекта',`${buttons(['Комплект','Доска 03'],'chips deliverTabs')}<div class="deliver"></div>`,true),
 setup:shell('GPT Hub · Рабочее место','<div id="checkHub"></div><p class="hint">Нажмите метки на снимке, чтобы пройти проверку.</p>'),
 launch:shell('Materials · Astra 6.3',`<div class="hub frame"><label>Задача<span class="field">Texture the scene and set up UV mapping</span></label><div class="result">Текстурировать сцену и настроить UV</div><label>Проект<span class="field">Лобби</span></label><label>Зоны или поверхности<input class="field" value="Лобби"></label><label>Фото и файлы<span class="field">ТЗ.pdf　 План.pdf　 Образец.jpg　 Углы.jpg</span></label><button class="primary">Начать работу</button><div class="draft" hidden></div></div><p class="hint">Пример карточки. Файлы и сообщения не отправляются.</p>`,true)
};


let serial=0;
function room(focus=0,zoom=false){
 const id='tile'+serial++,view=!zoom?'0 0 480 304':focus===1?'224 164 248 140':'24 55 289 162';
 return `<div class="scene"><svg viewBox="${view}" role="img" aria-label="Схема лобби с плиткой и окрашенной стеной">
 <defs>
 <linearGradient id="${id}s" x2="1" y2=".8"><stop stop-color="#f8f6ee"/><stop offset="1" stop-color="#d5d1c5"/></linearGradient>
 <linearGradient id="${id}t" x2="1" y2=".8"><stop stop-color="#d3cbbb"/><stop offset=".58" stop-color="#eee9dc"/><stop offset="1" stop-color="#dad3c6"/></linearGradient>
 <linearGradient id="${id}d" x2=".95" y2=".2"><stop stop-color="#916748"/><stop offset=".3" stop-color="#b58a62"/><stop offset="1" stop-color="#916748"/></linearGradient>
 <linearGradient id="${id}l"><stop stop-color="#4f4437" stop-opacity=".29"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".86" stop-color="#fff" stop-opacity=".24"/><stop offset="1" stop-color="#57482e" stop-opacity=".15"/></linearGradient>
 <pattern id="${id}p" width="92" height="32" patternUnits="userSpaceOnUse" patternTransform="skewX(-18)"><rect width="92" height="32" fill="#9f9889"/><rect width="91" height="31" fill="url(#${id}t)"/><path d="M0 26 Q21 16 32 22 T86 11" fill="none" stroke="#ada38e" opacity=".27"/></pattern>
 </defs>
 <rect width="480" height="304" fill="url(#${id}s)"/>
 <path d="M0 0L45 22H435L480 0" fill="#f3f0e9"/>
 <path d="M0 0L45 22V196L0 256M480 0L435 22V196L480 256" fill="#c6c1b6"/>
 <path d="M0 196H480V304H0Z" fill="url(#${id}p)"/>
 <path d="M0 194H480V210H0Z" fill="#554631" opacity=".12"/>
 <path d="M0 132H480V196H0Z" fill="#b8c9aa"/>
 <path d="M0 115L45 132V196L0 259M480 115L435 132V196L480 259" fill="#879880"/>
 <rect x="296" y="48" width="98" height="150" rx="1" fill="#4a392d"/>
 <rect x="301" y="53" width="88" height="142" fill="url(#${id}d)"/>
 <path d="M313 53V195M319 53V195M324 53V195M373 53V195" stroke="#72533d" opacity=".33"/>
 <rect x="366" y="125" width="16" height="3" rx="1" fill="#322f26"/>
 <path d="M46 190H296M394 190H435" stroke="#63745a" stroke-width="5"/>
 <rect x="115" y="53" width="99" height="64" fill="#776352"/><rect x="118" y="56" width="93" height="58" fill="#f3efe0"/>
 <circle cx="165" cy="85" r="20" fill="#c77d52"/><path d="M128 104Q143 77 176 95T202 98V107H128Z" fill="#6a826d"/>
 <ellipse cx="153" cy="212" rx="90" ry="9" fill="#3c372c" opacity=".18"/>
 <path d="M86 177V211M223 177V211" stroke="#544638" stroke-width="8"/><rect x="74" y="165" width="160" height="18" rx="6" fill="#b48560"/>
 <rect width="480" height="304" fill="url(#${id}l)"/>
 ${focus===1?'<path d="M296 198L258 255H417L394 198Z" fill="#ffb45255" stroke="#c65317" stroke-width="2"/>':focus===2?'<rect x="47" y="134" width="247" height="54" fill="#ffb45233" stroke="#c65317" stroke-width="2"/>':''}
 </svg></div>`;
}
function drawSample(){
 return `<svg viewBox="0 0 410 242" role="img" aria-label="Схема образца на кубе"><ellipse cx="209" cy="199" rx="125" ry="23" fill="#493e31" opacity=".15"/><path d="M90 64L205 24L320 64L205 108Z" fill="#f5f2eb"/><path d="M90 64L205 108V218L90 169Z" fill="#d8d1c2"/><path d="M205 108L320 64V169L205 218Z" fill="#ada699"/><path d="M90 108L205 153L320 108M90 150L205 197L320 150M139 84V127M264 85V130M169 140V183M287 122V164" stroke="#847f73" stroke-width="1.5" fill="none"/><path d="M149 44L261 86M150 87L261 44" stroke="#bdb6a8" fill="none"/></svg>`;
}
function makePage([id,title,left,kind,info,more=''],idx){
 const n=idx+1, full=n<=7, caption=full?'Полный процесс · Шаг 0'+n+' из 07':'GPT Hub · Materials';
 const footer=full?`<div class="foot"><a href="#${n===1?'launch':'step'+(n-1)}">← ${n===1?'Запуск':'Назад'}</a><a href="#step${n===7?1:n+1}">${n===7?'К началу ↑':'Далее · '+shortNames[n]+' →'}</a></div>`:'';
 if(kind==='approve'){
   const [intro,notes]=left.split('<!--afterBoard-->');
   $('#steps').insertAdjacentHTML('beforeend',`<section id="step3" hidden><p class="kicker">${caption}</p><h1 tabindex="-1">${title}</h1>${intro}<div class="example" data-kind="approve">${views.approve}</div><div class="columns"><div>${notes}</div><div>${more}${detail('Как работает Codex','<p>'+info+'</p>')}</div></div>${footer}</section>`);
   return;
 }
 $('#steps').insertAdjacentHTML('beforeend',`<section id="${id}" hidden><p class="kicker">${caption}</p><h1 tabindex="-1">${title}</h1><div class="columns"><div>${left}</div><div class="example" data-kind="${kind}">${views[kind]}${more}${detail('Как работает Codex',`<p>${info}</p>`)}</div></div>${footer}</section>`);
}
pages.forEach(makePage);
const press=(els,k)=>els.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===k)));

function approval(q,all,group){
 let area=0,zone=0,states;
 const reset=()=>{states=plans.map(p=>({approved:false,bounds:p[4].map(()=>''),comments:p[4].map(()=>'')}))};
 reset();
 function render(){
   const p=plans[area],s=states[area],accepted=s.bounds[zone]==='yes';
   const label=p[4][zone][2];
   const outline=area?'M35 141H306V191H35ZM389 141H443V191H389Z':zone?'M290 193H416V253H290Z':'M55 48H417V192H55Z';
   const drawing=(src,title,side)=>`<div class="drawing"><b>${title}</b><div class="plan">${shot(src,title)}<svg class="boundary" aria-hidden="true" viewBox="0 0 480 ${area?250:320}"><path d="${outline}" stroke="#c34b16" stroke-width="4" fill="#ffae4226"/></svg>
   ${p[4].map(([x,y,n],j)=>`<button class="hot" style="left:${x}%;top:${y}%" aria-pressed="${j===zone}" data-zone="${j}" aria-label="${side} · ${n}">${j+1}</button>`).join('')}</div>
   <div class="legendArea">${side==='Чертёж'?'По ТЗ':'На модели'} · ${zone+1} · ${label}</div></div>`;
   q('.review').innerHTML=`<div class="compareViews">
   ${drawing(area?'demo-wall-sheet.svg':'demo-sheet.svg',area?'ТЗ · Развёртка A-02':'ТЗ · План A-01','Чертёж')}
   ${drawing(p[0],area?'Схема вида из Max · Стена':'Схема вида из Max · Пол','Сцена')}</div>
   <div class="confirmBox"><div class="matCaption"><span class="swatch ${area?'':'stone'}"></span><b>${p[2]} · ${p[3]}</b></div>
   <p>${area?'Основа — матовая краска из библиотеки. Цвет подбираем по образцу P1.':'Основа — материал керамики из библиотеки. Рисунок берём с образца T1. Прямые ряды, шов 3 мм.'}</p>
   <button class="materialChoice" aria-pressed="${s.approved}">${s.approved?'✓ Образец согласован':'Согласовать образец'}</button>
   <div class="chips which">${p[4].map((v,j)=>`<button aria-pressed="${j===zone}" data-zone="${j}">${s.bounds[j]==='yes'?'✓ ':''}${j+1} · ${v[2]}</button>`).join('')}</div>
   <button class="bounds" aria-pressed="${accepted}">${accepted?'✓ Границы согласованы':'Согласовать границы'} · ${zone+1}</button>
   <button class="edit">Изменить решение или добавить комментарий</button>
   <div class="editBox" hidden><textarea aria-label="Комментарий к границам" placeholder="Например, до линии двери"></textarea><div class="chips"><button class="draft">Сохранить как черновик</button><button class="revise">Вернуть на правку</button></div></div></div>
   <div role="status" class="result ${s.approved&&accepted?'':'pending'}"></div>`;
   const count=s.approved?s.bounds.filter(x=>x==='yes').length:0;
   const hint=s.bounds[zone]==='draft'?'Черновик сохранён. Границы ещё не подтверждены.':s.bounds[zone]==='revise'?'Границы отправлены на правку в примере. Передайте замечание в чат.':!s.approved?'Сравните образец с ТЗ. Если он подходит, согласуйте его.':!accepted?`Сверьте участок «${label}» на обоих видах. Если контур совпадает, согласуйте границы.`:count===s.bounds.length?'Материал и все его участки согласованы.':`Нажмите метку ${s.bounds.findIndex(x=>x!=='yes')+1} и проверьте оставшийся участок.`;
   q('.review .result').textContent=`${hint} Готово ${count} из ${s.bounds.length}.`;
   all('[data-zone]').forEach(b=>b.onclick=()=>{zone=Number(b.dataset.zone);render()});
   q('.materialChoice').onclick=()=>{s.approved=!s.approved;render()};
   q('.bounds').onclick=()=>{s.bounds[zone]=accepted?'':'yes';render()};
   q('textarea').value=s.comments[zone];
   q('textarea').oninput=e=>s.comments[zone]=e.target.value;
   q('.edit').onclick=()=>q('.editBox').hidden=!q('.editBox').hidden;
   for(const name of ['draft','revise'])q('.'+name).onclick=()=>{s.bounds[zone]=name;render()};
 }
 const set=group('.surface',i=>{area=i;zone=0;render()});
 return [()=>{reset();set(0);q('.materialChoice').classList.add('point')},()=>q('.materialChoice').click(),()=>q('.bounds').classList.add('point'),()=>q('.bounds').click(),()=>all('.hot[data-zone="1"]').forEach(b=>b.classList.add('point')),()=>q('.hot[data-zone="1"]').click(),()=>q('.bounds').classList.add('point'),()=>q('.bounds').click()];
}
function bindDemo(root){
 const q=x=>root.querySelector(x),all=x=>Array.from(root.querySelectorAll(x)),kind=root.dataset.kind;
 let timer,actions=[],pause=1350;
 const play=q('.play');
 function stop(){
   clearTimeout(timer);timer=undefined;
   if(play)play.textContent='▶ Показать как';
   all('.point').forEach(el=>el.classList.remove('point'));
 }
 const group=(selector,fn,initial=0)=>{
   const els=all(selector+' button');
   const set=i=>{press(els,i);fn(i)};
   els.forEach((el,i)=>el.onclick=()=>set(i));
   if(initial>=0)set(initial);
   return set;
 };
 const steps=(selector,order)=>order.map(i=>()=>all(selector+' button')[i].click());
 if(kind==='panel'){
   const sel=q('select'),tabs=all('.panelTabs button'),open=q('.openForm'),report=q('.panelReport');
   const show=i=>{
     press(tabs,i);q('.panelProgress').hidden=!!i;report.hidden=!i;
     if(!i)return;
     report.innerHTML=['',`${shot('01-materials.jpg','Ведомость отделки')}<a href="#step3">Как проверить границы →</a>`,`<div class="lit">${drawSample()}</div><p>Проверьте версию образца при согласованном освещении. Выберите «Принято» или «Нужны правки».</p>`,`${room()}<a href="#step7">Как принять результат →</a>`][i];
   };
   const update=i=>{
     sel.selectedIndex=i;
     const done=[0,2,4,6][i],list=[...panelSteps];
     if(i===2)list.splice(4,0,'Отдельный образец · 02');
     tabs.forEach((b,k)=>{b.disabled=k>i||(k===2&&i===3);b.classList.toggle('attn',!!i&&k===i)});
     q('strong').textContent=i?'Нужно решение':'В работе';
     q('.panelProgress span').textContent=done+' из '+list.length;
     q('progress').max=list.length;q('progress').value=done;
     q('.panelNext').classList.toggle('waiting',!!i);
     q('.panelNext').textContent=['Сверяю ТЗ и сцену','Согласуйте материал и границы участков.','Проверьте образец под согласованным светом.','Проверьте результат по участкам.'][i];
     q('.panelList').innerHTML=list.map((t,k)=>`<div class="${k===done?'current':''}"><span>${k<done?'✓':k>done?'○':i?'!':'●'}</span>${t}</div>`).join('');
     open.hidden=!i;open.textContent='Проверить отчёт 0'+i+' →';show(0);
   };
   tabs.forEach((b,i)=>b.onclick=()=>show(i));open.onclick=()=>show(sel.selectedIndex);
   sel.onchange=()=>update(sel.selectedIndex);update(1);
   actions=[()=>update(0),()=>update(1),()=>show(1),()=>update(2),()=>show(2),()=>update(3),()=>show(3),()=>update(1)];
   pause=1600;
 }
 if(kind==='pick'){
   group('.surface',i=>{
     const list=i?[['Шалфейный','Совпадает с образцом P1'],['Оливковый','Темнее и теплее образца']]:[['Матовая · 300 × 600','Прямые ряды, шов 3 мм'],['Аналог · 600 × 600','Другой формат и число швов']];
     q('.choicesBox').innerHTML=buttons(list.map(([name,desc],k)=>`<span class="swatch ${i?'':'stone'} ${k?'dark':''}"></span>${name}<small>${desc}</small>`),'grid2')+'<div class="result" role="status"></div><div class="preview"></div>';
     group('.grid2',k=>{
       q('.result').textContent=k?'Аналог. '+list[k][1]+'.':'Рекомендация · '+list[0][0]+'.';
       q('.preview').innerHTML=i?shot('demo-wall-layout.svg','Нижняя панель у двери'):shot('demo-layout.svg','Два участка пола');
     });
   });
   actions=[...steps('.surface',[0]),...steps('.grid2',[1,0]),...steps('.surface',[1]),...steps('.grid2',[1,0])];
 }
 if(kind==='approve'){pause=1600;actions=approval(q,all,group);}
 if(kind==='maps'){
   group('.mapBtns',i=>{
     q('.mapPreview').innerHTML=`<div class="swatch ${['stone','rough','bump'][i]}" style="height:210px"></div>`;
     q('.result').textContent=['Цвет задаёт рисунок и тон плитки. Сравните с референсом без запечённых теней.','Шероховатость определяет, насколько чётким будет отражение. Для матовой плитки блик мягкий.','Рельеф передаёт мелкие неровности. Проверьте их масштаб вблизи.'][i];
   });
   actions=steps('.mapBtns',[0,1,2,0]);
 }

 if(kind==='uv'){
   group('.axis',i=>{
     const lines=Array.from({length:7},(_,k)=>`<path d="M-50 ${k*22} Q36 ${k*22-24} 92 ${k*22} T230 ${k*22-3}" fill="none" stroke="${k%2?'#b7a792':'#f9f4e9'}" stroke-width="${k%3+1}"/>`).join('');
     q('.layout').innerHTML=`<svg viewBox="0 0 450 246" class="scene" role="img" aria-label="Рисунок камня на плитке"><defs>
       <pattern id="grain" width="160" height="160" patternUnits="userSpaceOnUse" patternTransform="${i===1?'rotate(90)':i===2?'scale(1.9)':'scale(1)'}"><rect width="160" height="160" fill="#dbd0c0"/>${lines}</pattern></defs>
       <rect width="450" height="246" fill="url(#grain)"/>
       <path d="M0 48H450M0 123H450M0 198H450M75 0V246M225 0V246M375 0V246" stroke="#958d81" stroke-width="2"/>
       <rect x="12" y="12" rx="6" width="148" height="29" fill="#fff"/><text x="86" y="31" font-size="13" text-anchor="middle" fill="#145344">T1 · 300 × 600 мм</text></svg>`;
     q('.result').textContent=['Исходный рисунок идёт вдоль длинной стороны плитки.','Текстуру повернули на 90°. Сама плитка осталась на месте.','Увеличили масштаб рисунка. Размер плитки и положение швов сохранились.'][i];
   });
   actions=steps('.axis',[0,1,2,0]);
 }
 if(kind==='check'){
   group('.targets',i=>{
     q('.inspection').innerHTML=room(i,!!i);
     q('.result').textContent=['Сопоставьте направление плитки и высоту панели с ТЗ. Выберите участок для увеличения.','T1 · У входа. Сверьте швы и линию перехода в дверном проёме.','P1 · Стена. Краска должна оставаться ниже границы панели.'][i];
   });
   actions=steps('.targets',[0,1,2,0]);
 }
 if(kind==='delivery'){
   group('.deliverTabs',i=>{
     const box=q('.deliver');
     if(i){
       box.innerHTML=`<div class="board">${room()}<button class="hot" style="left:71%;top:78%">T1</button><button class="hot" style="left:52%;top:51%">P1</button></div><div class="zoomArea"></div><p class="hint">Пример. Нажмите метку для просмотра образца и детали.</p>`;
       group('.board',k=>q('.zoomArea').innerHTML=`<div class="grid2"><div><span class="swatch ${k?'':'stone'}"></span>Образец 01 · ${k?'P1':'T1'}</div><div>${room(k+1,true)}Крупный план</div></div>`);
     }else{
       box.innerHTML=`${room()}${['Открыта переданная версия MAX','Все карты загружаются','Проверены T1 и P1, включая стык у двери','Вопросы по участкам закрыты'].map(t=>`<label class="fileRow"><input type="checkbox">${t}</label>`).join('')}<div class="result">Личные отметки · 0 из 4</div>`;
       box.onchange=()=>{if(q('.result'))q('.result').textContent='Личные отметки · '+all('input:checked').length+' из 4. Приёмку отправьте в чат.'};
     }
   });
   actions=[...steps('.deliverTabs',[1]),...steps('.board',[0,1])];
 }
 if(kind==='launch'){
   const draft=q('.draft');
   q('.primary').onclick=()=>{draft.hidden=false;draft.className='draft result';draft.textContent='Черновик Codex · Текстурирование и UV · '+q('input').value+'. Проверьте вложения перед отправкой.'};
   actions=[()=>{draft.hidden=true;q('.field').classList.add('point')},()=>q('input').classList.add('point'),()=>q('.primary').classList.add('point'),()=>q('.primary').click()];
 }
 if(!play)return;
 root.addEventListener('pointerdown',e=>{if(e.target!==play)stop()});
 root.addEventListener('keydown',e=>{if(e.target!==play)stop()});
 window.addEventListener('hashchange',stop);
 play.onclick=()=>{
   if(timer!==undefined){stop();return}
   let index=0;
   play.textContent='■ Остановить';
   function next(){
     if(index===actions.length){stop();return}
     all('.point').forEach(el=>el.classList.remove('point'));
     actions[index++]();
     timer=setTimeout(next,pause);
   }
   next();
 };
}
document.querySelectorAll('.example').forEach(bindDemo);
const prompts=['Для T1 замени цветовую карту на приложенную. Сохрани размер плитки и швы.','Найди бесшовную карту светлого камня под образец T1. Покажи два варианта с источниками.','Создай бесшовную текстуру плитки T1 по фото. Перед внешней генерацией согласуй со мной файлы, сервис и стоимость.','Сделай блик на T1 мягче. Не меняй цвет и раскладку. Покажи крупный план.'];
const asks=Array.from(document.querySelectorAll('.asks button'));
press(asks,0);
asks.forEach((b,i)=>b.onclick=()=>{press(asks,i);$('#step4 .prompt').textContent=prompts[i];$('#step4 .feedback').textContent=''});
function showPage(){
 const target=pages.find(([id])=>'#'+id===location.hash)?.[0]||'step1';
 const full=target.startsWith('step');
 for(const [id] of pages)$('#'+id).hidden=id!==target;
 $('#route').hidden=!full;
 for(const a of document.querySelectorAll('header nav a')){
   if(a.hash==='#'+target)a.setAttribute('aria-current',a.closest('#flow')?'step':'page');
   else a.removeAttribute('aria-current');
 }
 mobileSteps.value=full?target:'';
 const title=$('#'+target+' h1');
 document.title=title.textContent+' · TheView_Materials_Astra_6.3';
 title.focus({preventScroll:true});window.scrollTo(0,0);
}
window.addEventListener('hashchange',showPage);
showPage();
function guide(id,file,label,points){
  const host=$(id);
  host.innerHTML=`<div class="screen"><button class="shot" aria-label="Увеличить — ${label}"><img src="../hub${file}.jpg" alt="${label}"></button></div><div class="legend"></div><p class="instruction" aria-live="polite"></p>`;
  const screen=host.querySelector('.screen'),legend=host.querySelector('.legend');
  function activate(i){
    host.querySelectorAll('[data-point]').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.point===i)));
    host.querySelector('.instruction').textContent=points[i][3];
  }
  points.forEach(([x,y,name],i)=>{
    for(const parent of [screen,legend]){
      const b=document.createElement('button');
      b.dataset.point=i;
      b.setAttribute('aria-label',(i+1)+'. '+name);
      b.onclick=()=>activate(i);
      if(parent===screen){
        b.className='pin';
        b.style.left=x+'%'; b.style.top=y+'%';
        b.textContent=i+1;
      }else b.textContent=(i+1)+' · '+name;
      parent.append(b);
    }
  });
  activate(0);
}
guide('#checkHub',12,'GPT Hub · Рабочее место',[
[20,27,'Рабочее место','Откройте «Рабочее место». Нажмите метку 2 на снимке, чтобы перейти к проверке доступа.'],
[96,47,'Доступ','Нажмите «Проверить доступ». Если GitHub запросит авторизацию, нажмите «Войти в GitHub» и войдите в студийный аккаунт.'],
[94,59,'Обновления','Нажмите «Проверить обновления» над таблицей. Найдите TheView_Materials_Astra_6.3 и сравните две версии.'],
[55,59,'Проверка','После установки нажмите «Проверить рабочее место». Раскройте строку скилла и проверьте подключения для своего этапа.']
]);
const dialog=document.querySelector('dialog');
dialog.querySelector('button').onclick=()=>dialog.close();
document.addEventListener('click',async event=>{
  const shotButton=event.target.closest('.shot');
  if(shotButton){
    const img=shotButton.querySelector('img');
    dialog.querySelector('img').src=img.src;
    dialog.querySelector('img').alt=img.alt;
    dialog.querySelector('p').textContent=img.alt;
    dialog.showModal();
  }
  const button=event.target.closest('.copy');
  if(!button)return;
  const box=button.closest('.request');
  const prompt=box.querySelector('.prompt');
  const status=box.querySelector('.feedback');
  try{
    await navigator.clipboard.writeText(prompt.textContent);
    status.textContent='Запрос скопирован';
  }catch{
    window.getSelection().selectAllChildren(prompt);
    status.textContent='Текст выделен. Нажмите Ctrl+C или выберите «Копировать» в меню выделения.';
  }
});
