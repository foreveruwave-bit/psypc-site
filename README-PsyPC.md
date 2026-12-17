# PsyPC — лендинг (Next.js + TypeScript)

Одностраничный сайт: все блоки на одной странице, меню работает как якорные ссылки.

## Где что менять
- `lib/data.ts` — ВСЕ тексты, контакты, команды, события, цены. Фото: `photo: '/images/имя.jpg'`
  (файлы клади в `public/images/`). `photo: null` = пустой блок.
- `app/globals.css` — цвета (`:root`), шрифт, все стили и адаптив (1280 / 1100 / 760 / 430 / 380 px).
- `components/` — блоки сайта (Header, Hero, About, AdBand, Teams, Events, Sponsors, Blog, Gallery, Contacts, Support, Footer).
- `app/page.tsx` — порядок блоков на странице.
- `components/ContactForm.tsx` — форма (отправка пока заглушка, место подключения отмечено TODO).

## Запуск
npm run dev     — разработка (http://localhost:3000)
npm run build   — проверка production-сборки
