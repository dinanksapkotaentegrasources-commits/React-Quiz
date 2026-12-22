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
  <div className="w-full max-w-lg rounded-xl bg-white p-10 text-center shadow-md">
    <p className="mb-3 text-gray-600">
      Question {currentIndex + 1} of {total}
    </p>
    <h2 className="mb-5 text-xl font-semibold">{question.question}</h2>

    <div>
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
      disabled={selectedIndex === null}
      onClick={() => onNext(selectedIndex === question.answer)}
      className="mt-2.5 cursor-pointer rounded-lg bg-indigo-600 px-7 py-3 text-base text-white enabled:hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-indigo-300"
    >
      {isLast ? "Finish" : "Next"}
    </button>
  </div>
);
}

export default QuizScreen;