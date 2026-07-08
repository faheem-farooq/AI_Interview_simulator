import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { evaluateInterviewAnswers } from "../services/interview";
import { getErrorMessage } from "../utils/error";
import type { InterviewSession } from "../types/interview";

interface InterviewLocationState {
  session?: InterviewSession;
}

export default function Interview() {
  const location = useLocation();
  const navigate = useNavigate();
  const session = (location.state as InterviewLocationState | null)?.session;

  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>(() => (session ? session.questions.map(() => "") : []));
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [error, setError] = useState("");

  if (!session) {
    return <Navigate to="/create-interview" replace />;
  }

  const total = session.questions.length;
  const isLastQuestion = index === total - 1;

  const handleAnswerChange = (value: string) => {
    setAnswers((current) => {
      const next = [...current];
      next[index] = value;
      return next;
    });
    setError("");
  };

  const handleNext = async () => {
    if (!isLastQuestion) {
      setIndex((current) => current + 1);
      return;
    }

    setIsEvaluating(true);
    setError("");

    try {
      const evaluation = await evaluateInterviewAnswers(
        session,
        session.questions.map((question, i) => ({ question, answer: answers[i] ?? "" })),
      );
      navigate("/results", { state: { session, answers, evaluation } });
    } catch (err) {
      setError(getErrorMessage(err, "Couldn't score your answers. Please try again."));
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleBack = () => {
    setIndex((current) => Math.max(0, current - 1));
  };

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-8 text-slate-900 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-[0.28em] text-indigo-600 uppercase">
            {session.role} · {session.difficulty}
          </p>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-indigo-600 transition-all"
              style={{ width: `${((index + 1) / total) * 100}%` }}
            />
          </div>
          <p className="text-sm text-slate-500">
            Question {index + 1} of {total}
          </p>
        </div>

        <Card className="p-6 sm:p-8">
          <p className="text-lg leading-8 text-slate-900">{session.questions[index]}</p>

          <textarea
            className="mt-6 w-full resize-none rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15"
            rows={8}
            placeholder="Type your answer here..."
            value={answers[index] ?? ""}
            onChange={(event) => handleAnswerChange(event.target.value)}
          />

          {error ? (
            <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
              {error}
            </div>
          ) : null}

          <div className="mt-6 flex items-center justify-between">
            <Button
              variant="secondary"
              onClick={handleBack}
              disabled={index === 0 || isEvaluating}
              leftIcon={<ArrowLeft className="h-4 w-4" />}
            >
              Back
            </Button>
            <Button
              onClick={handleNext}
              isLoading={isEvaluating}
              leftIcon={isLastQuestion ? <CheckCircle2 className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
            >
              {isEvaluating ? "Scoring your answers..." : isLastQuestion ? "Finish" : "Next"}
            </Button>
          </div>
        </Card>
      </div>
    </main>
  );
}
