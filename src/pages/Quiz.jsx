import { useState, useEffect } from "react";
import questions from "../data/questions";
import Header from "../components/Header";
import ProgressBar from "../components/ProgressBar";
import QuestionCard from "../components/QuestionCard";

function Quiz({ onFinish }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);

  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    if (showFeedback) return;

    if (timeLeft === 0) {
      setShowFeedback(true);
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((previousTime) => previousTime - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, showFeedback]);

  function handleAnswer(option) {
    if (showFeedback) return;

    setSelectedAnswer(option);
    setShowFeedback(true);

    if (option === currentQuestion.answer) {
      setScore((previousScore) => previousScore + 1);
    }
  }

  function handleNext() {
    if (currentIndex === questions.length - 1) {
      onFinish(score);
      return;
    }

    setCurrentIndex((previousIndex) => previousIndex + 1);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setTimeLeft(15);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 px-4 py-10">
      <div className="max-w-3xl mx-auto">
        <Header />

        <div className="bg-slate-900/70 border border-slate-700 rounded-2xl p-5 mb-6">
          <div className="flex justify-between items-center mb-4">
            <p className="text-slate-300 font-medium">
              Your Score: <span className="text-indigo-400">{score}</span>
            </p>

            <p className={`font-bold ${timeLeft <= 5 ? "text-red-400" : "text-indigo-400"}`}>
              Time Left: {timeLeft}s
            </p>
          </div>

          <ProgressBar
            currentQuestion={currentIndex + 1}
            totalQuestions={questions.length}
          />
        </div>

        <QuestionCard
          question={currentQuestion}
          selectedAnswer={selectedAnswer}
          onSelectAnswer={handleAnswer}
          showFeedback={showFeedback}
        />

        {showFeedback && (
          <button
            onClick={handleNext}
            className="w-full mt-6 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-4 rounded-xl transition duration-200"
          >
            {currentIndex === questions.length - 1 ? "See Results" : "Next Question →"}
          </button>
        )}
      </div>
    </div>
  );
}

export default Quiz;
