import { NavLink, Outlet } from "react-router-dom";
import { BookOpen, GraduationCap, LayoutDashboard, LogOut, Users } from "lucide-react";
import type { ClassRow, SchoolInfo, StudentRow } from "../lib/api";
import type { User } from "../types";

export interface AppContext {
  user: User;
  school: SchoolInfo;
  students: StudentRow[];
  classes: ClassRow[];
  error: string;
  loading: boolean;
}

const links = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/students", label: "Students", icon: Users, end: false },
  { to: "/classes", label: "Classes", icon: BookOpen, end: false },
];

function initials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function Layout({
  context,
  onSignOut,
}: {
  context: AppContext;
  onSignOut: () => void;
}) {
  const { user, school } = context;

  return (
    <div className="min-h-screen md:flex">
      <aside className="hidden w-60 shrink-0 flex-col bg-brand-800 p-5 text-white md:flex">
        <div className="mb-8 flex items-center gap-2 text-lg font-bold">
          <GraduationCap size={24} /> Rollwise
        </div>
        <nav className="space-y-1 text-sm">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2 ${
                  isActive ? "bg-white/15 font-semibold" : "text-white/80 hover:bg-white/10"
                }`
              }
            >
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col pb-16 md:pb-0">
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 md:px-8">
          <div className="flex items-center gap-2 font-bold text-brand-800 md:hidden">
            <GraduationCap size={22} /> Rollwise
          </div>
          <p className="ml-3 min-w-0 truncate text-base font-bold text-brand-800 md:ml-0 md:text-lg">
            {school.name}
          </p>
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
              <LogOut size={16} /> <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        </header>

        <main className="p-4 md:p-8">
          <Outlet context={context} />
        </main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-10 flex border-t border-slate-200 bg-white md:hidden">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center gap-0.5 py-2 text-xs ${
                isActive ? "font-semibold text-brand-700" : "text-slate-500"
              }`
            }
          >
            <Icon size={20} /> {label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
