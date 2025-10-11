export type GameSlug =
  | 'roulette'
  | 'lucky'
  | 'slots'
  | 'card21'
  | 'crash'
  | 'wheeld'
  | 'spinb'
  | 'keno'
  | 'coin'
  | 'dice'
  | 'tower';

export interface GameDefinition {
  slug: GameSlug;
  title: string;
  tagline: string;
  description: string;
  category: string;
  shortcode: string;
  palette: [string, string, string];
  mechanics: string[];
  volatility: 'low' | 'medium' | 'high';
}

export const games: GameDefinition[] = [
  {
    slug: 'roulette',
    title: 'Roulette-FX',
    tagline: 'Fast game',
    description:
      'Неоновая рулетка с визуалом крупье и прозрачным commit → reveal. Каждые 30 секунд колесо останавливается на новом числе.',
    category: 'Table',
    shortcode: 'RL',
    palette: ['#a86cff', '#6622ff', '#e847ae'],
    mechanics: ['Одна zero-ячейка', 'Commit фиксирует seed до старта', 'Reveal раскрывает номер и цвет'],
    volatility: 'medium'
  },
  {
    slug: 'lucky',
    title: 'Lucky Number',
    tagline: 'Go lucky 7',
    description: 'Выберите счастливое число и соревнуйтесь в раунде с повышенными множителями на цифру 7.',
    category: 'Numbers',
    shortcode: 'LK',
    palette: ['#f6c76c', '#b46cfe', '#892cff'],
    mechanics: [
      'Повышенный коэффициент на lucky-число',
      'Быстрая блокировка ставок за 5 секунд до остановки',
      'Прозрачные коэффициенты'
    ],
    volatility: 'high'
  },
  {
    slug: 'slots',
    title: 'Crazy Slots',
    tagline: 'High jackpot',
    description: 'Трёхмерный слот с неоновыми барабанами и бонусной игрой при совпадении линии символов.',
    category: 'Slots',
    shortcode: 'CS',
    palette: ['#ff72b6', '#ff9154', '#ffe072'],
    mechanics: ['5 линий выплат', 'Бонус при двойном выпаде wild', 'Адаптивный RTP под демо-режим'],
    volatility: 'high'
  },
  {
    slug: 'card21',
    title: 'Blackjack',
    tagline: 'Beat the dealer',
    description: 'Классический блэкджек с голографическим дилером и мгновенным просчётом вероятностей.',
    category: 'Table',
    shortcode: 'BJ',
    palette: ['#36b4f6', '#f6c76c', '#1c5bff'],
    mechanics: ['До трёх сплитов', 'Страховка при открытой тузе', 'Визуализация карты дилера при reveal'],
    volatility: 'medium'
  },
  {
    slug: 'crash',
    title: 'Crash-FX',
    tagline: 'Climb & cash-out',
    description: 'Линия коэффициента растёт до взрыва. Выйдите вовремя, чтобы зафиксировать выигрыш.',
    category: 'Arcade',
    shortcode: 'CR',
    palette: ['#36ffe0', '#2f7bff', '#14c3ff'],
    mechanics: [
      'Скорость роста коэффициента зависит от seed',
      'Гибкая настройка автокешаутов',
      'Анимация падения при взрыве'
    ],
    volatility: 'high'
  },
  {
    slug: 'wheeld',
    title: 'Wheel Duel',
    tagline: 'Two wheels — one win',
    description: 'Два независимых колеса. Если оба попадают в вашу зону — выигрываете удвоенно.',
    category: 'Arcade',
    shortcode: 'WD',
    palette: ['#5a62ff', '#a86cff', '#ff5adb'],
    mechanics: [
      'Две независимые RNG траектории',
      'Зона ставки фиксируется при lock',
      'Reveal подсвечивает выигрышный сектор'
    ],
    volatility: 'medium'
  },
  {
    slug: 'spinb',
    title: 'Spin Battle',
    tagline: 'Series game',
    description: 'Серия мини-спинов с подсчётом побед по лучшему множителю.',
    category: 'Series',
    shortcode: 'SB',
    palette: ['#5ad6ff', '#ff6ad5', '#8ef9f3'],
    mechanics: ['3 спина в каждом раунде', 'Рейтинг пересчитывается в реальном времени', 'Победа по суммарному множителю'],
    volatility: 'medium'
  },
  {
    slug: 'keno',
    title: 'Keno-FX',
    tagline: 'Numbers of fortune',
    description: 'Неоновый кено с мгновенным подсчётом совпадений и визуалом шаров.',
    category: 'Numbers',
    shortcode: 'KN',
    palette: ['#f6c76c', '#c58eff', '#9e6cff'],
    mechanics: ['10 шаров на раунд', 'Автовыбор счастливых чисел', 'Подсветка совпадений при reveal'],
    volatility: 'low'
  },
  {
    slug: 'coin',
    title: 'Coin Flip',
    tagline: 'Double or nothing',
    description: 'Голографическая монета с мгновенным reveal по первому биту хэша.',
    category: 'Arcade',
    shortcode: 'CF',
    palette: ['#9fb7ff', '#5a74ff', '#d6e0ff'],
    mechanics: ['Анимация переворота монеты', 'Прозрачный seed → bit → side', 'Возможность выбрать сторону до lock'],
    volatility: 'low'
  },
  {
    slug: 'dice',
    title: 'Dice-FX',
    tagline: 'Roll to glory',
    description: 'Два кубика катятся по столу, а сумма определяет выплату по выбранному диапазону.',
    category: 'Table',
    shortcode: 'DC',
    palette: ['#8bff72', '#3cff9b', '#1fd36c'],
    mechanics: ['Сумма двух d6', 'Линейка выплат low/field/high', 'Мгновенный расчёт после остановки кубиков'],
    volatility: 'medium'
  },
  {
    slug: 'tower',
    title: 'Tower Crash',
    tagline: 'Hold or fall',
    description: 'Стройте башню и решайте, удержать ли множитель или дождаться ещё одного блока.',
    category: 'Arcade',
    shortcode: 'TW',
    palette: ['#ff7a45', '#ff4d67', '#ffa46c'],
    mechanics: ['Нарастающий множитель блоков', 'Случайное падение при reveal', 'Возможность досрочно забрать выигрыш'],
    volatility: 'high'
  }
];

export const gamesMap = Object.fromEntries(games.map((game) => [game.slug, game])) as Record<GameSlug, GameDefinition>;

export function getGameBySlug(slug: string): GameDefinition | undefined {
  return gamesMap[slug as GameSlug];
}
