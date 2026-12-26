import { BookOpen, ShieldCheck, Users } from "lucide-react";
import { Link, useOutletContext } from "react-router-dom";
import type { AppContext } from "../components/Layout";
import { SkeletonRows } from "../components/SkeletonRows";
import { initials } from "../lib/format";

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

export default function Home() {
  const { user, students, error, loading } = useOutletContext<AppContext>();
  const classCount = new Set(students.map((s) => s.class_name)).size;
  const firstName = user.name.split(" ")[0];
  const recent = students.slice(0, 5);

  return (
    <>
      <h1 className="text-2xl font-bold">Welcome back, {firstName}</h1>
      <p className="mb-6 text-slate-500">Here is your school at a glance.</p>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <Stat icon={<Users size={22} />} label="Students" value={loading ? "..." : students.length} />
        <Stat icon={<BookOpen size={22} />} label="Classes" value={loading ? "..." : classCount} />
        <Stat icon={<ShieldCheck size={22} />} label="Your role" value={user.role} />
      </div>

      <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 p-4">
          <h2 className="text-lg font-semibold">Recently added students</h2>
          <Link to="/students" className="text-sm font-semibold text-brand-700 hover:underline">
            View all
          </Link>
        </div>

        {error && (
          <p className="m-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
        )}

        {loading ? (
          <SkeletonRows count={3} />
        ) : (
          <ul className="divide-y divide-slate-100">
            {recent.map((s) => (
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
            {recent.length === 0 && !error && (
              <li className="px-4 py-8 text-center text-sm text-slate-500">No students yet.</li>
            )}
          </ul>
        )}
      </section>
    </>
  );
}
