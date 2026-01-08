import { Link } from "react-router-dom";
import type { User } from "../types/user";

type Props = {
  user: User;
};

export default function UserCard({ user }: Props) {
  return (
    <div
      style={{
        border: "1px solid #e6e6e6",
        borderRadius: 14,
        padding: 14,
        display: "flex",
        justifyContent: "space-between",
        gap: 12,
      }}
    >
      <div>
        <div style={{ fontWeight: 800, fontSize: 16 }}>{user.name}</div>
        <div style={{ opacity: 0.8 }}>{user.email}</div>
        <div style={{ opacity: 0.7, fontSize: 13 }}>
          {user.company?.name} • {user.address?.city}
        </div>
      </div>

      <Link
        to={`/users/${user.id}`}
        style={{
          alignSelf: "center",
          padding: "10px 12px",
          borderRadius: 12,
          border: "1px solid #ddd",
          textDecoration: "none",
          fontWeight: 700,
          color: "#111",
          whiteSpace: "nowrap",
        }}
      >
        Ver detalhes →
      </Link>
    </div>
  );
}
