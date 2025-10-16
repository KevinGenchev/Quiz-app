import { useState, useEffect } from "react";
import Results from "./Result.js";
import Categories from "./Categories.js";
import QuestionCard from "./QuestionCard.js";
import Navigation from "./Navigation.js";
import questions from "../data/questions.js";
import type { Question, UserAnswers } from "../types/types.js";

function getUniqueCategories(questions: Question[]): string[] {
  return [...new Set(questions.map((q) => q.category))];
}

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i]!, shuffled[j]!] = [shuffled[j]!, shuffled[i]!];
  }
  return shuffled;
}

const Quiz: React.FC = () => {
  const categories = getUniqueCategories(questions);
  const initialAnswers: UserAnswers = Array(questions.length).fill(null);

  const [userAnswers, setUserAnswers] = useState<UserAnswers>(initialAnswers);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [isQuizFinished, setIsQuizFinished] = useState<boolean>(false);
  const [shuffledQuestions, setShuffledQuestions] = useState<Question[]>([]);

  const filteredQuestions =
    selectedCategory === "All"
      ? questions
      : questions.filter((q) => q.category === selectedCategory);

  // useEffect(() => {
  //   if (filteredQuestions.length > 0) {
  //     const randomIndex = Math.floor(Math.random() * filteredQuestions.length);
  //     setCurrentQuestionIndex(randomIndex);
  //   }
  // }, [selectedCategory]);

  // Когато избраната категория се промени:
  // useEffect(() => {
  //   if (filteredQuestions.length > 0) {
  //     if (selectedCategory === "All") {
  //       // Показваме случаен въпрос само за категорията "All"
  //       const randomIndex = Math.floor(
  //         Math.random() * filteredQuestions.length
  //       );
  //       setCurrentQuestionIndex(randomIndex); // Започваме със случаен въпрос
  //     } else {
  //       setCurrentQuestionIndex(0); // За останалите категории започваме от първия
  //     }
  //   }
  // }, [selectedCategory]);

  useEffect(() => {
    if (selectedCategory === "All") {
      setShuffledQuestions(shuffleArray(questions)); // Разбъркваме въпросите за All
      setCurrentQuestionIndex(0); // Винаги започваме от първия въпрос в разбъркания списък
    } else {
      setShuffledQuestions(
        questions.filter((q) => q.category === selectedCategory)
      );
      setCurrentQuestionIndex(0); // Започваме от първия въпрос за други категории
    }
  }, [selectedCategory]);

  // const selectedAnswer =
  //   filteredQuestions.length > 0
  //     ? userAnswers[
  //         questions.findIndex(
  //           (q) => q === filteredQuestions[currentQuestionIndex]
  //         )
  //       ]
  //     : null;

  const selectedAnswer =
    shuffledQuestions.length > 0
      ? userAnswers[
          questions.findIndex(
            (q) => q === shuffledQuestions[currentQuestionIndex]
          )
        ]
      : null;

  // function handleSelectOption(option: string) {
  //   const newUserAnswers = [...userAnswers];
  //   const originalQuestionIndex = questions.findIndex(
  //     (q) => q === filteredQuestions[currentQuestionIndex]
  //   );
  //   newUserAnswers[originalQuestionIndex] = option;

  //   setUserAnswers(newUserAnswers);
  // }

  function handleSelectOption(option: string) {
    const newUserAnswers = [...userAnswers];
    const originalQuestionIndex = questions.findIndex(
      (q) => q === shuffledQuestions[currentQuestionIndex]
    );
    newUserAnswers[originalQuestionIndex] = option;

    setUserAnswers(newUserAnswers);
  }

  // function goToNext() {
  //   if (currentQuestionIndex === filteredQuestions.length - 1) {
  //     setIsQuizFinished(true);
  //   } else {
  //     setCurrentQuestionIndex(currentQuestionIndex + 1);
  //   }
  // }

  function goToNext() {
    // Позволява преминаването през всеки въпрос в правилен ред
    if (currentQuestionIndex === filteredQuestions.length - 1) {
      setIsQuizFinished(true);
    } else {
      setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
    }
  }

  function goToPrev() {
    // if (currentQuestionIndex > 0) {
    //   setCurrentQuestionIndex(currentQuestionIndex - 1);
    // }
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prevIndex) => prevIndex - 1);
    }
  }

  function restartQuiz() {
    setUserAnswers(initialAnswers);
    // setCurrentQuestionIndex(0);
    setSelectedCategory("All");
    setIsQuizFinished(false);

    // За категория "All" винаги започваме със случайния въпрос
    const randomIndex = Math.floor(Math.random() * questions.length);
    setCurrentQuestionIndex(randomIndex);
  }

  function changeCategory(category: string) {
    setSelectedCategory(category);
    setCurrentQuestionIndex(0);
  }

  if (isQuizFinished) {
    return (
      <Results
        userAnswers={userAnswers}
        restartQuiz={restartQuiz}
        selectedCategory={selectedCategory}
      />
    );
  }

  return (
    <div>
      <Categories
        categories={categories}
        selectedCategory={selectedCategory}
        changeCategory={changeCategory}
      />
      {shuffledQuestions.length === 0 ||
      !shuffledQuestions[currentQuestionIndex] ? (
        <p>No questions available for this category.</p>
      ) : (
        <>
          <QuestionCard
            question={shuffledQuestions[currentQuestionIndex].question}
            options={shuffledQuestions[currentQuestionIndex].options}
            selectedAnswer={selectedAnswer || null}
            handleSelectOption={handleSelectOption}
          />
          <Navigation
            goToPrev={goToPrev}
            goToNext={goToNext}
            currentQuestionIndex={currentQuestionIndex}
            totalQuestions={shuffledQuestions.length}
            canGoNext={!!selectedAnswer}
          />
        </>
      )}
      {/* {filteredQuestions.length === 0 ||
      !filteredQuestions[currentQuestionIndex] ? (
        <p>No questions available for this category.</p>
      ) : (
        <>
          <QuestionCard
            question={filteredQuestions[currentQuestionIndex].question}
            options={filteredQuestions[currentQuestionIndex].options}
            selectedAnswer={selectedAnswer || null}
            handleSelectOption={handleSelectOption}
          />
          <Navigation
            goToPrev={goToPrev}
            goToNext={goToNext}
            currentQuestionIndex={currentQuestionIndex}
            totalQuestions={filteredQuestions.length}
            canGoNext={!!selectedAnswer}
          />
        </>
      )} */}
    </div>
  );
};

export default Quiz;
