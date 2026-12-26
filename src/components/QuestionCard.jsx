import AnswerOption from "./AnswerOption";

function QuestionCard({
  question,
  selectedAnswer,
  onSelectAnswer,
  showFeedback,
}) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-xl">
      <div className="flex justify-between items-center mb-5">
        <span className="text-sm text-indigo-400 font-medium">
          {question.category}
        </span>

        <span className="text-xs bg-slate-700 text-slate-300 px-3 py-1 rounded-full">
          {question.difficulty}
        </span>
      </div>

      <h2 className="text-xl md:text-2xl font-semibold text-white mb-6">
        {question.question}
      </h2>

      <div className="grid gap-3">
        {question.options.map((option, index) => (
          <AnswerOption
            key={index}
            option={option}
            onSelect={onSelectAnswer}
            selectedAnswer={selectedAnswer}
            correctAnswer={question.answer}
            showFeedback={showFeedback}
          />
        ))}
      </div>

      {showFeedback && (
        <div className="mt-6 p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/30">
          <p className="text-indigo-300 font-semibold mb-2">
            {selectedAnswer === question.answer ? "Correct!" : "Not quite!"}
          </p>

          <p className="text-slate-300 text-sm">
            {question.explanation}
          </p>
        </div>
      )}
    </div>
  );
}

export default QuestionCard;
