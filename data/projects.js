// Проекты. Добавить проект = добавить объект в массив (порядок = порядок на сайте).
// id: часть адреса страницы: project.html?p=<id>. shots: пути к картинкам (webp); пусто = заглушки.
// ru.shots / en.shots: свой набор на язык (важнее общего). wideShots: широкие скрины, крупная раскладка.
// hidden: true: проект не показывается ни в списке, ни на project.html (там «не найден»). Удобно завести
// карточку заранее, пока репо ещё нет на GitHub; убрать флаг (или поставить false), когда репо появится.
window.PROJECTS = [
  {
    id: "subscription-bot",
    name: "TG-Subscription-Bot",
    repo: "https://github.com/AlexLinProg/TG-Subscription-Bot",
    stack: ["Python", "aiogram 3", "aiosqlite", "Telegram Stars", "YooKassa", "Crypto Pay", "pytest"],
    shots: [
      "assets/shots/subscription-bot-1.webp",
      "assets/shots/subscription-bot-2.webp",
      "assets/shots/subscription-bot-3.webp"
    ],
    ru: {
      short: "Платная подписка на закрытый канал: оплата, личная ссылка, напоминания и автоудаление.",
      about: "Бот продаёт доступ в приватный канал. Человек выбирает срок, платит и получает личную ссылку. Когда подписка заканчивается, бот сам убирает его из канала. Сделал, чтобы не следить руками, кто сколько оплатил.",
      features: [
        "тарифы на 1, 2, 3, 6 и 12 месяцев",
        "оплата звёздами Telegram, рублями через ЮKassa и криптой через Crypto Pay",
        "личная ссылка-заявка: в канал попадает только тот, кто оплатил",
        "продление добавляет дни к текущему сроку",
        "напоминания за 3 дня и за день до конца, каждое по одному разу",
        "админ-команды: статистика, выдать или забрать доступ, возврат звёзд",
        "тесты на pytest без настоящего Telegram"
      ]
    },
    en: {
      short: "Paid access to a private channel: payment, personal invite link, reminders and auto-removal.",
      about: "The bot sells access to a private channel. A user picks a plan, pays and gets a personal link. When the subscription ends, the bot removes the user from the channel. I made it so I don't have to track payments by hand.",
      features: [
        "plans for 1, 2, 3, 6 and 12 months",
        "pay with Telegram Stars, rubles (YooKassa) or crypto (Crypto Pay)",
        "personal join request link: only paid users get in",
        "renewal adds days to the current plan",
        "reminders 3 days and 1 day before the end, each one only once",
        "admin commands: stats, give or take access, refund stars",
        "pytest tests with a fake Telegram"
      ]
    }
  },
  {
    id: "content-repurposer",
    name: "Multi-Channel Content Repurposer",
    repo: "https://github.com/AlexLinProg/Multi-Channel-Content-Repurposer",
    stack: ["Python", "yt-dlp", "faster-whisper", "OpenAI API", "rich"],
    shots: [],
    wideShots: true,
    ru: {
      shots: [
        "assets/shots/content-repurposer-ru-1.webp",
        "assets/shots/content-repurposer-ru-2.webp",
        "assets/shots/content-repurposer-ru-3.webp",
        "assets/shots/content-repurposer-ru-4.webp"
      ],
      short: "Из ссылки на YouTube делает готовые посты: тред, пост для LinkedIn и статью.",
      about: "Даёшь ссылку на видео, получаешь готовый текст для публикации. Скрипт берёт субтитры с YouTube, а если их нет, сам распознаёт речь. Потом по расшифровке пишет посты под разные площадки.",
      features: [
        "субтитры через yt-dlp",
        "нет субтитров - локальное распознавание речи через Whisper",
        "три результата: тред из 5 твитов, пост для LinkedIn, статья для блога",
        "всё сохраняется в Markdown",
        "режим «только расшифровка» и вывод в консоль",
        "поддержка cookies для видео, где нужен вход"
      ]
    },
    en: {
      shots: [
        "assets/shots/content-repurposer-en-1.webp",
        "assets/shots/content-repurposer-en-2.webp",
        "assets/shots/content-repurposer-en-3.webp",
        "assets/shots/content-repurposer-en-4.webp"
      ],
      short: "Turns a YouTube link into ready posts: a thread, a LinkedIn post and a blog article.",
      about: "Give it a video link and get text ready to post. The script takes subtitles from YouTube. If there are none, it turns the speech into text by itself. Then it writes posts for different platforms.",
      features: [
        "subtitles with yt-dlp",
        "no subtitles - local speech-to-text with Whisper",
        "three outputs: a 5-tweet thread, a LinkedIn post, a blog article",
        "everything is saved as Markdown",
        "transcript-only mode and console output",
        "cookies support for videos that need a login"
      ]
    }
  },
  {
    id: "rp-community-bot",
    name: "TGrp_bot",
    repo: "https://github.com/AlexLinProg/TGrp_bot",
    stack: ["Python", "aiogram 3", "SQLite", "APScheduler", "FSM"],
    shots: [
      "assets/shots/rp-community-bot-1.webp",
      "assets/shots/rp-community-bot-2.webp",
      "assets/shots/rp-community-bot-3.webp",
      "assets/shots/rp-community-bot-4.webp",
      "assets/shots/rp-community-bot-5.webp",
      "assets/shots/rp-community-bot-6.webp"
    ],
    ru: {
      short: "Бот для ролевого сообщества: анкеты, модерация, поддержка и голосование за админов.",
      about: "Бот помогает вести ролевой чат. Новички заполняют анкету прямо в боте, админы проверяют её и принимают или отклоняют. Ещё в нём есть обращения в поддержку и ежемесячное голосование за работу администрации.",
      features: [
        "пошаговая анкета персонажа и игрока",
        "очередь заявок: взять на проверку, принять, отклонить",
        "управление админами с разными правами",
        "обращения в поддержку с назначением ответственного",
        "голосование и отзывы раз в месяц, рассылка по расписанию",
        "ограничение частоты сообщений и повторы при сбоях сети"
      ]
    },
    en: {
      short: "A bot for a roleplay community: applications, moderation, support and admin voting.",
      about: "The bot helps run a roleplay chat. New members fill in an application right in the bot, and admins check it, then accept or reject it. It also has support tickets and a monthly vote on how the admins work.",
      features: [
        "step-by-step character and player application",
        "application queue: take, accept, reject",
        "admin management with different rights",
        "support tickets with a responsible admin",
        "monthly voting and feedback, scheduled messages",
        "message rate limit and retries on network errors"
      ]
    }
  },
  {
    id: "support-bot",
    name: "TG-support-bot",
    repo: "https://github.com/AlexLinProg/TG-support-bot",
    stack: ["Python", "aiogram 3", "asyncio", "FSM", "Middleware"],
    shots: [
      "assets/shots/support-bot-1.webp",
      "assets/shots/support-bot-2.webp",
      "assets/shots/support-bot-3.webp"
    ],
    ru: {
      short: "Связь участников сообщества с админами: меню, обращения, ответы и бан.",
      about: "Бот-посредник между участниками и администрацией. Человек пишет боту, сообщение приходит в админскую группу, админ отвечает реплаем, и ответ уходит человеку в личку.",
      features: [
        "меню с информацией о сообществе на inline-кнопках",
        "обращения приходят в отдельную группу админов",
        "ответ пользователю реплаем прямо из группы",
        "/ban и /unban",
        "уведомления, когда пользователь заблокировал бота или вернулся"
      ]
    },
    en: {
      short: "Connects community members with admins: menu, messages, replies and bans.",
      about: "A middleman bot between members and admins. A user writes to the bot, the message goes to the admin group, an admin replies, and the answer goes back to the user.",
      features: [
        "community info menu with inline buttons",
        "messages go to a separate admin group",
        "reply to a user right from the group",
        "/ban and /unban",
        "alerts when a user blocks the bot or comes back"
      ]
    }
  },
  {
    id: "watermark-bot",
    name: "TG-Watermark-Bot",
    repo: "https://github.com/AlexLinProg/TG-Watermark-Bot",
    stack: ["Python", "python-telegram-bot", "Pillow", "SQLite"],
    shots: [
      "assets/shots/watermark-bot-1.webp",
      "assets/shots/watermark-bot-2.webp",
      "assets/shots/watermark-bot-3.webp"
    ],
    ru: {
      short: "Ставит текстовый водяной знак на фото, настройки прямо в Telegram.",
      about: "Отправляешь боту фото и текст, получаешь фото с водяным знаком. Размер, прозрачность, цвет и угол настраиваются в боте и запоминаются для каждого пользователя.",
      features: [
        "водяной знак повторяется по всему фото",
        "размер, прозрачность, цвет и угол поворота",
        "настройки хранятся в SQLite, есть сброс",
        "свой TrueType-шрифт"
      ]
    },
    en: {
      short: "Adds a text watermark to photos, with settings right in Telegram.",
      about: "Send the bot a photo and a text, get the photo back with a watermark. Size, opacity, color and angle are set in the bot and saved for each user.",
      features: [
        "the watermark repeats over the whole photo",
        "size, opacity, color and rotation",
        "settings are saved in SQLite, with a reset",
        "custom TrueType font"
      ]
    }
  }
];
