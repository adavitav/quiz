import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import QuestionCard from "../components/QuestionCard";
import localQuestions from "../data/questions.json";
import type { Question } from "../types";
import type { UserAnswer } from "../types";
import { fetchQuestions } from "../services/quizService";
import "./Quiz.css";

function Quiz() {
    const location = useLocation();
    const source = (location.state as { source?: string })?.source ?? "local";

    const [questions, setQuestions] = useState<Question[]>(source === "local" ? localQuestions : []);
    const [loading, setLoading] = useState(source === "api");
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [answers, setAnswers] = useState<UserAnswer[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        if (source !== "api") return;

        fetchQuestions()
            .then((data) => setQuestions(data))
            .catch(() => setQuestions(localQuestions))
            .finally(() => setLoading(false));
    }, [source]);

    function handleAnswer(answerIndex: number | null) {
        let newScore = score;

        if (answerIndex === null) {
            newScore = score - 1;
        } else if (answerIndex === questions[currentQuestion].correctAnswer) {
            newScore = score + 1;
        }
        const newAnswer: UserAnswer = {
            questionIndex: currentQuestion,
            selectedOption: answerIndex,
            isCorrect: answerIndex === questions[currentQuestion].correctAnswer,
            timedOut: answerIndex === null,
        };
        const newAnswers = [...answers, newAnswer];
        setAnswers(newAnswers);
        setScore(newScore);

        if (currentQuestion + 1 >= questions.length) {
            navigate("/results", { state: { score: newScore, answers: newAnswers, questions } });
        } else {
            setCurrentQuestion(currentQuestion + 1);
        }
    }

    if (loading) {
        return <div className="quiz"><p>Loading questions...</p></div>;
    }

    return (
        <div className="quiz">
            <div className="quiz-header">
                <span>Question {currentQuestion + 1} of {questions.length}</span>
                <span>Score: {score}</span>
            </div>
            <QuestionCard key={currentQuestion} question={questions[currentQuestion]} onAnswer={handleAnswer} />
        </div>
    );
}

export default Quiz;
