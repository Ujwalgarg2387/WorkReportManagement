import { useState, useRef } from "react";
import { addReport } from "../utils/storage";
import { formatDate } from "../utils/dateUtils";

export default function AddReportForm({ refresh }) {
    const today = formatDate(new Date());

    const [date, setDate] = useState(today);
    const [status, setStatus] = useState("present");
    const [tasks, setTasks] = useState("");

    const dateRef = useRef();

    const handleSubmit = (e) => {
        e.preventDefault();

        if (date > today) return;

        const newReport = { date, status, tasks: status === "leave" ? "" : tasks };
        addReport(newReport);

        if (status !== "leave") {
            const message = `Date: ${date}\nWork Report:\n${tasks}`;
            const encoded = encodeURIComponent(message);
            window.open(`https://wa.me/?text=${encoded}`, "_blank");
        }

        setTasks("");
        setDate(today);
        refresh();
    };

    const statusStyles = (value) =>
        `px-6 py-3 rounded-2xl text-sm font-medium cursor-pointer transition-all duration-200 border-2 shadow-sm hover:shadow-md flex items-center gap-2 ${status === value
            ? value === "present"
                ? "bg-emerald-100 text-emerald-800 border-emerald-300 shadow-emerald-200"
                : value === "wfh"
                    ? "bg-blue-100 text-blue-800 border-blue-300 shadow-blue-200"
                    : "bg-amber-100 text-amber-800 border-amber-300 shadow-amber-200"
            : "bg-white text-gray-500 border-gray-200 hover:border-gray-300"
        }`;

    return (
        <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-xl p-8 mb-8 border border-gray-100 max-w-2xl mx-auto">
            <div className="flex items-center gap-3 mb-8 pb-6 border-b border-gray-100">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <span className="text-2xl">📋</span>
                </div>
                <div>
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                        Add Work Report
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">Quickly log your daily status</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4">
                    <div
                        onClick={() => dateRef.current?.showPicker()}
                        className="cursor-pointer"
                    >
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            📅 Select Date
                        </label>
                        <input
                            ref={dateRef}
                            type="date"
                            value={date}
                            max={today}
                            onChange={(e) => setDate(e.target.value)}
                            className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all duration-200 shadow-sm hover:shadow-md bg-white"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-4">
                            Choose your status
                        </label>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">

                            <div
                                onClick={() => setStatus("present")}
                                className={`${statusStyles("present")} justify-center`}
                            >
                                <span className="text-lg">✅</span>
                                Present
                            </div>

                            <div
                                onClick={() => setStatus("wfh")}
                                className={`${statusStyles("wfh")} justify-center`}
                            >
                                <span className="text-lg">🏠</span>
                                WFH
                            </div>

                            <div
                                onClick={() => setStatus("leave")}
                                className={`${statusStyles("leave")} justify-center`}
                            >
                                <span className="text-lg">🌴</span>
                                Leave
                            </div>

                        </div>
                    </div>
                </div>

                {status !== "leave" && (
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                            💼 What did you work on today?
                        </label>
                        <textarea
                            placeholder="• Completed project X milestone...&#10;• Reviewed pull requests #123, #124...&#10;• Prepared client presentation..."
                            value={tasks}
                            onChange={(e) => setTasks(e.target.value)}
                            className="w-full p-5 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none resize-vertical transition-all duration-200 shadow-sm hover:shadow-md bg-white min-h-[120px]"
                            rows={4}
                        />
                        <p className="text-xs text-gray-500 mt-2">
                            Use bullets • or line breaks for better readability
                        </p>
                    </div>
                )}

                {status === "leave" && (
                    <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border-2 border-amber-200 rounded-2xl p-6 text-center shadow-sm">
                        <div className="w-12 h-12 bg-amber-200 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-md">
                            <span className="text-xl">🌴</span>
                        </div>
                        <p className="text-lg font-medium text-amber-900 mb-1">Enjoy your leave!</p>
                        <p className="text-sm text-amber-700">No work report needed.</p>
                    </div>
                )}

                <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-5 px-8 rounded-2xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 text-lg"
                >
                    <span>✨</span>
                    {status === "leave" ? "Save Report" : "Save & Send WhatsApp"}
                </button>
            </form>
        </div>
    );
}