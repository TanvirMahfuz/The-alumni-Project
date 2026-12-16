// Shared helpers for the alumni page

export const sessionOf = (user) => (user.session ?? "").trim();
export const companyOf = (user) => (user.currentPost?.[0]?.company ?? "").trim();
export const titleOf = (user) => (user.currentPost?.[0]?.title ?? "").trim();
export const skillsOf = (user) => (user.skills ?? []).map((s) => s.title).filter(Boolean);

// "Senior Engineer, bKash" — written as a phrase, not a meta string
export const roleLine = (user) => [titleOf(user), companyOf(user)].filter(Boolean).join(", ");

// "2017-18" -> ["2017", "–18"]; anything else is returned whole
export const splitSession = (session) => {
  const match = /^(\d{4})\s*[-–]\s*(\d{2,4})$/.exec(session ?? "");
  return match ? [match[1], `–${match[2]}`] : [session ?? "", ""];
};
export const sessionLabel = (session) => splitSession(session).join("");

export const initials = (name = "") =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

export const byName = (a, b) => a.name.localeCompare(b.name);

// The one search used everywhere: name, job title, company, skills and session
export const matchesQuery = (user, query) =>
  [user.name, roleLine(user), sessionOf(user), ...skillsOf(user)]
    .join(" ")
    .toLowerCase()
    .includes(query.trim().toLowerCase());
