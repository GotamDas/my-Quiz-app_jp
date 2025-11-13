import { Link} from "react-router-dom";

export default function Home() {
    return (
        <div className="home">
            <h1>Welcome to the Quiz App 🎯</h1>
            <p>Test your knowledge and see how well you score!</p>
            <Link to="/quiz">
               <button className="start-btn">Start Quiz</button>
            </Link>
        </div>
    );
}