import React from "react";

export default function QuizOption3D({
  option,
  index,
  selected,
  locked,
  correct,
  onChoose,
}) {
  let stateClass = "";
  if (locked && correct) stateClass = " is-correct";
  else if (locked && selected && !correct) stateClass = " is-wrong";
  else if (selected) stateClass = " is-selected";

  return (
    <button
      type="button"
      className={`arena-option${stateClass}`}
      onClick={() => onChoose(index)}
      disabled={locked}
    >
      <span className="arena-option-face">
        <span className="arena-option-letter">
          {String.fromCharCode(65 + index)}
        </span>
        <span className="arena-option-label">{option}</span>
        <span className="arena-option-mark">
          {locked && correct ? "✓" : locked && selected ? "×" : "↗"}
        </span>
      </span>
    </button>
  );
}
