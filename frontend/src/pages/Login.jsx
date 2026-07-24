import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api";
import { useAuth } from "../context/AuthContext";
import AuthLayout from "../components/AuthLayout";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", form);
      login(data);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't sign you in. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to pick up where your money left off."
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {error && (
          <p className="rounded-xl border border-neg/30 bg-neg/10 px-3.5 py-2.5 text-sm text-neg">
            {error}
          </p>
        )}
        <div>
          <label className="label" htmlFor="email">
            Email address
          </label>
          <input
            id="email"
            className="field"
            placeholder="you@example.com"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label className="label" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            className="field"
            placeholder="••••••••"
            name="password"
            type="password"
            autoComplete="current-password"
            value={form.password}
            onChange={handleChange}
            required
          />
        </div>
        <button className="btn-primary w-full" type="submit" disabled={loading}>
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>

      <button
        type="button"
        onClick={() =>
          setForm({ email: "admin@ledger.app", password: "admin12345" })
        }
        className="mt-3 w-full rounded-xl border border-dashed border-border bg-surface-2/50 px-3.5 py-2.5 text-xs text-muted transition-colors hover:text-text"
      >
        Use the demo admin account
        <span className="ml-1 font-medium text-brand">
          admin@ledger.app / admin12345
        </span>
      </button>
      <p className="mt-6 text-center text-sm text-muted">
        New here?{" "}
        <Link className="font-semibold text-brand hover:underline" to="/register">
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
}
