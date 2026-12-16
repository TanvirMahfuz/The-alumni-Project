// A list of names with counts, like the index at the back of a book.
// Used for the companies alumni work at and the faculty's research areas.
// `compact` keeps it to one column (for side panels); `selected` marks the chosen entry.
function CompanyIndex({ companies, onSelect, compact = false, selected = null, noun = ["person", "people"] }) {
  return (
    <ul className={compact ? "" : "columns-1 sm:columns-2 lg:columns-3 gap-x-10"}>
      {companies.map(({ name, count }) => {
        const isSelected = selected !== null && selected.toLowerCase() === name.toLowerCase();
        return (
          <li key={name} className="break-inside-avoid">
            <button
              type="button"
              onClick={() => onSelect(name)}
              aria-pressed={selected !== null ? isSelected : undefined}
              className={`flex w-full cursor-pointer items-baseline gap-3 rounded-md text-left hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                compact ? "-mx-2 w-[calc(100%+1rem)] px-2 py-1.5 text-sm" : "py-2"
              } ${isSelected ? "bg-primary/15 text-primary" : ""}`}>
              <span className="font-medium">{name}</span>
              <span aria-hidden="true" className="flex-1 border-b border-dotted border-border translate-y-[-4px]" />
              <span className="tabular-nums text-muted-foreground">
                {count}
                <span className="sr-only"> {count === 1 ? noun[0] : noun[1]}</span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export default CompanyIndex;
