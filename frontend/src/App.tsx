import { lazy, Suspense, type ReactNode } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import { RequireAuth } from "./components/route-guards/require-auth";
import { RequireGuest } from "./components/route-guards/require-guest";

const Login = lazy(() => import("./pages/login"));
const Register = lazy(() => import("./pages/register"));
const Dashboard = lazy(() => import("./pages/dashboard"));
const CreateInterview = lazy(() => import("./pages/createinterview"));
const Interview = lazy(() => import("./pages/interview"));
const Results = lazy(() => import("./pages/results"));

function RouteFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white text-sm text-slate-500">
      Loading application...
    </div>
  );
}

function GuestRoute({ children }: { children: ReactNode }) {
  return <RequireGuest>{children}</RequireGuest>;
}

function App() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route
          path="/"
          element={
            <GuestRoute>
              <Login />
            </GuestRoute>
          }
        />
        <Route
          path="/login"
          element={
            <GuestRoute>
              <Login />
            </GuestRoute>
          }
        />
        <Route
          path="/register"
          element={
            <GuestRoute>
              <Register />
            </GuestRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <RequireAuth>
              <Dashboard />
            </RequireAuth>
          }
        />
        <Route path="/create-interview" element={<CreateInterview />} />
        <Route path="/interview" element={<Interview />} />
        <Route path="/results" element={<Results />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}

export default App;
