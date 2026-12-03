// Devlog, новые записи сверху. Формат по договору §0 (outbox/tz_site_pai.md): после "=" строгий JSON, PAI
// переписывает массив целиком и сохраняет эту шапку. Поля: date YYYY-MM-DD, kind order|personal|news, ru/en
// {title, text}; по желанию link (https://...), image (assets/devlog/<файл>.webp), project (id из data/projects.js).
// Заказы клиентов без названия клиента ("бот записи для салона"), если нет разрешения.
window.DEVLOG = [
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
