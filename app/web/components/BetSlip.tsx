'use client';

import { useMemo, useState } from 'react';

import type { GameDefinition, GameSlug } from '@/lib/games';
import type { RoundState } from '@/lib/rounds';

interface BetSlipProps {
  game: GameDefinition;
  round: RoundState | null;
}

interface SelectionOption {
  id: string;
  label: string;
  description: string;
}

const QUICK_AMOUNTS = [250, 500, 1000, 2500];

export function BetSlip({ game, round }: BetSlipProps) {
  const options = useMemo(() => getOptions(game.slug), [game.slug]);
  const [stake, setStake] = useState<number>(500);
  const [selection, setSelection] = useState<string>(options[0]?.id ?? 'base');
  const [status, setStatus] = useState<'idle' | 'pending' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState<string>('');
  const disabled = !round || round.status !== 'PENDING' || status === 'pending';

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!round) {
      return;
    }
    setStatus('pending');
    try {
      const response = await fetch('/api/bets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roundId: round.id, game: game.slug, stake, selection })
      });
      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload?.error ?? 'Bet rejected');
      }
      setStatus('success');
      setMessage(payload.message ?? 'Ставка принята');
    } catch (error) {
      console.error(error);
      setStatus('error');
      setMessage('Не удалось разместить ставку. Попробуйте снова.');
    }
  };

  return (
    <form className="betslip" onSubmit={handleSubmit}>
      <header className="betslip__header">
        <span className="betslip__eyebrow">Bet slip</span>
        <h2 className="betslip__title">{game.title}</h2>
        <p className="betslip__hint">Раунд активен до блокировки за 5 секунд до reveal.</p>
      </header>

      <section className="betslip__section">
        <h3 className="betslip__section-title">Выбор исхода</h3>
        <ul className="betslip__options">
          {options.map((option) => (
            <li key={option.id}>
              <label className={`betslip__option ${selection === option.id ? 'betslip__option--active' : ''}`}>
                <input
                  type="radio"
                  name="selection"
                  value={option.id}
                  checked={selection === option.id}
                  onChange={() => setSelection(option.id)}
                  className="betslip__input"
                />
                <span className="betslip__option-label">{option.label}</span>
                <span className="betslip__option-desc">{option.description}</span>
              </label>
            </li>
          ))}
        </ul>
      </section>

      <section className="betslip__section">
        <h3 className="betslip__section-title">Ставка, ₽</h3>
        <div className="betslip__quick">
          {QUICK_AMOUNTS.map((amount) => (
            <button
              type="button"
              key={amount}
              className={`betslip__chip ${stake === amount ? 'betslip__chip--active' : ''}`}
              onClick={() => setStake(amount)}
            >
              {amount.toLocaleString('ru-RU')}
            </button>
          ))}
        </div>
        <input
          type="number"
          min={50}
          step={50}
          value={stake}
          onChange={(event) => setStake(Number(event.target.value))}
          className="betslip__amount"
        />
      </section>

      <button type="submit" className="betslip__submit" disabled={disabled}>
        {round?.status === 'LOCKED' ? 'Раунд заблокирован' : 'Разместить ставку'}
      </button>

      {status !== 'idle' && <p className={`betslip__status betslip__status--${status}`}>{message}</p>}
    </form>
  );
}

function getOptions(game: GameSlug): SelectionOption[] {
  switch (game) {
    case 'roulette':
      return [
        { id: 'red', label: 'Красное', description: 'Выпадение красного сектора' },
        { id: 'black', label: 'Чёрное', description: 'Выпадение чёрного сектора' },
        { id: 'zero', label: 'Zero', description: 'Зелёное поле и выплата x36' }
      ];
    case 'coin':
      return [
        { id: 'heads', label: 'Орел', description: 'Первая сторона' },
        { id: 'tails', label: 'Решка', description: 'Вторая сторона' }
      ];
    case 'dice':
      return [
        { id: 'low', label: '2-6', description: 'Низкий диапазон' },
        { id: 'field', label: '7-9', description: 'Средний диапазон' },
        { id: 'high', label: '10-12', description: 'Высокий диапазон' }
      ];
    case 'crash':
      return [
        { id: 'x15', label: 'x1.5', description: 'Автокешаут при x1.5' },
        { id: 'x2', label: 'x2', description: 'Автокешаут при x2' },
        { id: 'x5', label: 'x5', description: 'High risk — x5' }
      ];
    case 'tower':
      return [
        { id: 'safe', label: 'Забрать на 4 блоке', description: 'Консервативная стратегия' },
        { id: 'mid', label: 'Дождаться 6 блока', description: 'Умеренный риск' },
        { id: 'max', label: 'Идти до падения', description: 'Всё или ничего' }
      ];
    default:
      return [
        { id: 'base', label: 'Основной исход', description: 'Демо-ставка на исход раунда' },
        { id: 'alt', label: 'Альтернативный исход', description: 'Параметр для тестирования UI' }
      ];
  }
}
