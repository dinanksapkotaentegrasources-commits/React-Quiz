function StartScreen({ onStart, loadError, isLoading }) {
  return (
    <div className="start-screen">
      <h1>Quiz Master</h1>
      <p>
        {loadError
          ? "Questions load garna sakiena 😢 (questions.json check gara)"
          : "Test your knowledge and challenge yourself!"}
      </p>
      <button id="start-btn" onClick={onStart} disabled={loadError || isLoading}>
        {isLoading ? "Loading..." : "Start Quiz"}
      </button>
    </div>
  );
}

export default StartScreen;