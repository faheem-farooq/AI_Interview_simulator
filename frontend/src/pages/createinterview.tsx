import { useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { AuthCard } from "../components/auth/auth-card";
import { Button } from "../components/ui/button";
import { TextField } from "../components/ui/text-field";
import { AuthLayout } from "../layouts/auth-layout";
import { createInterviewSession } from "../services/interview";
import { getErrorMessage } from "../utils/error";
import { useAuth } from "../context/auth-context";
import type { InterviewDifficulty, InterviewSetupValues } from "../types/interview";

const initialForm: InterviewSetupValues = {
  role: "",
  experience: 1,
  difficulty: "medium",
};

export default function CreateInterview() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [form, setForm] = useState<InterviewSetupValues>(initialForm);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: name === "experience" ? Number(value) : value,
    }));
    setError("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.role.trim()) {
      setError("Role is required.");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const session = await createInterviewSession(form);
      navigate("/interview", { state: { session } });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Set up your mock interview"
      description={
        isAuthenticated
          ? "Pick a role, experience level, and difficulty to generate a fresh set of AI interview questions."
          : "You're in guest mode — no account needed. Answers stay in your browser and are never saved."
      }
    >
      <AuthCard
        eyebrow={isAuthenticated ? "New Session" : "Guest Mode"}
        title="Tell us about the role"
        description="We'll generate 10 tailored interview questions based on this."
      >
        <form className="space-y-5" onSubmit={handleSubmit}>
          <TextField
            name="role"
            label="Role"
            type="text"
            placeholder="Frontend Engineer"
            value={form.role}
            onChange={handleChange}
          />

          <TextField
            name="experience"
            label="Years of experience"
            type="number"
            min={0}
            max={40}
            value={form.experience}
            onChange={handleChange}
          />

          <label className="block space-y-2">
            <span className="text-sm font-medium text-slate-700">Difficulty</span>
            <select
              name="difficulty"
              value={form.difficulty}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15"
            >
              {(["easy", "medium", "hard"] as InterviewDifficulty[]).map((level) => (
                <option key={level} value={level}>
                  {level.charAt(0).toUpperCase() + level.slice(1)}
                </option>
              ))}
            </select>
          </label>

          {error ? (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
              {error}
            </div>
          ) : null}

          <Button type="submit" className="w-full" isLoading={isSubmitting} leftIcon={<ArrowRight className="h-4 w-4" />}>
            Generate questions
          </Button>
        </form>
      </AuthCard>
    </AuthLayout>
  );
}
