function AnswerOption({ option, onSelect, selectedAnswer, correctAnswer, showFeedback }) {
  const isSelected = selectedAnswer === option;
  const isCorrect = option === correctAnswer;

  let buttonStyle = "border-slate-600 bg-slate-800 hover:bg-slate-700";

  if (showFeedback && isCorrect) {
    buttonStyle = "border-green-500 bg-green-500/10 text-green-400";
  } else if (showFeedback && isSelected && !isCorrect) {
    buttonStyle = "border-red-500 bg-red-500/10 text-red-400";
  } else if (isSelected) {
    buttonStyle = "border-indigo-500 bg-indigo-500/10";
  }

  return (
    <button
      onClick={() => onSelect(option)}
      disabled={showFeedback}
      className={`w-full text-left p-4 rounded-xl border transition-all duration-200 ${buttonStyle}`}
    >
      {option}
    </button>
  );
}

export default AnswerOption;
