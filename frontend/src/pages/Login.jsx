import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { data } = await api.post("/auth/login", form);
      login(data);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900">
      <div className="w-full max-w-md bg-slate-800 p-8 rounded-2xl shadow-lg">
        <h1 className="text-2xl font-semibold text-white mb-6">
          Personal Finance Dashboard
        </h1>
        {error && (
          <p className="mb-4 text-sm text-red-400 bg-red-950/40 px-3 py-2 rounded">
            {error}
          </p>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            className="w-full px-3 py-2 rounded bg-slate-700 text-white outline-none"
            placeholder="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
          />
          <input
            className="w-full px-3 py-2 rounded bg-slate-700 text-white outline-none"
            placeholder="Password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
          />
          <button
            className="w-full py-2 rounded bg-emerald-500 hover:bg-emerald-600 text-white font-semibold"
            type="submit"
          >
            Login
          </button>
        </form>
        <p className="mt-4 text-sm text-slate-300">
          Don't have an account?{" "}
          <Link className="text-emerald-400" to="/register">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
