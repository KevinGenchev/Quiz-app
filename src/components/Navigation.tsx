import type { NavigationProps } from "../types/types.js";

const Navigation: React.FC<NavigationProps> = ({
  goToPrev,
  goToNext,
  currentQuestionIndex,
  totalQuestions,
  canGoNext,
}) => {
  return (
    <div className="nav-buttons">
      <button onClick={goToPrev} disabled={currentQuestionIndex === 0}>
        Previous
      </button>
      <button onClick={goToNext} disabled={!canGoNext}>
        {currentQuestionIndex === totalQuestions - 1 ? "Finish Quiz" : "Next"}
      </button>
    </div>
  );
};

export default Navigation;
