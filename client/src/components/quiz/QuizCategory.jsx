import React from "react";

export default function QuizCategory({ category, onSelect }) {
  return (
    <button
      type="button"
      className="arena-category"
      onClick={() => onSelect(category.id)}
      style={{ "--category-accent": category.accent }}
    >
      <span className="arena-category-top">
        <span className="arena-category-number">{category.number}</span>
        <span className="arena-category-icon">{category.icon}</span>
      </span>
      <span className="arena-category-title">{category.title}</span>
      <span className="arena-category-subtitle">{category.subtitle}</span>
      <span className="arena-category-bottom">
        <span>{category.questions.length} QUESTIONS</span>
        <span className="arena-category-arrow">↗</span>
      </span>
    </button>
  );
}
