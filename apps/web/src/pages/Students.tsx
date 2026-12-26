import { useMemo, useState } from "react";
import { ArrowDownAZ, ArrowUpAZ, Search } from "lucide-react";
import { useOutletContext } from "react-router-dom";
import type { AppContext } from "../components/Layout";
import { SkeletonRows } from "../components/SkeletonRows";
import { initials } from "../lib/format";

export default function Students() {
  const { students, error, loading } = useOutletContext<AppContext>();
  const [query, setQuery] = useState("");
  const [className, setClassName] = useState("All");
  const [ascending, setAscending] = useState(true);

  const classes = useMemo(
    () => ["All", ...Array.from(new Set(students.map((s) => s.class_name))).sort()],
    [students]
  );

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return students
      .filter((s) => className === "All" || s.class_name === className)
      .filter((s) => s.name.toLowerCase().includes(q))
      .sort((a, b) =>
        ascending ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
      );
  }, [students, query, className, ascending]);

  return (
    <>
      <div className="mb-6 flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-bold">Students</h1>
          <p className="text-slate-500">
            {loading ? "Loading..." : `${shown.length} of ${students.length} shown`}
          </p>
        </div>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="space-y-3 border-b border-slate-200 p-4">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-3 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name"
                className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
              />
            </div>
            <button
              onClick={() => setAscending(!ascending)}
              className="flex items-center gap-2 rounded-lg border border-slate-300 px-3 text-sm font-semibold hover:bg-slate-50"
            >
              {ascending ? <ArrowDownAZ size={16} /> : <ArrowUpAZ size={16} />}
              {ascending ? "A to Z" : "Z to A"}
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {classes.map((c) => (
              <button
                key={c}
                onClick={() => setClassName(c)}
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  className === c
                    ? "bg-brand-700 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <p className="m-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
        )}

        {loading ? (
          <SkeletonRows count={4} />
        ) : (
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
              <li className="px-4 py-8 text-center text-sm text-slate-500">
                No students match your search.
              </li>
            )}
          </ul>
        )}
      </section>
    </>
  );
}
