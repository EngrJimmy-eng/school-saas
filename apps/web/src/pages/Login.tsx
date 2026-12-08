import { useState } from "react";
import { login } from "../lib/api";
import type { User } from "../types";

export default function Login({ onLogin }: { onLogin: (u: User) => void }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const user = await login(email);
    if (user) onLogin(user);
    else setError("No account found for that email.");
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
        <button type="submit" style={{ width: "100%", padding: 10 }}>
          Sign in
        </button>
      </form>
      {error && <p style={{ color: "crimson" }}>{error}</p>}
    </main>
  );
}
