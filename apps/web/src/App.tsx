import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Students from "./pages/Students";
import Classes from "./pages/Classes";
import { loggedIn, loggedOut } from "./store/authSlice";
import { getClasses, getStudents } from "./lib/api";
import type { ClassRow, StudentRow } from "./lib/api";
import type { RootState } from "./store";

export default function App() {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const token = useSelector((state: RootState) => state.auth.token);
  const school = useSelector((state: RootState) => state.auth.school);
  const [students, setStudents] = useState<StudentRow[]>([]);
  const [classes, setClasses] = useState<ClassRow[]>([]);
  const [error, setError] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!token) return;
    Promise.all([getStudents(token), getClasses(token)])
      .then(([studentRows, classRows]) => {
        setStudents(studentRows);
        setClasses(classRows);
        setError("");
        setLoaded(true);
      })
      .catch(() => {
        setError("Could not load school data.");
        setLoaded(true);
      });
  }, [token]);

  if (!user || !token || !school) {
    return (
      <Login
        onLogin={(u, t, s) => dispatch(loggedIn({ user: u, token: t, school: s }))}
      />
    );
  }

  return (
    <Routes>
      <Route
        element={
          <Layout
            context={{ user, school, students, classes, error, loading: !loaded }}
            onSignOut={() => {
              setStudents([]);
              setClasses([]);
              setError("");
              setLoaded(false);
              dispatch(loggedOut());
            }}
          />
        }
      >
        <Route index element={<Home />} />
        <Route path="students" element={<Students />} />
        <Route path="classes" element={<Classes />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
