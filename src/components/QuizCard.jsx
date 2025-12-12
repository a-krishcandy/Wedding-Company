function QuizCard() {
  return (
    <div className="quiz-card">
      {/* Top label */}
      <div className="quiz-label">Quiz • Frontend Assessment</div>

      {/* Main title */}
      <h1 className="quiz-title">Test Your Knowledge</h1>

      {/* Score + status row */}
      <div className="quiz-score-row">
        <div className="quiz-score-block">
          <div>Your score</div>
          <div className="quiz-score-value">62</div>
        </div>

        <div className="quiz-divider" />

        <div className="quiz-status-block">
          <div>Status</div>
          <div className="quiz-status-value">Passed</div>
        </div>
      </div>

      {/* Table */}
      <div className="quiz-table">
        {/* Header */}
        <div className="quiz-table-header">
          <div className="quiz-cell-left">Question</div>
          <div className="quiz-cell-center">Your answer</div>
          <div className="quiz-cell-center">Correct answer</div>
          <div className="quiz-cell-center">Result</div>
        </div>

        {/* Row 1 */}
        <div className="quiz-table-row">
          <div className="quiz-cell-left">HTML semantics</div>
          <div className="quiz-cell-center">Correct</div>
          <div className="quiz-cell-center">Correct</div>
          <div className="quiz-cell-result-ok">✔</div>
        </div>

        {/* Row 2 */}
        <div className="quiz-table-row">
          <div className="quiz-cell-left">Flexbox layout</div>
          <div className="quiz-cell-center">Wrong</div>
          <div className="quiz-cell-center">Correct</div>
          <div className="quiz-cell-result-bad">✖</div>
        </div>

        {/* Row 3 */}
        <div className="quiz-table-row">
          <div className="quiz-cell-left">CSS specificity</div>
          <div className="quiz-cell-center">Correct</div>
          <div className="quiz-cell-center">Correct</div>
          <div className="quiz-cell-result-ok">✔</div>
        </div>
      </div>

      {/* Bottom buttons */}
      <div className="quiz-bottom">
        <button className="quiz-link-btn">← Back to questions</button>

        <div className="quiz-btns-right">
          <button className="quiz-btn-secondary">Retry quiz</button>
          <button className="quiz-btn-primary">Continue</button>
        </div>
      </div>
    </div>
  );
}

export default QuizCard;
