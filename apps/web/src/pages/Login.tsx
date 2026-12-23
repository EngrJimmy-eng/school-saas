import { useState } from "react";
import { GraduationCap, LogIn } from "lucide-react";
import { login } from "../lib/api";
import type { User } from "../types";
import type { SchoolInfo } from "../lib/api";

export default function Login({ onLogin }: { onLogin: (u: User, token: string, school: SchoolInfo) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const result = await login(email, password);
      if (result) onLogin(result.user, result.token, result.school);
      else setError("Invalid email or password.");
    } catch {
      setError("Could not reach the server.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-700 to-brand-800 p-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-2xl">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
            <GraduationCap size={24} />
          </span>
          <div>
            <h1 className="text-xl font-bold leading-tight">Rollwise</h1>
            <p className="text-sm text-slate-500">Sign in to your school</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <label className="mb-1 block text-sm font-semibold text-slate-600">Email</label>
          <input
            type="email"
            placeholder="chiamakaobison1960@yahoo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mb-4 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
          />
          <label className="mb-1 block text-sm font-semibold text-slate-600">Password</label>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mb-5 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
          />
          <button
            type="submit"
            disabled={busy}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-700 py-2.5 font-semibold text-white hover:bg-brand-800 disabled:opacity-60"
          >
            <LogIn size={18} />
            Sign in
          </button>
        </form>

        {error && (
          <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
        )}
      </div>
    </main>
  );
}
