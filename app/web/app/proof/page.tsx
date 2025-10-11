import { ProofForm } from '@/components/ProofForm';

export default function ProofPage() {
  return (
    <div className="proof-page">
      <header className="proof-page__header">
        <span className="proof-page__eyebrow">Proof-of-Fairness</span>
        <h1 className="proof-page__title">Проверьте commit-hash раунда</h1>
        <p className="proof-page__copy">
          Заполните seed, nonce, slug игры и идентификатор раунда, чтобы убедиться в корректности commit-хэша. Алгоритм —
          SHA-256(seed:nonce:game:roundId). В демо все данные можно получить на странице игры после reveal.
        </p>
      </header>
      <ProofForm />
    </div>
  );
}
