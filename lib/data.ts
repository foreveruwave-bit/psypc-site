export type ImgSrc = string | null;
export type Player = [nick: string, role: string];
export type Team = { game: string; name: string; achievement: string; photo: ImgSrc; players: Player[] };
export type EventStatus = 'live' | 'soon' | 'done';
export type EventItem = { date: string; name: string; game: string; status: EventStatus; result: string };
export type ResultItem = { event: string; score: string; match: string; win: boolean };
export type Sponsor = { logo: string | null; name: string };
export type Ad = { title: string; text: string; cta: string; href: string; photo: ImgSrc };
export type Post = { cat: string; date: string; title: string; photo: ImgSrc; href: string };
export type Zone = { title: string; text: string; price: string; photo: ImgSrc };

export const CONTACT = {
  address: 'г.Таганрог Ул. Киберспортивная, 1',
  phone: '+7 (900) 000-00-00',
  telegram: '@psypc_club',
  support: '@psypc_support',
  email: 'info@psypc.club',
  hours: 'Ежедневно, 10:00 — 06:00',
};

export const NAV = [
  { id: 'home', label: 'Главная' },
  { id: 'about', label: 'О клубе' },
  { id: 'teams', label: 'Команды' },
  { id: 'events', label: 'События' },
  { id: 'sponsors', label: 'Спонсоры' },
  { id: 'blog', label: 'Блог' },
  { id: 'gallery', label: 'Галерея' },
  { id: 'contacts', label: 'Контакты' },
  { id: 'support', label: 'Поддержка' },
];

export const HERO: { photo: ImgSrc; stats: { value: string; label: string }[]; nextEvent: { label: string; title: string; date: string } } = {
  photo: '/images/1.jpg',
  stats: [
    { value: '40', label: 'игровых ПК' },
    { value: '4', label: 'VR-станции' },
    { value: '6', label: 'консолей PS5' },
  ],
  nextEvent: { label: 'Ближайший турнир', title: 'PsyPC Winter Cup · DOTA2', date: '2 февраля · 00:00' },
};

export const ABOUT: { photo: ImgSrc; goals: { title: string; text: string }[]; achievements: { value: string; label: string }[] } = {
  photo: '/images/2.jpg',
  goals: [
    { title: 'Воспитывать чемпионов', text: 'Академия и тренерский штаб для молодых игроков' },
    { title: 'Побеждать на турнирах', text: 'Стабильные результаты в топ-лигах и кубках' },
    { title: 'Развивать сообщество', text: 'Стримы, открытые тренировки и офлайн-ивенты' },
  ],
  achievements: [
    { value: '12', label: 'титулов' },
    { value: '47', label: 'побед в турнирах' },
    { value: '5', label: 'дисциплин' },
    { value: '1.2M', label: 'болельщиков' },
  ],
};

export const ZONES: Zone[] = [
  { title: 'Игровые ПК', text: 'Мониторы 240 Гц, механические клавиатуры, мощные видеокарты', price: 'от 169 ₽ / час', photo: '/images/3.jpg' },
  { title: 'VR-зона', text: 'Свободное пространство, шлемы последнего поколения', price: 'от 369 ₽ / час', photo: '/images/4.jpg' },
  { title: 'PlayStation 5', text: 'Диваны, большие экраны, игры на компанию', price: 'от 268 ₽ / час', photo: '/images/5.jpg' },
];

export const TEAMS: Team[] = [
  { game: 'CS2', name: 'Valve CS', achievement: 'Чемпионы Major CS 2021', photo: '/images/6.jpg',
    players: [['Boombl4', 'IGL'], ['s1mple', 'AWP'], ['b1t', 'Entry'], ['electronic', 'Support'], ['Perfecto', 'Lurker']] },
  { game: 'Dota 2', name: 'Valve DOTA2', achievement: 'Финалисты TI 2021', photo: '/images/7.jpg',
    players: [['Raddan', 'Carry'], ['TORONTOTOKYO', 'Mid'], ['Collapse', 'Offlane'], ['Mira', 'Support'], ['Miposhka', 'Hard support']] },
  { game: 'Valorant', name: 'PsyPC Valorant', achievement: 'Топ-4 Spring Series 2026', photo: '/images/8.jpg',
    players: [['Zeno', 'Duelist'], ['Fable', 'Controller'], ['Ryo', 'Initiator'], ['Nyx', 'Sentinel'], ['Cole', 'Flex']] },
  { game: 'League of Legends', name: 'PsyPC LoL', achievement: '1 место Autumn Cup 2026', photo: '/images/9.jpg',
    players: [['Hex', 'Top'], ['Lyra', 'Jungle'], ['Dune', 'Mid'], ['Pike', 'ADC'], ['Mara', 'Support']] },
];

