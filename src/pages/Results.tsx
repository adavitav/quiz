import { useLocation, useNavigate } from "react-router-dom";
import type { UserAnswer } from "../types";
import type { Question } from "../types";
import "./Results.css";

function Results() {
    const location = useLocation();
    const navigate = useNavigate();

    if (!location.state) {
        navigate("/");
        return null;
    }

    const { score, answers, questions } = location.state as {
        score: number;
        answers: UserAnswer[];
        questions: Question[];
    };

    return (
        <div className="results">
            <h1>Quiz Complete!</h1>
            <p className="final-score">
                You scored <strong>{score}</strong> out of {questions.length}
            </p>

            <div className="results-list">
                {questions.map((q, index) => {
                    const answer = answers[index];
                    return (
                        <div
                            key={index}
                            className={`result-item ${answer.isCorrect ? "result-correct" : "result-wrong"}`}
                        >
                            <p className="result-question">
                                {index + 1}. {q.question}
                            </p>
                            <p className="result-answer">
                                {answer.timedOut ? (
                                    <span className="timed-out">Time's up! (-1 point)</span>
                                ) : (
                                    <>
                                        Your answer:{" "}
                                        <span className={answer.isCorrect ? "correct-text" : "incorrect-text"}>
                                            {q.options[answer.selectedOption!]}
                                        </span>
                                    </>
                                )}
                            </p>
                            {!answer.isCorrect && (
                                <p className="correct-answer">
                                    Correct answer: {q.options[q.correctAnswer]}
                                </p>
                            )}
                        </div>
                    );
                })}
            </div>

            <button className="restart-button" onClick={() => navigate("/")}>
                Restart Quiz
            </button>
        </div>
    );
}

export default Results;
