import { useMemo } from "react";
import { BookOpen } from "lucide-react";
import { useOutletContext } from "react-router-dom";
import type { AppContext } from "../components/Layout";
import { SkeletonRows } from "../components/SkeletonRows";
import { initials } from "../lib/format";

export default function Classes() {
  const { students, classes, error, loading } = useOutletContext<AppContext>();

  const membersByClass = useMemo(() => {
    const map = new Map<string, typeof students>();
    for (const s of students) {
      map.set(s.class_name, [...(map.get(s.class_name) ?? []), s]);
    }
    return map;
  }, [students]);

  return (
    <>
      <h1 className="text-2xl font-bold">Classes</h1>
      <p className="mb-6 text-slate-500">
        {loading
          ? "Loading..."
          : `${classes.length} ${classes.length === 1 ? "class" : "classes"} in your school`}
      </p>

      {error && (
        <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
      )}

      {loading ? (
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <SkeletonRows count={3} />
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {classes.map((c) => {
            const members = membersByClass.get(c.name) ?? [];
            return (
              <section
                key={c.id}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-100 text-brand-700">
                      <BookOpen size={20} />
                    </span>
                    <h2 className="text-lg font-semibold">{c.name}</h2>
                  </div>
                  <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">
                    {c.student_count} {c.student_count === 1 ? "student" : "students"}
                  </span>
                </div>

                <ul className="space-y-2">
                  {members.map((s) => (
                    <li key={s.id} className="flex items-center gap-3 text-sm">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold text-slate-600">
                        {initials(s.name)}
                      </span>
                      {s.name}
                    </li>
                  ))}
                  {members.length === 0 && (
                    <li className="text-sm text-slate-400">No students in this class yet.</li>
                  )}
                </ul>
              </section>
            );
          })}

          {classes.length === 0 && !error && (
            <p className="text-sm text-slate-500">No classes yet.</p>
          )}
        </div>
      )}
    </>
  );
}
