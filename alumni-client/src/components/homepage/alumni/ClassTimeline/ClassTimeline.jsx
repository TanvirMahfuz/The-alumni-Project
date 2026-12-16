import { useLayoutEffect, useRef } from "react";
import SideScroller from "../../../common/SideScroller/SideScroller.jsx";
import { splitSession } from "../utils/alumni";

// Every class on one sideways row of big years, oldest on the left; choosing one
// shows that class below. However many batches there are, it stays one row tall.
function ClassTimeline({ classes, selected, ownSession, onSelect }) {
  const trackRef = useRef(null);

  // Keep the chosen year in the middle of the row
  useLayoutEffect(() => {
    const track = trackRef.current;
    const el = track?.querySelector('[aria-checked="true"]');
    if (!track || !el) return;
    track.scrollTo({ left: el.offsetLeft - track.clientWidth / 2 + el.offsetWidth / 2, behavior: "smooth" });
  }, [selected]);

  // Arrow keys move between years, like any group of radio buttons
  const onKeyDown = (e) => {
    const i = classes.findIndex((c) => c.session === selected);
    const step = { ArrowLeft: -1, ArrowRight: 1, Home: -i, End: classes.length - 1 - i }[e.key];
    if (step === undefined) return;
    e.preventDefault();
    const next = classes[Math.min(classes.length - 1, Math.max(0, i + step))];
    onSelect(next.session);
    requestAnimationFrame(() => trackRef.current?.querySelector('[aria-checked="true"]')?.focus());
  };

  return (
    <SideScroller
      label="Classes"
      trackRef={trackRef}
      className="items-end border-b border-border"
      listProps={{ role: "radiogroup", onKeyDown }}>
      {classes.map(({ session, people }) => {
        const [start, end] = splitSession(session);
        const active = session === selected;
        return (
          <li key={session || "none"} className="snap-center">
            <button
              type="button"
              role="radio"
              aria-checked={active}
              tabIndex={active ? 0 : -1}
              aria-label={`${session ? `Class of ${start}${end}` : "Session not set"}, ${people.length} ${people.length === 1 ? "graduate" : "graduates"}${session === ownSession ? ", your class" : ""}`}
              onClick={() => onSelect(session)}
              className={`group relative flex cursor-pointer flex-col items-start whitespace-nowrap px-4 pt-2 pb-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset rounded-t-lg after:absolute after:inset-x-4 after:-bottom-px after:h-[3px] after:rounded-full after:transition-colors ${
                active ? "after:bg-primary" : "after:bg-transparent"
              }`}>
              {/* The year, set large like the cover of a yearbook */}
              <span
                className={`leading-none tracking-tight tabular-nums transition-colors ${
                  active ? "text-foreground" : "text-foreground/30 group-hover:text-foreground/60"
                }`}>
                {session ? (
                  <>
                    <span className="text-5xl font-bold">{start}</span>
                    <span className="text-2xl font-semibold">{end}</span>
                  </>
                ) : (
                  <span className="text-2xl font-bold">Not set</span>
                )}
              </span>
              <span className={`mt-2 flex items-center gap-1.5 text-sm ${active ? "text-muted-foreground" : "text-muted-foreground/70"}`}>
                {people.length} {people.length === 1 ? "graduate" : "graduates"}
                {session && session === ownSession && (
                  <span aria-hidden="true" title="Your class" className="size-1.5 rounded-full bg-signal" />
                )}
              </span>
            </button>
          </li>
        );
      })}
    </SideScroller>
  );
}

export default ClassTimeline;
