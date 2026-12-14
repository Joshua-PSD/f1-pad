import React from "react";

export default function QuizResult({
  category,
  score,
  total,
  answers,
  onRetry,
  onCategories,
}) {
  const correctCount = answers.filter(Boolean).length;
  const accuracy = Math.round((correctCount / total) * 100);
  const rank =
    accuracy >= 90
      ? "WORLD CHAMPION"
      : accuracy >= 70
        ? "PODIUM FINISHER"
        : accuracy >= 50
          ? "POINTS SCORER"
          : "ROOKIE RUN";
  const message =
    accuracy >= 90
      ? "A champion-level performance. You know your Formula 1."
      : accuracy >= 70
        ? "A strong result. You are right in the podium fight."
        : accuracy >= 50
          ? "You scored points, but there is more pace to find."
          : "Every champion starts somewhere. Study the grid and race again.";

  return (
    <section className="arena-result-panel">
      <p className="arena-eyebrow">CHEQUERED FLAG / SESSION COMPLETE</p>
      <div className="arena-result-score">
        {score}
        <span>/{total * 100}</span>
      </div>
      <p className="arena-result-category">{category.title}</p>
      <h2>{rank}</h2>
      <p className="arena-result-message">{message}</p>

      <div className="arena-result-stats">
        <div>
          <strong>
            {correctCount}/{total}
          </strong>
          <span>CORRECT</span>
        </div>
        <div>
          <strong>{accuracy}%</strong>
          <span>ACCURACY</span>
        </div>
        <div>
          <strong>{total - correctCount}</strong>
          <span>MISSED</span>
        </div>
      </div>

      <div className="arena-result-actions">
        <button type="button" className="btn red" onClick={onRetry}>
          Race again ↻
        </button>
        <button type="button" className="btn" onClick={onCategories}>
          Choose another challenge
        </button>
      </div>
    </section>
  );
}
