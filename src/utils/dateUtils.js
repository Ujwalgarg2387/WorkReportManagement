import { format, eachDayOfInterval, startOfMonth, endOfMonth, isWeekend } from "date-fns";

export const formatDate = (date) => format(new Date(date), "yyyy-MM-dd");

export const getMonthDays = (date) => {
  const start = startOfMonth(new Date(date));
  const end = endOfMonth(new Date(date));

  return eachDayOfInterval({ start, end }).filter(
    (day) => !isWeekend(day)
  );
};