// Date helpers for events. An event's `date` is the day (stored at midnight) and its
// `time` is a separate "6:00 PM" string, so the two are never mixed up in one format.

const startOfToday = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};

export const isPast = (event) => new Date(event?.date) < startOfToday();

// Pieces for the calendar tile: "Thu", "21", "Dec"
export const dateParts = (date) => {
  const d = new Date(date);
  return {
    weekday: d.toLocaleDateString(undefined, { weekday: "short" }),
    day: d.getDate(),
    month: d.toLocaleDateString(undefined, { month: "short" }),
  };
};

// "Thursday, 21 December 2026"
export const longDate = (date) =>
  new Date(date).toLocaleDateString(undefined, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

// Heading for a month of events: "December 2026"
export const monthLabel = (date) =>
  new Date(date).toLocaleDateString(undefined, { month: "long", year: "numeric" });

// Events in date order, split into upcoming and past, upcoming grouped by month
export const organiseEvents = (events = []) => {
  const sorted = [...events].sort((a, b) => new Date(a.date) - new Date(b.date));
  const upcoming = sorted.filter((e) => !isPast(e));
  const past = sorted.filter(isPast).reverse(); // most recent first
  const months = [];
  for (const event of upcoming) {
    const label = monthLabel(event.date);
    const last = months.at(-1);
    if (last?.label === label) last.events.push(event);
    else months.push({ label, events: [event] });
  }
  return { upcoming, past, months };
};

// Shown as a small label: "Workshop"
export const categoryLabel = (category) =>
  category ? category.charAt(0).toUpperCase() + category.slice(1) : null;