export const EVENTS: EventItem[] = [
  { date: '03 дек', name: 'Valorant Open Series', game: 'Valorant', status: 'live', result: '1 : 0' },
  { date: '12 дек', name: 'PsyPC Winter Cup', game: 'CS2', status: 'soon', result: '—' },
  { date: '18 дек', name: 'Dota Masters Qualifier', game: 'Dota 2', status: 'soon', result: '—' },
  { date: '28 ноя', name: 'Autumn Cup', game: 'League of Legends', status: 'done', result: '1 место' },
  { date: '21 ноя', name: 'PsyPC Open', game: 'CS2', status: 'done', result: '1 место' },
  { date: '09 ноя', name: 'Europe Finals', game: 'Dota 2', status: 'done', result: '2 место' },
];
export const STATUS_LABEL: Record<EventStatus, string> = { live: 'В эфире', soon: 'Скоро', done: 'Завершён' };

export const TRAINING: [string, string, string][] = [
  ['Пн', 'CS2', '18:00–22:00'],
  ['Вт', 'Dota 2', '18:00–22:00'],
  ['Ср', 'Valorant', '17:00–21:00'],
  ['Чт', 'League of Legends', '17:00–21:00'],
  ['Пт', 'Командные скримы', '19:00–23:00'],
  ['Сб', 'Открытая тренировка', '12:00–15:00'],
  ['Вс', 'Выходной', '—'],
];

export const RESULTS: ResultItem[] = [
  { event: 'Autumn Cup · LoL', score: '2 : 0', match: 'PsyPC vs Rift Wolves', win: true },
  { event: 'PsyPC Open · CS2', score: '2 : 1', match: 'PsyPC vs Nova Gaming', win: true },
  { event: 'Europe Finals · Dota 2', score: '1 : 2', match: 'PsyPC vs Iron Tide', win: false },
  { event: 'Spring Series · Valorant', score: '2 : 0', match: 'PsyPC vs Night Owls', win: true },
];

export const SPONSORS_MAIN: Sponsor[] = [{ logo: '/images/10.jpg', name: 'Генеральный партнёр 1' }, { logo: '/images/11.jpg', name: 'Генеральный партнёр 2' }, { logo: '/images/12.jpg', name: 'Генеральный партнёр 3' }];
export const SPONSORS: Sponsor[] = [
  { logo: '/images/13.jpg', name: 'Redbull' },
  { logo: '/images/14.jpg', name: 'Т-Банк' },
  { logo: '/images/15.jpg', name: 'DXRacer' },
  { logo: '/images/16.jpg', name: 'ASUS Rog' },
  { logo: '/images/17.jpg', name: 'Paragon Events' },
  { logo: '/images/18.jpg', name: 'Adrenaline rush' },
];

export const ADS: Ad[] = [
  { title: 'Мерч PsyPC', text: 'Форма, худи и аксессуары клуба. Скидка 20% на первый заказ.', cta: 'В магазин', href: '#', photo: '/images/19.jpg' },
  { title: 'Аренда игровых ПК', text: 'Почасовая аренда и абонементы на тренировочной базе.', cta: 'Забронировать', href: '#contacts', photo: '/images/3.jpg' },
];

export const POSTS: { featured: Post & { text: string }; list: Post[] } = {
  featured: { cat: 'Новости', date: '02 декабря 2026', title: 'PsyPC выходит в финал Winter Cup',
    text: 'Команда CS2 уверенно прошла групповой этап и сыграет в финале турнира. Рассказываем, как проходила подготовка и чего ждать от решающего матча.', photo: '/images/7.jpg', href: '#' },
  list: [
    { cat: 'Статья', date: '28 ноября 2026', title: 'Как устроены тренировки профессиональной команды', photo: '/images/20.jpg', href: '#' },
    { cat: 'Клуб', date: '20 ноября 2026', title: 'Закулисье: день из жизни игрока PsyPC', photo: '/images/21.jpg', href: '#' },
    { cat: 'Новости', date: '12 ноября 2026', title: 'Академия PsyPC открывает набор молодых игроков', photo: '/images/22.jpg', href: '#' },
  ],
};

export const GALLERY: { cat: string; photo: ImgSrc }[] = [
  { cat: 'Победы', photo: '/images/23.jpg' }, { cat: 'Игроки', photo: '/images/24.jpg' }, { cat: 'Тренировки', photo: '/images/25.jpg' },
  { cat: 'Турниры', photo: '/images/26.jpg' }, { cat: 'Победы', photo: '/images/27.jpg' }, { cat: 'Игроки', photo: '/images/24.jpg' },
];
export const GALLERY_FILTERS = ['Все', 'Игроки', 'Тренировки', 'Победы', 'Турниры'];

export const SUPPORT: { items: [string, string][]; amounts: number[]; collected: number; goal: number } = {
  items: [['Чат на сайте', 'Круглосуточно, 24/7'], ['Telegram', '@psypc_support'], ['Время ответа', 'До 2 часов']],
  amounts: [300, 500, 1000],
  collected: 312000, goal: 500000,
};

export const ADBANDS = {
  open: { title: '3 часа игры в подарок', text: 'Приходи на открытие PsyPC с пригласительной картой и играй бесплатно: за компьютером, в VR или на PS5 — на твой выбор.' },
  friend: { title: 'Приведи друга — подари 3 часа', text: 'Получить карту можно через знакомых: попросите друга, который уже в клубе, пригласить вас. Или оформите её на сайте за пару минут.' },
};
