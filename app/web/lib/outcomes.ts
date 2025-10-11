import type { GameSlug } from './games';
import { seededFloat, seededNumber } from './utils';

export interface GameOutcome {
  label: string;
  detail: string;
  color: string;
  multiplier: number;
  numeric?: number;
  payload?: Record<string, unknown>;
}

export function generateOutcome(game: GameSlug, hash: string): GameOutcome {
  switch (game) {
    case 'roulette': {
      const number = seededNumber(hash, 37);
      const isZero = number === 0;
      const color = isZero ? 'green' : number % 2 === 0 ? 'black' : 'red';
      return {
        label: `Число ${number}`,
        detail: isZero ? 'Zero — house edge neutralized' : color === 'red' ? 'Красное поле' : 'Чёрное поле',
        color,
        numeric: number,
        multiplier: isZero ? 36 : 2
      };
    }
    case 'lucky': {
      const lucky = seededNumber(hash, 10);
      return {
        label: `Lucky ${lucky}`,
        detail: lucky === 7 ? 'Мегамножитель x7 активирован' : 'Стандартный множитель',
        color: lucky === 7 ? 'gold' : 'purple',
        numeric: lucky,
        multiplier: lucky === 7 ? 24 : 4
      };
    }
    case 'slots': {
      const combo = ['⭐️', '💎', '7️⃣', '🍀'];
      const index = seededNumber(hash, combo.length);
      return {
        label: `${combo[index]} ${combo[(index + 1) % combo.length]} ${combo[(index + 2) % combo.length]}`,
        detail: index === 2 ? 'Jackpot line!' : 'Линия совпала',
        color: 'pink',
        multiplier: index === 2 ? 120 : 8
      };
    }
    case 'card21': {
      const player = 16 + seededNumber(hash, 6);
      const dealer = 15 + seededNumber(hash.slice(6), 6);
      const playerWins = player > dealer && player <= 21 || dealer > 21;
      return {
        label: playerWins ? `Игрок ${player} vs ${dealer}` : `Дилер ${dealer} vs ${player}`,
        detail: playerWins ? 'Игрок побеждает' : 'Дилер удержал преимущество',
        color: playerWins ? 'cyan' : 'gold',
        multiplier: playerWins ? 2 : 0,
        numeric: player
      };
    }
    case 'crash': {
      const base = 1 + seededFloat(hash) * 9;
      const crashAt = Number(base.toFixed(2));
      return {
        label: `x${crashAt}`,
        detail: crashAt > 3 ? 'Экстремальный рост' : 'Стандартный взлёт',
        color: crashAt > 3 ? 'teal' : 'blue',
        multiplier: crashAt
      };
    }
    case 'wheeld': {
      const first = seededNumber(hash, 12);
      const second = seededNumber(hash.slice(6), 12);
      const sameZone = Math.floor(first / 3) === Math.floor(second / 3);
      return {
        label: `Сектор ${first + 1} & ${second + 1}`,
        detail: sameZone ? 'Двойное совпадение' : 'Разные зоны',
        color: sameZone ? 'violet' : 'blue',
        multiplier: sameZone ? 8 : 2
      };
    }
    case 'spinb': {
      const series = 3 + seededNumber(hash, 4);
      return {
        label: `${series} раундов`,
        detail: series > 4 ? 'Battle mode extended' : 'Стандартная серия',
        color: 'sky',
        multiplier: series > 4 ? 5 : 3
      };
    }
    case 'keno': {
      const matches = seededNumber(hash, 8);
      return {
        label: `${matches} совпадений`,
        detail: matches >= 5 ? 'Lucky streak' : 'Базовый результат',
        color: matches >= 5 ? 'gold' : 'purple',
        multiplier: matches >= 5 ? 20 : 4
      };
    }
    case 'coin': {
      const head = seededNumber(hash, 2) === 1;
      return {
        label: head ? 'Орел' : 'Решка',
        detail: 'Результат по первому биту хэша',
        color: head ? 'blue' : 'silver',
        multiplier: 2
      };
    }
    case 'dice': {
      const die1 = 1 + seededNumber(hash, 6);
      const die2 = 1 + seededNumber(hash.slice(4), 6);
      const total = die1 + die2;
      return {
        label: `${die1} + ${die2} = ${total}`,
        detail: total >= 9 ? 'High field' : total <= 6 ? 'Low field' : 'Mid field',
        color: total >= 9 ? 'lime' : total <= 6 ? 'emerald' : 'teal',
        multiplier: total === 12 ? 18 : total >= 9 ? 3 : 2,
        numeric: total,
        payload: { die1, die2 }
      };
    }
    case 'tower': {
      const height = 3 + seededNumber(hash, 6);
      return {
        label: `${height} блоков`,
        detail: height > 6 ? 'Башня держится невероятно долго' : 'Обычный рост',
        color: height > 6 ? 'orange' : 'red',
        multiplier: height > 6 ? 12 : 4,
        numeric: height
      };
    }
    default:
      return {
        label: 'Outcome',
        detail: 'Demo result',
        color: 'violet',
        multiplier: 1
      };
  }
}
