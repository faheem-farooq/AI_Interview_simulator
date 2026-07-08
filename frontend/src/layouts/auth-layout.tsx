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
    <div className="min-h-screen bg-white text-slate-900">
      <div className="mx-auto grid min-h-screen max-w-7xl lg:grid-cols-[1.1fr_0.9fr]">
        <section className="hidden flex-col justify-between border-r border-slate-200 bg-slate-50 px-8 py-10 lg:flex xl:px-12">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-[0.24em] text-indigo-600 uppercase">AI Interview Platform</p>
              <p className="text-sm text-slate-500">Premium practice loops for technical hiring</p>
            </div>
          </div>

          <div className="max-w-xl space-y-8">
            <div className="space-y-4">
              <p className="text-sm font-semibold tracking-[0.26em] text-slate-500 uppercase">Interview platform</p>
              <h1 className="font-display text-5xl leading-[1.02] font-semibold tracking-tight text-slate-900 xl:text-6xl">
                {title}
              </h1>
              <p className="max-w-lg text-lg leading-8 text-slate-600">{description}</p>
            </div>

            <div className="space-y-3">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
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
                <div key={label} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                  <p className="text-3xl font-semibold tracking-tight text-slate-900">{value}</p>
                  <p className="mt-1 text-sm text-slate-500">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
            <div>
              <p className="text-sm font-medium text-slate-900">Modern interview workflow</p>
              <p className="text-sm text-slate-500">From role setup to AI feedback in one polished path.</p>
            </div>
            <ArrowRight className="h-5 w-5 text-indigo-600" />
          </div>
        </section>

        <section className="flex flex-col items-center justify-center px-4 py-8 sm:px-6 lg:px-10">
          <div className="mb-6 flex w-full max-w-lg items-center gap-3 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-[0.2em] text-indigo-600 uppercase">AI Interview Platform</p>
              <p className="text-xs text-slate-500">Premium practice loops</p>
            </div>
          </div>
          <div className="w-full max-w-lg space-y-6">{children}</div>
        </section>
      </div>
    </div>
  );
}