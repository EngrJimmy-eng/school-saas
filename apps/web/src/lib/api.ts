import type { User } from "../types";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

export interface StudentRow {
  id: string;
  name: string;
  class_name: string;
}

export interface SchoolInfo {
  id: string;
  name: string;
}

export interface LoginResult {
  token: string;
  user: User;
  school: SchoolInfo;
}

export async function login(email: string, password: string): Promise<LoginResult | null> {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (res.status === 401) return null;
  if (!res.ok) throw new Error("Login failed");
  return res.json();
}

export async function getStudents(token: string): Promise<StudentRow[]> {
  const res = await fetch(`${API_URL}/students`, {
    headers: { authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Could not load students");
  return (await res.json()).students;
}

export interface ClassRow {
  id: string;
  name: string;
  student_count: number;
}

export async function getClasses(token: string): Promise<ClassRow[]> {
  const res = await fetch(`${API_URL}/classes`, {
    headers: { authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Could not load classes");
  return (await res.json()).classes;
}
