import type { Question } from "../types";
import { useState, useEffect } from "react";
import "./QuestionCard.css";

interface QuestionCardProps {
    question: Question;
    onAnswer: (answerIndex: number | null) => void;
}

function QuestionCard({ question, onAnswer }: QuestionCardProps) {
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [timeLeft, setTimeLeft] = useState(60);

    useEffect(() => {
        if (selectedAnswer !== null) return;

        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    onAnswer(null);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [selectedAnswer, onAnswer]);

    function getButtonClass(index: number) {
        if (selectedAnswer === null) return "option-button";
        if (index === question.correctAnswer) return "option-button correct";
        if (index === selectedAnswer) return "option-button incorrect";
        return "option-button disabled";
    }

    return (
        <div className="question-card">
            <p className={`timer ${timeLeft <= 10 ? "timer-warning" : ""}`}>
                {timeLeft}s
            </p>
            <h2 className="question-text">{question.question}</h2>
            <div className="options">
                {question.options.map((option, index) => (
                    <button
                        key={index}
                        className={getButtonClass(index)}
                        disabled={selectedAnswer !== null}
                        onClick={() => { setSelectedAnswer(index); setTimeout(() => onAnswer(index), 1500); }}
                    >
                        {option}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default QuestionCard;
