// Отзывы: только опубликованные и только публичные поля. Формат по договору §0 (outbox/tz_site_pai.md): после "="
// строгий JSON, файл пишет PAI (бот @AlexLinReviewsBot) и сохраняет эту шапку. Текст отзыва не редактируется.
// Поля: id, date, rating 1..5, name, company?, service, work, period, cost?, text, link?, lang ru|en,
// contact none|public|bot, tg? (без @, только при public), reply? {date, text}.
window.REVIEWS = [
  {
    "id": 1,
    "date": "2026-11-28",
    "rating": 5,
    "name": "Тестовый отзыв",
    "company": "Alex Lin",
    "service": "Сайт",
    "work": "Свой собственный сайт-визитка)",
    "period": "Ноябрь 2026, 3 дня",
    "cost": "0",
    "text": "Ну, работа была сделана, сайт выглядит красиво, мне все нравится",
    "link": "https://alexlinprog.github.io",
    "lang": "ru",
    "contact": "bot"
  }
];
