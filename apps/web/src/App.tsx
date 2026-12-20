import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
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
    <Dashboard
      user={user}
      students={students}
      error={error}
      onSignOut={() => {
        setStudents([]);
        setError("");
        dispatch(loggedOut());
      }}
    />
  );
}
