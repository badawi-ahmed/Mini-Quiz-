import { useEffect, useState } from "react";
import "./App.css";

const questions = [
  {
    question: "What does HTML stand for?",
    answer: "HyperText Markup Language",
  },
  {
    question: "What does CSS stand for?",
    answer: "Cascading Style Sheets",
  },
  {
    question: "What does JS stand for?",
    answer: "JavaScript",
  },
  {
    question: "Which language is used to style web pages?",
    answer: "CSS",
  },
  {
    question: "Which language is used to build the structure of a webpage?",
    answer: "HTML",
  },
];

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [showResult, setShowResult] = useState(false);
  const [message, setMessage] = useState("");

  const question = questions[currentQuestion];

  useEffect(() => {
    if (showResult) return;

    if (timeLeft === 0) {
      nextQuestion();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, showResult]);

  const handleSubmit = () => {
    if (userAnswer.trim() === "") {
      setMessage("Please write an answer first.");
      return;
    }

    const correctAnswer = question.answer.trim().toLowerCase();
    const enteredAnswer = userAnswer.trim().toLowerCase();

    if (enteredAnswer === correctAnswer) {
      setScore((prev) => prev + 1);
    }

    nextQuestion();
  };

  const nextQuestion = () => {
    if (currentQuestion === questions.length - 1) {
      setShowResult(true);
      return;
    }

    setCurrentQuestion((prev) => prev + 1);
    setUserAnswer("");
    setTimeLeft(15);
    setMessage("");
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setUserAnswer("");
    setScore(0);
    setTimeLeft(15);
    setShowResult(false);
    setMessage("");
  };
  if (showResult) {
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <main className="app">
        <section className="quiz-card result-card">

          <div className="result-content">

            <span className="brand">QUIZ MASTER</span>

            <h1>Quiz Complete</h1>

            <p className="result-text">
              Excellent work. Here is your final result.
            </p>

            <div className="score-circle">
              <span>{score}</span>
              <small>/ {questions.length}</small>
            </div>

            <div className="percentage">
              {percentage}%
            </div>

            <button className="restart-btn" onClick={restartQuiz}>
              TRY AGAIN
            </button>

          </div>

          <footer className="quiz-footer">
            <span>Mini Quiz Application</span>
            <span>Final Score: {score}/{questions.length}</span>
          </footer>

        </section>
      </main>
    );
  }

  return (
    <main className="app">

      <section className="quiz-card">

        <header className="quiz-header">

          <span className="brand">
            QUIZ MASTER
          </span>

          <h1>Test Your Knowledge</h1>

          <p>
            Question {currentQuestion + 1} / {questions.length}
          </p>

        </header>

        <div className="question-section">

          <span className="question-number">
            QUESTION {String(currentQuestion + 1).padStart(2, "0")}
          </span>

          <h2>
            {question.question}
          </h2>

          <div className={`timer ${timeLeft <= 5 ? "danger" : ""}`}>
            <span>{timeLeft}</span>
            <small>sec</small>
          </div>

          <input
            type="text"
            placeholder="Write your answer..."
            value={userAnswer}
            onChange={(e) => {
              setUserAnswer(e.target.value);
              setMessage("");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSubmit();
              }
            }}
          />

          {message && (
            <p className="message">
              {message}
            </p>
          )}

          <button
            className="submit-btn"
            onClick={handleSubmit}
          >
            SUBMIT →
          </button>

        </div>

        <footer className="quiz-footer">

          <span>
            Mini Quiz Application
          </span>

          <span>
            Score: {score}
          </span>

        </footer>

      </section>

    </main>
  );
}

export default App;