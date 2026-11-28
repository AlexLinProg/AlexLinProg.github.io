// Devlog. Новые записи — СВЕРХУ. Формат — договор §0 (outbox/tz_site_pai.md): после "=" строгий JSON, PAI переписывает
// массив целиком и сохраняет эту шапку. Поля: date YYYY-MM-DD, kind order|personal|news, ru/en {title, text};
// по желанию link (https://…), image (assets/devlog/<файл>.webp), project (id из data/projects.js).
// Заказы клиентов — без названия клиента («бот записи для салона»), если нет разрешения.
window.DEVLOG = [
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
