function ResultScreen({ score, total, onRestart }) {
  return (
    <div className="result-screen">
      <h2>Your Final Score</h2>
      <p id="score-text">
        {score} / {total}
      </p>
      <button id="restart-btn" onClick={onRestart}>
        Restart Quiz
      </button>
    </div>
  );
}

export default ResultScreen;