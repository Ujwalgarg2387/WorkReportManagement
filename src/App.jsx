import { useEffect, useState } from "react";
import AddReportForm from "./components/AddReportForm";
import ReportList from "./components/ReportList";
import MonthlySummary from "./components/MonthlySummary";
import { getReports } from "./utils/storage";

export default function App() {
  const [reports, setReports] = useState([]);

  const loadReports = () => {
    setReports(getReports());
  };

  useEffect(() => {
    loadReports();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Work Report Dashboard</h1>
          <p className="text-gray-500">Track your daily work effortlessly</p>
        </div>

        {/* Add Report */}
        <AddReportForm refresh={loadReports} />

        {/* Summary */}
        <MonthlySummary reports={reports} />

        {/* Reports */}
        <ReportList reports={reports} />
      </div>
    </div>
  );
}