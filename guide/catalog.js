const guide = {
  "updated": "2026-12-23",
  "snapshot": "2026-12-18",
  "mcp": [
    {
      "category": "studio",
      "name": "GPT Hub",
      "connector": "theview-studio-tools",
      "description": "Установка и обновление скиллов The View, проверка рабочего места и запуск задач.",
      "body": "Откройте GPT Hub в Codex. В разделе «Рабочее место» проверьте обновления и компоненты для нужного скилла.",
      "check": "Запроси каталог студийных скиллов через theview_catalog и сообщи, доступен ли он."
    },
    {
      "category": "studio",
      "name": "Slack Reader",
      "connector": "slack-reader",
      "description": "Чтение сообщений и обсуждений из доступных боту каналов проекта в Slack.",
      "body": "Передайте ссылку на нужную ветку и укажите, какие решения или правки собрать. Для чтения закрытого канала боту нужен доступ.",
      "check": "Проверь наличие инструмента slack_project_info. Не читай переписку, не вступай в каналы и не отправляй сообщения."
    },
    {
      "category": "scene",
      "name": "3ds Max · Max Ultra",
      "connector": "max-ultra-mcp",
      "description": "Работа со сценой 3ds Max, объектами, материалами и расстановкой мебели.",
      "body": "Откройте 3ds Max. Если Max Ultra отсутствует, в GPT Hub нажмите «Скачать .mzp», перетащите пакет в окно 3ds Max и подключите Codex через панель Max Ultra.",
      "check": "Проверь связь с открытым 3ds Max через max_health. Не выполняй скрипты в сцене."
    },
    {
      "category": "scene",
      "name": "Furniture Finder Local",
      "connector": "furniture_finder_local",
      "description": "Поиск мебели для конкретного проекта, локальные отчёты и сохранённые решения по моделям.",
      "body": "Для Furniture Astra установите Furniture Finder Local через GPT Hub. Укажите полный путь к папке проекта. В версии v3 каждый новый поиск привязан к своей папке.",
      "check": "Проверь доступность list_local_operations и режим работы с несколькими проектами. Не запускай новый поиск."
    },
    {
      "category": "scene",
      "name": "Furniture Finder",
      "connector": "furniture-finder",
      "description": "Подбор моделей по референсу и сравнение кандидатов в общей форме Furniture Review.",
      "body": "Используйте для задач с общей формой выбора. Если нужен локальный отчёт в папке проекта Furniture Astra, откройте карточку Furniture Finder Local.",
      "check": "Проверь, видны ли инструменты поиска и чтения решений Furniture Review. Не создавай сессию подбора."
    },
    {
      "category": "scene",
      "name": "Tripo Studio",
      "connector": "tripo_studio",
      "bookmarkId": 2,
      "description": "Работа через аккаунт Tripo Studio с 3D-моделями по одному или нескольким ракурсам.",
      "body": "Подтвердите вход в Tripo Studio в браузере. Для 2–4 ракурсов одного предмета используйте Multi-view в Tripo Studio. Перед генерацией согласуйте расход кредитов.",
      "check": "Проверь авторизацию Tripo Studio и доступность списка инструментов этого сервера. Не используй вместо него tripo."
    },
    {
      "category": "scene",
      "name": "Tripo",
      "connector": "tripo",
      "description": "Создание 3D-модели по фото или описанию и получение результата по ID задачи.",
      "body": "Для одного фото передайте оригинал и укажите папку для результата. Если задача уже запущена, передайте её ID. Согласуйте расход кредитов до новой генерации.",
      "check": "Проверь доступность tripo_make и tripo_task_get по списку инструментов. Не создавай задачу и не запрашивай баланс."
    },
    {
      "category": "scene",
      "name": "Blender",
      "connector": "blender",
      "description": "Проверка состава сцены Blender, поиск отсутствующих файлов и связанных библиотек.",
      "body": "Откройте нужную сцену в Blender и уточните, что проверить. Если используете сохранённую сцену, укажите путь к файлу .blend.",
      "check": "Проверь доступ к Blender по сводке открытой сцены. Не выполняй произвольный код и не сохраняй файл."
    },
    {
      "category": "visual",
      "name": "Figma Weave",
      "connector": "figma-direct",
      "bookmarkId": 0,
      "description": "Доступ к схемам и инструментам Weave, проверка входных полей перед генерацией.",
      "body": "В GPT Hub выберите «Подключить Figma Weave» и подтвердите вход в рабочий аккаунт Figma. Передайте ссылку на инструмент в Codex. Для одного результата укажите Num Images = 1, если такое поле есть.",
      "check": "Проверь доступ к Weave через weave_list_tools. Сообщи, нужен ли вход в Figma."
    },
    {
      "category": "visual",
      "name": "Photoshop · The View",
      "connector": "photoshop_full_mcp",
      "description": "Работа со слоями и масками, подготовка рендера и сборка результата апскейла.",
      "body": "Откройте Photoshop 27.x или новее. В GPT Hub проверьте Photoshop MCP. В объединённой версии команды Workflow MCP для Single Family доступны через этот же сервер.",
      "key": "theview_workflow_mcp апскейлер upscale",
      "check": "Запроси photoshop_host_describe и photoshop_capability_list. Сообщи, отвечает ли Photoshop и доступны ли команды The View."
    },
    {
      "category": "visual",
      "name": "Higgsfield",
      "connector": "higgsfield-direct",
      "description": "Выбор моделей и параметров для генерации изображений, видео и аудио в Higgsfield.",
      "body": "Для прямого подключения Higgsfield подтвердите доступ к рабочему аккаунту, если Codex запросит вход. Укажите тип результата и исходники, чтобы подобрать модель.",
      "check": "Запроси только список моделей через models_explore. Уточни, доступен ли каталог."
    },
    {
      "category": "motion",
      "name": "Kling",
      "connector": "kling",
      "description": "Анимация изображений и создание видеошотов для Vibe Animation.",
      "body": "В GPT Hub проверьте подключение Kling для Vibe Animation. Если появится окно входа, подтвердите доступ в браузере. Перед запуском согласуйте модель и длительность шота.",
      "check": "Проверь авторизацию через who_am_i. Сообщи только статус доступа."
    },
    {
      "category": "motion",
      "name": "Vibe Music",
      "connector": "vibe-music",
      "description": "Анализ музыки, подбор фрагмента и подгонка трека под длительность ролика.",
      "body": "Подготовьте аудиофайл и укажите длительность монтажа. Для уже загруженного трека можно передать ID сессии.",
      "check": "Проверь по списку инструментов, доступны ли music_analyze и music_smart_fit. Не загружай аудио."
    },
    {
      "category": "motion",
      "name": "Premiere Pro",
      "connector": "premiere-pro",
      "description": "Сборка ролика, работа с клипами и звуком, подготовка монтажа к экспорту.",
      "body": "Откройте Premiere Pro и нужный проект. Укажите название секвенции и формат ролика. Для Vibe Animation уточните, какую версию монтажа использовать.",
      "check": "Вызови ping для Premiere Pro. Не меняй монтаж и не запускай экспорт."
    },
    {
      "category": "motion",
      "name": "After Effects",
      "connector": "after-effects",
      "description": "Анимация слоёв, титры, эффекты и работа с композициями After Effects.",
      "body": "Откройте After Effects и панель подключения. Передайте название композиции и укажите слои, с которыми предстоит работать.",
      "check": "Вызови check_setup и сообщи, видна ли панель и отвечает ли After Effects."
    },
    {
      "category": "extra",
      "name": "Kage",
      "connector": "kage",
      "description": "Поиск референсов сайтов и компонентов интерфейса по стилю и задаче.",
      "body": "Опишите тип страницы, отрасль и нужный элемент. Можно указать продукт, который подходит по стилю.",
      "check": "Запроси list_taxonomy и проверь, доступны ли категории библиотеки."
    },
    {
      "category": "extra",
      "name": "Node.js REPL",
      "connector": "node_repl",
      "description": "Выполнение JavaScript в Codex для обработки данных и проверки локальных файлов.",
      "body": "Используйте для технических задач, например для сверки двух списков файлов. Уточните папку и какой результат нужно получить.",
      "check": "Проверь, доступен ли инструмент js, и вычисли в нём 2 + 2 без обращения к файлам и сети."
    }
  ],
  "profiles": [
    {
      "key": "banana3-one",
      "model": "Nano Banana 3",
      "category": "image",
      "description": "Доработка рендера по тексту. Выбери пропорции и разрешение от 1K до 8K.",
      "provider": "weavy",
      "images": [
        1,
        1
      ],
      "features": [
        "8k",
        "4k",
        "2k",
        "1k"
      ],
      "checked": "2026-12-21",
      "savedAs": "MCP Nano Banan 3 1 image",
      "url": "https://app.weavy.ai/tool/ag9ZiK3JhheWliIFSKJseg",
      "workflowUrl": "https://app.weavy.ai/flow/ag9ZiK3JhheWliIFSKJseg",
      "workflowName": "MCP Nano Banan 3 1 image",
      "inputs": [
        "Prompt",
        "Num Images",
        "File",
        "Resolution",
        "Aspect Ratio"
      ],
      "version": 4
    },
    {
      "key": "banana3-two",
      "model": "Nano Banana 3",
      "category": "image",
      "description": "Перенос отделки по образцу. Первым добавь рендер, вторым — референс. Разрешение выбирается.",
      "provider": "weavy",
      "images": [
        2,
        2
      ],
      "features": [
        "8k",
        "4k",
        "2k",
        "1k"
      ],
      "checked": "2026-12-21",
      "savedAs": "MCP Nano Banan 3 2 image",
      "url": "https://app.weavy.ai/tool/7gGC9CU5D8Tk8J5SdnbEZ5",
      "workflowUrl": "https://app.weavy.ai/flow/7gGC9CU5D8Tk8J5SdnbEZ5",
      "workflowName": "MCP Nano Banan 3 2 image",
      "inputs": [
        "Prompt",
        "Num Images",
        "Image 1",
        "Image 2",
        "Resolution",
        "Aspect Ratio"
      ],
      "version": 2
    },
    {
      "key": "gpt25-square-two",
      "model": "GPT Image 2.5",
      "category": "image",
      "description": "Перенос материала с референса на квадратный рендер 1:1.",
      "provider": "weavy",
      "images": [
        2,
        2
      ],
      "features": [
        "1:1"
      ],
      "checked": "2026-12-21",
      "savedAs": "Chat GPT 2.5 MCP 1*1 2 images",
      "url": "https://app.weavy.ai/tool/ltAp61X5UV4WOuvVVmHIVS",
      "workflowUrl": "https://app.weavy.ai/flow/ltAp61X5UV4WOuvVVmHIVS",
      "workflowName": "Chat GPT 2.5 MCP 1*1 2 images",
      "inputs": [
        "Prompt",
        "Num Images",
        "Image 1",
        "Image 2"
      ],
      "version": 4
    },
    {
      "key": "gpt25-square-one",
      "model": "GPT Image 2.5",
      "category": "image",
      "description": "Правка квадратного рендера 1:1 по текстовому описанию.",
      "provider": "weavy",
      "images": [
        1,
        1
      ],
      "features": [
        "1:1"
      ],
      "checked": "2026-12-21",
      "savedAs": "Chat GPT 2.5 MCP 1*1 1 image",
      "url": "https://app.weavy.ai/tool/l0RbKtpn4wYpDv0yC8nXGg",
      "workflowUrl": "https://app.weavy.ai/flow/l0RbKtpn4wYpDv0yC8nXGg",
      "workflowName": "Chat GPT 2.5 MCP 1*1 1 image",
      "inputs": [
        "Prompt",
        "Num Images",
        "image"
      ],
      "version": 7
    },
    {
      "key": "gpt25-wide-two",
      "model": "GPT Image 2.5",
      "category": "image",
      "description": "Правка широкого кадра 16:9 по второму изображению.",
      "provider": "weavy",
      "images": [
        2,
        2
      ],
      "features": [
        "16:9"
      ],
      "checked": "2026-12-21",
      "savedAs": "Chat GPT 2.5 MCP 16*9 2 imges",
      "url": "https://app.weavy.ai/tool/22moSnz8LJPB927Ocvlirj",
      "workflowUrl": "https://app.weavy.ai/flow/22moSnz8LJPB927Ocvlirj",
      "workflowName": "Chat GPT 2.5 MCP 16*9 2 imges",
      "inputs": [
        "Prompt",
        "Num Images",
        "File",
        "File"
      ],
      "version": 3
    },
    {
      "key": "gpt25-wide-one",
      "model": "GPT Image 2.5",
      "category": "image",
      "description": "Правка одного широкого кадра 16:9 по тексту.",
      "provider": "weavy",
      "images": [
        1,
        1
      ],
      "features": [
        "16:9"
      ],
      "checked": "2026-12-21",
      "savedAs": "Chat GPT 2.5 MCP 16*9 1 image",
      "url": "https://app.weavy.ai/tool/ORs9GX0PJ0dk0B3CLLujfG",
      "workflowUrl": "https://app.weavy.ai/flow/ORs9GX0PJ0dk0B3CLLujfG",
      "workflowName": "Chat GPT 2.5 MCP 16*9 1 image",
      "inputs": [
        "Prompt",
        "Num Images",
        "File"
      ],
      "version": 3
    },
    {
      "key": "gpt25-classic",
      "model": "GPT Image 2.5",
      "category": "image",
      "description": "Доработка одного рендера с пропорциями 4:3.",
      "provider": "weavy",
      "images": [
        1,
        1
      ],
      "features": [
        "4:3"
      ],
      "checked": "2026-12-21",
      "savedAs": "Chat GPT 2.5 MCP 4*3 1 image",
      "url": "https://app.weavy.ai/tool/UyD4z2L4aEzI21xgEMUxP1",
      "workflowUrl": "https://app.weavy.ai/flow/UyD4z2L4aEzI21xgEMUxP1",
      "workflowName": "Chat GPT 2.5 MCP 4*3 1 image",
      "inputs": [
        "Prompt",
        "Num Images",
        "image"
      ],
      "version": 3
    },
    {
      "key": "flux3-two",
      "model": "FLUX 3.1",
      "category": "image",
      "description": "Изменение композиции по референсу. Выбери пропорции. В схеме установлен FLUX 3.1.",
      "provider": "weavy",
      "images": [
        2,
        2
      ],
      "features": [],
      "checked": "2026-12-21",
      "savedAs": "MCP_Flux3 2 images",
      "url": "https://app.weavy.ai/tool/RmakxzZD7zMN5DCodcM8Wr",
      "workflowUrl": "https://app.weavy.ai/flow/RmakxzZD7zMN5DCodcM8Wr",
      "workflowName": "MCP_Flux3.1 2 images",
      "inputs": [
        "Prompt",
        "File",
        "File",
        "Aspect Ratio"
      ],
      "version": 3
    },
    {
      "key": "flux3-one",
      "model": "FLUX 3.1",
      "category": "image",
      "description": "Правка кадра по тексту с выбором пропорций. В схеме установлен FLUX 3.1.",
      "provider": "weavy",
      "images": [
        1,
        1
      ],
      "features": [],
      "checked": "2026-12-21",
      "savedAs": "MCP_Flux3 1 image",
      "url": "https://app.weavy.ai/tool/jmZVoe6Af6bIVdMrf3uQ8Y",
      "workflowUrl": "https://app.weavy.ai/flow/jmZVoe6Af6bIVdMrf3uQ8Y",
      "workflowName": "MCP_Flux3.1 1 image",
      "inputs": [
        "Prompt",
        "File",
        "Aspect Ratio"
      ],
      "version": 3
    },
    {
      "key": "seedream5",
      "model": "Seedream 5",
      "category": "image",
      "description": "Добавление мебели и декора в один кадр 16:9. В схеме используется Seedream 5 Pro Edit.",
      "provider": "weavy",
      "images": [
        1,
        1
      ],
      "features": [
        "16:9"
      ],
      "checked": "2026-12-21",
      "savedAs": "Seedream 5 MCP 16*9 1 image",
      "url": "https://app.weavy.ai/tool/T8UNd5MLx31Tr1pofnfmpj",
      "workflowUrl": "https://app.weavy.ai/flow/T8UNd5MLx31Tr1pofnfmpj",
      "workflowName": "Seedream 5 MCP 16*9 1 image",
      "inputs": [
        "Prompt",
        "File"
      ],
      "version": 2
    },
    {
      "key": "gpt26-square",
      "model": "GPT Image 2.6",
      "category": "image",
      "description": "Региональный апскейл и правка одного квадратного кадра. Задайте промпт и передайте один кроп. Выбор числа вариантов в текущей схеме недоступен. Перед запуском согласуйте объём и стоимость.",
      "provider": "weavy",
      "images": [
        1,
        1
      ],
      "features": [
        "1:1"
      ],
      "checked": "2026-12-23",
      "savedAs": "Chat GPT 2.6 MCP 1*1 1 image",
      "url": "https://app.weavy.ai/tool/fjWTJoMhqIPmyeeBIZD8U2",
      "workflowUrl": "https://app.weavy.ai/flow/fjWTJoMhqIPmyeeBIZD8U2",
      "workflowName": "Chat GPT 2.6 MCP 1*1 1 image",
      "inputs": [
        "Prompt",
        "Image 1"
      ],
      "version": 3,
      "contract": {
        "version": 3,
        "inputs": [
          {
            "nodeId": "503dc1bb-5c47-4117-a18e-1529eff62a6d",
            "name": "Prompt",
            "type": "text",
            "required": false
          },
          {
            "nodeId": "5e7bb719-8a55-4984-ae9c-ff2f6c1b3911",
            "name": "Image 1",
            "type": "any",
            "required": true
          }
        ],
        "outputs": [
          {
            "nodeId": "bbd521e1-6e6f-466b-91ff-a743e900043f",
            "name": "Output",
            "outputType": "image"
          }
        ]
      },
      "variants": {
        "selectable": false,
        "count": null
      }
    },
    {
      "key": "gpt26-wide",
      "model": "GPT Image 2.6",
      "category": "image",
      "description": "Замена объекта в широком рендере 16:9 по тексту.",
      "provider": "weavy",
      "images": [
        1,
        1
      ],
      "features": [
        "16:9"
      ],
      "checked": "2026-12-21",
      "savedAs": "Chat GPT 2.6 MCP 16*9 1 image",
      "url": "https://app.weavy.ai/tool/ocblYo0nOuhNg5L6YTPlgH",
      "workflowUrl": "https://app.weavy.ai/flow/ocblYo0nOuhNg5L6YTPlgH",
      "workflowName": "Chat GPT 2.6 MCP 16*9 1 image",
      "inputs": [
        "Prompt",
        "Num Images",
        "File"
      ],
      "version": 4
    },
    {
      "key": "gpt26-pair",
      "model": "GPT Image 2.6",
      "category": "image",
      "description": "Замена объекта по референсу в квадратном кадре 1:1.",
      "provider": "weavy",
      "images": [
        2,
        2
      ],
      "features": [
        "1:1"
      ],
      "checked": "2026-12-21",
      "savedAs": "Chat GPT 2.6 MCP 1*1 2 images",
      "url": "https://app.weavy.ai/tool/IZvLHT952YfY0lICNqromn",
      "workflowUrl": "https://app.weavy.ai/flow/IZvLHT952YfY0lICNqromn",
      "workflowName": "Chat GPT 2.6 MCP 1*1 2 images",
      "inputs": [
        "Prompt",
        "Num Images",
        "File",
        "File"
      ],
      "version": 7
    },
    {
      "key": "gpt26-markup",
      "model": "GPT Image 2.6",
      "category": "image",
      "description": "Правка кадра 1:1 по пометкам. В Mark Up загрузи отдельный файл с разметкой.",
      "provider": "weavy",
      "images": [
        1,
        1
      ],
      "features": [
        "markup",
        "1:1"
      ],
      "checked": "2026-12-21",
      "savedAs": "Chat GPT 2.6 MCP 1*1 1 image+mask",
      "url": "https://app.weavy.ai/tool/f8V2qrpgXJM8SqEYsrWlg4",
      "linkLabel": "С разметкой",
      "workflowUrl": "https://app.weavy.ai/flow/f8V2qrpgXJM8SqEYsrWlg4",
      "workflowName": "Chat GPT 2.6 MCP 1*1 1 image+MarkUp",
      "inputs": [
        "Prompt",
        "Num Images",
        "Image 1",
        "Mark Up"
      ],
      "version": 5
    },
    {
      "key": "gpt26-mask",
      "model": "GPT Image 2.6",
      "category": "image",
      "description": "Замена объекта в кадре 1:1. Отдельная маска задаёт границы правки.",
      "provider": "weavy",
      "images": [
        1,
        1
      ],
      "features": [
        "mask",
        "1:1"
      ],
      "checked": "2026-12-21",
      "savedAs": "Chat GPT 2.6 MCP 1*1 1 image+Mask",
      "url": "https://app.weavy.ai/tool/Csj8oDPjlSVNv0ZXfrQTkA",
      "linkLabel": "С маской",
      "workflowUrl": "https://app.weavy.ai/flow/Csj8oDPjlSVNv0ZXfrQTkA",
      "workflowName": "Chat GPT 2.6 MCP 1*1 1 image+Mask",
      "inputs": [
        "Prompt",
        "Num Images",
        "Image 1",
        "Mask"
      ],
      "version": 3
    },
    {
      "key": "banana2",
      "model": "Nano Banana 2 / 2.1",
      "category": "image",
      "description": "Правка по одному образцу с выбором пропорций и версии Nano Banana 2 или 2.1.",
      "provider": "weavy",
      "images": [
        1,
        1
      ],
      "features": [
        "4k"
      ],
      "checked": "2026-12-21",
      "savedAs": "Nano Banana 2.1. 4K",
      "url": "https://app.weavy.ai/tool/7PZ3qtSiwYBKxdQSauGLeU",
      "models": [
        "Nano Banana 2",
        "Nano Banana 2.1"
      ],
      "workflowUrl": "https://app.weavy.ai/flow/7PZ3qtSiwYBKxdQSauGLeU",
      "workflowName": "Nano Banana 2.1. 4K",
      "inputs": [
        "Prompt",
        "File",
        "Aspect Ratio",
        "Model"
      ],
      "version": 2
    },
    {
      "key": "singlefamily",
      "model": "Nano Banana 2.1",
      "category": "image",
      "description": "Подготовка первого кадра дома для SingleFamily. Настройки модели заданы в схеме.",
      "provider": "weavy",
      "images": [
        1,
        1
      ],
      "features": [],
      "checked": "2026-12-21",
      "savedAs": "Nana Banana 2.1 MCP",
      "url": "https://app.weavy.ai/tool/ieV1FEaHG0fbxwQHNvPQwL",
      "linkLabel": "SingleFamily",
      "workflowUrl": "https://app.weavy.ai/flow/ieV1FEaHG0fbxwQHNvPQwL",
      "workflowName": "Nana Banana 2.1 MCP",
      "inputs": [
        "Prompt",
        "File"
      ],
      "version": 2
    },
    {
      "key": "wan-start",
      "model": "Happy Wan",
      "category": "video",
      "description": "Анимация стартового кадра. Опиши движение камеры, выбери длительность и пропорции.",
      "provider": "weavy",
      "images": [
        1,
        1
      ],
      "features": [
        "start"
      ],
      "checked": "2026-12-21",
      "savedAs": "happy-wan_image-to-video start",
      "url": "https://app.weavy.ai/tool/LyJ1vq2qXu35JielaEpXHh",
      "linkLabel": "Стартовый кадр",
      "workflowUrl": "https://app.weavy.ai/flow/LyJ1vq2qXu35JielaEpXHh",
      "workflowName": "happy-wan_image-to-video start",
      "inputs": [
        "Prompt",
        "Duration",
        "File",
        "Aspect Ratio"
      ],
      "version": 3
    },
    {
      "key": "wan-ref",
      "model": "Happy Wan",
      "category": "video",
      "description": "Видео по ссылкам на изображения, аудио или видео. Можно настроить звук и разрешение.",
      "provider": "weavy",
      "images": [
        0,
        null
      ],
      "features": [
        "reference"
      ],
      "checked": "2026-12-21",
      "savedAs": "happy-wan_reference-to-video",
      "url": "https://app.weavy.ai/tool/ojHCFK8zGVNiQ3SLeDFVO6",
      "linkLabel": "По референсам",
      "workflowUrl": "https://app.weavy.ai/flow/ojHCFK8zGVNiQ3SLeDFVO6",
      "workflowName": "happy-wan_reference-to-video",
      "inputs": [
        "Prompt",
        "Reference Audio Urls",
        "Resolution",
        "Duration",
        "Aspect Ratio",
        "Reference Video Urls",
        "Audio",
        "Reference Image Urls"
      ],
      "version": 6
    },
    {
      "key": "wan-pair",
      "model": "Happy Wan",
      "category": "video",
      "description": "Переход между двумя кадрами. Загрузи начало в Start, финал в End.",
      "provider": "weavy",
      "images": [
        2,
        2
      ],
      "features": [
        "pair"
      ],
      "checked": "2026-12-21",
      "savedAs": "happy-wan_image-to-video start and last",
      "url": "https://app.weavy.ai/tool/c3o6bTIyIse9dansjAcpe7",
      "linkLabel": "Первый и последний кадры",
      "workflowUrl": "https://app.weavy.ai/flow/c3o6bTIyIse9dansjAcpe7",
      "workflowName": "happy-wan_image-to-video start and last",
      "inputs": [
        "Prompt",
        "Duration",
        "Start",
        "End",
        "Aspect Ratio"
      ],
      "version": 2
    },
    {
      "key": "hunyuan36-weavy",
      "model": "Hunyuan 3.6",
      "category": "3d",
      "description": "3D-модель по фото. Выбери Geometry для геометрии или Normal для модели с текстурой.",
      "provider": "weavy",
      "images": [
        1,
        1
      ],
      "features": [
        "geometry",
        "texture"
      ],
      "checked": "2026-12-21",
      "savedAs": "Hunyan 3D v 3.6",
      "url": "https://app.weavy.ai/tool/LUnOKPJGj1rsQiLSp7XfLK",
      "workflowUrl": "https://app.weavy.ai/flow/LUnOKPJGj1rsQiLSp7XfLK",
      "workflowName": "Hunyan 3D v 3.6",
      "inputs": [
        "File",
        "Generate Type"
      ],
      "version": 2
    },
    {
      "key": "tripo-direct",
      "model": "Tripo",
      "category": "3d",
      "description": "Прямой запуск через MCP в Codex по одному фото или тексту.",
      "provider": "tripo",
      "images": [
        1,
        1
      ],
      "inputs": [
        "input",
        "model",
        "scenario",
        "then",
        "output_dir"
      ],
      "checked": "2026-12-21"
    },
    {
      "key": "tripo-multi",
      "model": "Tripo",
      "category": "3d",
      "description": "Вручную в Tripo Studio. Для модели по 2–4 фото одного предмета открой Multi-view.",
      "provider": "tripo",
      "url": "https://studio.tripo3d.ai/",
      "images": [
        2,
        4
      ],
      "features": [
        "multiview"
      ],
      "checked": "2026-12-21"
    },
    {
      "model": "MCP Nano Banan 3 3 image",
      "savedAs": "MCP Nano Banan 3 3 image",
      "url": "https://app.weavy.ai/tool/S58Azgbf9SqXXnLFOlouSs",
      "description": "Объединение трёх изображений. Укажи роль каждого в промпте и выбери разрешение.",
      "category": "image",
      "version": 2,
      "inputs": [
        "Prompt",
        "Num Images",
        "Image 1",
        "Image 2",
        "Resolution",
        "Image 3",
        "Aspect Ratio"
      ],
      "provider": "weavy",
      "models": [
        "Nano Banana 3"
      ],
      "images": [
        3,
        3
      ],
      "workflowUrl": "https://app.weavy.ai/flow/S58Azgbf9SqXXnLFOlouSs",
      "workflowName": "MCP Nano Banan 3 3 image",
      "checked": "2026-12-21",
      "key": "banana3-three"
    },
    {
      "model": "pixverse_reference_MCP",
      "savedAs": "pixverse_reference_MCP",
      "url": "https://app.weavy.ai/tool/mT29cnQ4bRIhYa3dFYT0os",
      "description": "Анимация одного кадра в PixVerse V7. Опиши движение и выбери длительность.",
      "category": "video",
      "version": 6,
      "inputs": [
        "Prompt",
        "Duration",
        "File"
      ],
      "provider": "weavy",
      "workflowUrl": "https://app.weavy.ai/flow/mT29cnQ4bRIhYa3dFYT0os",
      "workflowName": "pixverse_v7_1 image_MCP",
      "checked": "2026-12-21",
      "images": [
        1,
        1
      ],
      "key": "pixverse-ref"
    },
    {
      "model": "MCP Kling 4.5 start",
      "archived": true,
      "savedAs": "MCP Kling 4.5 start",
      "url": "https://app.weavy.ai/tool/uA8YmDxFZkuWDLZxsYosBx",
      "description": "Анимация стартового кадра в Kling 4.5 Preview. Опиши движение камеры и длительность.",
      "category": "video",
      "version": 3,
      "inputs": [
        "Prompt",
        "Duration",
        "File"
      ],
      "provider": "weavy",
      "workflowUrl": "https://app.weavy.ai/flow/uA8YmDxFZkuWDLZxsYosBx",
      "workflowName": "MCP Kling 4.5 start",
      "checked": "2026-12-21",
      "images": [
        1,
        1
      ],
      "key": "kling45-start"
    },
    {
      "model": "MCP NanoBanana 3 2 images",
      "savedAs": "MCP NanoBanana 3 2 images",
      "url": "https://app.weavy.ai/tool/Ry459X5aYWAgBua16BD1Ja",
      "description": "Правка по референсу с выбором пропорций. Разрешение задано в схеме.",
      "category": "image",
      "version": 4,
      "inputs": [
        "Prompt",
        "Num Images",
        "Image 1",
        "Image 2",
        "Aspect Ratio"
      ],
      "provider": "weavy",
      "models": [
        "Nano Banana 3"
      ],
      "images": [
        2,
        2
      ],
      "linkLabel": "2 фото без выбора разрешения",
      "workflowUrl": "https://app.weavy.ai/flow/Ry459X5aYWAgBua16BD1Ja",
      "workflowName": "MCP NanoBanana 3 2 images",
      "checked": "2026-12-21",
      "key": "banana3-two-alt"
    },
    {
      "model": "MCP WAN 1080 16:9 10 сек",
      "savedAs": "MCP WAN 1080 16:9 10 сек",
      "url": "https://app.weavy.ai/tool/eNlHvXwOrMVNoEbrGFNn9S",
      "description": "Анимация одного стартового кадра. В схеме задано 10 секунд, 1080p, 16:9.",
      "category": "video",
      "version": 2,
      "inputs": [
        "Prompt",
        "File"
      ],
      "provider": "weavy",
      "workflowUrl": "https://app.weavy.ai/flow/eNlHvXwOrMVNoEbrGFNn9S",
      "workflowName": "MCP WAN 1080 16:9 10 сек",
      "checked": "2026-12-21",
      "images": [
        1,
        1
      ],
      "key": "wan1080-wide"
    },
    {
      "model": "MCP Kling Image 8K 1 image",
      "savedAs": "MCP Kling Image 8K 1 image",
      "url": "https://app.weavy.ai/tool/6VxWKJmCG6TzmJti8Jqfsx",
      "description": "Доработка изображения в Kling V4. В схеме задано 8K. Проверь размер результата.",
      "category": "image",
      "version": 3,
      "inputs": [
        "Prompt",
        "Num Images",
        "File"
      ],
      "provider": "weavy",
      "workflowUrl": "https://app.weavy.ai/flow/6VxWKJmCG6TzmJti8Jqfsx",
      "workflowName": "MCP Kling Image 8K 1 image",
      "checked": "2026-12-21",
      "images": [
        1,
        1
      ],
      "key": "kling8k-one"
    },
    {
      "model": "MCP WAN 3.0 Prime 1080 16:9",
      "savedAs": "MCP WAN 3.0 Prime 1080 16:9",
      "url": "https://app.weavy.ai/tool/VE2H3Nr6nDbpx5GqculhRY",
      "description": "Короткая анимация по стартовому кадру. В схеме задано 5 секунд, 1080p, 16:9.",
      "category": "video",
      "version": 2,
      "inputs": [
        "Prompt",
        "File"
      ],
      "provider": "weavy",
      "workflowUrl": "https://app.weavy.ai/flow/VE2H3Nr6nDbpx5GqculhRY",
      "workflowName": "MCP WAN 3.0 Prime 1080 16:9 5 сек",
      "checked": "2026-12-21",
      "images": [
        1,
        1
      ],
      "key": "wan3-prime-wide"
    },
    {
      "model": "MCP Tripo",
      "savedAs": "MCP Tripo",
      "url": "https://app.weavy.ai/tool/vPS6QpItr2UQUvnqST7Vk3",
      "description": "Tripo P2 по одному фото. В студийной схеме включены Quad, PBR, текстуры 8K и UV-развёртка. Лимит — 25 000 полигонов.",
      "category": "3d",
      "version": 3,
      "inputs": [
        "File"
      ],
      "provider": "weavy",
      "models": [
        "Tripo"
      ],
      "images": [
        1,
        1
      ],
      "workflowUrl": "https://app.weavy.ai/flow/vPS6QpItr2UQUvnqST7Vk3",
      "workflowName": "MCP Tripo",
      "checked": "2026-12-21",
      "key": "tripo-weave"
    },
    {
      "model": "Copy of Chat GPT 2.5 MCP 16*9 1 image",
      "savedAs": "Copy of Chat GPT 2.5 MCP 16*9 1 image",
      "url": "https://app.weavy.ai/tool/aCo3ErCWcv0ngMJqyqk6dW",
      "description": "Правка широкого кадра 16:9 по двум файлам. В схеме GPT Image 2.6, в названии инструмента осталось 2.5.",
      "category": "image",
      "version": 2,
      "inputs": [
        "Prompt",
        "Num Images",
        "File",
        "File"
      ],
      "provider": "weavy",
      "models": [
        "GPT Image 2.6"
      ],
      "images": [
        2,
        2
      ],
      "linkLabel": "2 фото · 16:9 · в схеме 2.6",
      "workflowUrl": "https://app.weavy.ai/flow/aCo3ErCWcv0ngMJqyqk6dW",
      "workflowName": "Chat GPT 2.6 MCP 16*9 1 image",
      "checked": "2026-12-21",
      "key": "gpt25-wide-copy"
    },
    {
      "model": "Hynyan Splitter",
      "savedAs": "Hynyan Splitter",
      "url": "https://app.weavy.ai/tool/aRYRHClx0ZTWZYUnQFYAuD",
      "description": "Разделение готовой 3D-модели на части. Выбери детализацию и формат экспорта.",
      "category": "3d",
      "version": 2,
      "inputs": [
        "File",
        "Enable Safety Checker",
        "Export Format",
        "Part",
        "Level",
        "Model",
        "Joint"
      ],
      "provider": "weavy",
      "workflowUrl": "https://app.weavy.ai/flow/aRYRHClx0ZTWZYUnQFYAuD",
      "workflowName": "Hynyan Splitter",
      "checked": "2026-12-21",
      "key": "hunyuan-splitter"
    }
  ],
  "skills": [
    {
      "name": "TheView_Furniture_Astra_6.3",
      "created": "2026-12-15",
      "startPrompt": "$theview-furniture-astra-63 Сделай полный цикл по приложенному ТЗ для зоны [название зоны]. Рабочая копия сцены — [путь к .max]. Перед оптимизацией оставь сцену открытой и дождись моего согласования образцов.",
      "body": "Подобрать, изготовить и расставить мебель по ТЗ в 3ds Max / Corona. Пройди восемь этапов от разбора задания до итогового отчёта или выбери отдельную задачу. Внутри — примеры сообщений для Codex, форма подбора и согласование ракурсов для Tripo.",
      "manual": "../index.html",
      "routes": [
        ["step1", "Полный процесс"],
        ["selection", "Подбор мебели"],
        ["creation", "Создание мебели"],
        ["setup", "Установка и обновление"],
        ["launch", "Запуск из GPT Hub"]
      ],
      "steps": ["Разбор ТЗ", "Подбор готовых моделей мебели", "Изготовление ненайденных моделей", "Текстурирование", "Согласование образцов", "Оптимизация", "Расстановка мебели", "Итоговый отчёт"],
      "overview": [
        ["Отправьте задание в Codex и укажите зону.", "Приложите ТЗ, план и референсы. Укажите путь к копии .max."],
        ["Выберите модели и сохраните решения.", "Откройте форму 01 «Подбор».", "После выбора", "Выбор в форме 01 сохранён. Проверь файлы и продолжай по моим отметкам. Архивы моделей находятся в папке [путь к папке]."],
        ["Codex подготовит образцы автоматически.", "Проверьте папку с архивами моделей.", "Для правки модели", "У [название предмета] измени [деталь] по референсу. Остальное сохрани. Покажи результат с того же ракурса."],
        ["Codex настроит материалы и подготовит рендеры.", "Сверьте рендеры с референсами из ТЗ.", "Для правки материала", "У [название предмета] скорректируй [материал и изменение]. Покажи новый рендер с тем же светом и ракурсом."],
        ["Примите образцы или отметьте правки.", "Откройте форму 02 «Образцы».", "После приёмки всех образцов", "Все образцы принимаю. Оптимизируй модели и расставь их по плану."],
        ["Codex автоматически упростит геометрию копий.", "Сравните снимки до и после в форме 02."],
        ["Проверьте положение и поворот мебели по плану.", "Откройте форму 03 «Расстановка».", "После проверки всех ракурсов", "Расстановку принимаю. Проверь финальную сцену и собери комплект с отчётом."],
        ["Сверьте комплект с ТЗ и подтвердите приёмку.", "Откройте отчёт, обе сцены .max и папку текстур.", "После проверки комплекта", "Обе сцены открываются, текстуры на месте. Комплект принимаю. Покажи список временных файлов до удаления."]
      ]
    },
    {
      "name": "TheView_Materials_Astra_6.3",
      "created": "2026-12-18",
      "startPrompt": "$theview-materials-astra-63 Зона — [название зоны]. Сцена — [путь к .max]. Подбери отделку для [поверхности] по приложенному ТЗ. Покажи материалы и границы в форме 01. После согласования назначь материалы, настрой UV и проверь результат. Остальные поверхности оставь без изменений.",
      "body": "Подбор отделки, согласование границ, создание материалов и настройка UV в 3ds Max и Corona.",
      "manual": "../materials/index.html",
      "routes": [
        ["step1", "Полный процесс"],
        ["setup", "Установка и обновление"],
        ["launch", "Запуск из GPT Hub"]
      ],
      "steps": ["Анализ ТЗ", "Подбор отделки", "Материалы и границы", "Создание материалов", "Назначение и UV", "Проверка в сцене", "Сдача"],
      "overview": [
        ["Укажите зону и путь к рабочей копии .max.", "Приложите ТЗ, план, референсы и схемы ракурсов."],
        ["Codex сверит артикулы, размеры и цвета.", "Сверьте варианты с ведомостью отделки."],
        ["Подтвердите образец и границы каждого участка.", "Откройте форму 01 «Подбор» и вкладку «Планы и развёртки».", "После сохранения решений", "Решения в форме 01 сохранены. Продолжай по согласованным участкам. По остальным учти мои комментарии."],
        ["Codex соберёт материалы и подключит карты.", "Для замены приложите карту и укажите ID участка.", "Для замены карты", "Для [ID участка] замени [название карты] на приложенную. Сохрани масштаб и раскладку."],
        ["Codex автоматически назначит материалы и настроит UV.", "Основа для раскладки — план и развёртки из ТЗ."],
        ["Сравните контрольные рендеры с референсами.", "Для правки приложите скриншот с отметкой и ID участка.", "Для правки участка", "На участке [ID] исправь [что изменить] по отметке на скриншоте. Соседние поверхности сохрани. Покажи тот же ракурс после правки."],
        ["Проверьте отделку и подтвердите приёмку.", "Откройте итоговую сцену .max и проверьте загрузку карт.", "После проверки сцены", "Сцена проверена. Отделку участков [ID участков] в зоне [название зоны] принимаю."]
      ]
    }
  ],
  "connections": {
    "weavy": {
      "name": "Figma Weave",
      "connector": "figma-direct",
      "body": "Открой ссылку на инструмент и войди в рабочий аккаунт Figma с доступом к нему. В Codex выбери прямое подключение Figma (figma-direct), авторизуйся и передай ссылку в чат. Попроси проверить версию и поля инструмента без запуска. Задавай число вариантов только при наличии соответствующего входа. Согласуй стоимость до запуска."
    },
    "tripo": {
      "name": "Tripo Studio",
      "bookmarkId": 2,
      "connector": "Tripo Studio MCP",
      "body": "В Codex уже подключён прямой MCP Tripo. Для одного фото передай файл и укажи папку для результата. Для 2–4 ракурсов используй Multi-view на сайте Tripo Studio. Перед генерацией проверь баланс и согласуй расход кредитов."
    }
  },
  "tools": [],
  "chatAccess": {
    "name": "ChatGPT",
    "url": "https://chatgpt.com/",
    "source": "https://help.openai.com/en/articles/20001354-choosing-a-model-in-chatgpt",
    "sourceLabel": "Выбор модели и доступ"
  },
  "screens": {
    "banana3-settings": {
      "file": "screens/banana3-settings.png",
      "date": "2026-12-21",
      "caption": "Настройки · nano-banana-3_edit",
      "values": {"Seed / Random":"886781 · Random вкл.","Background":"auto","Num Images":"4","Resolution":"8K","Aspect Ratio":"16:9","Output Format":"png","Thinking Level":"high","Safety Tolerance":"4","Enable Web Search":"выкл.","Limit Generations":"вкл.","Enable Image Search":"выкл."}
    },
    "flux31-settings": {
      "file": "screens/flux31-settings.png",
      "date": "2026-12-21",
      "caption": "Настройки · flux-3.1_edit-image",
      "values": {"Resolution":"4k","Aspect Ratio":"auto","Output Format":"jpeg","Safety Tolerance":"2","Enable Prompt Expansion":"выкл."}
    },
    "fota-settings": {
      "file": "screens/fota-settings.png",
      "date": "2026-12-21",
      "caption": "Настройки · Fota",
      "viewport": [0,42,234,262,234,304],
      "values": {"Num Images":"2","Resolution":"4K","Profile Ids":"не заданы","Aspect Ratio":"auto","Output Format":"png"}
    },
    "gpt26-settings": {
      "file": "screens/gpt26-settings.png",
      "date": "2026-12-21",
      "caption": "Настройки · gpt-image-2.6/sunburst/edit",
      "values": {"Quality":"max","Background":"auto","Image Size":"Custom · 4000 × 4000","Num Images":"10","Frame Count":"2","Output Format":"jpeg","Reasoning Effort":"high","Frame Duration Ms":"200","Output Compression":"100","Enable Safety Checker":"выкл."}
    },
    "seedream55-settings": {
      "file": "screens/seedream55-settings.png",
      "date": "2026-12-21",
      "caption": "Настройки · Seedream V5.5 Edit",
      "values": {"Variant":"V5.5","Output Format":"jpeg","Seed / Random":"953541 · Random вкл.","Image Size":"Match Input Image","Enhance Prompt Mode":"standard"}
    },
    "meshy75-1": {
      "file": "screens/meshy75-weave-1.png",
      "date": "2026-12-21",
      "caption": "Meshy 7.5 · Верх панели Weave",
      "values": {"Include Fingers":"выкл.","Animation Action Id":"92","Pose Mode":"не задано","Texture Model":"meshy-7","Topology":"triangle","Should Texture":"вкл.","Decimation Mode":"1","Should Remesh":"выкл.","Rigging Height Meters":"1,70","Texture Resolution":"2k","Enable Pbr":"выкл.","Origin At":"bottom","Enable Animation":"выкл.","Low Poly Detail":"high","Geometry Resolution":"standard"}
    },
    "meshy75-2": {
      "file": "screens/meshy75-weave-2.png",
      "date": "2026-12-21",
      "caption": "Meshy 7.5 · Низ панели и Add Low Poly",
      "values": {"Enable Rigging":"выкл.","Alpha Thumbnail":"выкл.","Save Pre Remeshed Model":"выкл.","Image Enhancement":"вкл.","Is A T Pose":"выкл.","Target Polycount":"30000","Skeleton Template":"mixamo","Symmetry Mode":"auto","Enable Safety Checker":"вкл.","Auto Size":"выкл.","Multi View Thumbnails":"выкл.","Add Low Poly":"выкл.","Thumbnail Resolution":"512"}
    },
    "hy-zh": {
      "file": "screens/hunyuan-zh.svg",
      "date": "2026-12-21",
      "caption": "Китайский интерфейс · Схема с переводом"
    },
    "hy-weave": {
      "file": "screens/weave-saved-dec.png",
      "viewport": [2550,974,480,48,3153,1391],
      "date": "2026-12-08",
      "caption": "Hunyuan 3.6 в Saved → Models"
    },
    "saved-dec": {
      "viewport": [12,25,1510,580,3153,1391],
      "file": "screens/weave-saved-dec.png",
      "date": "2026-12-08",
      "caption": "Saved → Models в Weave"
    },
    "saved-nov": {
      "viewport": [56,524,1148,122,1254,919],
      "file": "screens/weave-saved-nov.png",
      "date": "2026-11-05",
      "caption": "Сохранённые модели в меню Weave"
    },
    "gpt25-size": {
      "file": "screens/gpt25-size.png",
      "date": "2026-09-09",
      "caption": "Размер кадра в режиме Custom"
    },
    "gpt25-modes": {
      "file": "screens/gpt25-modes.png",
      "date": "2026-09-09",
      "caption": "Узлы Sunburst и Flare"
    }
  },
  "documentation": {
    "kling45": {"label":"Higgsfield · Сцены в Kling 4.5","url":"https://higgsfield.ai/blog/kling-4-5-multi-shot-video"},
    "seedance26": {"label":"BytePlus · Seedance 2.6","url":"https://docs.byteplus.com/en/docs/modelark/seedance-2-6"},
    "muse2": {"label":"Meta · Muse Video 2","url":"https://dev.meta.ai/docs/muse-video"},
    "pix7": {"label":"PixVerse · Руководство V7","url":"https://app.pixverse.ai/guide/pixverse-v7"},
    "magi2": {"label":"Sand AI · Промпты для MAGI-2","url":"https://sand.ai/resource/magi-2-prompt-guide/"},
    "seed55": {"label":"BytePlus · Seedream 5.5","url":"https://docs.byteplus.com/en/docs/modelark/seedream-5-5"},
    "banana": {"label":"Google · Промпты для Nano Banana","url":"https://aistudio.google.com/docs/image-generation#prompt-guide"},
    "gpt26": {"label":"OpenAI · Промпты для GPT Image 2.6","url":"https://developers.openai.com/api/docs/guides/image-prompting?model=gpt-image-2.6"},
    "gpt25": {"label":"OpenAI · Промпты для GPT Image 2.5","url":"https://developers.openai.com/api/docs/guides/image-prompting?model=gpt-image-2.5"},
    "flux": {"label":"Black Forest Labs · Правки в FLUX 3.1","url":"https://docs.bfl.ai/flux_3_1/flux31_image_edit"},
    "seed": {"label":"BytePlus · Seedream 5.0 Pro","url":"https://docs.byteplus.com/en/docs/modelark/seedream-5-0-pro"},
    "wan": {"label":"Alibaba Cloud · Промпты для Happy Wan","url":"https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide"},
    "hy36": {"label":"Tencent · Настройки Hy3D 3.6","url":"https://www.tencentcloud.com/document/product/1300/86390"},
    "meshy": {"label":"Meshy · Создание 3D-модели по фото","url":"https://docs.meshy.ai/en/webapp/image-to-3d"},
    "tripo": {"label":"Tripo · Создание модели по фото и настройки","url":"https://www.tripo3d.ai/product-doc/studio/model-generation/image-to-3d"},
    "astra": {"label":"OpenAI · Уровни рассуждения в ChatGPT и Codex","url":"https://help.openai.com/en/articles/20001516-managing-usage-with-gpt-6-astra-in-chatgpt-and-codex"},
    "gemini": {"label":"Google · Модели Gemini и уровни мышления","url":"https://support.google.com/gemini/answer/18648722?hl=ru"},
    "chat": {"label":"OpenAI · Промпты для ChatGPT","url":"https://help.openai.com/en/articles/10032626-prompt-engineering-best-practices-for-chatgpt"}
  },
  "models": [
    {
      "model": "Nano Banana 3",
      "bookmarkId": 0,
      "purpose": ["Доработка рендеров и локальные правки", "Референсы и вайб-имиджи", "Смена сезона и времени суток", "Бесшовные PBR-текстуры"],
      "usage": ["Доработать рендер", "Локально заменить предмет или отделку", "Подобрать референсы и создать вайб-имиджи", "Изменить сезон или время суток", "Собрать комплект бесшовных PBR-текстур в Gemini"],
      "comment": "Для нового ракурса опиши положение камеры и укажи, что должно остаться в кадре. При смене времени суток задай направление света и теней. На сложные правки заложи несколько генераций.",
      "savedName": "nano-banana-3_edit",
      "screenIds": [
        "saved-dec"
      ],
      "category": "image",
      "description": "Наша основная модель для изображений. Сейчас она даёт лучший результат по качеству среди моделей, с которыми мы работаем.",
      "plus": ["Высокая детализация рендеров", "Встроенный апскейл до 4K и 8K", "Пакетная генерация изображений", "Выбор площадки и способа управления"],
      "minus": ["Не всегда точно следует промпту", "Ракурс и освещение могут потребовать нескольких попыток", "Результат сильно зависит от референса"],
      "doc": "banana",
      "settingsScreen": "banana3-settings",
      "settings": {
        "Seed / Random": "Seed задаёт начальное число. Random выбирает новое при каждом запуске. Для сравнения правок отключи Random и оставь один Seed.",
        "Background": "Режим фона. Auto выбирает его автоматически, opaque делает непрозрачным. Для прозрачного фона выбери transparent и PNG.",
        "Num Images": "Число вариантов за запуск, от 1 до 4.",
        "Resolution": "Разрешение от 1K до 8K. Для 4K и 8K модель использует встроенный апскейл.",
        "Aspect Ratio": "Пропорции кадра. 16:9 даёт широкий кадр, 1:1 — квадрат.",
        "Output Format": "PNG сохраняет прозрачность и детали без потерь. JPEG обычно весит меньше.",
        "Thinking Level": "Глубина анализа перед генерацией. High помогает со сложной композицией, но требует больше вычислений.",
        "Safety Tolerance": "Строгость фильтрации контента. Шкала от 1 до 6, где 1 — самый строгий уровень.",
        "Enable Web Search": "Позволяет использовать сведения из интернета при генерации.",
        "Limit Generations": "Ограничивает каждый проход одним изображением и исключает промежуточные кадры. Число вариантов задавай в Num Images, а не в промпте.",
        "Enable Image Search": "Подключает поиск изображений Google как источник визуальных ориентиров."
      },
      "example": "Оставь камеру, геометрию и материалы без изменений. Замени полуденный свет на тёплый вечерний. Свет падает из окна слева, мягкие тени уходят вправо.",
      "access": [
        {
          "name": "Codex",
          "body": "Настрой GPT Hub и студийные скиллы, подключи MCP и заверши настройку Codex по инструкции студии. После этого укажи модель в запросе.",
          "guides": true
        },
        {
          "name": "Figma Weave",
          "body": "Открой Saved → Models в Figma Weave и выбери сохранённую модель, отмеченную на скриншоте.",
          "saved": true
        },
        {
          "name": "MCP Codex",
          "provider": "weavy",
          "toolsOnly": true,
          "body": "Выбери инструмент ниже. Передай его ссылку в Codex с подключённым Figma Weave MCP или открой инструмент напрямую в Weave. Первым загрузи рендер, затем референсы. В промпте укажи роль каждого изображения."
        },
        {
          "name": "Gemini",
          "body": "Загрузи образец материала и попроси сгенерировать весь комплект бесшовных PBR-текстур за один запрос.",
          "url": "https://gemini.google.com/",
          "source": "https://support.google.com/gemini/answer/14286560?hl=en"
        },
        {
          "name": "Google Flow",
          "body": "В Google Flow можно работать с Nano Banana 3. Есть дополнительные функции (нам они пока недоступны).",
          "url": "https://flow.google.com/"
        }
      ]
    },
    {
      "model": "GPT Image 2.6",
      "bookmarkId": 1,
      "purpose": ["Локальные правки", "Генерация вайб-имиджей", "Изменение всего изображения", "Региональный апскейл"],
      "usage": ["Внести локальные правки в рендер", "Сгенерировать вайб-имиджи", "Изменить изображение целиком", "Выполнить региональный апскейл выбранного фрагмента"],
      "comment": "После генерации посмотри на стены, пол и потолок в полном размере. На таких участках разводы заметнее всего.",
      "savedName": "gpt-image-2.6/sunburst/edit",
      "screenIds": [
        "saved-nov"
      ],
      "category": "image",
      "description": "Для точных правок по промпту и регионального апскейла.",
      "plus": ["Часто понимает промпт с первого раза", "Генерация до 4K без отдельного апскейла"],
      "minus": ["На больших однотонных поверхностях иногда появляются разводы"],
      "doc": "gpt26",
      "settingsScreen": "gpt26-settings",
      "settings": {
        "Quality": "Качество прорисовки. Max — самый высокий уровень. Размер в пикселях задаётся отдельно.",
        "Background": "Auto выбирает фон автоматически. Opaque задаёт непрозрачный фон, transparent — прозрачный. JPEG прозрачность не сохраняет.",
        "Image Size": "В Custom задай ширину W и высоту H в пикселях. Одинаковые значения дают квадрат. В режиме auto размер подбирается по исходнику.",
        "Num Images": "Число вариантов можно задать только при наличии этого поля в схеме конкретного инструмента. У регионального профиля сейчас такого поля нет.",
        "Frame Count": "Только для GIF. Количество кадров анимации, от 2 до 16. На JPEG и PNG не влияет.",
        "Output Format": "Формат файла. JPEG, PNG и WebP для изображений, GIF для анимации.",
        "Reasoning Effort": "Глубина планирования перед отрисовкой. High помогает со сложной композицией и текстом, но увеличивает время ожидания.",
        "Frame Duration Ms": "Только для GIF. Время показа каждого кадра в миллисекундах. При 200 мс сменяется 5 кадров в секунду.",
        "Output Compression": "Сжатие JPEG и WebP по шкале от 0 до 100. Влияет на размер файла и сохранность деталей. Для PNG и GIF не применяется.",
        "Enable Safety Checker": "Управляет дополнительной проверкой контента. Ограничения сервиса продолжают действовать."
      },
      "access": [
        {
          "name": "Codex",
          "body": "Настрой GPT Hub и студийные скиллы, подключи MCP и заверши настройку Codex по инструкции студии. После этого укажи модель в запросе.",
          "guides": true
        },
        {
          "name": "Figma Weave",
          "body": "Открой Saved → Models в Figma Weave и выбери сохранённую модель, отмеченную на скриншоте.",
          "saved": true
        },
        {
          "name": "MCP Codex",
          "provider": "weavy",
          "toolsOnly": true,
          "body": "Выбери инструмент ниже. Передай его ссылку в Codex с подключённым Figma Weave MCP или открой инструмент напрямую в Weave. Выбери формат 1:1 или 16:9 и число исходников. Для точных границ правки используй Mask, для пометок и стрелок — Mark Up."
        },
        {
          "name": "ImageGen в Codex",
          "body": "В ImageGen используется та же модель генерации изображений, что и в ChatGPT. В нашей настройке Codex разрешение невысокое, а для Quality выбрано medium."
        }
      ]
    },
    {
      "model": "FLUX 3.1",
      "bookmarkId": 3,
      "purpose": ["Создание вайб-имиджей", "Изменение освещения", "Смена времени года"],
      "usage": ["Создать альтернативный вариант вайб-имиджа", "Изменить освещение в готовом кадре", "Показать ту же сцену в другое время года"],
      "comment": "Если важно сохранить геометрию, сравни результат с исходным кадром.",
      "savedName": "flux-3.1_edit-image",
      "access": [
        {"name":"Figma Weave","saved":true,"body":"Выбери сохранённую модель FLUX 3.1 в Saved → Models."},
        {"name":"MCP Codex","provider":"weavy","toolsOnly":true,"body":"Выбери один файл для правки по тексту или два для работы с образцом. Обе схемы используют узел FLUX 3.1."}
      ],
      "category": "image",
      "description": "Альтернативная модель для создания вайб-имиджей, смены освещения и времени года.",
      "plus": ["Высокое качество изображений", "Характерная художественная обработка"],
      "minus": ["Не всегда сохраняет исходную геометрию сцены"],
      "doc": "flux",
      "settingsScreen": "flux31-settings",
      "settings": {
        "Resolution": "Разрешение результата. Доступны 1K, 2K и 4K.",
        "Aspect Ratio": "В режиме auto сохраняются пропорции первого изображения. Для другого кадрирования выбери формат вручную.",
        "Output Format": "JPEG для меньшего размера файла, PNG для сохранения деталей без потерь.",
        "Safety Tolerance": "Строгость фильтрации контента. У FLUX шкала от 0 до 4, где 0 — самый строгий уровень.",
        "Enable Prompt Expansion": "Автоматически дополняет промпт деталями. В выключенном режиме используется исходная формулировка."
      }
    },
    {
      "model": "Happy Wan",
      "bookmarkId": 7,
      "purpose": ["Видео для Vibe Animation и Virtual Staging", "Анимация по первому и последнему кадрам", "Анимация по референсам"],
      "usage": ["Оживить рендер для Vibe Animation", "Подготовить видео для Virtual Staging", "Построить переход между двумя кадрами или задать движение по референсу"],
      "comment": "Перед монтажом проверь видео на рывки и пропуски кадров (дроп-фреймы). Просмотри проблемные фрагменты покадрово, обработай их и ещё раз проверь плавность движения.",
      "savedName": "happy-wan_image-to-video · happy-wan_reference-to-video",
      "screenIds": [
        "saved-dec"
      ],
      "category": "video",
      "description": "Сейчас это наш основной инструмент для генерации видео.",
      "plus": ["Высокое качество видео", "Реалистичная физика движения", "Липсинк на русском языке", "Генерация видео со звуком, включая фоновые шумы и звуки действий в кадре", "Анимация по первому кадру или по первому и последнему кадрам", "Анимация по референсам — изображениям, видео и аудиофайлам", "Длительность ролика до 45 секунд"],
      "minus": ["Для сохранённой ноды Reference to Video нужны прямые ссылки на файлы. Для временного размещения рекомендуем TempFile.org.", "Модель часто нарушает последовательность кадров. В готовом видео возможны дроп-фреймы и рывки."],
      "doc": "wan",
      "settings": {
        "Prompt": "Опиши движение камеры и объектов. Для референсов укажи, что взять из каждого файла. Нумерация внутри каждого списка начинается с 1 — Image 1, Video 1, Audio 1.",
        "Duration": "Длительность готового видео от 2 до 45 секунд.",
        "Resolution": "Разрешение видео. В Weave доступны 480p, 720p и 1080p. Чем выше разрешение, тем больше деталей в кадре.",
        "Aspect Ratio": "Пропорции кадра. Adaptive подстраивается под исходный материал. Вручную можно выбрать 21:9, 16:9, 4:3, 1:1, 3:4 или 9:16.",
        "Audio": "Включает звуковую дорожку. Опиши в промпте, что слышно в кадре и на фоне, например шаги в холле и шум улицы за окном. Для немого ролика выключи Audio.",
        "Enable Safety Checker": "Включает дополнительную проверку контента. В студийных схемах этот параметр включён внутри ноды.",
        "Start Image URL": "Первый кадр в Image to Video. В готовом инструменте загрузи его в File или Start.",
        "End Image URL": "Последний кадр в Image to Video. Чтобы задать финал, выбери инструмент для двух кадров и загрузи второй в End.",
        "Reference Image URLs": "Прямые ссылки на изображения. Добавь их в том порядке, в котором упоминаешь их в промпте.",
        "Reference Video URLs": "Прямые ссылки на видео с примером движения камеры или объектов.",
        "Reference Audio URLs": "Прямые ссылки на аудиореференсы в MP3 или WAV. Это исходный звук для ориентира. За наличие звука в результате отвечает Audio."
      },
      "access": [
        {
          "name": "Figma Weave",
          "saved": true,
          "body": "В Saved → Models выбери Image to Video для анимации по кадрам или Reference to Video для работы по референсам."
        },
        {
          "name": "Ссылки на референсы",
          "body": "Если для материалов разрешён внешний доступ, загрузи изображения, видео и аудио на TempFile.org или в облако. Проверь прямые HTTPS-ссылки в приватном окне. Должен открываться сам файл без авторизации. Вставь ссылки в поля для соответствующего типа файлов и убедись, что они действуют до конца обработки.",
          "source": "https://tempfile.org/",
          "sourceLabel": "Открыть TempFile.org"
        },
        {
          "name": "MCP Codex",
          "provider": "weavy",
          "toolsOnly": true,
          "body": "Выбери инструмент по исходникам. Для всех трёх доступны Prompt, Duration и Aspect Ratio. В инструменте по референсам можно также менять Resolution и Audio. В схемах по кадрам эти параметры заданы внутри ноды."
        }
      ]
    },
    {
      "model": "Hunyuan 3.6",
      "bookmarkId": 8,
      "category": "3d",
      "purpose": ["3D-модель по 1–8 фотографиям", "Разделение на детали и UV-развёртка", "Создание моделей со скиллами"],
      "description": "Создаёт 3D-модель предмета по фотографии или серии ракурсов.",
      "plus": [
        "По нашей оценке, сейчас даёт лучшее качество 3D-моделей по фото",
        "Строит модель по одному фото или по серии из 2–8 ракурсов",
        "Создаёт PBR-текстуры до 8K с картами металличности (Metallic) и шероховатости (Roughness)",
        "Готовую модель можно разделить на детали и сделать для них UV-развёртку",
        "Можно задать от 1 000 до 2 000 000 полигонов"
      ],
      "minus": ["В Figma Weave доступен только один ракурс"],
      "usage": ["Создать 3D-модель предмета по фотографиям", "Собрать со скиллом модель для сцены и подготовить её детали к текстурированию"],
      "comment": "Разделение на детали и UV-развёртка выполняются после генерации. Для разделения в Weave Tools открой Hynyan Splitter. На сайте Tencent ищи 组件拆分 для разделения и UV 展开 для развёртки.",
      "doc": "hy36",
      "savedName": "hunyuan-3d/v3.6/image-to-3d",
      "screenIds": ["hy-weave"],
      "access": [
        {"name":"Figma Weave","saved":true,"body":"В Saved → Models выбери Hunyuan 3.6. Загрузи одно фото."},
        {"name":"MCP Codex","provider":"weavy","toolsOnly":true,"body":"Для работы со скиллом передай одно фото и ссылку на Weave Tool. Используй подключение figma-direct."},
        {"name":"Сайт Tencent · 中文","url":"https://3d.hunyuan.tencent.com/","body":"Для входа по почте выбери 登录 → 邮箱. Для нескольких ракурсов ищи 图生3D и 多视图. Для 3.6 заявлено 5 бесплатных генераций в день. Проверь остаток после входа в аккаунт.","source":"https://www.uied.cn/posts/922355","sourceLabel":"Условия бесплатного доступа"}
      ],
      "settingsScreen": "hy-zh",
      "settingsSections": {
        "File": "При запуске в Weave",
        "Face Count": "Внутри схемы Weave",
        "Ракурсы": "Параметры модели по документации Tencent"
      },
      "settings": {
        "File": "Одно фото предмета. Выбери ракурс, где видны силуэт и важные детали.",
        "Generate Type": "Normal создаёт модель с текстурами. Geometry оставляет только геометрию и отключает все параметры текстур.",
        "Face Count": "Целевое число полигонов от 1 000 до 2 000 000. Чем оно выше, тем больше мелких деталей и тяжелее сетка. В схеме стоит 2 000 000.",
        "Face Strict Mode": "Включи, чтобы строго задать число полигонов. В схеме выключено, поэтому модель может менять плотность сетки для сохранения формы.",
        "Enable PBR": "Включено. Добавляет карты материала, в том числе Metallic и Roughness. При выключении в режиме Normal остаётся цветная текстура.",
        "Texture Resolution": "2K, 4K или 8K. В схеме выбрано 8K. Более крупная карта сохраняет мелкий рисунок материала и занимает больше памяти.",
        "Texture Format": "В схеме выбран JPEG. PNG сохраняет текстуру без потерь. Для экспорта карт Tencent также поддерживает WebP.",
        "Seamless Texture": "Включи для менее заметных швов на стыках UV. В схеме выключено, приоритет у мелких деталей.",
        "Bake Lighting": "Выключено, чтобы освещать предмет в сцене заново. При включении свет и тени с фотографии сохранятся в текстуре.",
        "AO Strength": "Сила затемнения в углублениях от 0 до 1. В схеме стоит 0. По документации Tencent параметр действует только для нескольких ракурсов в Normal.",
        "Ракурсы": "Первое фото — вид спереди. Можно добавить до семи видов того же предмета сзади, слева, справа, сверху, снизу и под 45° спереди слева и справа.",
        "Фото": "Основной вид — JPG, PNG или WebP, от 128 до 5 000 пикселей по каждой стороне. Дополнительные виды — JPG или PNG, каждая сторона больше 128 и меньше 5 000 пикселей.",
        "Передача фото": "В документации Tencent для основного вида указаны два варианта. По ссылке (image_url) — файл меньше 10 МБ, в Base64 (image_base64) — до 6 МБ. Для серии укажи ссылку на вид спереди и по одному фото на каждый дополнительный ракурс (multi_view_images).",
        "Prompt": "В режиме 文生3D вместо фото вводят описание на китайском до 1 024 символов. С фотографиями этот параметр не совмещается.",
        "Style": "Только для текста. Можно оставить без стилизации или выбрать сине-белый фарфор, китайский стиль, скульптуру, мультфильм или киберпанк.",
        "Result Format": "По умолчанию Normal возвращает OBJ и GLB, Geometry — GLB. Для другого формата можно выбрать один из трёх вариантов — FBX, STL или USDZ."
      }
    },
    {
      "model": "Meshy 7.5",
      "bookmarkId": 10,
      "category": "3d",
      "purpose": ["Альтернатива Hunyuan для моделей по фото", "2–4 ракурса в Figma Weave", "High Poly и Low Poly за один запуск"],
      "description": "Используем как альтернативу Hunyuan, особенно когда нужно собрать предмет по нескольким фото прямо в Weave.",
      "plus": [
        "В Figma Weave можно добавить 2–4 фотографии одного предмета с разных сторон",
        "Add Low Poly создаёт сразу две версии — детализированную High Poly и облегчённую Low Poly с UV-развёрткой и запечённой картой нормалей",
        "Можно перестроить сетку, выбрать топологию и сгенерировать PBR-текстуры"
      ],
      "minus": [
        "Для Low Poly цветные текстуры нужно создавать отдельно",
        "Для Low Poly можно выбрать уровень детализации, но нельзя задать точное число полигонов"
      ],
      "usage": [
        "Воссоздать мебель по фото, когда для формы спинки, опор и боковин важны разные ракурсы",
        "Получить за один запуск подробную модель для крупного плана и лёгкую версию для общей сцены"
      ],
      "comment": "На скриншоте Add Low Poly выключен. Для двух версий включи его внизу панели. Low Poly Detail задаёт детализацию облегчённой копии. Should Remesh перестраивает сетку основной модели.",
      "access": [
        {"name":"Figma Weave","body":"В узел Meshy 7.5 Multi-Image to 3D добавь от 2 до 4 фото одного предмета. Первым поставь вид спереди, затем добавь боковые виды и вид сзади. Для одного фото используй режим Image to 3D.","source":"https://docs.meshy.ai/en/api/multi-image-to-3d","sourceLabel":"Meshy · Параметры Multi-Image to 3D"}
      ],
      "doc": "meshy",
      "settingsScreens": ["meshy75-1", "meshy75-2"],
      "settingsSections": {
        "Add Low Poly": "High Poly и Low Poly",
        "Geometry Resolution": "Форма и сетка",
        "Should Texture": "Текстуры и материалы",
        "Auto Size": "Размер и превью",
        "Enable Rigging": "Персонажи и анимация"
      },
      "settings": {
        "Add Low Poly": "Включи, чтобы вместе с High Poly получить облегчённую копию. Карта нормалей передаёт мелкие детали исходной поверхности на более простой сетке.",
        "Low Poly Detail": "Работает при включённом Add Low Poly. High точнее повторяет форму, Low даёт меньше полигонов.",
        "Geometry Resolution": "Детализация геометрии. Standard подходит для проверки формы. 2K и 4K лучше передают мелкий рельеф, но увеличивают размер сетки.",
        "Image Enhancement": "Улучшает исходные фото перед построением модели. Может изменить детали предмета. Отключи, если важна точность исходника.",
        "Should Remesh": "Перестраивает сетку основной модели. Включи для управления её топологией и числом полигонов.",
        "Topology": "При ремеше Triangle создаёт треугольники, Quad — преимущественно четырёхугольники.",
        "Decimation Mode": "Адаптивное упрощение при ремеше. От 1 (максимум деталей) до 4 (самая лёгкая сетка). Если режим задан, он имеет приоритет над Target Polycount.",
        "Target Polycount": "Целевое число полигонов при ремеше без Decimation Mode. Фактическое число зависит от формы предмета.",
        "Save Pre Remeshed Model": "Дополнительно сохраняет исходную сетку в GLB до ремеша.",
        "Symmetry Mode": "Устаревшая настройка симметрии. По документации Meshy на результат больше не влияет.",
        "Should Texture": "Добавляет текстуры основной модели. Для проверки одной геометрии можно выключить.",
        "Texture Model": "Выбирает модель для создания текстур. На скриншоте для геометрии Meshy 7.5 используется текстурная модель Meshy 7.",
        "Texture Resolution": "Разрешение цветовой карты. При Texture Model = meshy-7 доступны 2K, 4K и 8K. Чем выше разрешение, тем лучше виден мелкий рисунок материала.",
        "Enable Pbr": "Добавляет к базовому цвету карты металличности, шероховатости и нормалей.",
        "Auto Size": "Оценивает реальную высоту предмета и масштабирует основную модель. Сверь габариты с размерами из ТЗ.",
        "Origin At": "При включённом Auto Size ставит опорную точку у основания (Bottom) или в центре (Center).",
        "Alpha Thumbnail": "Создаёт дополнительное превью с прозрачным фоном.",
        "Multi View Thumbnails": "Создаёт превью готовой модели с четырёх сторон. Исходные ракурсы добавляют на входе узла.",
        "Thumbnail Resolution": "Размер превью в пикселях — 512 или 1 024. На детализацию модели не влияет.",
        "Enable Safety Checker": "Включает проверку входных материалов на допустимость содержимого.",
        "Enable Rigging": "Создаёт скелет персонажа для анимации. Для мебели оставь выключенным.",
        "Rigging Height Meters": "Задаёт рост персонажа в метрах при создании скелета.",
        "Skeleton Template": "Определяет структуру и названия костей скелета, например Mixamo.",
        "Include Fingers": "Добавляет кости пальцев при создании скелета персонажа.",
        "Pose Mode": "Задаёт начальную позу персонажа. В A-позе руки опущены под углом, в T-позе разведены горизонтально.",
        "Is A T Pose": "Устаревший переключатель позы. Для выбора позы используй Pose Mode.",
        "Enable Animation": "Добавляет анимацию персонажу со скелетом. Для мебели оставь выключенным.",
        "Animation Action Id": "Номер движения из библиотеки Meshy. Применяется при включённой анимации."
      }
    },
    {
      "model": "Tripo",
      "bookmarkId": 12,
      "category": "3d",
      "purpose": ["Мебель по фото прямо в Codex через MCP", "Кресла и диваны по 2–4 ракурсам в Tripo Studio", "Подготовка сетки для ручной правки"],
      "description": "Для создания 3D-модели по фото у нас есть прямой доступ к Tripo через MCP в Codex.",
      "plus": [
        "Можно передать фото прямо в Codex и сохранить готовую модель в папку проекта",
        "В Tripo Studio несколько ракурсов помогают точнее передать форму спинки, подлокотников и опор",
        "В Tripo P2 можно задать число полигонов и выбрать четырёхугольную сетку для дальнейшей правки"
      ],
      "minus": [
        "По нашей оценке, качество моделей по фото немного уступает Hunyuan",
        "Готовый инструмент Weave и прямой MCP в Codex принимают по одному фото за запуск"
      ],
      "usage": [
        "Создать модель предмета мебели по одному фото в том же чате, где работаешь со скиллом",
        "Восстановить форму кресла или дивана по нескольким ракурсам в Tripo Studio",
        "Подготовить сетку для доработки в 3ds Max"
      ],
      "comment": "«MCP Tripo» — название готового инструмента в Weave. Для прямого запуска в Codex попроси использовать Tripo через MCP. Для мебели сверь с референсом габариты, высоту сиденья, опоры и профиль спинки.",
      "doc": "tripo",
      "savedName": "tripo3d/p2/image-to-3d",
      "screenIds": ["saved-nov"],
      "access": [
        {"name":"MCP Codex","body":"Tripo уже подключён напрямую через MCP. Прикрепи фото или укажи путь к нему, назови модель и папку для результата. Ссылка на Weave не нужна.","source":"https://developers.tripo3d.ai/en/docs/cli","sourceLabel":"Tripo · MCP и сценарии"},
        {"name":"Figma Weave","provider":"weavy","saved":true,"body":"Для одного фото открой готовый инструмент «MCP Tripo». Чтобы изменить сетку или текстуры, выбери сохранённый узел Tripo P2 в редакторе.","source":"https://developers.tripo3d.ai/en/models/p2","sourceLabel":"Tripo P2 · Параметры модели"},
        {"name":"Tripo Studio","url":"https://studio.tripo3d.ai/","body":"Для нескольких фото открой 3D Workspace → Smart Mesh → Multi-view. Распредели ракурсы одного предмета по сторонам.","source":"https://www.tripo3d.ai/product-doc/studio/model-generation/multi-view-to-3d","sourceLabel":"Tripo Studio · Несколько ракурсов"}
      ],
      "settingsSections": {
        "input": "MCP Codex · Прямой запуск",
        "File": "Figma Weave · Геометрия Tripo P2",
        "Texture": "Figma Weave · Текстуры и экспорт",
        "Multi-view": "Tripo Studio · Ракурсы и геометрия",
        "Texture Quality · Studio": "Tripo Studio · Материалы и экспорт"
      },
      "settings": {
        "input": "Прикрепи одно фото, дай путь к файлу или ссылку на изображение. Также можно передать текстовое описание или ID существующей задачи Tripo.",
        "model": "Выбери tripo-p2 для редактируемой сетки с поддержкой Quad, tripo-v3.1 для детальной геометрии или tripo-p1 для треугольной сетки предыдущего поколения.",
        "scenario": "Необязательный набор настроек под задачу. film — работа с кадром, game-pc и game-mobile — игры для ПК и телефона, ar-web — AR и веб, anim — анимация, print — 3D-печать, toy — игрушки.",
        "then": "Дополнительные действия по порядку. Например, texture добавляет текстуры, rig создаёт скелет, convert:fbx конвертирует модель в FBX. Каждый шаг выполняется отдельно.",
        "output_dir": "Папка для модели и превью. Укажи её в запросе, чтобы сохранить результат в проекте.",
        "File": "Единственное поле при запуске готового Weave Tool. Передай одно фото, где хорошо видны силуэт и опоры. Остальные настройки находятся внутри узла. Ниже указаны значения из студийной схемы.",
        "Quad": "Включено. В сетке преобладают четырёхугольники, которые удобно редактировать. При выключении модель строится из треугольников.",
        "Face Limit": "В схеме стоит 25 000. Это верхняя граница числа полигонов. P2 поддерживает до 25 000 четырёхугольников или до 50 000 треугольников.",
        "Model Seed": "В схеме не задан. Зафиксируй число, чтобы повторить геометрию с тем же фото и настройками. Измени его для другого варианта формы.",
        "Auto Size": "Включено. Tripo оценивает размер предмета в метрах. Проверь масштаб по габаритам из ТЗ.",
        "Texture": "Включено. Добавляет текстуры. Для чистой геометрии выключи и Texture, и PBR.",
        "PBR": "Включено. Добавляет карты материала, включая металличность и шероховатость. При включённом PBR модель создаёт текстуры даже при выключенном Texture.",
        "Texture Quality": "В схеме выбран Extreme (8K). Fast ускоряет расчёт, Standard даёт базовую детализацию, Detailed лучше передаёт мелкий рисунок материала.",
        "Texture Version": "В схеме выбрана v3.5-20260815. Версия отвечает за создание текстур и поддерживает Fast и Delight.",
        "Texture Seed": "В схеме не задан. При фиксированном Model Seed меняй Texture Seed, чтобы получить другой вариант материала на той же форме.",
        "Delight": "Включено. Убирает из текстуры свет и тени исходного фото, чтобы предмет можно было заново осветить в сцене.",
        "Export UV": "Включено. Сохраняет UV-развёртку для наложения и правки текстур.",
        "Export Orientation": "Задаёт направление лицевой стороны при экспорте. В схеме выбрано +X. Другие направления — −X, +Y и −Y.",
        "Multi-view": "Загрузи 2–4 фото. Начни с вида спереди и сбоку, затем добавь задний и второй боковой виды. Используй одинаковый масштаб и освещение.",
        "AI Model": "Smart Mesh (Clean Topology) подходит для редактируемой сетки P2. HD Model (Best Quality) сохраняет больше мелких деталей. Доступные настройки зависят от версии.",
        "Topology": "В P2 выбирай Quad для ручной правки или Triangle для статичного объекта. H3.5 Preview создаёт только треугольники. В H3.1 доступны оба варианта.",
        "Polycount": "В P2 можно задать от 500 до 25 000 четырёхугольников или до 50 000 треугольников. В H3.5 Preview по одному фото — от 500 до 5 млн треугольников.",
        "Ultra": "Режим максимальной детализации в H3.1. Используй для крупного плана, когда важны мелкие элементы формы.",
        "Texture Quality · Studio": "В P2 открой Texture после генерации сетки. В H3.5 Preview материалы создаются вместе с геометрией. Выбери 2K, 4K или 8K в зависимости от тарифа и крупности кадра.",
        "PBR · Studio": "Добавляет к базовому цвету карты нормалей, шероховатости и металличности для настройки материала в сцене.",
        "Remove Lighting": "Убирает освещение референса из цвета материала. Включи для рендера со своим светом.",
        "Smart UV": "После генерации позволяет расставить швы и развернуть сетку для текстурирования.",
        "Export": "Выбери формат под дальнейшую работу. Для передачи в 3ds Max можно использовать FBX или OBJ. Также доступны GLB, USDZ, STL и 3MF."
      }
    },
    {
      "model": "GPT-6.3 Astra",
      "bookmarkId": 13,
      "levels": {"reasoning": 3, "speed": 2},
      "category": "chat",
      "purpose": ["Основная модель для работы со скиллами", "Задачи с подключёнными программами", "Обычно выбираем Light или Medium"],
      "description": "Astra — наша основная модель ChatGPT для большинства задач, где нужно работать с другими программами. Обычно используем Light или Medium.",
      "plus": [
        "Ведёт задачу от разбора ТЗ до проверки результата в подключённой программе",
        "Сопоставляет планы, комментарии и файлы проекта",
        "Глубину рассуждения можно менять в ходе работы"
      ],
      "minus": [
        "На высоких уровнях ответ может занять больше времени и потратить больше лимита",
        "Повышение уровня не даёт доступа к файлам и программам без подключения"
      ],
      "usage": [
        "Запустить студийный скилл и выполнить несколько связанных действий в программе",
        "Сверить ТЗ с планом и правками перед изменением сцены",
        "Проверить результат работы в программе по исходным требованиям"
      ],
      "comment": "Начни с Light для понятной правки или Medium для нескольких шагов. Если результат неудовлетворительный, сначала проверь исходники и доступ к программе. Повышай уровень, когда сложность в самом решении.",
      "doc": "astra",
      "settings": {
        "Уровень рассуждения": "Определяет, сколько времени модель может потратить на обдумывание и проверку решения. Доступные уровни зависят от тарифа и интерфейса.",
        "Light · Лёгкий": "Для короткой задачи с понятным результатом. Например, найти объект в сцене или проверить один параметр. В командной строке называется Low.",
        "Medium · Средний": "Для обычной работы со скиллами. Например, сопоставить ТЗ с планом, внести правки в сцену и проверить их.",
        "High · Высокий": "Для задач с несколькими ограничениями. Полезен, когда в ТЗ и на плане разные размеры и нужно разобраться в причине.",
        "Extra High · Очень высокий": "Для сложной проверки цепочки действий. Например, выяснить, на каком этапе переноса модели между программами изменился масштаб.",
        "Max · Максимальный": "Даёт больше времени на анализ трудной задачи, если предыдущего уровня не хватило. Для обычных правок избыточен.",
        "Ultra": "Может распределять независимые части большой задачи между несколькими агентами. На тарифе ChatGPT Pro этот вариант может называться Pro."
      },
      "example": "Сверь ТЗ с планом и открытой сценой 3ds Max. Для каждого расхождения укажи объект, размер на плане и размер в сцене. Пока ничего не меняй.",
      "access": [
        {"name":"Codex","body":"Выбери GPT-6.3 Astra и уровень Light или Medium. Для работы со скиллом открой папку проекта и проверь подключение нужной программы.","guides":true},
        {"name":"ChatGPT","body":"Выбери GPT-6.3 Astra в меню модели. Если есть вкладки Chat и Work, открой Work. Для сравнения уровней сначала выбери Astra по имени."}
      ]
    },
    {
      "model": "GPT-6.2 Sol",
      "bookmarkId": 14,
      "category": "chat",
      "purpose": ["Ждём обновления"],
      "description": "Ждём обновления GPT-6.2 Sol.",
      "plus": ["Удобно разбирать переписку и группировать правки по ракурсам"],
      "minus": ["Перед разбором правок нужно уточнить, какая версия задания согласована"],
      "usage": ["Разобрать бриф и выделить правки из переписки", "Составить черновик ответа клиенту"],
      "comment": "Для задач с программами сейчас выбираем Astra, для быстрого обсуждения — Terra.",
      "doc": "chat",
      "access": [
        {"name":"ChatGPT","body":"Доступность GPT-6.2 Sol можно проверить в меню моделей."}
      ]
    },
    {
      "model": "GPT-6.1 Terra",
      "bookmarkId": 15,
      "levels": {"reasoning": 1, "speed": 3},
      "category": "chat",
      "purpose": ["Быстрые ответы и короткие обсуждения", "Небольшие задачи, когда важна скорость", "Разовые запросы к подключённым сервисам"],
      "description": "Выбираем Terra, когда нужен быстрый ответ или короткое действие с подключённым инструментом.",
      "plus": ["Быстро помогает обсудить идею и уточнить детали", "Подходит для небольших задач с доступными в чате приложениями"],
      "minus": ["Доступ к нужному инструменту зависит от настроек чата", "Мелкие пометки на скриншоте можно пропустить"],
      "usage": ["Быстро обсудить правку или сравнить два варианта", "Собрать пометки со скриншота в короткий список", "Получить конкретные сведения из подключённого сервиса"],
      "comment": "Для короткого запроса выбираем Terra. Для работы со скиллом в несколько этапов обычно используем Astra.",
      "doc": "chat",
      "settings": {
        "Инструмент": "Укажи подключённую программу и одно конкретное действие, которое нужно выполнить.",
        "Формат ответа": "Попроси короткий вывод или список правок. Для разбора мелких пометок приложи крупный фрагмент."
      },
      "example": "Сверь пометки на скриншоте со списком задач в подключённом приложении. Коротко перечисли только новые правки.",
      "access": [
        {"name":"ChatGPT","body":"Выбери GPT-6.1 Terra, если она доступна в меню моделей. Для работы с внешним сервисом проверь, что он подключён в этом чате."}
      ]
    },
    {
      "model": "Gemini 4 Helium",
      "bookmarkId": 24,
      "levels": {"reasoning": 2, "speed": 3},
      "category": "chat",
      "purpose": ["Подбор промптов для изображений и текстур", "Генерация и правки в Gemini", "Быстрое обсуждение идей"],
      "description": "Для большинства обсуждений, генераций и правок изображений в Gemini нам хватает лёгкой модели в режиме «Авто» или Helium с низким либо средним уровнем мышления.",
      "plus": ["Помогает описать материал, свет и характер правки по референсу", "Удобно обсуждать результат и уточнять запрос в том же чате"],
      "minus": ["В режиме «Авто» Gemini сам выбирает модель и глубину рассуждений", "Сложную задачу с большим числом условий стоит попробовать в Neon"],
      "usage": ["Подобрать промпт, когда не получается нужная текстура или изображение", "Объяснить, что изменить на рендере и что оставить без изменений", "Обсудить идею и быстро проверить варианты"],
      "comment": "По нашему опыту, Gemini часто лучше других подбирает формулировки для Nano Banana. Покажи референс, исходный промпт и неудачный результат. Попроси найти расхождение и переписать запрос.",
      "doc": "gemini",
      "settings": {
        "Авто": "Gemini сам выбирает Helium или более лёгкую модель. Подходит для быстрых обсуждений и простых правок.",
        "Низкий": "Для короткого ответа, описания референса или точечной правки промпта.",
        "Средний": "Для сравнения исходника с результатом и уточнения нескольких условий в одном запросе.",
        "Высокий": "Для подробного разбора сложной задачи. Уровень мышления влияет на анализ запроса. За создание и редактирование картинки в Gemini отвечает Nano Banana."
      },
      "example": "На первом фото образец дерева, на втором — результат генерации. Вместо равномерного рисунка появились тёмные полосы. Сравни изображения и перепиши мой промпт для бесшовной текстуры. Сохрани цвет и масштаб волокон.",
      "access": [
        {"name":"Gemini","url":"https://gemini.google.com/","body":"В приложении Gemini выбери «Авто» или Helium. Для доработки промпта приложи референс и результат прошлой попытки.","source":"https://support.google.com/gemini/answer/14286560?hl=ru","sourceLabel":"Google · Создание и редактирование изображений"}
      ]
    },
    {
      "model": "Gemini 4 Neon",
      "bookmarkId": 25,
      "levels": {"reasoning": 3, "speed": 2},
      "category": "chat",
      "purpose": ["Сложные задачи в приложениях Gemini", "Сравнение нескольких референсов", "Разбор противоречий в промпте"],
      "description": "Более мощную модель Neon пробуем для сложных задач в Gemini, когда Helium упускает важное условие или не удаётся подобрать рабочий промпт.",
      "plus": ["Помогает сопоставить несколько референсов и требований", "Подходит для последовательного разбора неудачных генераций"],
      "minus": ["Глубокий анализ расходует больше лимита", "Доступ к Neon и уровням мышления зависит от тарифа"],
      "usage": ["Разобраться, почему при смене материала меняется геометрия предмета", "Разделить требования к форме, фактуре и свету по разным референсам", "Составить промпт для сложной правки с несколькими ограничениями"],
      "comment": "Для обычного обсуждения или одной правки достаточно Helium или режима «Авто». Neon стоит попробовать, когда нужно разобраться в причинах ошибки.",
      "doc": "gemini",
      "settings": {
        "Низкий": "Для короткого уточнения в текущем обсуждении.",
        "Средний": "Для сопоставления нескольких изображений и подготовки общего запроса.",
        "Высокий": "Для поэтапного анализа противоречий. Попроси сначала объяснить, что мешает получить нужный результат, затем предложить новую формулировку."
      },
      "example": "Первое фото задаёт форму кресла, второе — фактуру ткани, третье — освещение. В прошлой генерации изменилась спинка. Найди неоднозначность в моём промпте и перепиши его так, чтобы сохранить геометрию первого фото.",
      "access": [
        {"name":"Gemini","url":"https://gemini.google.com/","body":"Выбери Neon в меню моделей Gemini, если эта модель доступна в аккаунте. Приложи референсы и укажи, что нужно взять из каждого."}
      ]
    },
    {
      "model": "Seedream V5.5 Edit",
      "bookmarkId": 17,
      "category": "image",
      "purpose": ["Генерация новых изображений и референсов", "Создание вайб-имиджей"],
      "description": "Встроенная модель Figma Weave для кадров с выразительной художественной обработкой.",
      "plus": ["Очень точно следует промпту", "Создаёт художественно выразительные изображения", "Хорошо передаёт заданные в промпте эффекты камеры, включая глубину резкости и боке"],
      "minus": ["Максимальное разрешение в Weave — 2K", "При правках не всегда сохраняет исходную геометрию сцены"],
      "usage": ["Сгенерировать новое изображение по описанию", "Подготовить референсы", "Создать вайб-имидж"],
      "comment": "После генерации вайб-имиджа желательно сделать апскейл выбранного кадра.",
      "doc": "seed55",
      "settingsScreen": "seedream55-settings",
      "settings": {
        "Variant": "Версия модели, которая выполняет правку. Для показанного варианта выбери V5.5.",
        "Output Format": "JPEG обычно даёт меньший файл. PNG сохраняет детали без потерь.",
        "Seed / Random": "Random задаёт новое начальное число при каждом запуске. Для сравнения вариантов с одним Seed отключи Random.",
        "Image Size": "Подбирает размер результата по исходному изображению. Чтобы изменить формат, выбери другой размер.",
        "Enhance Prompt Mode": "Режим улучшения промпта. Standard делает упор на качество и занимает больше времени, fast обрабатывает запрос быстрее."
      },
      "access": [
        {"name":"Figma Weave","body":"Открой встроенную модель Seedream V5.5 Edit и выбери V5.5 в поле Variant."}
      ]
    },
    {
      "model": "Fota",
      "bookmarkId": 18,
      "category": "image",
      "purpose": ["Генерация людей", "Интеграция людей в рендеры"],
      "description": "Используем Fota, чтобы создавать реалистичные изображения людей и вписывать их в наши рендеры.",
      "plus": ["Очень реалистичные лица", "Естественная текстура кожи"],
      "minus": ["Чтобы применить конкретный профиль, нужен его идентификатор"],
      "usage": ["Сгенерировать людей для сцены", "Добавить людей в готовый рендер"],
      "comment": "В Saved выбери вариант Fota со знаком «+».",
      "savedName": "Fota",
      "settingsScreen": "fota-settings",
      "settings": {
        "Num Images": "Сколько вариантов изображения создать за запуск.",
        "Resolution": "Разрешение результата. При 4K изображение крупнее, чем при 1K.",
        "Profile Ids": "Идентификаторы созданных профилей для персонализации. Add another добавляет поле для следующего ID.",
        "Aspect Ratio": "Пропорции кадра. Auto оставляет выбор модели, вручную можно задать нужное соотношение сторон.",
        "Output Format": "PNG сохраняет детали без потерь. JPEG обычно даёт файл меньшего размера."
      },
      "access": [
        {"name":"Figma Weave","saved":true,"body":"В сохранённых моделях выбери вариант со знаком «+»."}
      ]
    },
    {
      "model": "Kling 4.5",
      "bookmarkId": 19,
      "category": "video",
      "purpose": ["Повседневные задачи Vibe Animation", "Анимация по первому кадру", "Переход от первого кадра к последнему"],
      "description": "Относительно недорогая модель для повседневных задач Vibe Animation. В студии используем Kling 4.5 Preview через Higgsfield.",
      "plus": ["Подходит для большого объёма вайб-контента при ограниченном бюджете", "Хорошо анимирует один кадр и строит переход между первым и последним кадрами", "Позволяет проверить движение камеры и монтаж на черновике", "Генерирует звук вместе с видео, включая фоновые эффекты"],
      "minus": ["При работе по референсам результат менее стабилен, могут появляться артефакты", "Мелкие предметы могут исчезать или меняться между планами", "В Higgsfield у версии 4.5 Preview максимальное разрешение — 1080p"],
      "usage": ["Собрать серию коротких вайб-анимаций из рендеров", "Оживить один вид или связать два согласованных ракурса", "Проверить темп и склейки на черновике"],
      "comment": "Для предсказуемого движения начни с первого кадра или пары кадров. Если нужен финал в 4K, для результата 4.5 Preview потребуется апскейл. Прямая генерация в 4K доступна в Kling 4.0.",
      "reviews": [
        {
          "label": "Девять планов за 45 секунд",
          "url": "https://www.reddit.com/r/KlingAI_Videos/comments/1yj88gs/kling_45_preview_45s_from_a_single_text_prompt_9/"
        },
        {
          "label": "Движение и мимика в сценах с людьми",
          "url": "https://papiboom.ai/guides/kling-4-5-preview"
        }
      ],
      "doc": "kling45",
      "settings": {
        "Draft / Resolution": "Draft создаёт черновик в 480p. После проверки движения и склеек можно подготовить финал в 1080p.",
        "Duration": "Длительность от 3 до 45 секунд. Для нескольких планов укажи их границы в промпте.",
        "Start / End": "Первый и последний кадры задают границы движения.",
        "Image References": "До 10 изображений персонажей, предметов или локации. Этот режим используется отдельно от первого и последнего кадров.",
        "Aspect Ratio": "Auto или фиксированные пропорции, например 16:9 для горизонтального ролика.",
        "Звук в промпте": "Опиши звуки действий и фоновую атмосферу сцены, например шум листвы при пролёте над двором."
      },
      "access": [
        {
          "name": "Higgsfield",
          "url": "https://higgsfield.ai/kling/4-5",
          "body": "Выбери Kling 4.5 Preview. В студии используем эту модель только через Higgsfield."
        }
      ]
    },
    {
      "model": "Seedance 2.6",
      "bookmarkId": 20,
      "category": "video",
      "purpose": ["Платные анимации. Остальные — только с одобрения тимлида", "Финальные видео до 4K", "Проверка движения на черновиках Flash"],
      "description": "По оценке студии, сейчас это самая качественная модель для видео. Из-за высокой стоимости используем её только для платных анимаций или по согласованию с тимлидом.",
      "plus": ["Высокая детализация и убедительное движение людей и предметов", "Генерация до 4K в основной версии", "Быстрые предварительные черновики в Seedance 2.6 Flash", "Генерация звука вместе с видео, включая фоновые эффекты"],
      "minus": ["Очень высокая стоимость. Для бесплатной анимации требуется согласование с тимлидом до запуска.", "Сложное движение камеры может упроститься", "В сценах с людьми возможны лишние жесты и ошибки в расположении персонажей"],
      "usage": ["Подготовить финальную анимацию с высокой детализацией", "Показать взаимодействие людей с предметами интерьера", "Проверить композицию и движение на предварительном черновике"],
      "comment": "Для предварительной проверки выбери Flash в Higgsfield. Перед финальной генерацией в основной версии сверь движение камеры и действия людей.",
      "reviews": [
        {
          "label": "Кухня и движение камеры",
          "url": "https://www.bitesizeai.com/seedance-2-6-review/"
        },
        {
          "label": "Сравнение на одном стартовом кадре",
          "url": "https://www.reddit.com/r/reAPIOfficial/comments/1yoiqsy/seedance_25_vs_seedance_26_vs_happywan_deep_3way/"
        }
      ],
      "doc": "seedance26",
      "settings": {
        "Версия / Flash": "Seedance 2.6 Flash в Higgsfield подходит для быстрых черновиков в 720p или 1080p. Для 4K выбери основную версию Seedance 2.6.",
        "Duration": "Длительность от 4 до 30 секунд.",
        "Resolution": "720p, 1080p или 4K. Выбор задаёт разрешение результата.",
        "Task": "В Weave у Seedance 2.6 Reference есть автоматический выбор, работа по референсам, редактирование и продолжение видео.",
        "Aspect Ratio": "Auto или заданные пропорции кадра.",
        "Generate Audio": "Добавляет звуковую дорожку. Укажи в промпте звуки действий и фон, например скрип двери и шум дождя.",
        "Bitrate Mode": "High выделяет больше данных на видео, чем Standard. Файл может стать больше.",
        "Codec / Output Format": "В Weave можно выбрать H.264 или H.265 и контейнер MP4 или MOV."
      },
      "access": [
        {
          "name": "Figma Weave",
          "body": "Открой Saved → Models. Для анимации по кадрам выбери Seedance 2.6, для работы с референсами — Seedance 2.6 Reference."
        },
        {
          "name": "Higgsfield",
          "url": "https://higgsfield.ai/seedance/2-6",
          "body": "Выбери Seedance 2.6. Доступны генерация, работа с референсами, правка и продолжение видео."
        }
      ]
    },
    {
      "model": "Muse Video 2",
      "bookmarkId": 21,
      "category": "video",
      "purpose": ["Диалоги на русском языке", "Живые реакции и мимика", "Движение людей в интерьере"],
      "description": "Новая видеомодель Meta для сцен с людьми, естественным движением и речью.",
      "plus": ["Высокое качество изображения и реалистичная физика движения", "Хороший липсинк на русском языке", "Естественные реакции и мимика в диалогах", "Генерация речи, фоновых шумов и звуковых эффектов"],
      "minus": ["Только 720p. Для финала в более высоком разрешении нужен дополнительный апскейл.", "Черты лица могут отличаться от референса, особенно в групповых сценах", "На одежде могут появляться лишние надписи"],
      "usage": ["Оживить диалог на русском языке в интерьере", "Снять крупный план с реакцией героя", "Добавить фоновое взаимодействие людей в сцену"],
      "comment": "Если важна узнаваемость, сначала сравни лицо на первом кадре с референсом. Затем проверь его после поворота головы.",
      "reviews": [
        {
          "label": "Тест с интервью",
          "url": "https://www.reddit.com/r/MetaAI/comments/1yoagrk/meta_muse_video_2_might_have_just_taken_the/"
        },
        {
          "label": "Проверка сходства лиц по референсам",
          "url": "https://www.reddit.com/r/MuseAgent/comments/1ynosmd/i_tested_muse_video_2s_face_fidelity_from_6/"
        }
      ],
      "doc": "muse2",
      "settings": {
        "Duration": "Длительность от 4 до 30 секунд.",
        "Mode": "В Higgsfield можно создать ролик, изменить его или продлить.",
        "Image / Reference": "В Weave используй стартовое изображение для анимации кадра или Reference to Video для работы с референсами.",
        "Resolution": "Максимум 720p. Для выдачи в 1080p или 4K заложи отдельный апскейл.",
        "Aspect Ratio": "Выбор пропорций кадра, включая 16:9, 9:16 и 1:1.",
        "Звук в промпте": "Укажи реплики каждого героя и отдельно опиши фоновые звуки помещения."
      },
      "access": [
        {
          "name": "Figma Weave",
          "body": "Открой Saved → Models. Выбери Muse Video 2 для стартового кадра или Muse Video 2 Reference to Video для референсов."
        },
        {
          "name": "Higgsfield",
          "url": "https://higgsfield.ai/meta-muse/video-2",
          "body": "В каталоге Higgsfield модель называется Muse Video 2.0."
        }
      ]
    },
    {
      "model": "PixVerse V7",
      "bookmarkId": 22,
      "category": "video",
      "purpose": ["Альтернатива для вайб-анимации", "Предметные крупные планы", "Анимация деталей рендера"],
      "description": "Запасной вариант для Vibe Animation, когда в других моделях не получается нужный кадр.",
      "plus": ["В предметном тесте при наезде камеры осталась читаемой мелкая надпись на упаковке", "Убедительно передаёт небольшие движения, например пар над чашкой", "В тестах с раскадровкой сохранил очерёдность планов", "Может создавать фоновый звук и эффекты одновременно с видео"],
      "minus": ["На медленном наезде могут быть заметны рывки", "При сложном движении искажается форма предметов", "В насыщенных сценах время отдельных действий может смещаться"],
      "usage": ["Попробовать другой вариант вайб-анимации, если предыдущие генерации не подошли", "Оживить деталь интерьера крупным планом", "Собрать несколько планов по таймкодам"],
      "comment": "При медленном движении камеры проверь контуры предметов, мелкие надписи и плавность наезда.",
      "reviews": [
        {
          "label": "Предметная съёмка и смена планов",
          "url": "https://www.unite.ai/pixverse-review/"
        },
        {
          "label": "Тест сложного движения и тайминга",
          "url": "https://note.com/ukiyo_il/n/n29d2a3674ce9?hl=en"
        }
      ],
      "doc": "pix7",
      "settings": {
        "Duration": "В нодах Weave можно задать от 3 до 60 секунд.",
        "Resolution": "480p, 720p, 1080p или 2K.",
        "Aspect Ratio": "Пропорции ролика. Для Reference to Video есть также режим auto.",
        "Seed": "Исходное число для генерации. Оставь его неизменным, чтобы сравнить варианты промпта.",
        "Generate Audio": "Включает генерацию звука. Опиши нужные фоновые эффекты в промпте и проверь, не появилась ли лишняя музыка."
      },
      "access": [
        {
          "name": "Figma Weave",
          "body": "В Saved → Models выбери PixVerse V7 Video для анимации кадра или PixVerse V7 Reference to Video для работы по референсам."
        },
        {
          "name": "Higgsfield",
          "body": "Наличие V7 в подключённом каталоге Higgsfield пока не подтверждено. Для этой версии используй Weave."
        }
      ]
    },
    {
      "model": "MAGI-2",
      "bookmarkId": 23,
      "category": "video",
      "purpose": ["Альтернатива для вайб-анимации", "Анимация по референсам", "Переход между первым и последним кадрами"],
      "description": "Альтернативная модель для вайб-анимации. Генерирует видео до 30 секунд в разрешении до 1080p.",
      "plus": ["Работает по первому кадру или по первому и последнему кадрам", "Поддерживает изображения, видео и аудио в качестве референсов", "Хорошо сохраняет форму объекта при простом движении", "Генерирует звуковую дорожку с фоновыми эффектами"],
      "minus": ["Часто добавляет эффект слоумо и замедляет движение без запроса", "В длинном ролике сложную траекторию камеры бывает трудно задать одним промптом", "При смене позы и контакте с мебелью изображение может искажаться"],
      "usage": ["Попробовать альтернативный вариант вайб-анимации по референсам", "Показать одно действие в интерьере", "Анимировать переход между двумя заданными кадрами"],
      "comment": "Начни с короткого плана и задай естественный темп движения. Перед монтажом проверь, не замедлилось ли действие и сохранилась ли форма объектов.",
      "reviews": [
        {
          "label": "Движение объекта в одном плане",
          "url": "https://www.reddit.com/r/HiggsfieldAI/comments/1y68dwb/made_with_magi2_on_higgsfield_16_seconds_at_1080p/"
        },
        {
          "label": "Работа с камерой и сцена у дивана",
          "url": "https://www.reddit.com/r/OpenArtOfficial/comments/1yaa7g9/magi2_vs_seedance_25_on_openart_what_do_1530/"
        }
      ],
      "doc": "magi2",
      "settings": {
        "Duration": "Длительность от 4 до 30 секунд.",
        "Resolution": "Максимум 1080p при 25 кадрах в секунду.",
        "Start / End": "В режиме по кадрам можно задать начальное и конечное изображения.",
        "Aspect Ratio": "Пропорции ролика от вертикального 9:16 до широкого 21:9.",
        "Generate Audio": "Включает звук. Можно описать в промпте и действие, и его звучание на фоне сцены.",
        "Prompt Expansion": "Автоматически дополняет описание. В Higgsfield параметр называется Enhance Prompt.",
        "Seed": "Начальное число для сравнения вариантов с одинаковыми исходными условиями.",
        "References": "В Higgsfield можно использовать до 10 изображений, 5 видео и 5 аудиофайлов. Укажи, что взять с каждого референса."
      },
      "access": [
        {
          "name": "Figma Weave",
          "body": "В Saved → Models выбери Magi-2 Video для анимации кадра или Magi-2 Reference Video для референсов."
        },
        {
          "name": "Higgsfield",
          "url": "https://higgsfield.ai/magi-2-intro",
          "body": "Выбери MAGI-2. Можно использовать первый и последний кадры либо референсы в виде изображений, видео и аудио."
        }
      ]
    }
  ]
};
if(typeof module!=="undefined") module.exports=guide;

