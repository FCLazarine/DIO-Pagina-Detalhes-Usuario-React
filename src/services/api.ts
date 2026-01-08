import type { User } from "../types/user";

const BASE_URL = "https://jsonplaceholder.typicode.com";

export async function getUsers(): Promise<User[]> {
  const res = await fetch(`${BASE_URL}/users`);
  if (!res.ok) throw new Error("Falha ao buscar usuários");
  return res.json() as Promise<User[]>;
}

export async function getUserById(id: number): Promise<User> {
  const res = await fetch(`${BASE_URL}/users/${id}`);
  if (!res.ok) throw new Error("Falha ao buscar usuário");
  return res.json() as Promise<User>;
}
