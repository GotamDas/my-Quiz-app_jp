import { useLocation, Link } from "react-router-dom";

export default function Result() {
    const location = useLocation();
    const { score, total } = location.state || { score: 0, total: 0 };

    return (
        <div className="result-page">
            <h2>🎉 Quiz Completed!</h2>
            <p>Total Questions: {total}</p>
            <p>Correct Answer: {score}</p>
            <p>Your Score: {(score / total) * 100}%</p>

            <Link to="/">
            <button className="restart-btn">Restart Quiz</button>
            </Link>
        </div>
    );
}