// Условные ориентиры по задачам студии. Уровень рассуждения в настройках выбирается отдельно.
function guideModelLevels(model,expanded=false,nativeHint=false){
 if(model.category!=='chat'||!model.levels)return ''
 const {reasoning,speed}=model.levels
 const brain='M12 5a3 3 0 0 0-5.8-1 4 4 0 0 0-2.7 5.7 4.5 4.5 0 0 0 .7 7.7A4 4 0 0 0 12 18V5Zm0 0a3 3 0 0 1 5.8-1 4 4 0 0 1 2.7 5.7 4.5 4.5 0 0 1-.7 7.7A4 4 0 0 1 12 18M6.2 4Q6 6 8 7m9.8-3Q18 6 16 7M4.2 17.4Q4 14 7.5 14M19.8 17.4Q20 14 16.5 14M12 9q0 3-3 3m3-3q0 3 3 3'
 const bolt='M14 2 4 14h7l-1 8 10-12h-7z'
 const label='Анализ '+reasoning+' из 3 · Скорость '+speed+' из 3'
 const scale=(name,path,value)=>{
  const dots=[1,2,3].map(n=>'<circle cx="'+(23+n*10)+'" cy="12" r="3.3" fill="currentColor" fill-opacity="'+(n<=value?1:.19)+'"/>').join('')
  return '<span style="display:inline-flex;align-items:center;gap:6px">'+(expanded?name:'')+'<svg aria-hidden="true" width="46" height="20" viewBox="0 0 57 24"><path d="'+path+'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'+dots+'</svg></span>'
 }
 return '<span class="modelLevels" role="img" aria-label="'+label+'" '+(nativeHint?'title="'+label+'"':'')+'>'+scale('Анализ',brain,reasoning)+scale('Скорость',bolt,speed)+'</span>'
}

