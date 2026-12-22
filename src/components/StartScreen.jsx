function StartScreen({ onStart, loadError, isLoading }) {
  return (
    <div className="w-full max-w-lg rounded-xl bg-white p-10 text-center shadow-md">
      <h1 className="mb-2.5 text-3xl font-bold">Quiz Master</h1>
      <p className="mb-6 text-gray-600">
        {loadError
          ? <p className="text-red-600">Can't load questions<span className="text-gray-900">(Check your questions.json)</span></p>
          : "Test your knowledge and challenge yourself!"}
      </p>
      <button
        onClick={onStart}
        disabled={loadError || isLoading}
        className="cursor-pointer rounded-lg bg-indigo-600 px-7 py-3 text-base text-white enabled:hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-indigo-300"
      >
        {isLoading ? "Loading..." : "Start Quiz"}
      </button>
    </div>
  );
}

export default StartScreen;