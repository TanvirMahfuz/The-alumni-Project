import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, MessageCircle, UserRound } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useUserStore } from "../../../../store/useUserStore";
import { useChatStore } from "../../../../store/useChatStore";
import { roleLine } from "../../alumni/utils/alumni.js";

const ROUND =
  "grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

// Who's going: a sideways strip of small photos (arrows appear when it overflows),
// and "Show all" for the full list, where you can message or open each profile.
function GoingPeople({ eventTitle, count, people }) {
  const [showAll, setShowAll] = useState(false);

  return (
    <section aria-labelledby="going-heading">
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <h3 id="going-heading" className="text-sm font-semibold">
          Going
          <span className="ml-1.5 font-normal tabular-nums text-muted-foreground">{count}</span>
        </h3>
        {people?.length > 0 && (
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="cursor-pointer rounded-sm text-xs font-semibold text-primary hover:underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            Show all
          </button>
        )}
      </div>

      {people === null ? (
        <p className="text-sm text-muted-foreground">Loading…</p>
      ) : people.length === 0 ? (
        <p className="text-sm text-muted-foreground">No one yet. Be the first to join.</p>
      ) : (
        <PhotoStrip people={people} />
      )}

      <Dialog open={showAll} onOpenChange={setShowAll}>
        <DialogContent className="flex max-h-[80dvh] flex-col gap-3 sm:max-w-md">
          <div>
            <DialogTitle className="leading-snug">Going to {eventTitle}</DialogTitle>
            <DialogDescription className="mt-1">
              {count === 1 ? "1 person" : `${count} people`}
            </DialogDescription>
          </div>
          <PeopleList people={people ?? []} onNavigate={() => setShowAll(false)} />
        </DialogContent>
      </Dialog>
    </section>
  );
}

function PhotoStrip({ people }) {
  const trackRef = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  // Show each arrow only when there is more to scroll to on that side
  const measure = () => {
    const el = trackRef.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft <= 1,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1,
    });
  };
  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [people]);

  const page = (direction) => {
    const el = trackRef.current;
    el?.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <ul
        ref={trackRef}
        onScroll={measure}
        className="flex snap-x snap-mandatory gap-1 overflow-x-auto scroll-smooth [scrollbar-width:none]">
        {people.map((person) => (
          <li key={person._id} className="snap-start">
            <Link
              to={`/profile/${person._id}`}
              title={person.name}
              className="flex w-14 flex-col items-center gap-1 rounded-lg py-1 text-center transition-colors hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <img src={person.image || "/avatar.png"} alt="" className="size-10 rounded-full object-cover" />
              <span className="w-full truncate px-0.5 text-[11px] text-muted-foreground">
                {person.name?.split(" ")[0]}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {!edges.start && (
        <button type="button" aria-label="Show earlier people" onClick={() => page(-1)}
          className="glass-popover absolute left-0 top-3 grid size-7 cursor-pointer place-items-center rounded-full text-foreground">
          <ChevronLeft className="size-4" />
        </button>
      )}
      {!edges.end && (
        <button type="button" aria-label="Show more people" onClick={() => page(1)}
          className="glass-popover absolute right-0 top-3 grid size-7 cursor-pointer place-items-center rounded-full text-foreground">
          <ChevronRight className="size-4" />
        </button>
      )}
    </div>
  );
}

export function PeopleList({ people, onNavigate }) {
  const me = useUserStore((s) => s.authUser);
  const setSelectedChatUser = useChatStore((s) => s.setSelectedChatUser);
  const navigate = useNavigate();

  const message = (person) => {
    setSelectedChatUser(person);
    onNavigate();
    navigate("/chat");
  };

  return (
    <ul className="-mx-2 min-h-0 overflow-y-auto">
      {people.map((person) => {
        const isMe = person._id === me?._id;
        const role = roleLine(person);
        return (
          <li
            key={person._id}
            className="relative flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-primary/10 after:pointer-events-none after:absolute after:bottom-0 after:left-[3.75rem] after:right-2 after:h-px after:bg-border/80 last:after:hidden">
            <img src={person.image || "/avatar.png"} alt="" className="size-10 shrink-0 rounded-full object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">
                {person.name}
                {isMe && <span className="ml-1.5 text-xs font-normal text-muted-foreground">(you)</span>}
              </p>
              {role && <p className="truncate text-xs text-muted-foreground">{role}</p>}
            </div>
            {me && !isMe && (
              <button type="button" onClick={() => message(person)} aria-label={`Message ${person.name}`} title="Message" className={ROUND}>
                <MessageCircle className="size-[18px]" />
              </button>
            )}
            <Link to={`/profile/${person._id}`} onClick={onNavigate} aria-label={`View ${person.name}'s profile`} title="View profile" className={`${ROUND} -ms-1`}>
              <UserRound className="size-[18px]" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default GoingPeople;
