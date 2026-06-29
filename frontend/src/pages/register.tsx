import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, UserPlus } from "lucide-react";
import { AuthCard } from "../components/auth/auth-card";
import { Button } from "../components/ui/button";
import { TextField } from "../components/ui/text-field";
import { AuthLayout } from "../layouts/auth-layout";
import { register } from "../services/auth";
import { getErrorMessage } from "../utils/error";
import { validateRegister } from "../utils/validation";
import type { RegisterFormValues } from "../types/auth";

const initialForm: RegisterFormValues = {
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
};

export default function Register() {
    const navigate = useNavigate();
    const [form, setForm] = useState<RegisterFormValues>(initialForm);
    const [errors, setErrors] = useState<Partial<Record<keyof RegisterFormValues, string>>>({});
    const [serverError, setServerError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setForm((current) => ({ ...current, [name]: value }));
        setErrors((current) => ({ ...current, [name]: undefined }));
        setServerError("");
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const nextErrors = validateRegister(form);
        setErrors(nextErrors);

        if (Object.keys(nextErrors).length > 0) {
            return;
        }

        setIsSubmitting(true);
        setServerError("");

        try {
            const response = await register({
                username: form.username,
                email: form.email,
                password: form.password,
            });

            navigate("/", {
                replace: true,
                state: {
                    prefillIdentifier: response.username,
                    successMessage: "Account created successfully. Sign in to continue.",
                },
            });
        } catch (error) {
            setServerError(getErrorMessage(error));
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <AuthLayout
            title="Create your workspace"
            description="Set up your profile, launch AI interview sessions, and review feedback inside a premium product-style interface."
        >
            <AuthCard
                eyebrow="Get started"
                title="Create a new account"
                description="This onboarding is intentionally lightweight so candidates can move from registration to practice sessions quickly."
            >
                <form className="space-y-5" onSubmit={handleSubmit}>
                    <TextField
                        name="username"
                        label="Username"
                        type="text"
                        autoComplete="username"
                        placeholder="janedoe"
                        value={form.username}
                        onChange={handleChange}
                        error={errors.username}
                    />

                    <TextField
                        name="email"
                        label="Email"
                        type="email"
                        autoComplete="email"
                        placeholder="jane@company.com"
                        value={form.email}
                        onChange={handleChange}
                        error={errors.email}
                    />

                    <TextField
                        name="password"
                        label="Password"
                        type="password"
                        autoComplete="new-password"
                        placeholder="At least 8 characters"
                        value={form.password}
                        onChange={handleChange}
                        error={errors.password}
                    />

                    <TextField
                        name="confirmPassword"
                        label="Confirm password"
                        type="password"
                        autoComplete="new-password"
                        placeholder="Repeat your password"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        error={errors.confirmPassword}
                    />

                    {serverError ? (
                        <div className="rounded-2xl border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
                            {serverError}
                        </div>
                    ) : null}

                    <Button type="submit" className="w-full" isLoading={isSubmitting} leftIcon={<UserPlus className="h-4 w-4" />}>
                        Create account
                    </Button>

                    <p className="text-center text-sm text-slate-400">
                        Already have an account?{" "}
                        <Link className="inline-flex items-center gap-1 text-cyan-300 transition hover:text-cyan-200" to="/">
                            Sign in <ArrowRight className="h-4 w-4" />
                        </Link>
                    </p>
                </form>
            </AuthCard>
        </AuthLayout>
    );
}