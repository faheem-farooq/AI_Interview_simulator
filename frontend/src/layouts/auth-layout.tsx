import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import type { ReactNode } from "react";

interface AuthLayoutProps {
  title: string;
  description: string;
  children: ReactNode;
}

const highlights = [
  "AI-generated interview loops tailored to the role",
  "Polished dashboards, analytics, and feedback summaries",
  "Built for portfolio demos, hiring panels, and startup showcases",
];

export function AuthLayout({ title, description, children }: AuthLayoutProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.16),transparent_30%),radial-gradient(circle_at_top_right,rgba(168,85,247,0.12),transparent_28%),linear-gradient(180deg,#020617_0%,#030712_45%,#020617_100%)] text-white">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30" />
      <div className="relative mx-auto grid min-h-screen max-w-7xl lg:grid-cols-[1.1fr_0.9fr]">
        <section className="hidden flex-col justify-between border-r border-white/10 px-8 py-10 lg:flex xl:px-12">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/15 text-cyan-300 shadow-[0_0_40px_rgba(34,211,238,0.2)]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-[0.24em] text-cyan-300 uppercase">AI Interview Platform</p>
              <p className="text-sm text-slate-400">Premium practice loops for technical hiring</p>
            </div>
          </div>

          <div className="max-w-xl space-y-8">
            <div className="space-y-4">
              <p className="text-sm font-semibold tracking-[0.26em] text-slate-400 uppercase">Interview platform</p>
              <h1 className="font-display text-5xl leading-[1.02] font-semibold tracking-tight text-white xl:text-6xl">
                {title}
              </h1>
              <p className="max-w-lg text-lg leading-8 text-slate-300">{description}</p>
            </div>

            <div className="space-y-3">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 backdrop-blur"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ["10", "question sessions"],
                ["92%", "average completion"],
                ["24/7", "practice access"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-3xl border border-white/10 bg-slate-950/50 p-4 shadow-[0_18px_48px_rgba(2,6,23,0.25)]">
                  <p className="text-3xl font-semibold tracking-tight text-white">{value}</p>
                  <p className="mt-1 text-sm text-slate-400">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between rounded-[28px] border border-white/10 bg-white/5 px-5 py-4 backdrop-blur">
            <div>
              <p className="text-sm font-medium text-white">Modern interview workflow</p>
              <p className="text-sm text-slate-400">From role setup to AI feedback in one polished path.</p>
            </div>
            <ArrowRight className="h-5 w-5 text-cyan-300" />
          </div>
        </section>

        <section className="flex flex-col items-center justify-center px-4 py-8 sm:px-6 lg:px-10">
          <div className="mb-6 flex w-full max-w-lg items-center gap-3 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-400/15 text-cyan-300 shadow-[0_0_40px_rgba(34,211,238,0.2)]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-[0.2em] text-cyan-300 uppercase">AI Interview Platform</p>
              <p className="text-xs text-slate-400">Premium practice loops</p>
            </div>
          </div>
          <div className="w-full max-w-lg space-y-6">{children}</div>
        </section>
      </div>
    </div>
  );
}