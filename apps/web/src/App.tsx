import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Login from "./pages/Login";
import { loggedIn, loggedOut } from "./store/authSlice";
import { getStudents } from "./lib/api";
import type { StudentRow } from "./lib/api";
import type { RootState } from "./store";

export default function App() {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const token = useSelector((state: RootState) => state.auth.token);
  const [students, setStudents] = useState<StudentRow[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) return;
    getStudents(token)
      .then((rows) => {
        setStudents(rows);
        setError("");
      })
      .catch(() => setError("Could not load students."));
  }, [token]);

  if (!user || !token) {
    return <Login onLogin={(u, t) => dispatch(loggedIn({ user: u, token: t }))} />;
  }

  return (
    <main style={{ padding: 24, fontFamily: "sans-serif" }}>
      <h1>Rollwise</h1>
      <p>
        Welcome, {user.name} ({user.role})
      </p>
      <h2>Students</h2>
      {error && <p style={{ color: "crimson" }}>{error}</p>}
      <ul>
        {students.map((s) => (
          <li key={s.id}>
            {s.name} | {s.class_name}
          </li>
        ))}
      </ul>
      <button
        onClick={() => {
          setStudents([]);
          setError("");
          dispatch(loggedOut());
        }}
      >
        Sign out
      </button>
    </main>
  );
}
