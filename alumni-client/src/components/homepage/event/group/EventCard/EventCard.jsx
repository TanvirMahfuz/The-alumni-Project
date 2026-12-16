import React from "react";
import { Info, MapPin, Star } from "lucide-react";
import { useEventStore } from "../../../../../store/useEventStore";
import JoinButton from "../../JoinButton/JoinButton";
import { categoryLabel, dateParts } from "../../utils/eventDates";

// One event in the agenda: a calendar tile, what/when/where, and Join.
// The Details button (or anywhere else on the row) opens the details panel.
function EventCard({ event, past = false }) {
  const toggleSelectedEvent = useEventStore((s) => s.toggleSelectedEvent);
  const selectedId = useEventStore((s) => s.selectedEvent?._id);
  const selected = selectedId === event._id;

  const { weekday, day, month } = dateParts(event.date);
  const organizerName = typeof event.organizer === "object" ? event.organizer?.name : null;
  const going = event.onBoard?.length ?? 0;
  const meta = [event.time, categoryLabel(event.category), event.isFree ? "Free" : "Paid"].filter(Boolean);

  return (
    <article
      className={`group relative flex items-center gap-4 rounded-2xl px-3 py-3 transition-colors ${
        selected ? "bg-primary/15" : "hover:bg-primary/10"
      } ${past ? "opacity-70" : ""}`}>
      {/* Calendar tile */}
      <div
        aria-hidden="true"
        className="flex w-14 shrink-0 flex-col items-center rounded-xl bg-card py-1.5 text-center shadow-sm ring-1 ring-black/5 dark:bg-white/5 dark:ring-white/10">
        <span className="text-[11px] font-medium text-muted-foreground">{weekday}</span>
        <span className="text-xl font-bold leading-tight tabular-nums text-foreground">{day}</span>
        <span className="text-[11px] font-semibold text-primary">{month}</span>
      </div>

      <div className="min-w-0 flex-1">
        <p className="flex flex-wrap items-center gap-x-1.5 text-xs text-muted-foreground">
          {event.isFeatured && (
            <span className="inline-flex items-center gap-1 font-semibold text-signal-foreground">
              <Star aria-hidden="true" className="size-3 fill-current" /> Featured
              <span aria-hidden="true" className="text-muted-foreground">·</span>
            </span>
          )}
          {meta.join(" · ")}
        </p>
        <h3 className="mt-0.5 font-semibold leading-snug text-foreground">
          {/* The whole row is the button that opens details */}
          <button
            type="button"
            onClick={() => toggleSelectedEvent(event._id)}
            aria-expanded={selected}
            tabIndex={-1}
            className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring">
            {event.title}
          </button>
        </h3>
        <p className="mt-0.5 flex items-center gap-1 truncate text-sm text-muted-foreground">
          <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
          <span className="truncate">{event.location}</span>
        </p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {organizerName && <>By {organizerName} · </>}
          {going === 1 ? "1 going" : `${going} going`}
        </p>
      </div>

      <div className="relative z-10 flex shrink-0 items-center gap-2 max-sm:flex-col max-sm:items-stretch">
        <button
          type="button"
          onClick={() => toggleSelectedEvent(event._id)}
          aria-expanded={selected}
          aria-label={`${selected ? "Hide" : "Show"} details for ${event.title}`}
          className={`inline-flex h-8 min-w-[5.5rem] cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 text-xs font-semibold transition-[background-color,color,scale] duration-200 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
            selected
              ? "bg-foreground/10 text-foreground"
              : "text-muted-foreground ring-1 ring-border hover:bg-primary/10 hover:text-primary hover:ring-primary/30"
          }`}>
          <Info aria-hidden="true" className="size-3.5" /> Details
        </button>
        {!past && <JoinButton event={event} />}
      </div>
    </article>
  );
}

export default EventCard;
