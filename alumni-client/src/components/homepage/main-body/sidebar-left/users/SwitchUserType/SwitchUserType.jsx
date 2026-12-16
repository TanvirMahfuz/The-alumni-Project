import React from "react";

// Online on the left, All on the right
const TABS = [
  { id: "online", label: "Online" },
  { id: "all", label: "All" },
];

// A small two-way switch, only as wide as its labels: a light track with a raised pill that slides to the
// chosen side. Counts sit beside each label; Online has a green dot.
function SwitchUserType({ userType, setUserType, counts = {} }) {
  const index = Math.max(0, TABS.findIndex((t) => t.id === userType));

  return (
    <div
      role="tablist"
      aria-label="Show people"
      className="relative inline-grid grid-cols-2 rounded-full bg-muted/80 p-0.5 dark:bg-white/5">
      {/* The pill: half the track wide, slid across by the chosen index */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0.5 left-0.5 w-[calc(50%-0.125rem)] rounded-full bg-card shadow-sm ring-1 ring-black/5 transition-transform duration-300 ease-out motion-reduce:transition-none dark:bg-white/10 dark:ring-white/10"
        style={{ transform: `translateX(${index * 100}%)` }}
      />
      {TABS.map((tab) => {
        const selected = tab.id === userType;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => setUserType(tab.id)}
            className={`relative z-10 flex cursor-pointer items-center justify-center gap-1 rounded-full px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              selected ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}>
            {tab.id === "online" && (
              <span aria-hidden="true" className={`size-1.5 rounded-full ${selected ? "bg-primary" : "bg-primary/50"}`} />
            )}
            {tab.label}
            {counts[tab.id] !== undefined && (
              <span className={`text-[11px] tabular-nums ${selected ? "text-primary" : "text-muted-foreground/80"}`}>
                {counts[tab.id]}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export default SwitchUserType;
