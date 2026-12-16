import React, { useEffect, useMemo, useState } from "react";
import { useWide } from "../../../hooks/useWide";
import { Loader2 } from "lucide-react";
import Group from "./group/Group.jsx";
import PageHeader from "../../common/PageHeader/PageHeader.jsx";
import ListToolbar, { FilterChips, FilterSelect } from "../../common/ListToolbar/ListToolbar.jsx";
import EventForm from "./eventForm/EventForm";
import Modal from "../../common/Modal/Modal.jsx";
import Applicants from "./applicants/Applicants.jsx";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useEventStore } from "../../../store/useEventStore.js";
import { useUserStore } from "../../../store/useUserStore.js";
import { categoryLabel, isPast } from "./utils/eventDates";

// What the search looks at
const matches = (event, q) =>
  !q ||
  [event.title, event.location, event.description, categoryLabel(event.category)]
    .filter(Boolean)
    .some((field) => field.toLowerCase().includes(q));

function Events() {
  const { events, getEvents, isLoading, openForm, setOpenForm, selectedEvent, closeSelectedEvent } =
    useEventStore();
  const me = useUserStore((s) => s.authUser);
  const wide = useWide();
  const [query, setQuery] = useState("");
  const [when, setWhen] = useState("all");
  const [category, setCategory] = useState("all");

  useEffect(() => {
    getEvents();
    // Leaving the page closes the details, so it doesn't reopen on return
    return () => closeSelectedEvent();
  }, [getEvents, closeSelectedEvent]);

  const upcoming = events.filter((e) => !isPast(e));
  const going = (e) => Boolean(me) && (e.onBoard ?? []).includes(me._id);
  const mine = upcoming.filter(going).length;
  const summary =
    upcoming.length === 0
      ? "Nothing coming up yet. Start something: a meetup, a workshop or a talk."
      : `${upcoming.length} coming up${mine ? `, and you're going to ${mine}` : ""}. Meetups, workshops and talks from the ICT community.`;

  // Only offer the kinds of event that exist
  const categories = useMemo(
    () => [...new Set(events.map((e) => e.category).filter(Boolean))].sort(),
    [events]
  );
  const whenOptions = [
    { value: "all", label: "All", count: events.length },
    { value: "upcoming", label: "Upcoming", count: upcoming.length },
    ...(me ? [{ value: "going", label: "Going", count: events.filter(going).length }] : []),
    { value: "past", label: "Past", count: events.length - upcoming.length },
  ];
  const q = query.trim().toLowerCase();
  const shown = events.filter(
    (e) =>
      matches(e, q) &&
      (category === "all" || e.category === category) &&
      (when === "all" ||
        (when === "upcoming" && !isPast(e)) ||
        (when === "past" && isPast(e)) ||
        (when === "going" && going(e)))
  );
  const filtering = Boolean(q) || when !== "all" || category !== "all";
  const reset = () => {
    setQuery("");
    setWhen("all");
    setCategory("all");
  };

  return (
    <div className="relative h-full overflow-y-auto">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pb-32">
        <PageHeader title="Events" summary={summary} actionLabel="Create event" onAction={() => setOpenForm(true)} />

        {events.length > 0 && (
          <ListToolbar query={query} onQuery={setQuery} placeholder="Event, place or topic" searchLabel="Search events">
            <FilterChips label="When" options={whenOptions} value={when} onChange={setWhen} />
            {categories.length > 1 && (
              <FilterSelect
                label="Kind of event"
                value={category}
                onChange={setCategory}
                options={[
                  { value: "all", label: "Any kind" },
                  ...categories.map((c) => ({ value: c, label: categoryLabel(c) })),
                ]}
              />
            )}
          </ListToolbar>
        )}

        <div
          className={`pt-6 ${
            selectedEvent && wide ? "grid grid-cols-[minmax(0,1fr)_22rem] gap-8" : ""
          }`}>
          {filtering && shown.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-medium">No events match that</p>
              <button
                type="button"
                onClick={reset}
                className="mt-2 cursor-pointer text-sm font-semibold text-primary hover:underline underline-offset-2">
                Show all events
              </button>
            </div>
          ) : (
            <Group events={shown} />
          )}

          {/* Details beside the list on wide screens */}
          {selectedEvent && wide && (
            <aside aria-label="Event details" className="glass sticky top-6 self-start rounded-2xl p-5">
              <Applicants />
            </aside>
          )}
        </div>
      </div>

      {/* ...and in a dialog on narrower ones */}
      <Dialog open={Boolean(selectedEvent) && !wide} onOpenChange={(open) => !open && closeSelectedEvent()}>
        <DialogContent className="max-h-[85dvh] overflow-y-auto">
          <DialogTitle className="sr-only">{selectedEvent?.title ?? "Event details"}</DialogTitle>
          <Applicants showClose={false} />
        </DialogContent>
      </Dialog>

      {openForm && (
        <Modal isOpen={openForm} onClose={() => setOpenForm(false)} title="Create event">
          {isLoading ? (
            <div className="mt-[8%] flex h-full w-full flex-col items-center justify-center gap-4 rounded-md">
              <Loader2 aria-hidden="true" className="size-10 animate-spin text-primary" />
              <p className="select-none text-lg font-semibold text-foreground">Creating your event…</p>
            </div>
          ) : (
            <EventForm setOpenForm={setOpenForm} />
          )}
        </Modal>
      )}
    </div>
  );
}

export default Events;
