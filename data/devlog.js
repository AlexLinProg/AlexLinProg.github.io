// Devlog, новые записи сверху. Формат по договору §0 (outbox/tz_site_pai.md): после "=" строгий JSON, PAI
// переписывает массив целиком и сохраняет эту шапку. Поля: date YYYY-MM-DD, kind order|personal|news, ru/en
// {title, text}; по желанию link (https://...), image (assets/devlog/<файл>.webp), project (id из data/projects.js).
// Заказы клиентов без названия клиента ("бот записи для салона"), если нет разрешения.
window.DEVLOG = [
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
