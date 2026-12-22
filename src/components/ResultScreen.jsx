function ResultScreen({ score, total, onRestart }) {
  return (
    <div className="w-full max-w-lg rounded-xl bg-white p-10 text-center shadow-md">
      <h2 className="text-2xl font-bold">Your Final Score</h2>
      <p className="mb-8 mt-5 text-5xl font-bold text-indigo-600">
        {score} / {total}
      </p>
      <button
        onClick={onRestart}
        className="cursor-pointer rounded-lg bg-indigo-600 px-7 py-3 text-base text-white hover:bg-indigo-700"
      >
        Restart Quiz
      </button>
    </div>
  );
}

export default ResultScreen;