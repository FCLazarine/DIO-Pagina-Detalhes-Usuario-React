import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getUserById } from "../services/api";
import type { User } from "../types/user";

export default function UserDetails() {
  const params = useParams<{ id: string }>();
  const id = Number(params.id);

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        setLoading(true);
        setError("");

        if (!Number.isFinite(id) || id <= 0) {
          throw new Error("ID inválido na URL");
        }

        const data = await getUserById(id);
        if (mounted) setUser(data);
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
  }, [id]);

  if (loading) return <p>Carregando detalhes...</p>;

  if (error) {
    return (
      <div style={{ border: "1px solid #ffcccc", padding: 12, borderRadius: 12 }}>
        <b>Erro:</b> {error}
        <div style={{ marginTop: 10 }}>
          <Link to="/users">← Voltar</Link>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div>
        <p>Usuário não encontrado.</p>
        <Link to="/users">← Voltar</Link>
      </div>
    );
  }

  const websiteUrl = user.website?.startsWith("http")
    ? user.website
    : `https://${user.website}`;

  return (
    <div>
      <Link to="/users" style={{ textDecoration: "none" }}>
        ← Voltar
      </Link>

      <div
        style={{
          marginTop: 14,
          border: "1px solid #e6e6e6",
          borderRadius: 16,
          padding: 16,
        }}
      >
        <h2 style={{ marginTop: 0 }}>{user.name}</h2>
        <p style={{ marginTop: 0, opacity: 0.8 }}>
          @{user.username} • {user.email}
        </p>

        <div style={{ display: "grid", gap: 10, marginTop: 14 }}>
          <Info label="Telefone" value={user.phone} />
          <Info label="Website" value={websiteUrl} />
          <Info label="Empresa" value={user.company?.name} />
          <Info
            label="Endereço"
            value={`${user.address?.street}, ${user.address?.suite} - ${user.address?.city}`}
          />
        </div>

        <div style={{ marginTop: 14, display: "flex", gap: 10, flexWrap: "wrap" }}>
          <a href={`mailto:${user.email}`} style={btnStyle}>
            Enviar email
          </a>
          <a href={websiteUrl} target="_blank" rel="noreferrer" style={btnStyleOutline}>
            Abrir site
          </a>
        </div>
      </div>
    </div>
  );
}

function Info({ label, value }: { label: string; value?: string }) {
  return (
    <div style={{ display: "flex", gap: 10 }}>
      <div style={{ width: 90, opacity: 0.7 }}>{label}:</div>
      <div style={{ fontWeight: 700 }}>{value || "-"}</div>
    </div>
  );
}

const btnStyle: React.CSSProperties = {
  display: "inline-block",
  padding: "10px 12px",
  borderRadius: 12,
  background: "#111",
  color: "white",
  textDecoration: "none",
  fontWeight: 700,
};

const btnStyleOutline: React.CSSProperties = {
  display: "inline-block",
  padding: "10px 12px",
  borderRadius: 12,
  border: "1px solid #111",
  color: "#111",
  textDecoration: "none",
  fontWeight: 700,
};
