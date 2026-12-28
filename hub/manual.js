const $=s=>document.querySelector(s);
const base='https://github.com/ignatmagnat123123-ctrl/studio-instructions';
const zip=hubGuide.zip;
const external=(url,title)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${title} ↗</a>`;
const icon=key=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${{
  folder:'<path fill="#f3b936" stroke="#dc9727" d="M2 5h7l2 2h11v13H2Z"/><path fill="#ffd663" stroke="#edb02b" d="M2 10h20l-1 10H3Z"/>',
  zip:'<path fill="#ffda77" stroke="#daa440" d="M3 5h7l2 2h9v13H3Z"/><path d="M14 7h1m0 3h1m-2 3h1m-1 3h2v2h-2Z"/>',
  cmd:'<rect x="2" y="4" width="20" height="16" rx="2" fill="#262b37"/><path stroke="white" d="m6 9 3 3-3 3m6 0h5"/>',
  doc:'<path stroke="#8193a6" d="M5 2h10l4 4v16H5Z M9 10h6m-6 4h6m-6 4h5"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>'
}[key]}</svg>`;
const win=(title,body,symbol='folder',style='')=>`<div class="window"><div class="winTitle">${symbol==='hub'?'<img src="../theview.svg" alt="The View">':icon(symbol)}${title}<span aria-hidden="true">—　□　×</span></div><div class="canvas ${style}">${body}</div></div>`;
const click=(text,css='')=>`<button class="hot ${css}">${text}</button>`;
const file=(name,type,label,active=false)=>`<${active?'button':'div'} class="files${active?' hot':''}">${icon(type)}${name}<small>${label}</small></${active?'button':'div'}>`;
const unpacked=active=>win('GPT-Hub-Windows','<div class="ribbon">Документы　›　GPT-Hub-Windows</div>'+file('.agents','folder','Папка')+file('plugins','folder','Папка')+file('Install The View.cmd','cmd','Сценарий Windows',active)+file('README.txt','doc','Документ'));
const hub=html=>win('GPT Hub',html,'hub');
const done=t=>`<div class="ok">✓　${t}</div>`;
const hotSpots={
  work:[57.38,7.22,21.04,22.68,'Рабочее место'],
  signin:[9.75,49.61,23.05,11.99,'Войти в GitHub'],
  code:[57.38,58.96,18.82,5.48,'Открыть GitHub'],
  check:[46.55,85.74,33.47,11.99,'Проверить обновления'],
  verify:[7.17,87.45,36.62,10.55,'Проверить рабочее место'],
  update:[62.55,3.87,27.65,9.05,'Обновить GPT Hub']
};
function shot(key){
 const [x,y,w,h,title]=hotSpots[key];
 return `<div class="preview"><img src="../hub/${key}.png" alt="GPT Hub · ${title}"><button class="hot" aria-label="${title}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"></button></div>`;
}
const skill='TheView_Furniture_Astra_6.3';
const skillRow=(status,button)=>hub(`<div class="ribbon">Рабочее место　›　Скиллы</div><div class="skillTable"><b>Общие скиллы студии</b><div><strong>${skill}</strong><span>${status}</span>${button?click(button):done('Готово')}</div></div>`);
const releaseFrame=[shot('check'),'Нажмите «Проверить обновления». Хаб сверит версии с каталогом студии.'];
const pages=[
{
 short:'Codex',title:'Подготовьте Codex',heading:'Войдите и закройте приложение',
 todo:['Откройте Codex Desktop в 64-разрядной Windows (x64 или ARM64). При первом запуске войдите в свой аккаунт.','Сохраните работу и полностью выйдите из Codex сочетанием <b>Ctrl + Q</b>.'],
 result:'Теперь можно скачать установщик. До завершения установки оставьте Codex закрытым.',
 help:[['Что нужно для установки?',`Установленный Codex Desktop и аккаунт GitHub с доступом к ${external(base,'репозиторию студии')}. Проверьте доступ в браузере перед загрузкой архива.`],['Хаб уже есть?','Откройте <a href="#update">инструкцию по обновлению</a>. Если нужен только скилл, переходите к <a href="#step6">шагу 06</a>.']],
 frames:[
 [win('Codex Desktop','<strong>Вход в Codex</strong><p>Используйте свой аккаунт.</p>'+click('Войти','blue'),'cmd'),'Нажимайте на выделенные элементы или запустите «Показать как». Вход в аккаунт здесь не выполняется.'],
 [win('Codex Desktop','<strong>Полный выход</strong><br>'+click('<kbd>Ctrl</kbd> + <kbd>Q</kbd>','key'),'cmd','keyboard'),'Нажмите на клавиши в примере. При реальной установке используйте сочетание в окне Codex.'],
 [win('Windows',done('Codex закрыт')+'<p>Следующий шаг — скачать ZIP из репозитория студии.</p>','download'),'Можно переходить к архиву.']
 ]
},
{
 short:'Архив',title:'Скачайте и распакуйте архив',heading:'Извлеките все файлы',
 todo:['Войдите в GitHub в браузере под аккаунтом с доступом к студии. Скачайте <b>GPT-Hub-Windows.zip</b>.','Откройте «Загрузки». Нажмите на архив правой кнопкой и выберите <b>«Извлечь все…»</b>.','Выберите постоянную папку на локальном диске и нажмите «Извлечь». Оставьте папку на месте после установки.'],
 cta:`<a class="primary" href="${zip}" target="_blank" rel="noopener noreferrer">${icon('download')} Скачать GPT-Hub-Windows.zip</a>`,
 result:'В распакованной папке рядом лежат Install The View.cmd, README.txt и папка plugins. Сохраните всю структуру архива.',
 help:[['GitHub показывает 404 или просит войти',`Откройте ${external(base+'/releases/tag/gpt-hub-latest','страницу выпуска')}. Проверьте аккаунт и доступ к репозиторию. Если доступа нет, обратитесь к администратору студии.`],['Где найти «Извлечь все»?','Выделите архив в Проводнике и посмотрите на верхнюю панель. В некоторых версиях Windows команда находится в меню правой кнопки.']],
 frames:[
 [win('Загрузки','<div class="ribbon">Проводник　›　Загрузки</div>'+file('GPT-Hub-Windows.zip','zip','ZIP-архив',true)),'Выберите скачанный ZIP. В Проводнике откройте его контекстное меню.'],
 [win('Загрузки',file('GPT-Hub-Windows.zip','zip','ZIP-архив')+'<div class="menu">Открыть<br>'+click('Извлечь все…')+'<br>Свойства</div>'),'Выберите «Извлечь все…», чтобы папки плагина остались рядом с установщиком.'],
 [win('Извлечение файлов','<b>Папка назначения</b><p class="path">Документы ＼ GPT-Hub-Windows</p>'+click('Извлечь','blue')),'Подтвердите извлечение и откройте полученную папку.'],
 [unpacked(false),'Имя открытой папки уже без .zip. В ней есть файл Install The View.cmd.']
 ]
},
{
 short:'Установка',title:'Установите GPT Hub',heading:'Запустите Install The View.cmd',
 todo:['Убедитесь, что Codex закрыт. В <b>распакованной папке</b> дважды нажмите Install The View.cmd.','Если нужны Node.js 22 или новее и Git, следуйте подсказкам установщика и WinGet. Дождитесь окончания установки.','Снова откройте Codex и выберите <b>GPT Hub</b>.'],
 result:'В хабе видны «Скиллы» и «Рабочее место». В сообщении самого установщика хаб может называться The View.',
 help:[['Появилось сообщение об ошибке','Если видите «The View installation failed», прочитайте строку выше. Проверьте, что Codex установлен и хотя бы раз запускался, а архив распакован целиком. При ограничениях Windows передайте текст ошибки администратору.'],['GPT Hub не появился','Полностью закройте Codex и снова откройте приложение. Проверьте каталог плагинов и найдите GPT Hub или The View. Если установка не завершилась, сверьтесь с сообщением в окне установщика.']],
 frames:[
 [unpacked(true),'Нажмите на Install The View.cmd в примере. В Проводнике сделайте двойной щелчок.'],
 [win('Install The View.cmd','<b>Откройте Codex и выберите The View.</b><br><br>'+click('Press any key to continue . . .'),'cmd','terminal'),'Пример успешного завершения. Если окно ждёт нажатия клавиши, нажмите любую клавишу и запустите Codex.'],
 [win('Codex Desktop','<p>Плагины</p>'+click('<img width="40" src="../theview.svg" alt=""> GPT Hub','files'),'cmd'),'Выберите GPT Hub в Codex.'],
 [hub('<div class="ribbon"><b>Скиллы</b>　Рабочее место</div>'+done('Плагин открылся')),'Дальше подключите свой GitHub.']
 ]
},
{
 short:'GitHub',title:'Подключите GitHub в хабе',heading:'Подтвердите доступ к релизам',
 todo:['В GPT Hub откройте <b>«Рабочее место»</b> и нажмите «Войти в GitHub».','Нажмите «Открыть GitHub». На странице github.com введите код, который показал ваш хаб. Подтвердите вход под своим аккаунтом с доступом к репозиторию студии.','Вернитесь в хаб. Если статус не обновился, нажмите «Проверить доступ».'],
 result:'В блоке GitHub появится «GitHub подключён. Релизы студии доступны».',
 help:[['Архив скачался. Зачем ещё раз входить?','В браузере вы получали доступ к ZIP. Хабу нужно отдельное подключение, чтобы показывать скиллы и получать обновления.'],['Доступ не подтверждается',`Если код истёк, начните вход заново. Если нет доступа к релизам, проверьте аккаунт и доступ к ${external(base,'репозиторию')}. Если приложение GitHub не настроено, сообщите администратору студии.`]],
 frames:[
 [shot('work'),'В верхней строке хаба нажмите «Рабочее место».'],
 [shot('signin'),'Нажмите «Войти в GitHub» в блоке подключения.'],
 [shot('code'),'Код в примере скрыт. Введите только код из своего хаба на github.com. Никому его не отправляйте.'],
 [hub('<b>GitHub</b>'+done('GitHub подключён. Релизы студии доступны.')),'В примере вход выполнен. Теперь можно проверить обновления.']
 ]
},
{
 short:'Проверка',title:'Проверьте рабочее место',heading:'Сверьте версию и подключения',
 todo:['В разделе «Рабочее место» нажмите <b>«Проверить обновления»</b>. Дождитесь списка скиллов и компонентов.','Если появилась кнопка «Обновить GPT Hub», пройдите <a href="#update">обновление хаба</a>.','Нажмите <b>«Проверить рабочее место»</b>. Раскройте строки с предупреждениями и посмотрите, что требуется для вашей задачи.'],
 result:'Релизы доступны, хаб показывает версии и статусы компонентов. Теперь можно установить первый скилл.',
 help:[['Все компоненты обязательны?','У каждого скилла свой набор подключений. При установке хаб попробует настроить их. Если нужен вход или выбор проекта, завершите этот шаг и повторите проверку.'],['Список пустой','В блоке GitHub нажмите «Проверить доступ». После подтверждения снова нажмите «Проверить обновления».']],
 frames:[releaseFrame,[shot('verify'),'В этом примере версия актуальна. Нажмите «Проверить рабочее место».'],[hub('<b>Рабочее место</b>'+done('Версия актуальна')+'<p>Общие скиллы студии</p><b>'+skill+'</b><br>Не установлен'),'Установка хаба завершена. Скиллы устанавливаются отдельно.']]
},
{
 short:'Скилл',title:'Установите первый скилл',heading:'Попробуйте на примере Furniture',
 todo:[`В «Рабочем месте» нажмите «Проверить обновления» и найдите <b>${skill}</b> в списке общих скиллов студии.`,'Нажмите <b>«Установить»</b>. Если скилл уже есть, проверьте версию и при необходимости нажмите «Обновить».','Нажмите <b>«Проверить»</b> в строке скилла. Раскройте строку и выполните подсказки для нужных компонентов.'],
 result:'На вкладке «Скиллы» выберите TheView_Furniture_Astra_6.3. Если открылась карточка задачи, скилл установлен.',
 help:[['Запрошен вход или выбор проекта','Скилл остаётся установленным. Выполните действие из раскрытой строки и повторите проверку. Для работы со сценой отдельно проверьте подключение к 3ds Max.'],['Как запустить задачу?','Сначала <a href="#step7">проверьте подключения</a>, затем <a href="#step8">выберите проект</a>.']],
 frames:[releaseFrame,[skillRow('Не установлен','Установить'),'Нажмите «Установить» в строке нужного скилла.'],[skillRow('Установлен · Проверка компонентов','Проверить'),'Нажмите «Проверить» и посмотрите, нужны ли дополнительные действия.'],[skillRow('Установлен',''),'Пример завершён. В настоящем хабе результат зависит от подключений на вашем компьютере.']]
},
{
 short:'Связь',title:'Настройте подключения',heading:'Проверьте, что нужно для вашей задачи',
 todo:['В «Рабочем месте» раскройте строку установленного скилла. Для общего списка откройте <b>«Все компоненты»</b>.','Выполните действие из строки нужного компонента. Например, для Furniture Finder выберите локальный проект, а для Photoshop MCP откройте Photoshop и нажмите «Проверить».','Если хаб просит перезапустить Codex, сохраните работу и сделайте это. Снова откройте <b>«Рабочее место» → «Проверить рабочее место»</b>.'],
 result:'Нужные для текущего этапа подключения ответили на проверку. Если автоматической проверки нет, попросите Codex подтвердить связь без изменений в проекте.',
 help:[
 ['Что такое MCP?','Это подключение, через которое Codex обращается к программе или сервису. Запись в настройках показывает, что подключение добавлено. Ответ открытой программы подтверждает, что оно работает.'],
 ['Как проверить Furniture и 3ds Max?','Выберите проект для Furniture Finder. Если хаб запросит адрес подключения, получите его у ответственного в студии и введите в окне настройки. Для работы со сценой откройте 3ds Max и попросите Codex прочитать название текущей сцены через Max Ultra без правок.'],
 ['Как проверить апскейлер?','Откройте Photoshop и проверьте Photoshop MCP. Для генерации отдельно проверьте доступ к Figma Weave. Для диагностики достаточно запроса списка инструментов. Платный запуск не нужен.'],
 ['Если подключение не отвечает','Проверьте подсказку в строке компонента. Если программа не открывается или связь по-прежнему недоступна, передайте администратору название компонента и текст ошибки без кодов и паролей.'],
 ['Что написать в Codex?',hubGuide.overview[6][3]]
 ],
 frames:[
 [hub('<div class="ribbon">Рабочее место</div>'+click('Все компоненты','files')),'Раскройте список. Для примера проверим связь с Photoshop.'],
 [hub('<div class="ribbon">Все компоненты</div><b>Photoshop MCP</b><p>Откройте Photoshop и нажмите «Проверить».</p>'+click('Проверить','blue')),'В рабочем хабе сначала откройте редактор. Здесь нажмите «Проверить».'],
 [hub(done('Photoshop ответил')+click('Проверить рабочее место','blue')),'После настройки повторите проверку рабочего места.'],
 [hub('<b>Проверено в примере</b>'+done('Связь с Photoshop есть')+'<p>Для генерации отдельно проверьте доступ к Weave.</p>'),'Это демонстрация. Реальные статусы смотрите в своём GPT Hub.']
 ]
},
{
 short:'Проект',title:'Откройте первый проект',heading:'Подготовьте задачу в Codex',
 todo:['Кнопка «Инструкции» вверху GPT Hub открывает этот справочник в браузере.','На вкладке <b>«Скиллы»</b> откройте установленный скилл. Выберите задачу и локальный проект Codex.','Если проекта нет, выберите «Добавить существующую папку» или «Создать новый проект». Укажите локальную папку и следуйте подсказкам.','Добавьте исходники и пояснения. Нажмите <b>«Начать работу»</b>. Проверьте проект, скилл и пути к файлам в черновике перед отправкой.'],
 result:'В Codex открыт черновик нужного проекта. Для пробной проверки можно остановиться на этом шаге и оставить сообщение неотправленным.',
 help:[
 ['Проект не появился в списке','Нажмите «Открыть папку в Codex», если хаб предложил это действие. Вернитесь в GPT Hub и обновите список проектов.'],
 ['Куда попадут файлы?','Вложенные через форму файлы хаб скопирует в папку выбранного проекта. В черновике появятся пути к копиям.'],
 ['Черновик не открылся','Нажмите «Открыть черновик задачи». Если хаб предлагает «Скопировать задачу», вставьте текст в чат нужного проекта.'],
 ['Где продолжить работу?','Откройте <a target="_top" href="../hub.html#furniture">инструкцию Furniture</a> или <a target="_top" href="../upscale.html">инструкцию по апскейлу</a>.']
 ],
 frames:[
 [hub('<div class="ribbon">Скиллы</div>'+click(skill,'files')),'В этом примере откройте Furniture. На своём компьютере выберите нужный скилл.'],
 [hub('<b>Проект</b><p>Выберите локальный проект Codex</p>'+click('Дом у озера','files')),'Выберите проект «Дом у озера».'],
 [hub('<div class="ribbon">Дом у озера</div><b>Заметки</b><p>Проверь исходники. Пока ничего не меняй.</p>'+click('Начать работу','blue')),'В примере файлы не копируются и сообщение не отправляется.'],
 [win('Codex · Дом у озера','<b>Черновик</b><p>'+skill+'</p><p>Проверь исходники. Пока ничего не меняй.</p>','cmd'),'Проверьте имя проекта и задачу. На этом настройка завершена.']
 ]
},
{
 short:'Обновление',title:'Обновите GPT Hub',heading:'Если хаб уже установлен',
 todo:['Сохраните работу. Откройте «Рабочее место» → <b>«Проверить обновления»</b>.','Если вверху появилась кнопка <b>«Обновить GPT Hub»</b>, нажмите её и дождитесь сообщения о готовности.','Полностью закройте Codex через <b>Ctrl + Q</b>. Если хаб просит запустить файл обновления, выполните его при закрытом Codex. Дождитесь установки.','Откройте Codex и повторно проверьте обновления.'],
 result:'Рядом с версией хаба появится «Версия актуальна». Скиллы обновляются по отдельности в своих строках.',
 help:[['Кнопки обновления нет','Если указано «Версия актуальна», ничего делать не нужно. Если нет сведений о версии, проверьте доступ к GitHub и повторите проверку.'],['После перезапуска версия осталась прежней','Если хаб выдал путь к файлу обновления, закройте Codex и запустите этот файл. После завершения откройте Codex и сверьте версию.']],
 frames:[releaseFrame,[shot('update'),'В примере доступна новая версия. Нажмите «Обновить GPT Hub» рядом с названием хаба.'],[hub('<b>Обновление готово</b><p>Полностью закройте Codex и дождитесь установки перед повторным запуском.</p>'+click('Ctrl + Q')),'Если видите инструкцию для ручного запуска, следуйте ей при закрытом Codex.'],[hub(done('Версия актуальна')),'После повторного запуска ещё раз проверьте версию в хабе.']]
}
];
const pad=i=>String(i+1).padStart(2,'0');
$('#route').innerHTML=pages.slice(0,-1).map((page,i)=>`<a href="#step${i+1}"><b>${pad(i)}</b><span>${page.short}</span></a>`).join('');
let current,frame,timer;
function pause(){
 clearTimeout(timer);
 timer=null;
 $('.demo').classList.remove('playing');
 $('#play').textContent='▶ Показать как';
}
function render(i,auto=false){
 if(!auto)pause();
 frame=i;
 const frames=current.frames;
 const [body,hint]=frames[i];
 $('#stage').innerHTML=body;
 $('#hint').textContent=hint;
 $('#prev').disabled=i===0;
 $('#next').textContent=i===frames.length-1?'↻':'→';
 $('#next').setAttribute('aria-label',i===frames.length-1?'Начать пример сначала':'Следующий кадр');
 $('#dots').innerHTML=frames.map((_,k)=>`<button data-index="${k}" aria-label="Кадр ${k+1} из ${frames.length}" ${k===i?'aria-current="true"':''}></button>`).join('');
}
$('#stage').onclick=e=>{
 if(!e.target.closest('.hot'))return;
 const keyboard=e.detail===0;
 render(frame+1);
 if(keyboard)($('#stage .hot')||$('#next')).focus({preventScroll:true});
};
$('#prev').onclick=()=>render(frame-1);
$('#next').onclick=()=>render((frame+1)%current.frames.length);
$('#dots').onclick=e=>{
 const b=e.target.closest('button');
 if(!b)return;
 render(Number(b.dataset.index));
 if(e.detail===0)$('#dots [aria-current]').focus({preventScroll:true});
};
$('#play').onclick=()=>{
 if(timer){pause();return}
 render(0);
 $('.demo').classList.add('playing');
 $('#play').textContent='■ Остановить';
 function run(){
   render(frame+1,true);
   if(frame===current.frames.length-1)pause();
   else timer=setTimeout(run,2550);
 }
 timer=setTimeout(run,2100);
};
function show(){
 const update=location.hash==='#update';
 const i=update?pages.length-1:/^#step[1-8]$/.test(location.hash)?Number(location.hash.at(-1))-1:0;
 current=pages[i];
 $('#route').hidden=update;
 document.querySelectorAll('#route a,.tabs a').forEach(a=>a.removeAttribute('aria-current'));
 $('.tabs a:'+(update?'last':'first')+'-child').setAttribute('aria-current','page');
 if(!update)$('#route').children[i].setAttribute('aria-current','step');
 $('#kicker').textContent=update?'GPT Hub · Windows':'GPT Hub · Шаг '+pad(i)+' из 08';
 $('h1').textContent=current.title;
 document.title=current.title+' · GPT Hub · The View';
 $('.action').innerHTML='<h2>'+current.heading+'</h2><ol>'+current.todo.map(t=>'<li>'+t+'</li>').join('')+'</ol>'+(current.cta||'');
 $('#result').innerHTML='<span class="tick" aria-hidden="true">✓</span><p>'+current.result+'</p>';
 $('#help').innerHTML=current.help.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');
 const back=update?'<a href="#step1">← Первая установка</a>':i?`<a href="#step${i}">← Назад</a>`:'';
 const next=update?'<a href="#step5">Проверить рабочее место →</a>':i===7?'<a href="../hub.html" target="_top">К коллекции →</a>':`<a href="#step${i+2}">Далее · ${pages[i+1].short} →</a>`;
 $('.foot').innerHTML=back+next;
 render(0);
 window.scrollTo(0,0);
}
window.addEventListener('hashchange',()=>{show();$('h1').focus({preventScroll:true})});
show();
