import { useEffect, useMemo, useState } from "react";
import UserCard from "../components/UserCard";
import { getUsers } from "../services/api";
import type { User } from "../types/user";

export default function UsersList() {
  const [users, setUsers] = useState<User[]>([]);
  const [q, setQ] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getUsers();
        if (mounted) setUsers(data);
      } catch (e) {
        const message = e instanceof Error ? e.message : "Erro inesperado";
        if (mounted) setError(message);
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return users;
    return users.filter((u) => {
      return (
        u.name.toLowerCase().includes(term) ||
        u.email.toLowerCase().includes(term) ||
        u.username.toLowerCase().includes(term)
      );
    });
  }, [users, q]);

  return (
    <div>
      <h2 style={{ margin: "10px 0 6px" }}>Usuários</h2>
      <p style={{ marginTop: 0, opacity: 0.75 }}>
        Busque e clique em um usuário para ver os detalhes.
      </p>

      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Buscar por nome, username ou email..."
        style={{
          width: "100%",
          padding: 12,
          borderRadius: 12,
          border: "1px solid #ddd",
          margin: "12px 0 16px",
          outline: "none",
        }}
      />

      {loading && <p>Carregando usuários...</p>}

      {error && (
        <div style={{ border: "1px solid #ffcccc", padding: 12, borderRadius: 12 }}>
          <b>Erro:</b> {error}
        </div>
      )}

      {!loading && !error && filtered.length === 0 && <p>Nenhum usuário encontrado.</p>}

      <div style={{ display: "grid", gap: 12 }}>
        {filtered.map((u) => (
          <UserCard key={u.id} user={u} />
        ))}
      </div>
    </div>
  );
}
