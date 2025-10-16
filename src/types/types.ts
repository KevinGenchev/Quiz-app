// Тип за структурата на един въпрос
export interface Question {
  question: string;
  options: string[];
  answer: string;
  category: string;
}

// Тип за масива със записи на отговорите на потребителя
export type UserAnswers = (string | null)[];

// Тип за пропсите на компонента Categories
export interface CategoriesProps {
  categories: string[];
  selectedCategory: string;
  changeCategory: (category: string) => void;
}

// Тип за пропсите на компонента QuestionCard
export interface QuestionCardProps {
  question: string;
  options: string[];
  selectedAnswer: string | null;
  handleSelectOption: (option: string) => void;
}

// Тип за пропсите на компонента Navigation
export interface NavigationProps {
  goToPrev: () => void;
  goToNext: () => void;
  currentQuestionIndex: number;
  totalQuestions: number;
  canGoNext: boolean;
}

// Тип за пропсите на компонента Results
export interface ResultsProps {
  userAnswers: UserAnswers;
  restartQuiz: () => void;
  selectedCategory: string;
}
