import type { School, Student, User } from "../types";

const school: School = { id: "s1", name: "Greenfield Academy", plan: "standard" };

const users: User[] = [
  { id: "u1", schoolId: "s1", name: "Ada Okafor", email: "admin@greenfield.test", role: "admin" },
  { id: "u2", schoolId: "s1", name: "Mr. Bello", email: "teacher@greenfield.test", role: "teacher" },
];

const students: Student[] = [
  { id: "st1", schoolId: "s1", name: "Chidi Eze", className: "JSS 1A", parentId: "p1" },
  { id: "st2", schoolId: "s1", name: "Amina Yusuf", className: "JSS 1A", parentId: "p2" },
  { id: "st3", schoolId: "s1", name: "Tunde Ade", className: "JSS 2B", parentId: "p3" },
];

export async function login(email: string): Promise<User | null> {
  return users.find((u) => u.email === email) ?? null;
}

export async function getSchool(): Promise<School> {
  return school;
}

export async function getStudents(schoolId: string): Promise<Student[]> {
  return students.filter((s) => s.schoolId === schoolId);
}
