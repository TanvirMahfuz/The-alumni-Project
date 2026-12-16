import { useState } from "react";
import ClassGrid from "../ClassGrid/ClassGrid";

// How many faces a class shows before "Show all"
const PREVIEW = 12;

// The class chosen on the timeline: its heading and its graduates' portraits
function ClassBook({ session, people, isOwn, label }) {
  const [expanded, setExpanded] = useState(false);
  const shown = expanded ? people : people.slice(0, PREVIEW);

  return (
    <div className="pt-8">
      <div className="mb-6 flex flex-wrap items-baseline gap-x-4 gap-y-2">
        <h3 className="text-xl md:text-2xl font-bold tracking-tight">{label}</h3>
        <p className="text-sm text-muted-foreground">
          {people.length} {people.length === 1 ? "graduate" : "graduates"}
        </p>
        {isOwn && (
          <p className="inline-flex items-center gap-1.5 text-sm font-medium text-signal-foreground">
            <span aria-hidden="true" className="size-2 rounded-full bg-signal" />
            Your class
          </p>
        )}
      </div>
      <ClassGrid
        key={session}
        users={shown}
        className="grid grid-cols-3 gap-x-3 gap-y-6 sm:gap-x-4 md:grid-cols-4 lg:grid-cols-6"
      />
      {people.length > PREVIEW && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="mt-8 cursor-pointer rounded-full border border-border px-4 py-2 text-sm font-semibold hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {expanded ? "Show fewer" : `Show all ${people.length}`}
        </button>
      )}
    </div>
  );
}

export default ClassBook;
