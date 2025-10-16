import type { ResultsProps } from "../types/types.js";
import questions from "../data/questions.js";

const Results: React.FC<ResultsProps> = ({
  userAnswers,
  restartQuiz,
  selectedCategory,
}) => {
  function getScore(): { score: number; total: number } {
    const filteredQuestions =
      selectedCategory === "All"
        ? questions
        : questions.filter((q) => q.category === selectedCategory);

    let finalScore = 0;
    filteredQuestions.forEach((q) => {
      const originalQuestionIndex = questions.indexOf(q);
      if (userAnswers[originalQuestionIndex] === q.answer) {
        finalScore++;
      }
    });

    return { score: finalScore, total: filteredQuestions.length };
  }

  const { score, total } = getScore();

  return (
    <div>
      <h2>Quiz Completed!</h2>
      <p>
        {selectedCategory === "All"
          ? `Your Total Score:`
          : `Your Score for ${selectedCategory}:`}{" "}
        {score}/{total}
      </p>
      <button className="restart-button" onClick={restartQuiz}>
        Restart Quiz
      </button>
    </div>
  );
};

export default Results;
