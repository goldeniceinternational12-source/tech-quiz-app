import { useState } from "react";
import Home from "./pages/Home";
import Quiz from "./pages/Quiz";
import Results from "./pages/Results";

function App() {
  const [page, setPage] = useState("home");
  const [finalScore, setFinalScore] = useState(0);

  function startQuiz() {
    setPage("quiz");
  }

  function finishQuiz(score) {
    setFinalScore(score);
    setPage("results");
  }

  function restartQuiz() {
    setFinalScore(0);
    setPage("quiz");
  }

  function goHome() {
    setFinalScore(0);
    setPage("home");
  }

  return (
    <>
      {page === "home" && <Home onStart={startQuiz} />}

      {page === "quiz" && <Quiz onFinish={finishQuiz} />}

      {page === "results" && (
        <Results
          score={finalScore}
          onRestart={restartQuiz}
          onHome={goHome}
        />
      )}
    </>
  );
}

export default App;
