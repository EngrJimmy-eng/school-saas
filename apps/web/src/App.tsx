import { useDispatch, useSelector } from "react-redux";
import Login from "./pages/Login";
import { loggedIn, loggedOut } from "./store/authSlice";
import type { RootState } from "./store";

export default function App() {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);

  if (!user) return <Login onLogin={(u) => dispatch(loggedIn(u))} />;

  return (
    <main style={{ padding: 24, fontFamily: "sans-serif" }}>
      <h1>Greenfield Academy</h1>
      <p>
        Welcome, {user.name} ({user.role})
      </p>
      <button onClick={() => dispatch(loggedOut())}>Sign out</button>
    </main>
  );
}
