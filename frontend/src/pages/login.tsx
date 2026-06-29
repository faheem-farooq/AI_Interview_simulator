import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, LogIn } from "lucide-react";
import { AuthCard } from "../components/auth/auth-card";
import { Button } from "../components/ui/button";
import { TextField } from "../components/ui/text-field";
import { useAuth } from "../context/auth-context";
import { AuthLayout } from "../layouts/auth-layout";
import { login } from "../services/auth";
import { getErrorMessage } from "../utils/error";
import { validateLogin } from "../utils/validation";
import type { LoginFormValues } from "../types/auth";

const initialForm: LoginFormValues = {
    identifier: "",
    password: "",
};

export default function Login() {
    const navigate = useNavigate();
    const location = useLocation();
    const { signIn } = useAuth();
    const [form, setForm] = useState<LoginFormValues>(initialForm);
    const [errors, setErrors] = useState<Partial<Record<keyof LoginFormValues, string>>>({});
    const [serverError, setServerError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        const state = location.state as { prefillIdentifier?: string; successMessage?: string } | null;

        if (state?.prefillIdentifier) {
            setForm((current) => ({ ...current, identifier: state.prefillIdentifier ?? current.identifier }));
        }

        if (state?.successMessage) {
            setServerError(state.successMessage);
        }
    }, [location.state]);

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setForm((current) => ({ ...current, [name]: value }));
        setErrors((current) => ({ ...current, [name]: undefined }));
        setServerError("");
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const nextErrors = validateLogin(form);
        setErrors(nextErrors);

        if (Object.keys(nextErrors).length > 0) {
            return;
        }

        setIsSubmitting(true);
        setServerError("");

        try {
            const response = await login(form);
            signIn({
                username: response.username,
                email: form.identifier.includes("@") ? form.identifier : "",
            });
            navigate("/dashboard", { replace: true });
        } catch (error) {
            setServerError(getErrorMessage(error));
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <AuthLayout
            title="Ship interview prep with confidence"
            description="Sign in to continue your AI interview practice flow, review performance insights, and launch new sessions."
        >
            <AuthCard
                eyebrow="Authentication"
                title="Sign in to your workspace"
                description="Use the username you created during registration. The UI is ready for JWT auth once the backend integration lands."
            >
                <form className="space-y-5" onSubmit={handleSubmit}>
                    <TextField
                        name="identifier"
                        label="Email or username"
                        type="text"
                        autoComplete="username"
                        placeholder="janedoe"
                        value={form.identifier}
                        onChange={handleChange}
                        error={errors.identifier}
                        helperText="The backend currently authenticates by username, so use the username created during registration."
                    />

                    <TextField
                        name="password"
                        label="Password"
                        type="password"
                        autoComplete="current-password"
                        placeholder="••••••••"
                        value={form.password}
                        onChange={handleChange}
                        error={errors.password}
                    />

                    {serverError ? (
                        <div className="rounded-2xl border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
                            {serverError}
                        </div>
                    ) : null}

                    <Button type="submit" className="w-full" isLoading={isSubmitting} leftIcon={<LogIn className="h-4 w-4" />}>
                        Continue
                    </Button>

                    <p className="text-center text-sm text-slate-400">
                        New here?{" "}
                        <Link className="inline-flex items-center gap-1 text-cyan-300 transition hover:text-cyan-200" to="/register">
                            Create an account <ArrowRight className="h-4 w-4" />
                        </Link>
                    </p>
                </form>
            </AuthCard>
        </AuthLayout>
    );
}