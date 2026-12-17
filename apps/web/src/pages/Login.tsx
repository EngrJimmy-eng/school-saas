import { useState } from "react";
import { login } from "../lib/api";
import type { User } from "../types";

export default function Login({ onLogin }: { onLogin: (u: User, token: string) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    try {
      const result = await login(email, password);
      if (result) onLogin(result.user, result.token);
      else setError("Invalid email or password.");
    } catch {
      setError("Could not reach the server.");
    }
  }

  return (
    <main style={{ maxWidth: 360, margin: "60px auto", padding: 24, fontFamily: "sans-serif" }}>
      <h1>Rollwise</h1>
      <p>Sign in to your school.</p>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="admin@greenfield.test"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", padding: 10, marginBottom: 12, boxSizing: "border-box" }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", padding: 10, marginBottom: 12, boxSizing: "border-box" }}
        />
        <button type="submit" style={{ width: "100%", padding: 10 }}>
          Sign in
        </button>
      </form>
      {error && <p style={{ color: "crimson" }}>{error}</p>}
    </main>
  );
}