function guideSettingScreens(model){
 const screenIds=model.settingsScreens||(model.settingsScreen?[model.settingsScreen]:[])
 const shots=screenIds.map(id=>guide.screens[id])
 const values=Object.assign({},...shots.map(s=>s.values))
 return {screenIds,shots,values}
}

function guideSettingGroups(model){
 const groups=[]
 for(const entry of Object.entries(model.settings)){
  const title=model.settingsSections?.[entry[0]]
  if(title||!groups.length)groups.push({title,fields:[]})
  groups[groups.length-1].fields.push(entry)
 }
 return groups
}

// Показываем нужную строку меню, сохраняя исходный снимок целиком.
function guideScreenFrame(shot,src,preview=false){
 const [x,y,w,h,fullWidth,fullHeight]=shot.viewport
 const frame=document.createElement('div'),image=document.createElement('img')
 const width=preview?'100%':'min(94vw, '+w+'px, calc((94dvh - 76px) * '+w/h+'))'
 frame.style.cssText='position:relative;overflow:hidden;margin:auto;width:'+width+';aspect-ratio:'+w+'/'+h
 image.alt=shot.caption
 image.src=src
 image.style.cssText='position:absolute;max-width:none;max-height:none;object-fit:fill;border-radius:0;width:'+100*fullWidth/w+'%;height:'+100*fullHeight/h+'%;left:'+-100*x/w+'%;top:'+-100*y/h+'%'
 frame.append(image)
 return frame
}
