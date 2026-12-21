import { useState } from "react";
import Option from "./Option";

function QuizScreen({ question, currentIndex, total, onNext }) {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const isLast = currentIndex === total - 1;

  function getStatus(index) {
    if (selectedIndex === null) return "";
    if (index === question.answer) return "correct";
    if (index === selectedIndex) return "wrong";
    return "";
  }

  return (
    <div className="quiz-screen">
      <p id="progress">
        Question {currentIndex + 1} of {total}
      </p>
      <h2 id="question-text">{question.question}</h2>

      <div id="options">
        {question.options.map((optionText, index) => (
          <Option
            key={index}
            text={optionText}
            status={getStatus(index)}
            disabled={selectedIndex !== null}
            onSelect={() => setSelectedIndex(index)}
          />
        ))}
      </div>

      <button
        id="next-btn"
        disabled={selectedIndex === null}
        onClick={() => onNext(selectedIndex === question.answer)}
      >
        {isLast ? "Finish" : "Next"}
      </button>
    </div>
  );
}

export default QuizScreen;