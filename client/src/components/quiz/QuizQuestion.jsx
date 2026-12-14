import React from "react";
import QuizOption3D from "./QuizOption3D.jsx";

export default function QuizQuestion({
  question,
  questionNumber,
  selected,
  locked,
  onChoose,
}) {
  return (
    <section className="arena-question-panel">
      <p className="arena-eyebrow">
        RACE CONTROL / QUESTION {String(questionNumber).padStart(2, "0")}
      </p>
      <h2 className="arena-question-title">{question.q}</h2>
      <p className="arena-question-hint">
        Select one answer to lock in your response.
      </p>

      <div className="arena-options-grid">
        {question.options.map((option, index) => (
          <QuizOption3D
            key={`${questionNumber}-${index}`}
            option={option}
            index={index}
            selected={selected === index}
            locked={locked}
            correct={question.answer === index}
            onChoose={onChoose}
          />
        ))}
      </div>

      {locked && (
        <div
          className={`arena-feedback ${selected === question.answer ? "feedback-correct" : "feedback-wrong"}`}
        >
          <strong>
            {selected === question.answer ? "CORRECT ANSWER" : "NOT QUITE"}
          </strong>
          <p>{question.fact}</p>
        </div>
      )}
    </section>
  );
}
