import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { useAuth } from "../context/auth-context";

export default function Dashboard() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-8 text-slate-900 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl space-y-6">
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-[0.28em] text-indigo-600 uppercase">Workspace</p>
              <h1 className="font-display text-4xl font-semibold tracking-tight">Welcome back{user?.username ? `, ${user.username}` : ""}.</h1>
              <p className="max-w-2xl text-sm leading-6 text-slate-500">
                Authentication is live. The dashboard, interview builder, session flow, and analytics views are the next slices.
              </p>
            </div>
            <Button variant="secondary" onClick={signOut}>
              Logout
            </Button>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {[
            ["Total Interviews", "0"],
            ["Average Score", "--"],
            ["Best Score", "--"],
          ].map(([label, value]) => (
            <article key={label} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-500">{label}</p>
              <p className="mt-4 text-3xl font-semibold tracking-tight text-slate-900">{value}</p>
            </article>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-900">Recent Interviews</p>
                <p className="text-sm text-slate-500">A clean empty-state while the data model is still growing.</p>
              </div>
            </div>
            <div className="mt-6 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-10 text-center text-sm text-slate-500">
              No interviews yet. Start by creating your first interview session.
            </div>
          </article>

          <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-900">Quick actions</p>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <button
                type="button"
                onClick={() => navigate("/create-interview")}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-left transition hover:border-slate-300 hover:bg-slate-100"
              >
                Launch a new mock interview
              </button>
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">Review your past results</div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">Tune difficulty and role targeting</div>
            </div>
          </article>
        </section>
      </div>
    </main>
  );
}
