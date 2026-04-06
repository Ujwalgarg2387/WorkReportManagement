const KEY = "work_reports";

export const getReports = () => {
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
};

export const saveReports = (reports) => {
  localStorage.setItem(KEY, JSON.stringify(reports));
};

export const addReport = (report) => {
  const reports = getReports();
  reports.push(report);
  saveReports(reports);
};