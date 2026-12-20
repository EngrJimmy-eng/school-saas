import { useState } from "react";
import {
  BookOpen,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { StudentRow } from "../lib/api";
import type { User } from "../types";

interface Props {
  user: User;
  students: StudentRow[];
  error: string;
  onSignOut: () => void;
}

function initials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function Stat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
}) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-100 text-brand-700">
        {icon}
      </span>
      <div>
        <p className="text-sm text-slate-500">{label}</p>
        <p className="text-2xl font-bold capitalize">{value}</p>
      </div>
    </div>
  );
}

export default function Dashboard({ user, students, error, onSignOut }: Props) {
  const [query, setQuery] = useState("");
  const shown = students.filter((s) =>
    `${s.name} ${s.class_name}`.toLowerCase().includes(query.toLowerCase())
  );
  const classCount = new Set(students.map((s) => s.class_name)).size;
  const firstName = user.name.split(" ")[0];

  return (
    <div className="min-h-screen md:flex">
      <aside className="hidden w-60 shrink-0 flex-col bg-brand-800 p-5 text-white md:flex">
        <div className="mb-8 flex items-center gap-2 text-lg font-bold">
          <GraduationCap size={24} /> Rollwise
        </div>
        <nav className="space-y-1 text-sm">
          <div className="flex items-center gap-3 rounded-lg bg-white/15 px-3 py-2 font-semibold">
            <LayoutDashboard size={18} /> Dashboard
          </div>
          <div className="flex items-center gap-3 rounded-lg px-3 py-2 text-white/80">
            <Users size={18} /> Students
          </div>
        </nav>
      </aside>

      <div className="flex-1">
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 md:px-8">
          <div className="flex items-center gap-2 font-bold text-brand-800 md:hidden">
            <GraduationCap size={22} /> Rollwise
          </div>
          <div className="ml-auto flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold leading-tight">{user.name}</p>
              <p className="text-xs text-slate-500">{user.email}</p>
            </div>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
              {initials(user.name)}
            </span>
            <button
              onClick={onSignOut}
              className="flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold hover:bg-slate-50"
            >
              <LogOut size={16} /> Sign out
            </button>
          </div>
        </header>

        <main className="p-4 md:p-8">
          <h1 className="text-2xl font-bold">Welcome back, {firstName}</h1>
          <p className="mb-6 text-slate-500">Here is your school at a glance.</p>

          <div className="mb-6 grid gap-4 sm:grid-cols-3">
            <Stat icon={<Users size={22} />} label="Students" value={students.length} />
            <Stat icon={<BookOpen size={22} />} label="Classes" value={classCount} />
            <Stat icon={<ShieldCheck size={22} />} label="Your role" value={user.role} />
          </div>

          <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-lg font-semibold">Students</h2>
              <div className="relative">
                <Search size={16} className="absolute left-3 top-3 text-slate-400" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search students or classes"
                  className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100 sm:w-64"
                />
              </div>
            </div>

            {error && <p className="m-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

            <ul className="divide-y divide-slate-100">
              {shown.map((s) => (
                <li key={s.id} className="flex items-center justify-between px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">
                      {initials(s.name)}
                    </span>
                    <span className="font-medium">{s.name}</span>
                  </div>
                  <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">
                    {s.class_name}
                  </span>
                </li>
              ))}
              {shown.length === 0 && !error && (
                <li className="px-4 py-8 text-center text-sm text-slate-500">No students found.</li>
              )}
            </ul>
          </section>
        </main>
      </div>
    </div>
  );
}
