import type { QuestionCardProps } from "../types/types.js";

const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  options,
  selectedAnswer,
  handleSelectOption,
}) => {
  return (
    <div className="question-card">
      <h2>{question}</h2>
      {options.map((option) => (
        <button
          key={option}
          className={"option" + (selectedAnswer === option ? " selected" : "")}
          onClick={() => handleSelectOption(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
};

export default QuestionCard;
