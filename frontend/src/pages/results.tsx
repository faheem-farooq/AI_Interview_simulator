import { Navigate, Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, RefreshCcw, ShieldAlert } from "lucide-react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { useAuth } from "../context/auth-context";
import type { EvaluationResult, InterviewSession } from "../types/interview";

interface ResultsLocationState {
  session?: InterviewSession;
  answers?: string[];
  evaluation?: EvaluationResult;
}

function scoreStyles(score: number) {
  if (score >= 7) {
    return { badge: "border-emerald-200 bg-emerald-50 text-emerald-700", ring: "text-emerald-600" };
  }

  if (score >= 4) {
    return { badge: "border-amber-200 bg-amber-50 text-amber-700", ring: "text-amber-600" };
  }

  return { badge: "border-red-200 bg-red-50 text-red-700", ring: "text-red-600" };
}

export default function Results() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const { session, evaluation } = (location.state as ResultsLocationState | null) ?? {};

  if (!session || !evaluation) {
    return <Navigate to="/create-interview" replace />;
  }

  const overallStyles = scoreStyles(evaluation.overallScore);

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-8 text-slate-900 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-[0.28em] text-indigo-600 uppercase">Session complete</p>
          <h1 className="font-display text-3xl font-semibold tracking-tight">
            {session.role} · {session.difficulty}
          </h1>
        </div>

        <Card className="flex items-center gap-6 p-6 sm:p-8">
          <div className={`flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-4 ${overallStyles.badge} text-2xl font-semibold`}>
            {evaluation.overallScore}
          </div>
          <div>
            <p className="text-sm font-medium text-slate-900">Average score out of 10</p>
            <p className="mt-1 text-sm text-slate-500">
              Based on {evaluation.evaluations.length} question{evaluation.evaluations.length === 1 ? "" : "s"}, scored by AI for
              technical accuracy, depth, and clarity.
            </p>
          </div>
        </Card>

        <Card className="flex items-start gap-3 border-amber-200 bg-amber-50 p-5">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <div className="space-y-1 text-sm">
            <p className="font-medium text-amber-900">This session wasn't saved.</p>
            <p className="text-amber-800">
              {isAuthenticated
                ? "Guest sessions run entirely in your browser and aren't written to your account."
                : "You answered as a guest, so nothing was stored. "}
              {!isAuthenticated ? (
                <Link className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-700" to="/register">
                  Create an account to save future interviews <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ) : null}
            </p>
          </div>
        </Card>

        <div className="space-y-4">
          {evaluation.evaluations.map((item, i) => {
            const styles = scoreStyles(item.score);
            return (
              <Card key={i} className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <p className="text-xs font-semibold tracking-[0.2em] text-indigo-600 uppercase">Question {i + 1}</p>
                  <span className={`shrink-0 rounded-full border px-3 py-1 text-xs font-semibold ${styles.badge}`}>
                    {item.score}/10
                  </span>
                </div>
                <p className="mt-2 text-slate-900">{item.question}</p>

                <p className="mt-4 text-xs font-semibold tracking-[0.2em] text-slate-500 uppercase">Your answer</p>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-600">
                  {item.answer.trim() ? item.answer : <span className="text-slate-400 italic">No answer provided.</span>}
                </p>

                <p className="mt-4 text-xs font-semibold tracking-[0.2em] text-slate-500 uppercase">Feedback</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.feedback}</p>
              </Card>
            );
          })}
        </div>

        <Button leftIcon={<RefreshCcw className="h-4 w-4" />} onClick={() => navigate("/create-interview")}>
          Start another interview
        </Button>
      </div>
    </main>
  );
}

