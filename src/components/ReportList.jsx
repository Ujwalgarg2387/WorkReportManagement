import { useMemo, useState, useEffect } from "react";

export default function ReportList({ reports }) {
  const [selectedReport, setSelectedReport] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const statusConfig = {
    present: {
      label: "Present",
      cell: "bg-emerald-50 border-emerald-200 text-emerald-700",
      dot: "bg-emerald-500",
      badge: "bg-emerald-50 text-emerald-700 border border-emerald-200/80",
    },
    wfh: {
      label: "WFH",
      cell: "bg-sky-50 border-sky-200 text-sky-700",
      dot: "bg-sky-500",
      badge: "bg-sky-50 text-sky-700 border border-sky-200/80",
    },
    leave: {
      label: "Leave",
      cell: "bg-red-50 border-red-200 text-red-700",
      dot: "bg-red-500",
      badge: "bg-red-50 text-red-700 border border-red-200/80",
    },
    missing: {
      label: "No Report",
      cell: "bg-slate-50 border-slate-200 text-slate-400",
      dot: "bg-slate-300",
      badge: "bg-slate-50 text-slate-500 border border-slate-200",
    },
  };

  const [year, setYear] = useState(() => new Date().getFullYear());
  const [month, setMonth] = useState(() => new Date().getMonth());

  const reportMap = useMemo(() => {
    const map = {};
    reports.forEach((r) => {
      map[r.date] = r;
    });
    return map;
  }, [reports]);

  const workReportsThisMonth = useMemo(() => {
    const currentMonth = `${year}-${String(month + 1).padStart(2, "0")}`;
    return reports.filter((report) => {
      const reportMonth = report.date?.substring(0, 7);
      return reportMonth === currentMonth && ["present", "wfh"].includes(report.status);
    }).length;
  }, [reports, year, month]);

  const calendarDays = useMemo(() => {
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    const startDayOfWeek = firstDay.getDay(); // 0 = Sun
    const totalDays = lastDay.getDate();

    const cells = [];

    for (let i = 0; i < startDayOfWeek; i++) {
      cells.push(null);
    }

    for (let day = 1; day <= totalDays; day++) {
      const dateObj = new Date(year, month, day);
      const dateStr = dateObj.toISOString().split("T")[0];
      const report = reportMap[dateStr] || null;
      cells.push({
        day,
        dateStr,
        report,
      });
    }

    return cells;
  }, [year, month, reportMap]);

  const today = new Date();
  const todayDateStr = today.toISOString().split("T")[0];
  const isToday = (dateStr) => dateStr === todayDateStr;

  const monthLabel = new Date(year, month).toLocaleString("default", {
    month: "long",
    year: "numeric",
  });

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const openModal = (item) => {
    setSelectedReport(item);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedReport(null);
  };

  const goToPreviousMonth = () => {
    setMonth((prev) => {
      if (prev === 0) {
        setYear(year - 1);
        return 11;
      }
      return prev - 1;
    });
  };

  const goToNextMonth = () => {
    setMonth((prev) => {
      if (prev === 11) {
        setYear(year + 1);
        return 0;
      }
      return prev + 1;
    });
  };

  const goToToday = () => {
    setYear(today.getFullYear());
    setMonth(today.getMonth());
    setSelectedReport(null);
    setIsModalOpen(false);
  };

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        closeModal();
      }
    };
    if (isModalOpen) {
      document.addEventListener("keydown", handleKeyDown);
      return () => document.removeEventListener("keydown", handleKeyDown);
    }
  }, [isModalOpen]);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white/90 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-r from-sky-50 via-white to-emerald-50" />

      <div className="relative p-4 sm:p-6 md:p-7">
        {/* Header */}
        <div className="mb-5 sm:mb-6 flex flex-col gap-3 sm:gap-4 border-b border-slate-100 pb-4 sm:pb-5 md:flex-row md:items-start md:justify-between">
          <div className="flex-1">
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Reports
            </p>
            <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900">
              Monthly Work Calendar
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-500">
              Click any date to view that day's work report.
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 px-3 py-2 sm:px-4 sm:py-3 text-right">
            <p className="text-xs leading-tight text-slate-400">Work Reports<br />This Month</p>
            <p className="text-base sm:text-lg font-semibold text-slate-800">
              {workReportsThisMonth}
            </p>
          </div>
        </div>

        {/* Month navigation + legend */}
        <div className="mb-4 sm:mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Month navigation */}
          <div className="flex items-center gap-2">
            <button
              onClick={goToPreviousMonth}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-slate-300 focus:ring-offset-2"
              aria-label="Previous month"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <h3 className="text-base sm:text-lg font-semibold text-slate-800 min-w-[140px] text-center">
              {monthLabel}
            </h3>

            <button
              onClick={goToNextMonth}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-slate-300 focus:ring-offset-2"
              aria-label="Next month"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <button
              onClick={goToToday}
              className="ml-2 rounded-xl bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-300 focus:ring-offset-2"
            >
              Today
            </button>
          </div>

          {/* Legend - stacked on mobile */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2 text-xs font-medium justify-center lg:justify-end">
            {Object.entries(statusConfig).map(([key, config]) => (
              <span key={key} className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border px-2 sm:px-3 py-1 text-xs">
                <span className={`h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full ${config.dot}`} />
                <span>{config.label}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Week labels - smaller on mobile */}
        <div className="mb-2 sm:mb-3 grid grid-cols-7 gap-1 sm:gap-2">
          {weekDays.map((day) => (
            <div
              key={day}
              className="rounded-lg sm:rounded-xl bg-slate-50 py-1.5 sm:py-2 text-center text-xs font-semibold uppercase tracking-wide text-slate-400"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid - responsive heights */}
        <div className="grid grid-cols-7 gap-1.5 sm:gap-2 auto-rows-min">
          {calendarDays.map((item, index) => {
            if (!item) {
              return (
                <div
                  key={index}
                  className="aspect-square sm:aspect-[1/1.1] rounded-xl sm:rounded-2xl bg-slate-50/50"
                  aria-hidden="true"
                />
              );
            }

            const config = item.report
              ? statusConfig[item.report.status] || statusConfig.present
              : statusConfig.missing;

            const todayRing = isToday(item.dateStr)
              ? "ring-2 ring-emerald-300/50"
              : "";

            return (
              <button
                key={item.dateStr}
                type="button"
                onClick={() => openModal(item)}
                className={`group aspect-square sm:aspect-[1/1.1] rounded-xl sm:rounded-2xl border p-1.5 sm:p-3 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-slate-300 focus:ring-offset-2 ${todayRing} ${config.cell}`}
              >
                <div className="mb-1 sm:mb-3 flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-semibold group-hover:text-slate-900">
                    {item.day}
                  </span>
                  <span className={`h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full ${config.dot}`} />
                </div>

                <div className="space-y-0.5 sm:space-y-1 h-12 sm:h-auto">
                  <p className="text-xs font-semibold uppercase tracking-wide truncate sm:tracking-[0.02em]">
                    {config.label}
                  </p>
                  <p className="line-clamp-2 text-xs opacity-80 leading-tight">
                    {item.report?.tasks?.trim().split('\n')[0] || "No report"}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Modal - Fullscreen on mobile, centered on desktop */}
      {isModalOpen && selectedReport && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm transition-all duration-200 sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div className="w-full max-w-md sm:max-w-lg rounded-3xl bg-white/95 border border-slate-200/70 shadow-2xl backdrop-blur-xl max-h-[90vh] overflow-y-auto sm:rounded-3xl">
            {/* Header */}
            <div className="sticky top-0 flex items-start justify-between gap-3 p-5 sm:p-6 border-b border-slate-100 bg-white/100 backdrop-blur-sm z-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                  Selected Date
                </p>
                <h3 id="modal-title" className="mt-1 text-lg sm:text-xl font-semibold text-slate-900">
                  {selectedReport.dateStr}
                </h3>
              </div>

              <button
                onClick={closeModal}
                className="flex h-10 w-10 items-center justify-center rounded-2xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-slate-300 focus:ring-offset-2"
                aria-label="Close modal"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Content */}
            <div className="p-5 sm:p-6">
              <div className="mb-6 flex items-center justify-between">
                <span
                  className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold tracking-wide ${
                    selectedReport.report
                      ? statusConfig[selectedReport.report.status]?.badge
                      : statusConfig.missing.badge
                  }`}
                >
                  {selectedReport.report
                    ? statusConfig[selectedReport.report.status]?.label
                    : "No Report"}
                </span>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4 sm:p-5 border border-slate-200/50">
                <p className="mb-3 text-sm font-medium text-slate-700">Work details</p>
                <p className="whitespace-pre-line text-sm leading-6 text-slate-600 max-h-64 overflow-y-auto">
                  {selectedReport.report?.tasks?.trim() ||
                    "No work report was added for this date."}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}