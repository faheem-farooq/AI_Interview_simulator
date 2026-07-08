import { type ReactNode } from "react";
import { Card } from "../ui/card";

interface AuthCardProps {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}

export function AuthCard({ eyebrow, title, description, children }: AuthCardProps) {
  return (
    <Card className="p-6 sm:p-8">
      <div className="space-y-2">
        <p className="text-xs font-semibold tracking-[0.28em] text-indigo-600 uppercase">{eyebrow}</p>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-900">{title}</h2>
        <p className="text-sm leading-6 text-slate-500">{description}</p>
      </div>

      <div className="mt-8">{children}</div>
    </Card>
  );
}