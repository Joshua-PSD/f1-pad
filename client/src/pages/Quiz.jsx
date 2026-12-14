import React, { useMemo, useState } from "react";
import "./quiz.css";
import { quizCategories } from "../data/quiz.js";
import SectionHeading from "../components/SectionHeading.jsx";
import QuizCategory from "../components/quiz/QuizCategory.jsx";
import QuizProgress from "../components/quiz/QuizProgress.jsx";
import QuizQuestion from "../components/quiz/QuizQuestion.jsx";
import QuizResult from "../components/quiz/QuizResult.jsx";

export default function Quiz() {
  const [categoryId, setCategoryId] = useState(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [locked, setLocked] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);

  const category = quizCategories.find((item) => item.id === categoryId);

  const [runQuestions, setRunQuestions] = useState([]);

  const score = useMemo(() => answers.filter(Boolean).length * 100, [answers]);

  function startCategory(id) {
    const selectedCategory = quizCategories.find((item) => item.id === id);
    const shuffled = [...selectedCategory.questions].sort(
      () => Math.random() - 0.5,
    );
    setCategoryId(id);
    setRunQuestions(shuffled);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setLocked(false);
    setAnswers([]);
    setFinished(false);
  }

  function chooseAnswer(index) {
    if (locked) return;
    setSelectedAnswer(index);
    setLocked(true);
    setAnswers((previous) => [
      ...previous,
      index === runQuestions[questionIndex].answer,
    ]);
  }

  function nextQuestion() {
    if (questionIndex === runQuestions.length - 1) {
      setFinished(true);
      return;
    }
    setQuestionIndex((previous) => previous + 1);
    setSelectedAnswer(null);
    setLocked(false);
  }

  function returnToCategories() {
    setCategoryId(null);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setLocked(false);
    setAnswers([]);
    setFinished(false);
    setRunQuestions([]);
  }

  return (
    <main className="page quiz-page">
      <SectionHeading
        kicker="F1 PAD / RACE YOUR KNOWLEDGE"
        title="F1 Quiz Arena"
        description="Three challenges. A full grid of questions. Prove that you know your Formula 1."
      />

      {!categoryId && (
        <>
          <div className="arena-intro-banner">
            <div>
              <p className="arena-eyebrow">WELCOME TO THE PADDOCK</p>
              <h2>
                Think fast.
                <br />
                <span>Answer faster.</span>
              </h2>
              <p>Choose your challenge and take your place on the grid.</p>
            </div>
            <div className="arena-intro-mark" aria-hidden="true">
              F1
            </div>
            <div className="arena-intro-footer">
              <span>F1 PAD QUIZ SYSTEM</span>
              <span>01 / SELECT EVENT</span>
            </div>
          </div>

          <div className="arena-section-heading">
            <div>
              <p className="arena-eyebrow">SELECT YOUR EVENT</p>
              <h2>Choose a challenge</h2>
            </div>
            <span>03 CATEGORIES</span>
          </div>
          <div className="arena-category-grid">
            {quizCategories.map((item) => (
              <QuizCategory
                key={item.id}
                category={item}
                onSelect={startCategory}
              />
            ))}
          </div>
        </>
      )}

      {category && !finished && runQuestions.length > 0 && (
        <div className="arena-game">
          <div className="arena-game-topbar">
            <button
              type="button"
              className="arena-back-button"
              onClick={returnToCategories}
            >
              ← All challenges
            </button>
            <span>{category.title}</span>
          </div>

          <QuizProgress
            current={questionIndex + 1}
            total={runQuestions.length}
            score={score}
          />

          <QuizQuestion
            question={runQuestions[questionIndex]}
            questionNumber={questionIndex + 1}
            selected={selectedAnswer}
            locked={locked}
            onChoose={chooseAnswer}
          />

          <div className="arena-game-footer">
            <span>
              {locked ? "ANSWER LOCKED IN" : "WAITING FOR YOUR ANSWER"}
            </span>
            <button
              type="button"
              className="btn red"
              onClick={nextQuestion}
              disabled={!locked}
            >
              {questionIndex === runQuestions.length - 1
                ? "Finish challenge →"
                : "Next question →"}
            </button>
          </div>
        </div>
      )}

      {category && finished && (
        <QuizResult
          category={category}
          score={score}
          total={runQuestions.length}
          answers={answers}
          onRetry={() => startCategory(category.id)}
          onCategories={returnToCategories}
        />
      )}
    </main>
  );
}
