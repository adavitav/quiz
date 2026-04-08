export interface UserAnswer {
	questionIndex: number;
	selectedOption: number | null;
	isCorrect: boolean;
	timedOut: boolean;
}