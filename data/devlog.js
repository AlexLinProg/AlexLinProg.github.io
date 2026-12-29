// Devlog, новые записи сверху. Формат по договору §0 (outbox/tz_site_pai.md): после "=" строгий JSON, PAI
// переписывает массив целиком и сохраняет эту шапку. Поля: date YYYY-MM-DD, kind order|personal|news, ru/en
// {title, text}; по желанию link (https://...), image (assets/devlog/<файл>.webp), project (id из data/projects.js).
// Заказы клиентов без названия клиента ("бот записи для салона"), если нет разрешения.
window.DEVLOG = [
  {
    "date": "2026-12-29",
    "kind": "personal",
    "ru": {
      "title": "Вики для кампании D&D в одном файле",
      "text": "Заметки по кампании у меня обычно разбросаны: NPC в одном файле, локации в другом, что было на прошлой сессии - вообще непонятно где. Сделал маленький генератор, который собирает папку Markdown-заметок в одну вики.\n\nКаждый .md - это страница, каждая папка - раздел (npc, locations, sessions или свои). На выходе один wiki.html, его можно открыть прямо за столом, без сервера и интернета.\n\nЧто умеет:\n- ссылки между страницами ставит сам: если есть страница \"Old Bram\", то первое упоминание \"Old Bram\" на других страницах становится ссылкой. Можно и вручную через [[Page]]\n- ссылка на страницу, которой ещё нет, красная, и сборка про неё напоминает\n- поиск по названиям, тегам и тексту, на \"/\" сразу начинаешь печатать\n- блок \"Упоминается в\" внизу страницы, тёмная тема, нормально выглядит на телефоне и печатается без боковой панели\n\nНаписал на Python без сторонних библиотек, свой небольшой парсер Markdown, 35 тестов. Дальше хочу сделать сборку для игроков, без заметок мастера."
    },
    "en": {
      "title": "A D&D campaign wiki in one file",
      "text": "My campaign notes are usually all over the place: NPCs in one file, locations in another, and what happened last session is anyone's guess. So I made a small generator that turns a folder of Markdown notes into one wiki.\n\nEvery .md file is a page, every folder is a section (npc, locations, sessions or your own). The result is a single wiki.html you can open right at the table, no server and no internet.\n\nWhat it does:\n- links between pages by itself: if there is a page \"Old Bram\", the first \"Old Bram\" on other pages becomes a link. You can also link by hand with [[Page]]\n- a link to a page that doesn't exist yet is red, and the build reminds you about it\n- search by titles, tags and text, press \"/\" to start typing\n- \"Mentioned in\" block at the bottom, dark theme, works on a phone and prints without the sidebar\n\nWritten in Python with no extra libraries, my own small Markdown parser, 35 tests. Next I want a build for players, without the DM notes."
    }
  },
  {
    "date": "2026-12-29",
    "kind": "personal",
    "ru": {
      "title": "Что осталось в истории Git?",
      "text": "Прогнал свой сканер по его же репозиторию. В текущих файлах всё чисто. А в истории нашлось два адреса почты. Один остался в старой версии теста, второй Git записал в данные автора первого коммита.\n\nДля таких проверок перед публикацией на GitHub я и сделал before-push. Он ищет токены, ключи, адреса почты и номера телефонов в рабочих файлах, в том, что уже добавлено в следующий коммит, и в истории Git.\n\nВ отчёте видно, что нашлось и где искать. Само значение туда не попадает. Всё работает локально, правила и исключения можно настроить в TOML."
    },
    "en": {
      "title": "What’s still in the Git history?",
      "text": "I ran my scanner on its own repository. The current files came back clean, but the history turned up two email addresses. One was in an old version of a test. Git had recorded the other in the author details of the first commit.\n\nThat’s the kind of thing I built before-push to catch before publishing on GitHub. It looks for tokens, keys, email addresses and phone numbers in working files, staged changes and Git history.\n\nThe report tells you what kind of match it found and where to look. It leaves out the value itself. Everything runs locally, and you can set up rules and exceptions in TOML."
    }
  },
  {
    "date": "2026-12-29",
    "kind": "personal",
    "ru": {
      "title": "Случайные встречи для мастера",
      "text": "В канаве у дороги лежит сгоревшая повозка. Следы ведут в лес. А что осталось в повозке?\n\nСделал rolltables, чтобы за игровым столом такие детали можно было получить одной командой. Пишешь таблицы в Markdown или YAML. Прямо в текст встречи можно вставить бросок кубиков или ссылку на другую таблицу. Так что если выпадет повозка, программа заодно определит, что в ней уцелело.\n\nДля примера собрал целый день в пути, от утренней погоды до слухов в трактире."
    },
    "en": {
      "title": "Random encounters for game masters",
      "text": "A burned wagon lies in a roadside ditch. Tracks lead into the woods. What’s left in the wagon?\n\nI built rolltables so I could get those details with one command at the game table. You write your tables in Markdown or YAML and put dice rolls or links to other tables right in the encounter text. If you roll the wagon, the tool also rolls to see what survived the fire.\n\nFor the demo, I put together a full day on the road, from the morning weather to rumors at the inn."
    }
  },
  {
    "date": "2026-12-29",
    "kind": "personal",
    "ru": {
      "title": "Карта связей между Markdown-заметками",
      "text": "Сделал на Python утилиту, которая собирает карту из заметок в папке. Каждая точка на карте - заметка, а линии между ними появляются там, где есть [[ссылки]].\n\nМожно найти заметку по названию и посмотреть, с чем она связана. Отдельно вывел дубликаты, заметки без связей и ссылки, для которых нашлось несколько файлов или ни одного.\n\nВся карта помещается в один HTML-файл. Его можно открыть в браузере без интернета."
    },
    "en": {
      "title": "Mapping the links between Markdown notes",
      "text": "I built a Python tool that turns a folder of Markdown notes into a map. Each dot is a note, and the lines between them come from [[links]].\n\nYou can search for a note by name and see what it connects to. I also added separate lists for duplicates, notes with no connections, and links that match more than one file or none at all.\n\nThe whole map fits in a single HTML file you can open offline in a browser."
    }
  },
  {
    "date": "2026-12-27",
    "kind": "news",
    "ru": {
      "title": "Итоги недели: 8 маленьких проектов",
      "text": "Неделя вышла плотной, закрыл 8 небольших проектов:\n\n- мини-библиотека для очередей задач на SQLite;\n- утилита, которая чистит и раскладывает папку загрузок;\n- генератор паролей с проверкой надёжности, работает офлайн;\n- мини-движок текстовых квестов про хакинг;\n- учебная библиотека шифров и кодировок с CLI;\n- просмотрщик и конвертер субтитров SRT/VTT с правкой тайминга;\n- мини-ядро для тестов Telegram-ботов;\n- «Пещерный хакер» - учебная игра по основам безопасности.\n\nЧто в работе: продолжаю VPN-сервис и доделываю сайт на заказ."
    },
    "en": {
      "title": "Week recap: 8 small projects",
      "text": "Busy week, I finished 8 small projects:\n\n- a mini library for task queues on SQLite;\n- a tool that cleans up and sorts the downloads folder;\n- an offline password generator with a strength check;\n- a mini engine for text quests about hacking;\n- a learning library of ciphers and encodings with a CLI;\n- an SRT/VTT subtitle viewer and converter with timing fixes;\n- a mini core for testing Telegram bots;\n- \"Cave Hacker\" - a learning game about security basics.\n\nIn progress: still working on the VPN service and finishing a client website."
    }
  },
  {
    "date": "2026-12-25",
    "kind": "personal",
    "ru": {
      "title": "«Сколько стоит ошибка?» - симулятор своего сервиса",
      "text": "Начал делать браузерную игру про запуск своего маленького сервиса. Нужно продержаться 30 дней. Ночью падает сервер, утром приходит крупный заказ, вечером клиент просит вернуть деньги. Следить приходится за деньгами, сном, доверием клиентов и стабильностью сервера.\n\nГлавное тут - последствия. Решение, которое сегодня выглядит удобным, может аукнуться через несколько дней. А если не выспался, везёт меньше. В конце можно переиграть один день и сравнить на графике, как пошла бы вся история.\n\nСервис в игре вымышленный: онлайн-запись для маленьких салонов. Цифры и события тоже выдуманы. Делаю на чистых HTML, CSS и JS, открывается двойным кликом по файлу. Код буду выкладывать на GitHub по ходу работы, ссылку добавлю, когда можно будет поиграть."
    },
    "en": {
      "title": "\"What Does a Mistake Cost?\" - a small service simulator",
      "text": "Started a browser game about launching your own small service. You need to last 30 days. The server goes down at night, a big order comes in the morning, a client asks for a refund in the evening. You keep an eye on money, sleep, customer trust and server stability.\n\nThe main thing is consequences. A decision that looks convenient today can come back a few days later. And if you didn't get enough sleep, your luck gets worse. At the end you can replay one day and compare on a chart how the whole story would have gone.\n\nThe service in the game is made up: online booking for small salons. The numbers and events are made up too. I'm building it in plain HTML, CSS and JS, it opens with a double click on the file. I'll be putting the code on GitHub as I go and will add a link once it's playable."
    }
  },
  {
    "date": "2026-12-25",
    "kind": "personal",
    "ru": {
      "title": "Монтажёр коротких демо из записи экрана",
      "text": "Начал делать инструмент, который из записи экрана собирает короткий ролик. Даёшь ему видео и отмечаешь несколько моментов: когда и куда приблизить картинку, какую подпись показать. Он сам плавно наводит камеру, подсвечивает клик и собирает MP4.\n\nИз одного сценария сразу получаются две версии: горизонтальная 1920x1080 и вертикальная 1080x1920 для телефона. В вертикальной на фоне размытый исходник. Сценарий пишется в обычном JSON, а чтобы не гадать с координатами, можно получить кадр с сеткой.\n\nНужно это, чтобы показать работу бота или сайта за 20 секунд без созвона. Для демо придумал CRM пекарни и нарисовал её «запись экрана» скриптом. Код буду выкладывать на GitHub по ходу работы, ссылку добавлю позже."
    },
    "en": {
      "title": "A tool for short demos from screen recordings",
      "text": "Started a tool that turns a screen recording into a short video. You give it the recording and mark a few moments: when and where to zoom in, which caption to show. It moves the camera smoothly, highlights the click and builds an MP4.\n\nOne script gives two versions at once: horizontal 1920x1080 and vertical 1080x1920 for phones. The vertical one has a blurred copy of the source in the background. The script is plain JSON, and to avoid guessing coordinates you can get a frame with a grid on it.\n\nThe point is to show how a bot or a site works in 20 seconds without a call. For the demo I made up a bakery CRM and drew its \"screen recording\" with a script. I'll be putting the code on GitHub as I go and will add a link later."
    }
  },
  {
    "date": "2026-12-25",
    "kind": "personal",
    "ru": {
      "title": "TG-bot-testkit: тесты Telegram-ботов без сети и токена",
      "text": "Надоело проверять ботов руками в телеге: написал команду, посмотрел, поправил, снова написал... А моки на каждый метод быстро превращаются в кашу. Поэтому сделал маленький фейковый Telegram Bot API для pytest.\n\nБот думает, что ходит в api.telegram.org, а на самом деле все запросы попадают в объект в памяти. В тесте пишешь от имени пользователя, ждёшь ответ бота и проверяешь его.\n\nЧто умеет:\n- getUpdates с long polling, отправка, редактирование и удаление сообщений\n- инлайн-кнопки: можно \"нажать\" кнопку прямо из теста\n- фото, документы и другие файлы\n- группы, вебхук, setMyCommands и ещё куча методов\n- ошибки как у настоящей телеги: слишком длинный текст, кривой HTML, бот заблокирован (403), 429 с retry_after\n- методы, которых нет, можно дописать прямо в тесте\n\nПодключается двумя способами: через httpx-транспорт, вообще без портов, или через локальный сервер на 127.0.0.1, тогда подходит любая библиотека. Есть примеры для aiogram, python-telegram-bot и telebot.\n\nЗависит только от httpx, 83 теста, лицензия MIT. Скоро выложу на GitHub."
    },
    "en": {
      "title": "TG-bot-testkit: testing Telegram bots without network or token",
      "text": "I got tired of checking bots by hand in Telegram: send a command, look, fix, send again... And mocking every method quickly turns into a mess. So I made a small fake Telegram Bot API for pytest.\n\nThe bot thinks it talks to api.telegram.org, but all requests go to an object in memory. In a test you write as a user, wait for the bot's reply and check it.\n\nWhat it does:\n- getUpdates with long polling, sending, editing and deleting messages\n- inline buttons: you can \"press\" a button right from the test\n- photos, documents and other files\n- groups, webhook, setMyCommands and a bunch of other methods\n- errors like real Telegram: text too long, broken HTML, bot blocked (403), 429 with retry_after\n- missing methods can be added right in the test\n\nTwo ways to plug it in: an httpx transport with no ports at all, or a local server on 127.0.0.1 that works with any library. There are examples for aiogram, python-telegram-bot and telebot.\n\nOnly depends on httpx, 83 tests, MIT license. Coming to GitHub soon."
    }
  },
  {
    "date": "2026-12-25",
    "kind": "personal",
    "ru": {
      "title": "subtool: чиню субтитры SRT и VTT",
      "text": "Субтитры, которые находишь в сети или получаешь от кого-то, часто чуть отстают, сделаны под другой fps или с такими длинными строками, что не влезают в плеер. Сделал маленький инструмент, который всё это правит.\n\nЧто умеет:\n- переводить srt в vtt и обратно\n- сдвигать все реплики (1.5s, -200ms или таймкодом)\n- растягивать тайминг на коэффициент или под другой fps (23.976:25)\n- синхронизировать по двум точкам, как в редакторах субтитров\n- разбивать длинные строки, а если реплика всё равно не влезает, делить её на две по времени\n- склеивать субтитры от частей одного видео\n- чинить наложения, пустые реплики и неправильный порядок\n- читать русские srt в cp1251\n\nКроме команд есть локальная веб-страница: открываешь файл, видишь таблицу реплик, правишь текст и время двойным кликом, можно смотреть субтитры поверх своего видео и отменять действия. Всё работает только на твоём компьютере, файлы никуда не уходят.\n\nБез зависимостей, только Python, 60 тестов. Сам буду пользоваться для своих роликов с титрами. Код скоро появится на GitHub."
    },
    "en": {
      "title": "subtool: fixing SRT and VTT subtitles",
      "text": "Subs you find online or get from someone are often a bit late, made for another fps, or have lines too long for the player. I made a small tool that fixes that.\n\nWhat it does:\n- converts srt to vtt and back\n- shifts all cues (1.5s, -200ms or a timecode)\n- stretches timing by a factor or an fps pair (23.976:25)\n- syncs by two points, like subtitle editors do\n- wraps long lines, and splits a cue in two if it still doesn't fit\n- joins subs from parts of one video\n- fixes overlaps, empty cues and wrong order\n- reads old cp1251 files too\n\nBesides the commands there is a local web page: open a file, see a table of cues, double click to edit text and times, preview the subs over your own video, undo. Everything runs on your computer, files are not sent anywhere.\n\nNo dependencies, only Python, 60 tests. I'll use it myself for my videos with captions. The code is coming to GitHub soon."
    }
  },
  {
    "date": "2026-12-24",
    "kind": "personal",
    "ru": {
      "title": "cipherbox: классические шифры и как их ломать",
      "text": "Сделал маленькую библиотеку на Python с классическими шифрами и CLI к ней. Хотелось разобраться, как эти шифры устроены на самом деле и почему их так легко взломать.\n\nЧто умеет:\n- Цезарь, атбаш, Виженер, XOR с повторяющимся ключом\n- base16, base32, base64, base85\n- взламывает Цезаря, Виженера и XOR с ключом в один байт через частотный анализ\n- угадывает, что за строка перед тобой (Цезарь? base64? base64 с XOR сверху?)\n- показывает шифрование по шагам, буква за буквой\n\nНапример, даёшь ему \"Tlla tl ha aol vsk iypknl ha uvvu\", а он отвечает: это Цезарь с ключом 7, \"Meet me at the old bridge at noon\".\n\nТолько стандартная библиотека, Python 3.10+, 45 тестов. Подходит для разминки перед CTF и просто чтобы поучиться. Скоро выложу на GitHub."
    },
    "en": {
      "title": "cipherbox: classic ciphers and how to break them",
      "text": "I made a small Python library with classic ciphers and a CLI for it. I wanted to understand how these ciphers really work and why they are so easy to break.\n\nWhat it does:\n- caesar, atbash, vigenere, xor with a repeating key\n- base16, base32, base64, base85\n- breaks caesar, vigenere and single byte xor with frequency analysis\n- guesses what a string is (caesar? base64? base64 with xor on top?)\n- shows encryption step by step, letter by letter\n\nFor example, give it \"Tlla tl ha aol vsk iypknl ha uvvu\" and it says: caesar with key 7, \"Meet me at the old bridge at noon\".\n\nOnly standard library, Python 3.10+, 45 tests. Good for CTF warmups and for learning. Coming to GitHub soon."
    }
  },
  {
    "date": "2026-12-24",
    "kind": "personal",
    "ru": {
      "title": "offpass - генератор паролей и проверка надёжности офлайн",
      "text": "Сделал небольшой CLI на Python: генерирует пароли и парольные фразы и проверяет чужие пароли на надёжность. Всё работает локально, ничего не уходит в сеть, зависимостей нет - только стандартная библиотека, случайность через secrets.\n\nТри команды: gen (пароль нужной длины, можно убрать похожие символы вроде l и 1), phrase (фраза из своего словаря на 1640 слов) и check. Проверка смотрит на пароль как атакующий: ищет частые пароли, слова с leet-заменами, клавиатурные дорожки, годы, повторы и показывает, сколько его будут подбирать офлайн и онлайн, плюс короткие советы. Есть вывод в JSON и 29 тестов.\n\nКоммиты в репо будут появляться в ближайшие дни."
    },
    "en": {
      "title": "offpass - offline password generator and strength checker",
      "text": "A small Python CLI that generates passwords and passphrases and checks how strong a password really is. Everything runs locally, nothing goes to the network, no dependencies - just the standard library, randomness from secrets.\n\nThree commands: gen (password of any length, can skip look-alike chars like l and 1), phrase (passphrase from my own 1640-word list) and check. The check looks at a password the way an attacker would: common passwords, words with leet swaps, keyboard walks, years, repeats. It shows offline and online crack time and gives short advice. JSON output and 29 tests included.\n\nCommits will show up in the repo over the next few days."
    },
    "link": "https://github.com/AlexLinProg/offpass"
  },
  {
    "date": "2026-12-20",
    "kind": "news",
    "ru": {
      "title": "Итоги недели: 8 небольших проектов и что в работе",
      "text": "За неделю закрыл восемь небольших проектов:\n- космический таймлайн - статичная страница о миссиях;\n- мониторинг uptime в одном файле;\n- фотоотчёт для ремонтных бригад;\n- сравнение прайса поставщика: что изменилось с прошлой версии;\n- виджет расчёта цены вывески;\n- согласование макетов по ссылке;\n- сервисный паспорт по QR;\n- бот для приёмки техники в ремонт.\n\nВ работе: VPN-сервис, PAIBrowser, сайт под заказ и бот для записи в Telegram. Дальше буду добивать их."
    },
    "en": {
      "title": "Week recap: 8 small projects and what's in progress",
      "text": "This week I finished eight small projects:\n- a space timeline - a static page about missions;\n- uptime monitoring in a single file;\n- photo reports for repair crews;\n- supplier price list diff: what changed since the last version;\n- a sign price calculator widget;\n- mockup approval via a link;\n- a QR service passport;\n- a bot for taking equipment in for repair.\n\nIn progress: a VPN service, PAIBrowser, a client website and a Telegram booking bot. Next up is finishing those."
    }
  },
  {
    "date": "2026-12-18",
    "kind": "personal",
    "ru": {
      "title": "Уведомления о ценах и остатках в Telegram",
      "text": "Вчера килограмм кофе «Бразилия Сантос» стоил 1290 ₽, сегодня уже 1190 ₽. На складе как было 14 пачек, так и осталось. Это пример из демо)\n\nСделал скрипт для небольших магазинов. Выбираете до 20 товаров у одного поставщика, дальше скрипт сам сверяет цены и остатки. Если кофе подешевел или снова появился на складе, об этом придёт сообщение в Telegram.\n\nИсторию можно посмотреть в любой момент. А если ничего не поменялось, в чате тишина)"
    },
    "en": {
      "title": "Price and stock alerts in Telegram",
      "text": "Yesterday a kilo of Brazil Santos coffee cost 1,290 rubles. Today it’s down to 1,190, with the same 14 bags in stock. That’s an example from the demo)\n\nI wrote a script for small shops. You pick up to 20 products from one supplier and the script keeps track of prices and stock levels. If the coffee gets cheaper or comes back in stock, you get a message in Telegram.\n\nYou can check the history anytime. If nothing changes, the chat stays quiet)"
    }
  },
  {
    "date": "2026-12-17",
    "kind": "personal",
    "ru": {
      "title": "Бот для приёмки техники в ремонт",
      "text": "Сделал Telegram-бота для мастерских, чтобы после сдачи телефона в ремонт не приходилось звонить и спрашивать «ну что там с моим телефоном?»)\n\nМастер меняет статус в боте, а клиент открывает свою ссылку и видит, на каком этапе ремонт. Для этого даже Telegram не нужен. А если подключить бота, он сам пришлёт уведомление, когда что-то изменится. Там же можно согласовать стоимость ремонта одной кнопкой.\n\nДобавил команду /demo, она создаёт три вымышленных заказа. Можно самому выставить цену как мастер и тут же ответить как клиент)"
    },
    "en": {
      "title": "A Telegram bot for repair shops",
      "text": "I built a Telegram bot for repair shops so you don’t have to keep calling to ask how your phone’s doing after you drop it off for repair)\n\nThe technician updates the status in the bot, and you can check it anytime using your own link. You don’t even need Telegram for that. If you do use the bot, it’ll message you whenever the status changes. You can also approve the repair quote right there with one tap.\n\nI added a /demo command that creates three sample orders. You can send a quote as the technician, then switch sides and respond as the customer)"
    }
  },
  {
    "date": "2026-12-17",
    "kind": "personal",
    "ru": {
      "title": "А какой макет в итоге печатаем?",
      "text": "Сделал небольшой сервис для согласования макетов. Менеджер загружает PDF или картинку и кидает заказчику ссылку. Тот открывает макет, пишет, что поправить, или жмёт «В печать».\n\nЕсли заказчик одобрил третью версию, а потом загрузили четвёртую, её придётся согласовать отдельно. А третью можно скачать прямо из заказа, не надо искать по всей переписке тот самый файл)"
    },
    "en": {
      "title": "So which version are we printing?",
      "text": "I built a little tool for approving artwork before it goes to print. The print shop uploads a PDF or an image and sends the customer a link. They open it, leave a comment about what needs changing or hit “Approve for print”.\n\nIf the customer approves version 3 and someone uploads version 4, that one needs its own approval. You can still download version 3 straight from the order without digging through the whole chat to find it)"
    }
  },
  {
    "date": "2026-12-17",
    "kind": "personal",
    "ru": {
      "title": "Сколько стоит вывеска?",
      "text": "Сделал калькулятор для сайта мастерской. Вводишь размеры вывески, выбираешь материал и подсветку, сразу видишь примерную цену от и до.\n\nЕсли цена устраивает, тут же оставляешь заявку. Менеджеру в Telegram приходят и контакты, и всё, что ты выбрал. Заново объяснять, какая нужна вывеска, уже не придётся)"
    },
    "en": {
      "title": "How much does a sign cost?",
      "text": "I built a calculator for a sign shop’s website. Enter the dimensions, pick a material and lighting, and you’ll see an estimated price range right away.\n\nIf that works for you, you can send a request right there. The shop gets your contact details and all your choices on Telegram, so you don’t have to explain what you want all over again)"
    }
  },
  {
    "date": "2026-12-16",
    "kind": "personal",
    "ru": {
      "title": "Что изменилось в прайсе поставщика",
      "text": "«1 234,50 руб.» моя программа прочитала как 123 450 рублей. Хорошо, что это был тест. Исправил, теперь проходят все 24.\n\nСделал утилиту для сравнения двух прайсов в Excel. Даёшь ей старый и новый файлы, она сверяет товары по артикулам и собирает отчёт. Всё работает на компьютере, прайсы никуда загружать не нужно.\n\nДля демо придумал два прайса. В новом появилось 4 товара, пропало 6, подорожало 11, подешевело 7. В обоих файлах нашлись повторяющиеся артикулы. Их вынес на отдельный лист, чтобы сразу было видно, что проверить вручную."
    },
    "en": {
      "title": "What changed in the supplier’s price list?",
      "text": "My program read “1 234,50 руб.” as 123,450 rubles. Good thing that was a test. I fixed the bug and all 24 tests now pass.\n\nI built a tool that compares two Excel price lists. Give it the old and new files and it matches products by SKU and puts the changes in a spreadsheet. It runs locally, so there’s no need to upload either file.\n\nI made up two price lists for the demo. The new one had 4 new products, 6 were gone, 11 went up in price and 7 got cheaper. Both files had duplicate SKUs. I put those on a separate sheet so it’s easy to see what needs a manual check."
    }
  },
  {
    "date": "2026-12-16",
    "kind": "personal",
    "ru": {
      "title": "Фотоотчёт с ремонта прямо в Telegram",
      "text": "Когда в чат скидывают сразу 30 фото с ремонта, через неделю уже не разберёшь, где что было и что в итоге сделали.\n\nСделал бота для ремонтных бригад. Указываешь объект и этап работ, кидаешь фото до и после, пишешь пару слов. Бот ставит снимки рядом и собирает PDF с логотипом бригады. Можно сразу переслать заказчику.\n\nОба фото можно кинуть одним альбомом. А если забыл снять, как было до ремонта, жмёшь «Нет фото» и идёшь дальше."
    },
    "en": {
      "title": "Renovation photo reports right in Telegram",
      "text": "Drop 30 renovation photos into a chat and a week later it’s hard to tell what things looked like before or what actually changed.\n\nI built a Telegram bot for renovation crews. Pick the job site and stage of work, send the before and after photos, and add a short note. The bot puts the photos side by side in a PDF with the crew’s logo. It’s ready to forward to the client.\n\nYou can send both photos as one album. Forgot to take a before shot? Tap “No photo” and keep going."
    }
  },
  {
    "date": "2026-12-16",
    "kind": "personal",
    "ru": {
      "title": "Мониторинг сайтов и портов в одном файле",
      "text": "Сайт может вернуть 200 OK и показать заглушку. Поэтому в своём скрипте я добавил проверку по слову. Если его нет на странице, скрипт повторит запрос.\n\nВесь код в одном файле на Python, ставить библиотеки не нужно. Скрипт можно запускать раз в минуту через cron. Он проверяет сайты и TCP-порты, сохраняет историю в SQLite и собирает локальную HTML-страницу. На ней видно, когда за последние сутки были сбои и как менялось время отклика."
    },
    "en": {
      "title": "Website and port monitoring in one Python file",
      "text": "A site can return 200 OK and still show a placeholder page. So I added an option to check for a specific word. If it’s missing, the script tries again.\n\nAll the code fits in one Python file with no extra packages to install. You can run it every minute with cron. It checks websites and TCP ports, saves the results in SQLite and builds a local HTML page showing outages and response times over the last 24 hours."
    }
  },
  {
    "date": "2026-12-16",
    "kind": "personal",
    "ru": {
      "title": "48 космических миссий на одной странице",
      "text": "Собрал таймлайн космических миссий, начиная со «Спутника-1». Можно, например, выбрать только марсоходы и посмотреть, в каком порядке их запускали. Фильтры сохраняются в адресе страницы, так что подборку можно добавить в закладки.\n\nСделал всё на чистом HTML, CSS и JS. Чтобы открыть страницу, достаточно дважды кликнуть по index.html. На фоне медленно движутся звёзды, иногда одна падает."
    },
    "en": {
      "title": "48 space missions on one page",
      "text": "I put together a timeline of space missions starting with Sputnik 1. You can pick out just the Mars rovers, for example, and see the order they launched in. The filters stay in the URL so you can bookmark the view.\n\nI built it with plain HTML, CSS and JS. Just double-click index.html to open it. The stars drift slowly in the background, and every now and then you’ll see a shooting star."
    },
    "image": "assets/devlog/2026-12-16-48-space-missions-on-one-page.webp"
  },
  {
    "date": "2026-12-13",
    "kind": "news",
    "ru": {
      "title": "Итоги недели: VPN и три небольших проекта",
      "text": "VPN пока в бете. Сейчас его тестируют 15 человек, и по первым отзывам всё устраивает) Если дальше всё пойдёт так же, думаю, платный запуск уже не за горами.\n\nЗаодно закончил три небольших проекта. Один превращает папку с Markdown-заметками в сайт с поиском и тегами. Второй собирает демо-страницу репозитория из README, скриншотов и команд запуска. А третий просто для игры - Змейка и 2048 на одной странице, со свайпами на телефоне и рекордами в браузере."
    },
    "en": {
      "title": "This week: VPN beta and three small projects",
      "text": "The VPN is still in beta. There are 15 people testing it right now, and they’re happy with it so far) If things keep going this way, I think a paid launch is pretty close.\n\nI also wrapped up three small projects. One turns a folder of Markdown notes into a site with search and tags. Another builds a demo page for a repo from its README, screenshots, and commands to run it. And the third is just for fun - Snake and 2048 on one page, with swipe controls on phones and high scores saved in the browser."
    }
  },
  {
    "date": "2026-12-13",
    "kind": "personal",
    "ru": {
      "title": "repo-demo: демо-страница для репозитория",
      "text": "Собрал repo-demo для проектов в портфолио. Скрипт берёт README, скриншоты и примеры команд и собирает из них одну страницу. На ней можно посмотреть, как выглядит проект, и скопировать команды для запуска.\n\nДля сборки достаточно Python 3.11. Название, описание и подписи к скриншотам задаются в demo.toml. Добавил пример workflow для GitHub Pages, чтобы страницу можно было собирать и выкладывать из репозитория."
    },
    "en": {
      "title": "repo-demo: a demo page for your repository",
      "text": "I built repo-demo for the projects in my portfolio. It takes a README, screenshots, and example commands and turns them into a single page. You can see what the project looks like and copy the commands to run it.\n\nThe build only needs Python 3.11 or newer. You set the title, description, and screenshot captions in demo.toml. I included a sample GitHub Pages workflow so the page can be built and deployed from the repository."
    }
  },
  {
    "date": "2026-12-13",
    "kind": "personal",
    "ru": {
      "title": "Змейка и 2048 на одной странице",
      "text": "Собрал две браузерные игры на одной странице: Змейку и 2048. Между ними можно переключаться через общее меню. На компьютере играешь стрелками, на телефоне - свайпами. Рекорды сохраняются в браузере и видны в меню.\n\nОбе игры написал на чистом JavaScript, поле рисуется на Canvas. Проект можно выложить как обычный статический сайт, сборка не нужна."
    },
    "en": {
      "title": "Snake and 2048 on one page",
      "text": "I put two browser games on one page: Snake and 2048. You can switch between them from the same menu, play with the arrow keys on a computer, or swipe on a phone. The browser saves your high scores and shows them in the menu.\n\nBoth games use plain JavaScript and draw their boards on a canvas. The project can be hosted as a static site with no build step."
    }
  },
  {
    "date": "2026-12-12",
    "kind": "personal",
    "ru": {
      "title": "tg-fixture: тесты Telegram-бота без токена",
      "text": "Сделал локальную заглушку Telegram Bot API, чтобы проверять своих ботов без подключения к Telegram. Можно отправить боту /start, нажать кнопку «Да» или «Нет» и посмотреть в журнале, что бот ответил.\n\nДобавил пример бота и сценарий для CI, который проверяет оба ответа. Всё на стандартной библиотеке Python 3.12."
    },
    "en": {
      "title": "tg-fixture: testing Telegram bots without a token",
      "text": "I built a local Telegram Bot API stub to test my bots without connecting to Telegram. You can send /start, click Yes or No, and check the call log to see how the bot responded.\n\nI added a sample bot and a CI scenario that checks both replies. It all runs on the Python 3.12 standard library."
    }
  },
  {
    "date": "2026-12-06",
    "kind": "news",
    "ru": {
      "title": "Итоги недели: 7 проектов закрыто",
      "text": "Неделя вышла плотная, закрыл сразу семь штук:\n- TG Mini App для записи\n- этот сайт-визитка на GitHub Pages\n- CRM для мастеров в Телеграме (MVP) и план, как найти первых клиентов\n- генератор статичных резюме-страниц из YAML\n- бот-ведущий для ролевых чатов (пока MVP, без ИИ)\n- локальный бекап-менеджер с ротацией для папок\n- физика и космос в браузере, набор симуляций\n\nВ работе дальше: VPN-сервис, Mini App «мои услуги», бот для подписок, бот для записи и выборочная интеграция ECC. Больше всего времени сейчас уходит на VPN."
    },
    "en": {
      "title": "Week recap: 7 projects done",
      "text": "Busy week, closed seven things at once:\n- a Telegram Mini App for bookings\n- this portfolio site on GitHub Pages\n- a CRM for service pros in Telegram (MVP) plus a plan for finding the first clients\n- a static resume page generator from YAML\n- a game master bot for roleplay chats (MVP for now, no AI)\n- a local backup manager with rotation for folders\n- physics and space in the browser, a set of simulations\n\nStill in progress: a VPN service, a \"my services\" Mini App, a subscription bot, a booking bot and a selective ECC integration. Most of my time right now goes into the VPN."
    }
  },
  {
    "date": "2026-12-05",
    "kind": "personal",
    "ru": {
      "title": "Запустил свой VPN-сервис PAIVPN",
      "text": "Свой VPN вырос в сервис. Внутри панель Remnawave: у каждого личная подписка со сроком, лимитом трафика и устройств. Выход в Нидерландах, плюс мост в России, чтобы работало и на мобильном интернете. Российские сайты идут напрямую с моста.\n\nПродажа идёт через Telegram-бота: тарифы, пробный период, оплата звёздами, рефералка, промокоды, напоминания об окончании. Старого бота переписал почти с нуля: нашёл и закрыл дыры с повторной оплатой, промокодами больше 100% и ключами без срока. Рядом отдельный бот поддержки, сайт с тарифами и кабинет в Mini App.\n\nСамое долгое - протоколы. Часть из них с мобильного интернета просто не проходила, оставил XHTTP+TLS за своим доменом. Сейчас идёт тест."
    },
    "en": {
      "title": "Launched my own VPN service, PAIVPN",
      "text": "My personal VPN grew into a service. It runs on a Remnawave panel: every user gets a personal subscription with an expiry date, a traffic limit and a device limit. The exit server is in the Netherlands, plus a bridge inside Russia so it also works on mobile internet. Russian sites go directly from the bridge.\n\nSales go through a Telegram bot: plans, free trial, Telegram Stars payments, referrals, promo codes, expiry reminders. I rewrote the old bot almost from scratch and fixed its holes: double payments, promo codes over 100% and keys with no expiry. Next to it there is a separate support bot, a website with plans and an account page in a Mini App.\n\nThe longest part was protocols. Some of them just did not get through on mobile internet, so I kept XHTTP+TLS behind my own domain. Testing now."
    },
    "image": "assets/devlog/2026-12-05-launched-my-own-vpn-service-paivpn.webp"
  },
  {
    "date": "2026-12-04",
    "kind": "personal",
    "ru": {
      "title": "Космос и физика в браузере",
      "text": "Сделал для себя набор маленьких симуляций про космос и физику. Открываются прямо в браузере, на телефоне тоже. Ничего ставить не надо.\n\nСейчас их пять. Солнечная система с законами Кеплера, где можно запустить свою планету или комету. Гравитационная праща: как зонд разгоняется о планету. Чёрная дыра: как гнётся свет около горизонта и откуда берётся тень, упрощения подписал честно. Двойной маятник: 100 почти одинаковых маятников через несколько секунд расходятся кто куда. И точки Лагранжа, где можно висеть рядом с планетой.\n\nУ каждой симуляции есть ползунки и короткое объяснение на русском и английском. Сделано на чистом HTML, Canvas и JS, без сборщиков. Считается устойчивыми методами (leapfrog, неявная средняя точка), поэтому орбиты не разваливаются со временем. Код скоро будет на GitHub."
    },
    "en": {
      "title": "Space and physics in the browser",
      "text": "Made a set of small space and physics simulations for myself. They run right in the browser, on a phone too. Nothing to install.\n\nThere are five for now. A solar system with Kepler's laws, where you can launch your own planet or comet. A gravity assist: how a probe speeds up by flying past a planet. A black hole: how light bends near the horizon and where the shadow comes from, with the simplifications honestly marked. A double pendulum: 100 almost identical pendulums split apart in a few seconds. And Lagrange points, where you can hang next to a planet.\n\nEach simulation has sliders and a short explanation in Russian and English. Plain HTML, Canvas and JS, no build tools. It uses stable numerical methods (leapfrog, implicit midpoint), so orbits don't fall apart over time. The code will be on GitHub soon."
    },
    "image": "assets/devlog/2026-12-04-space-and-physics-in-the-browser.webp"
  },
  {
    "date": "2026-12-03",
    "kind": "personal",
    "ru": {
      "title": "yaml-cv: резюме из одного YAML-файла",
      "text": "Сделал небольшую консольную утилиту на Python. Пишешь резюме один раз в YAML, а она собирает аккуратную одностраничную HTML-версию и PDF для печати.\n\nПравить резюме в Word каждый раз скучно, и вёрстка где-нибудь да поедет. Здесь меняешь пару строк в файле и пересобираешь.\n\nЧто умеет:\n- HTML получается одним файлом, стили и фото внутри, можно просто отправить или выложить на любой хостинг\n- PDF через Chrome или Chromium, который уже стоит, или кнопкой «Печать» в браузере (печатные стили под A4)\n- 3 темы: classic, modern с боковой колонкой и minimal, плюс своя тема из папки\n- yamlcv init создаёт заготовку со всеми полями\n- если в YAML чего-то не хватает, пишет понятную ошибку\n\nНикаких аккаунтов и онлайн-сервисов, только PyYAML и Jinja2. Покрыл тестами, лицензия MIT."
    },
    "en": {
      "title": "yaml-cv: a resume from one YAML file",
      "text": "Made a small command line tool in Python. You write your resume once in YAML, and it builds a clean one page HTML version and a PDF for print.\n\nEditing a resume in Word every time is boring, and the layout always breaks somewhere. Here you change a couple of lines and build again.\n\nWhat it does:\n- the HTML is one file with styles and photo inside, so you can just send it or put it on any hosting\n- PDF through Chrome or Chromium you already have, or the Print button in the browser (A4 print styles)\n- 3 themes: classic, modern with a side column and minimal, plus your own theme from a folder\n- yamlcv init writes a starter file with all fields\n- clear errors if something is missing in the YAML\n\nNo accounts and no online services, just PyYAML and Jinja2. Covered with tests, MIT license."
    },
    "link": "https://github.com/AlexLinProg/yaml-cv"
  },
  {
    "date": "2026-12-02",
    "kind": "personal",
    "ru": {
      "title": "CRM для мастеров прямо в Телеграме",
      "text": "Собрал MVP бота для мастеров и самозанятых: маникюр, барберы, фотографы, тренеры. Всё в одном чате. Есть клиенты с заметками и историей визитов, услуги и цены, записи, а клиенту бот сам напоминает за день и за 2 часа. Ещё есть оплаты и долги и отчёт за неделю и месяц: выручка, средний чек, постоянные клиенты и сколько отложить на налог НПД. Отчёт можно выгрузить в Excel. Под салон с несколькими мастерами есть заготовка. Стек: aiogram 3, SQLite, тесты на pytest. Код скоро будет на GitHub."
    },
    "en": {
      "title": "A CRM for beauty and service pros right in Telegram",
      "text": "I built an MVP bot for solo pros: nail artists, barbers, photographers, trainers. Everything lives in one chat. It has clients with notes and visit history, services and prices, and bookings, and the bot reminds clients a day and 2 hours before. It also tracks payments and debts and makes a weekly and monthly report: revenue, average check, regular clients and how much to set aside for the self-employed tax. The report exports to Excel. There is groundwork for a salon with several masters. Stack: aiogram 3, SQLite, pytest tests. The code will be on GitHub soon."
    }
  },
  {
    "date": "2026-11-27",
    "kind": "news",
    "ru": {
      "title": "Запустил личный сайт",
      "text": "Здесь будут мои проекты и новости о том, что делаю. Ссылки на код - на GitHub."
    },
    "en": {
      "title": "Launched my personal site",
      "text": "Here I will post my projects and news about what I'm working on. The code is on GitHub."
    }
  }
];
