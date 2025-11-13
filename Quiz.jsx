import { useState } from "react";
import { useNavigate } from "react-router-dom";
import questions from "../data/questions";

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState("");
  const navigate = useNavigate();

  const handleNext = () => {
    if (selected === questions[current].answer) {
      setScore(score + 1);
    }

    setSelected("");
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      navigate("/result", { state: { score, total: questions.length } });
    }
  };

  return (
    <div className="quiz-container">
      <h2>
        Question {current + 1} of {questions.length}
      </h2>
    <div className="progress-bar">
      <div
      className="progress"
      style={{ width: `${((current + 1) / questions.length) * 100}%` }}
    >       
    </div>
    </div>
      <p>{questions[current].question}</p>
      <div className="option">
        {questions[current].options.map((opt, i) => (
          <button
            key={i}
            className={`option-btn ${selected === opt ? "selected" : ""}`}
            onClick={() => setSelected(opt)}
          >
            {String.fromCharCode(65 + i)}. {opt}</button>
        ))}
      </div>
      <button onClick={handleNext} className="next-btn">
        {current === questions.length - 1 ? "Submit" : "Next"}
      </button>
    </div>
  );
}