import { Button } from "../components/ui/button";
import { useAuth } from "../context/auth-context";

export default function Dashboard() {
  const { user, signOut } = useAuth();

  return (
    <main className="min-h-screen px-6 py-8 text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl space-y-6">
        <section className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-[0_20px_60px_rgba(2,6,23,0.45)] backdrop-blur-xl sm:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-[0.28em] text-cyan-300 uppercase">Workspace</p>
              <h1 className="font-display text-4xl font-semibold tracking-tight">Welcome back{user?.username ? `, ${user.username}` : ""}.</h1>
              <p className="max-w-2xl text-sm leading-6 text-slate-400">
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
            <article key={label} className="rounded-[28px] border border-white/10 bg-slate-950/55 p-6 shadow-[0_18px_48px_rgba(2,6,23,0.3)]">
              <p className="text-sm text-slate-400">{label}</p>
              <p className="mt-4 text-3xl font-semibold tracking-tight text-white">{value}</p>
            </article>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <article className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_18px_48px_rgba(2,6,23,0.3)]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-white">Recent Interviews</p>
                <p className="text-sm text-slate-400">A clean empty-state while the data model is still growing.</p>
              </div>
            </div>
            <div className="mt-6 rounded-[24px] border border-dashed border-white/10 bg-slate-950/55 p-10 text-center text-sm text-slate-400">
              No interviews yet. Start by creating your first interview session.
            </div>
          </article>

          <article className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_18px_48px_rgba(2,6,23,0.3)]">
            <p className="text-sm font-medium text-white">Quick actions</p>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <div className="rounded-2xl border border-white/10 bg-slate-950/55 px-4 py-3">Launch a new mock interview</div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/55 px-4 py-3">Review your past results</div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/55 px-4 py-3">Tune difficulty and role targeting</div>
            </div>
          </article>
        </section>
      </div>
    </main>
  );
}
