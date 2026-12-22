import { useState, useEffect } from "react";
import StartScreen from "./components/StartScreen";
import QuizScreen from "./components/QuizScreen";
import ResultScreen from "./components/ResultScreen";

function App() {
  const [questions, setQuestions] = useState([]);
  const [loadError, setLoadError] = useState(false);
  const [screen, setScreen] = useState("start"); // "start" | "quiz" | "result"
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);

  useEffect(() => {
    async function loadQuestions() {
      try {
        const response = await fetch("/questions.json");
        if (!response.ok) {
          throw new Error("File load vayena");
        }
        const data = await response.json();
        setQuestions(data);
      } catch (error) {
        setLoadError(true);
      }
    }
    loadQuestions();
  }, []);

  function startQuiz() {
    setCurrentIndex(0);
    setScore(0);
    setScreen("quiz");
  }

  function handleNext(isCorrect) {
    if (isCorrect) {
      setScore(score + 1);
    }

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setScreen("result");
    }
  }

  return (
  <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
    {screen === "start" && (
      <StartScreen
        onStart={startQuiz}
        loadError={loadError}
        isLoading={questions.length === 0 && !loadError}
      />
    )}

    {screen === "quiz" && (
      <QuizScreen
        key={currentIndex}
        question={questions[currentIndex]}
        currentIndex={currentIndex}
        total={questions.length}
        onNext={handleNext}
      />
    )}

    {screen === "result" && (
      <ResultScreen
        score={score}
        total={questions.length}
        onRestart={startQuiz}
      />
    )}
  </div>
);
}

export default App;