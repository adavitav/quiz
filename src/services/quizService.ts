import type { Question } from "../types";

interface QuizApiAnswer {
    id: string;
    text: string;
    isCorrect: boolean;
}

interface QuizApiQuestion {
    id: string;
    text: string;
    answers: QuizApiAnswer[];
}

interface QuizApiResponse {
    success: boolean;
    data: QuizApiQuestion[];
}

export async function fetchQuestions(): Promise<Question[]> {
    const response = await fetch("https://quizapi.io/api/v1/questions?limit=10", {
        headers: {
            Authorization: `Bearer ${import.meta.env.VITE_QUIZ_API_KEY}`,
        },
    });
    const json: QuizApiResponse = await response.json();

    return json.data.map((item) => ({
        question: item.text,
        options: item.answers.map((a) => a.text),
        correctAnswer: item.answers.findIndex((a) => a.isCorrect),
    }));
}
