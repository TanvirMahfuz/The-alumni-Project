import React from "react";
import { CalendarDays } from "lucide-react";
import EventCard from "./EventCard/EventCard";
import EmptyState from "../../../common/EmptyState/EmptyState.jsx";
import { organiseEvents } from "../utils/eventDates";

// The agenda: upcoming events grouped by month, then past events, most recent first
function Group({ events }) {
  const { months, past } = organiseEvents(events);

  if (months.length === 0 && past.length === 0) {
    return (
      <EmptyState
        compact
        icon={CalendarDays}
        title="No events yet"
        message="Create one to invite alumni and students: a meetup, a workshop or a talk."
      />
    );
  }

  return (
    <div className="space-y-8">
      {months.length === 0 && (
        <p className="text-sm text-muted-foreground">Nothing coming up. Past events are below.</p>
      )}

      {months.map((month) => (
        <section key={month.label} aria-label={month.label}>
          <h2 className="mb-1 px-3 text-sm font-semibold text-muted-foreground">{month.label}</h2>
          <EventList events={month.events} />
        </section>
      ))}

      {past.length > 0 && (
        <section aria-label="Past events" className="border-t border-border pt-6">
          <h2 className="mb-1 px-3 text-sm font-semibold text-muted-foreground">Past events</h2>
          <EventList events={past} past />
        </section>
      )}
    </div>
  );
}

// Rows with a hairline between them, starting after the calendar tile
function EventList({ events, past = false }) {
  return (
    <ul>
      {events.map((event) => (
        <li
          key={event._id}
          className="relative pb-px after:pointer-events-none after:absolute after:bottom-0 after:left-[5.25rem] after:right-3 after:h-px after:bg-border/80 last:after:hidden">
          <EventCard event={event} past={past} />
        </li>
      ))}
    </ul>
  );
}

export default Group;
