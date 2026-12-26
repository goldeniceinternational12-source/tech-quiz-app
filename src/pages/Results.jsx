function Results({ score, onRestart, onHome }) {
  const percentage = (score / 10) * 100;

  let message = "Keep Practicing!";
  let emoji = "💪";

  if (percentage >= 80) {
    message = "Excellent Work!";
    emoji = "🏆";
  } else if (percentage >= 50) {
    message = "Good Job!";
    emoji = "🎉";
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-xl bg-slate-800/80 border border-slate-700 rounded-3xl p-8 md:p-12 text-center shadow-2xl">
        <div className="text-6xl mb-6">{emoji}</div>

        <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
          Quiz Completed!
        </h1>

        <p className="text-indigo-400 text-xl font-semibold mb-8">
          {message}
        </p>

        <div className="bg-slate-900/70 rounded-2xl p-8 mb-8">
          <p className="text-slate-400 mb-2">Your Final Score</p>

          <p className="text-5xl font-bold text-white">
            {score}<span className="text-slate-500 text-3xl">/10</span>
          </p>

          <p className="text-indigo-400 mt-3 font-semibold">
            {percentage}% Accuracy
          </p>
        </div>

        <div className="grid gap-4">
          <button
            onClick={onRestart}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-4 rounded-xl transition duration-200"
          >
            Try Again
          </button>

          <button
            onClick={onHome}
            className="w-full bg-slate-700 hover:bg-slate-600 text-white font-semibold py-4 rounded-xl transition duration-200"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}

export default Results;
