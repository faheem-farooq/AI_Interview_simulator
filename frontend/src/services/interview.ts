import api from "./api";
import type { AnswerInput, EvaluationResult, InterviewSession, InterviewSetupValues } from "../types/interview";

interface GuestEvaluationApiResponse {
  overall_score: number;
  evaluations: EvaluationResult["evaluations"];
}

export async function createInterviewSession(payload: InterviewSetupValues) {
  const response = await api.post<InterviewSession>("/guest/interview", payload);
  return response.data;
}

export async function evaluateInterviewAnswers(
  session: Pick<InterviewSession, "role" | "experience" | "difficulty">,
  answers: AnswerInput[],
): Promise<EvaluationResult> {
  const response = await api.post<GuestEvaluationApiResponse>("/guest/evaluate", {
    role: session.role,
    experience: session.experience,
    difficulty: session.difficulty,
    answers,
  });

  return {
    overallScore: response.data.overall_score,
    evaluations: response.data.evaluations,
  };
}
