import { getMonthDays } from "../utils/dateUtils";

export default function MonthlySummary({ reports }) {
  const today = new Date();
  const monthDays = getMonthDays(today);

  const currentYear = today.getFullYear();
  const currentMonthIndex = today.getMonth(); // 0-based
  const monthsElapsed = currentMonthIndex + 1;

  const reportMap = {};
  reports.forEach((r) => {
    reportMap[r.date] = r;
  });

  let present = 0,
    wfh = 0,
    leave = 0;

  reports.forEach((r) => {
    if (r.status === "present") present++;
    if (r.status === "wfh") wfh++;
    if (r.status === "leave") leave++;
  });

  const missing = monthDays.filter(
    (d) => !reportMap[d.toISOString().split("T")[0]]
  ).length;

  // Count only current year's leave/wfh usage
  const currentYearReports = reports.filter((r) => {
    return new Date(r.date).getFullYear() === currentYear;
  });

  const leaveUsedThisYear = currentYearReports.filter(
    (r) => r.status === "leave"
  ).length;

  const wfhUsedThisYear = currentYearReports.filter(
    (r) => r.status === "wfh"
  ).length;

  const allowedLeavesSoFar = monthsElapsed;
  const allowedWfhSoFar = monthsElapsed;

  const leaveLeft = Math.max(allowedLeavesSoFar - leaveUsedThisYear, 0);
  const wfhLeft = Math.max(allowedWfhSoFar - wfhUsedThisYear, 0);

  const cards = [
    {
      title: "Present",
      value: present,
      icon: "✅",
      bg: "from-emerald-50 to-white",
      ring: "ring-emerald-100",
      iconBg: "bg-emerald-100 text-emerald-700",
      text: "text-emerald-700",
      subtitle: "Total present days this month",
    },
    {
      title: "WFH",
      value: wfh,
      icon: "🏠",
      bg: "from-sky-50 to-white",
      ring: "ring-sky-100",
      iconBg: "bg-sky-100 text-sky-700",
      text: "text-sky-700",
      subtitle: "Total WFH taken this month",
    },
    {
      title: "Leave",
      value: leave,
      icon: "🌴",
      bg: "from-amber-50 to-white",
      ring: "ring-amber-100",
      iconBg: "bg-amber-100 text-amber-700",
      text: "text-amber-700",
      subtitle: "Total leaves taken this month",
    },
    {
      title: "Missing",
      value: missing,
      icon: "📌",
      bg: "from-rose-50 to-white",
      ring: "ring-rose-100",
      iconBg: "bg-rose-100 text-rose-700",
      text: "text-rose-700",
      subtitle: "Days with no report added",
    },
    
  ];

  const Card = ({ title, value, icon, bg, ring, iconBg, text, subtitle, extra }) => (
    <div
      className={`group rounded-3xl bg-gradient-to-br ${bg} p-5 shadow-sm ring-1 ${ring} border border-white/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            {title}
          </p>
          <h3 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
            {value}
          </h3>
          <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
          {extra && (
            <p className="mt-1 text-xs font-medium text-slate-400">
              Accrued from {extra}
            </p>
          )}
        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl ${iconBg} shadow-sm transition-transform duration-300 group-hover:scale-110`}
        >
          <span className="text-lg">{icon}</span>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-100">
          <div
            className={`h-full rounded-full ${text.replace("text", "bg")}`}
            style={{
              width: `${Math.min((value / Math.max(monthDays.length, 1)) * 100, 100)}%`,
            }}
          />
        </div>
        <span className={`text-xs font-semibold ${text}`}>
          {monthDays.length > 0
            ? `${Math.round((value / monthDays.length) * 100)}%`
            : "0%"}
        </span>
      </div>
    </div>
  );

  return (
    <div className="mb-8">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            Monthly overview
          </p>
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">
            Attendance Summary
          </h2>
        </div>
        <p className="text-sm text-slate-500">
          Snapshot of this month’s reporting activity
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {cards.map((card) => (
          <Card key={card.title} {...card} />
        ))}
      </div>
    </div>
  );
}