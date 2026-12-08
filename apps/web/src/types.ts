export type Role = "admin" | "teacher" | "student" | "parent";

export interface School {
  id: string;
  name: string;
  plan: "free" | "standard" | "premium";
}

export interface User {
  id: string;
  schoolId: string;
  name: string;
  email: string;
  role: Role;
}

export interface Student {
  id: string;
  schoolId: string;
  name: string;
  className: string;
  parentId: string;
}
