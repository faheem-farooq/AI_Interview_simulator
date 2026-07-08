export type InterviewDifficulty = "easy" | "medium" | "hard";

export interface InterviewSetupValues {
  role: string;
  experience: number;
  difficulty: InterviewDifficulty;
}

export interface InterviewSession {
  role: string;
  experience: number;
  difficulty: InterviewDifficulty;
  questions: string[];
}

export interface AnswerInput {
  question: string;
  answer: string;
}

export interface QuestionEvaluation {
  question: string;
  answer: string;
  score: number;
  feedback: string;
}

export interface EvaluationResult {
  overallScore: number;
  evaluations: QuestionEvaluation[];
}
