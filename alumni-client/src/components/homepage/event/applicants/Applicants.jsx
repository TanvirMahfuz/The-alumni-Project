import React from "react";
import { Link } from "react-router-dom";
import { CalendarDays, MapPin, Star, UserRound, X } from "lucide-react";
import { useEventStore } from "../../../../store/useEventStore";
import JoinButton from "../JoinButton/JoinButton";
import GoingPeople from "../GoingPeople/GoingPeople";
import { categoryLabel, isPast, longDate } from "../utils/eventDates";

// Everything about the chosen event: when, where, who's organising, the full
// description, Join, and who's going (a photo strip, with the full list a click away). Used as the side panel (desktop) and
// inside a dialog (phones).
function Applicants({ showClose = true }) {
  const event = useEventStore((s) => s.selectedEvent);
  const close = useEventStore((s) => s.closeSelectedEvent);
  if (!event) return null;

  const organizer = typeof event.organizer === "object" ? event.organizer : null;
  const attendees = event.attendees; // null while loading
  const tags = [categoryLabel(event.category), event.isFree ? "Free" : "Paid"].filter(Boolean);

  return (
    <div className="flex flex-col gap-5">
      {event.image && (
        <img src={event.image} alt="" className="aspect-video w-full rounded-xl object-cover" />
      )}

      <div>
        <div className="flex items-start justify-between gap-3">
          <p className="flex flex-wrap items-center gap-x-1.5 text-xs text-muted-foreground">
            {event.isFeatured && (
              <span className="inline-flex items-center gap-1 font-semibold text-signal-foreground">
                <Star aria-hidden="true" className="size-3 fill-current" /> Featured
                <span aria-hidden="true" className="text-muted-foreground">·</span>
              </span>
            )}
            {tags.join(" · ")}
          </p>
          {showClose && (
            <button
              type="button"
              onClick={close}
              aria-label="Close event details"
              className="-mr-1 -mt-1 grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-primary/10 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <X className="size-4" />
            </button>
          )}
        </div>
        <h2 className="mt-1 text-xl font-semibold leading-snug tracking-tight">{event.title}</h2>
      </div>

      <ul className="space-y-2.5 text-sm">
        <li className="flex gap-2.5">
          <CalendarDays aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
          <span>
            {longDate(event.date)}
            <span className="text-muted-foreground"> · {event.time}</span>
          </span>
        </li>
        <li className="flex gap-2.5">
          <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
          <span>{event.location}</span>
        </li>
        {organizer && (
          <li className="flex gap-2.5">
            <UserRound aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
            <span>
              Organised by{" "}
              <Link to={`/profile/${organizer._id}`} className="font-medium text-foreground hover:text-primary hover:underline underline-offset-2">
                {organizer.name}
              </Link>
            </span>
          </li>
        )}
      </ul>

      {event.description && (
        <p className="whitespace-pre-line text-sm leading-relaxed text-foreground/85">{event.description}</p>
      )}

      {isPast(event) ? (
        <p className="rounded-full bg-muted px-4 py-2 text-center text-sm text-muted-foreground">This event has ended</p>
      ) : (
        <JoinButton event={event} wide />
      )}

      <div className="border-t border-border pt-4">
        <GoingPeople eventTitle={event.title} count={event.onBoard?.length ?? 0} people={attendees} />
      </div>
    </div>
  );
}

export default Applicants;
