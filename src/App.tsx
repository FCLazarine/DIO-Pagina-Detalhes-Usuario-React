import { Routes, Route, Navigate, Link } from "react-router-dom";
import UsersList from "./pages/UsersList";
import UserDetails from "./pages/UserDetails";

export default function App() {
  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: 20, fontFamily: "system-ui" }}>
      <header style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16 }}>
        <Link to="/users" style={{ textDecoration: "none", fontWeight: 800, fontSize: 18 }}>
          User Explorer (TS)
        </Link>
        <span style={{ opacity: 0.7 }}>• React Router • TypeScript • Detalhes</span>
      </header>

      <Routes>
        <Route path="/" element={<Navigate to="/users" replace />} />
        <Route path="/users" element={<UsersList />} />
        <Route path="/users/:id" element={<UserDetails />} />
        <Route path="*" element={<h2>Página não encontrada</h2>} />
      </Routes>
    </div>
  );
}
