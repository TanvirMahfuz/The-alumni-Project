// Years for the left column. Dates are stored as free text, so show what we can.
export const yearOf = (value) => {
  if (!value) return "";
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? String(value) : String(d.getFullYear());
};

export const span = (start, end, ongoing = "Present") => {
  const a = yearOf(start);
  const b = end ? yearOf(end) : a ? ongoing : "";
  if (!a && !b) return "";
  if (a === b) return a;
  return [a, b].filter(Boolean).join(" – ");
};

