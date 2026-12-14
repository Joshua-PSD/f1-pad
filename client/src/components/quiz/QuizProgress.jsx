import React from "react";

export default function QuizProgress({ current, total, score }) {
  const percentage = total ? (current / total) * 100 : 0;

  return (
    <div className="arena-progress-wrap">
      <div className="arena-progress-meta">
        <span>
          QUESTION {String(current).padStart(2, "0")} /{" "}
          {String(total).padStart(2, "0")}
        </span>
        <span>{score} PTS</span>
      </div>
      <div className="arena-progress-track">
        <div
          className="arena-progress-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
