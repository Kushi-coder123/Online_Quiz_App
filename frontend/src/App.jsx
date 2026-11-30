import { useEffect, useState } from "react";

const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5001").replace(/\/$/, "");

export default function App() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [name, setName] = useState("");
  const [result, setResult] = useState(null);
  const [recentResults, setRecentResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadData() {
    setLoading(true);
    setError("");
    try {
      const [questionResponse, resultsResponse] = await Promise.all([
        fetch(`${API_URL}/api/questions`),
        fetch(`${API_URL}/api/results`)
      ]);
      if (!questionResponse.ok) throw new Error("Could not load quiz questions.");
      const questionData = await questionResponse.json();
      setQuestions(questionData);
      if (resultsResponse.ok) setRecentResults(await resultsResponse.json());
    } catch (err) {
      setError(`${err.message} Check that the backend is running and MongoDB is connected.`);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  function chooseAnswer(questionIndex, optionIndex) {
    setAnswers((current) => ({ ...current, [questionIndex]: optionIndex }));
  }

  async function submitQuiz(event) {
    event.preventDefault();
    setError("");
    if (!name.trim()) {
      setError("Please enter your name before submitting.");
      return;
    }
    if (Object.keys(answers).length !== questions.length) {
      setError("Please answer every question before submitting.");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/results`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ playerName: name.trim(), answers: questions.map((_, i) => answers[i]) })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Submission failed.");
      setResult(data.result);
      const updated = await fetch(`${API_URL}/api/results`);
      if (updated.ok) setRecentResults(await updated.json());
    } catch (err) {
      setError(err.message);
    }
  }

  function restartQuiz() {
    setAnswers({});
    setResult(null);
    setName("");
    setError("");
  }

  if (loading) return <main className="page"><div className="panel">Loading quiz...</div></main>;

  return (
    <main className="page">
      <header className="hero">
        <div className="eyebrow">LEARN • PLAY • SCORE</div>
        <h1>Online Quiz</h1>
        <p>Test your web development knowledge with a quick quiz.</p>
      </header>

      {error && <div className="alert" role="alert">{error}</div>}

      {result ? (
        <section className="panel result-panel">
          <div className="result-icon">✓</div>
          <h2>Quiz completed, {result.playerName}!</h2>
          <div className="score">{result.score}<span> / {result.total}</span></div>
          <p className="percentage">{result.percentage}% score</p>
          <p>{result.percentage >= 80 ? "Excellent work!" : result.percentage >= 50 ? "Good effort. Keep practicing!" : "Keep learning and try again!"}</p>
          <button className="primary" onClick={restartQuiz}>Try Again</button>
        </section>
      ) : (
        <form className="panel quiz-panel" onSubmit={submitQuiz}>
          <label className="name-label" htmlFor="playerName">Your name</label>
          <input
            id="playerName"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter your name"
            maxLength="60"
          />
          <div className="quiz-meta">
            <span>{questions.length} questions</span>
            <span>{Object.keys(answers).length} answered</span>
          </div>

          {questions.map((question, questionIndex) => (
            <section className="question" key={question._id || questionIndex}>
              <h3><span className="number">{questionIndex + 1}</span>{question.question}</h3>
              <div className="options">
                {question.options.map((option, optionIndex) => (
                  <label
                    className={`option ${answers[questionIndex] === optionIndex ? "selected" : ""}`}
                    key={optionIndex}
                  >
                    <input
                      type="radio"
                      name={`question-${questionIndex}`}
                      checked={answers[questionIndex] === optionIndex}
                      onChange={() => chooseAnswer(questionIndex, optionIndex)}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </section>
          ))}

          <button className="primary submit" type="submit">Submit Quiz</button>
        </form>
      )}

      <section className="panel leaderboard">
        <div className="section-heading">
          <div>
            <h2>Recent Scores</h2>
            <p>Latest quiz submissions</p>
          </div>
          <button className="refresh" type="button" onClick={loadData}>Refresh</button>
        </div>
        {recentResults.length ? (
          <div className="scores-list">
            {recentResults.map((item) => (
              <div className="score-row" key={item._id}>
                <div>
                  <strong>{item.playerName}</strong>
                  <small>{new Date(item.createdAt).toLocaleDateString()}</small>
                </div>
                <span className="score-pill">{item.score}/{item.total} · {item.percentage}%</span>
              </div>
            ))}
          </div>
        ) : <p className="empty">No scores yet. Be the first to take the quiz!</p>}
      </section>

      <footer>Online Quiz App · Advanced Web Technology Mini Project</footer>
    </main>
  );
}
