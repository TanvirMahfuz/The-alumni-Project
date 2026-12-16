// Shared helpers for the hiring page
import { differenceInCalendarDays, format } from "date-fns";

export const JOB_TYPES = ["Full-time", "Part-time", "Contract", "Internship", "Temporary"];

// "today", "yesterday", "5 days ago", then a date
export const postedLabel = (date) => {
  if (!date) return "";
  const days = differenceInCalendarDays(new Date(), new Date(date));
  if (days <= 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 14) return `${days} days ago`;
  return `on ${format(new Date(date), "MMM d")}`;
};

export const daysLeft = (date) => (date ? differenceInCalendarDays(new Date(date), new Date()) : null);

// "Closes today", "Closes tomorrow", "Closes in 9 days"
export const closesLabel = (date) => {
  const days = daysLeft(date);
  if (days === null) return "";
  if (days <= 0) return "Closes today";
  if (days === 1) return "Closes tomorrow";
  return `Closes in ${days} days`;
};

// A week or less left is worth pointing out
export const closingSoon = (date) => {
  const days = daysLeft(date);
  return days !== null && days <= 7;
};

// "Brain Station 23" -> "BS", "bKash" -> "B"
export const companyInitials = (company = "") =>
  company
    .split(/\s+/)
    .filter((w) => /^[a-z]/i.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("") || "?";

// One perks-and-benefits list, without repeats
export const perksOf = (job) => [...new Set([...(job.perks ?? []), ...(job.benefits ?? [])].filter(Boolean))];

export const matchesSearch = (job, query) => {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return [job.position, job.company, job.location, job.type, job.salary]
    .filter(Boolean)
    .some((field) => field.toLowerCase().includes(q));
};
