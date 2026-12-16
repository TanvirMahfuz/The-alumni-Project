import { useRef } from "react";
import { Search, X } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// A dropdown filter, for when there are too many options for chips
export function FilterSelect({ label, options, value, onChange }) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger
        aria-label={label}
        className={`ml-auto h-9! shrink-0 cursor-pointer gap-2 rounded-full border-0 px-3.5 text-sm shadow-none ${
          value === options[0]?.value ? "bg-muted/70" : "bg-primary/15 font-medium text-primary"
        }`}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent position="popper" align="end" className="max-h-72">
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

// Chips that pick one value; used for filters under the search box
export function FilterChips({ label, options, value, onChange }) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="flex min-w-0 gap-1.5 overflow-x-auto [scrollbar-width:none] [&>button]:shrink-0">
      {options.map((o) => {
        const on = value === o.value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(o.value)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              on ? "bg-primary font-medium text-primary-foreground" : "bg-muted/70 hover:bg-primary/10 hover:text-primary"
            }`}>
            {o.label}
            {o.count !== undefined && (
              <span className={`text-xs tabular-nums ${on ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                {o.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

// Search and filters for a list. It stays at the top while the list scrolls.
function ListToolbar({ query, onQuery, placeholder, searchLabel, children }) {
  const inputRef = useRef(null);
  return (
    <div className="glass-popover sticky top-3 z-20 rounded-3xl p-2 shadow-sm lg:rounded-full">
      <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-3">
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            inputRef.current?.blur();
          }}
          className="relative w-full lg:w-80 lg:shrink-0">
          <Search aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            ref={inputRef}
            type="search"
            aria-label={searchLabel}
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder={placeholder}
            className="h-10 w-full rounded-full border border-transparent bg-muted/60 pl-10 pr-10 text-sm placeholder:text-muted-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => {
                onQuery("");
                inputRef.current?.focus();
              }}
              className="absolute right-1 top-1/2 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-muted-foreground hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <X className="size-4" />
            </button>
          )}
        </form>
        <div className="flex min-w-0 flex-1 items-center gap-2 max-lg:px-1">{children}</div>
      </div>
    </div>
  );
}

export default ListToolbar;
