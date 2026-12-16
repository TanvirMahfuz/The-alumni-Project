import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  addDays,
  addMonths,
  addYears,
  endOfMonth,
  endOfWeek,
  endOfYear,
  format,
  isAfter,
  isBefore,
  isSameDay,
  isSameMonth,
  setMonth,
  setYear,
  startOfDay,
  startOfMonth,
  startOfWeek,
  startOfYear,
} from "date-fns";
import { cn } from "cn";

const NAV =
  "grid size-8 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary disabled:pointer-events-none disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const CELL =
  "cursor-pointer rounded-full text-sm tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

// A month calendar. Click the month name to jump by month, then by year, so
// far-off dates (a graduation in 2014) are three clicks away, not 140.
// Keyboard: arrows move by day/week, PageUp/PageDown by month (Shift: year),
// Home/End to the ends of the week, Enter or Space picks.
function Calendar({ selected, onSelect, min, max, weekStartsOn = 0, className }) {
  const today = startOfDay(new Date());
  const minDay = min ? startOfDay(min) : null;
  const maxDay = max ? startOfDay(max) : null;
  const outOfRange = (from, to) => (minDay && isBefore(to, minDay)) || (maxDay && isAfter(from, maxDay));
  const clamp = (d) => (minDay && isBefore(d, minDay) ? minDay : maxDay && isAfter(d, maxDay) ? maxDay : d);

  const start = selected ?? clamp(today);
  const [view, setView] = React.useState("days");
  const [month, setShownMonth] = React.useState(() => startOfMonth(start));
  const [focus, setFocus] = React.useState(start);
  const gridRef = React.useRef(null);
  const moveFocus = React.useRef(false);

  // After keyboard navigation, move real focus to the new day
  React.useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    gridRef.current?.querySelector(`[data-day="${format(focus, "yyyy-MM-dd")}"]`)?.focus();
  }, [focus, month]);

  const showMonth = (m) => {
    setShownMonth(startOfMonth(m));
    setFocus((f) => (isSameMonth(f, m) ? f : startOfMonth(m)));
  };

  const pick = (day) => {
    if (outOfRange(day, day)) return;
    if (!isSameMonth(day, month)) setShownMonth(startOfMonth(day));
    setFocus(day);
    onSelect?.(day);
  };

  const onGridKey = (e) => {
    const steps = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    let next;
    if (e.key in steps) next = addDays(focus, steps[e.key]);
    else if (e.key === "PageUp") next = addMonths(focus, e.shiftKey ? -12 : -1);
    else if (e.key === "PageDown") next = addMonths(focus, e.shiftKey ? 12 : 1);
    else if (e.key === "Home") next = startOfWeek(focus, { weekStartsOn });
    else if (e.key === "End") next = endOfWeek(focus, { weekStartsOn });
    else return;
    e.preventDefault();
    moveFocus.current = true;
    setFocus(next);
    if (!isSameMonth(next, month)) setShownMonth(startOfMonth(next));
  };

  // Header: arrows step by month, year or 12 years depending on the view
  const yearPageStart = Math.floor(month.getFullYear() / 12) * 12;
  const step = { days: (n) => addMonths(month, n), months: (n) => addYears(month, n), years: (n) => addYears(month, n * 12) }[view];
  const prevTarget = step(-1);
  const nextTarget = step(1);
  const canPrev = !minDay || !isBefore(view === "days" ? endOfMonth(prevTarget) : view === "months" ? endOfYear(prevTarget) : endOfYear(setYear(month, yearPageStart - 1)), minDay);
  const canNext = !maxDay || !isAfter(view === "days" ? startOfMonth(nextTarget) : view === "months" ? startOfYear(nextTarget) : startOfYear(setYear(month, yearPageStart + 12)), maxDay);
  const heading =
    view === "days" ? format(month, "MMMM yyyy") : view === "months" ? format(month, "yyyy") : `${yearPageStart} – ${yearPageStart + 11}`;
  const unit = view === "days" ? "month" : view === "months" ? "year" : "12 years";

  return (
    <div className={cn("w-[17.5rem] select-none", className)}>
      <div className="mb-2 flex items-center justify-between gap-1">
        <button
          type="button"
          onClick={() => setView(view === "days" ? "months" : view === "months" ? "years" : "days")}
          aria-label={view === "years" ? "Back to days" : `${heading}, choose a ${view === "days" ? "month" : "year"}`}
          aria-live="polite"
          className="cursor-pointer rounded-full px-2.5 py-1 text-sm font-semibold transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {heading}
        </button>
        <div className="flex">
          <button type="button" aria-label={`Previous ${unit}`} disabled={!canPrev} onClick={() => showMonth(prevTarget)} className={NAV}>
            <ChevronLeft className="size-4" />
          </button>
          <button type="button" aria-label={`Next ${unit}`} disabled={!canNext} onClick={() => showMonth(nextTarget)} className={NAV}>
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>

      {view === "days" && (
        <DayGrid
          {...{ month, focus, selected, today, weekStartsOn, outOfRange, gridRef }}
          onPick={pick}
          onKeyDown={onGridKey}
        />
      )}

      {view === "months" && (
        <div className="grid grid-cols-3 gap-1">
          {Array.from({ length: 12 }, (_, i) => {
            const m = setMonth(month, i);
            const off = outOfRange(startOfMonth(m), endOfMonth(m));
            const isSel = selected && isSameMonth(selected, m);
            return (
              <button
                key={i}
                type="button"
                disabled={off}
                onClick={() => {
                  showMonth(m);
                  setView("days");
                }}
                className={cn(CELL, "h-11 disabled:opacity-30", isSel ? "bg-primary font-semibold text-primary-foreground" : "hover:bg-primary/10", isSameMonth(m, today) && !isSel && "font-semibold text-primary")}>
                {format(m, "MMM")}
              </button>
            );
          })}
        </div>
      )}

      {view === "years" && (
        <div className="grid grid-cols-3 gap-1">
          {Array.from({ length: 12 }, (_, i) => {
            const y = setYear(month, yearPageStart + i);
            const off = outOfRange(startOfYear(y), endOfYear(y));
            const isSel = selected && selected.getFullYear() === y.getFullYear();
            return (
              <button
                key={i}
                type="button"
                disabled={off}
                onClick={() => {
                  showMonth(y);
                  setView("months");
                }}
                className={cn(CELL, "h-11 disabled:opacity-30", isSel ? "bg-primary font-semibold text-primary-foreground" : "hover:bg-primary/10", y.getFullYear() === today.getFullYear() && !isSel && "font-semibold text-primary")}>
                {y.getFullYear()}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function DayGrid({ month, focus, selected, today, weekStartsOn, outOfRange, gridRef, onPick, onKeyDown }) {
  const first = startOfWeek(startOfMonth(month), { weekStartsOn });
  // Always six rows, so the popover doesn't change height between months
  const days = Array.from({ length: 42 }, (_, i) => addDays(first, i));
  const tabDay = isSameMonth(focus, month) ? focus : startOfMonth(month);

  return (
    <div role="grid" aria-label={format(month, "MMMM yyyy")} ref={gridRef} onKeyDown={onKeyDown}>
      <div role="row" className="grid grid-cols-7">
        {days.slice(0, 7).map((d) => (
          <span key={d.toISOString()} role="columnheader" aria-label={format(d, "EEEE")} className="grid h-8 place-items-center text-xs font-medium text-muted-foreground">
            {format(d, "EEEEEE")}
          </span>
        ))}
      </div>
      {Array.from({ length: 6 }, (_, row) => (
        <div key={row} role="row" className="grid grid-cols-7">
          {days.slice(row * 7, row * 7 + 7).map((day) => {
            const isSel = selected && isSameDay(day, selected);
            const isToday = isSameDay(day, today);
            const off = outOfRange(day, day);
            const inMonth = isSameMonth(day, month);
            return (
              <div key={day.toISOString()} role="gridcell" aria-selected={Boolean(isSel)} className="grid place-items-center py-0.5">
                <button
                  type="button"
                  data-day={format(day, "yyyy-MM-dd")}
                  tabIndex={isSameDay(day, tabDay) ? 0 : -1}
                  aria-disabled={off || undefined}
                  aria-current={isToday ? "date" : undefined}
                  aria-label={format(day, "EEEE, MMMM d, yyyy")}
                  onClick={() => onPick(day)}
                  className={cn(
                    CELL,
                    "relative size-9",
                    isSel
                      ? "bg-primary font-semibold text-primary-foreground"
                      : off
                        ? "cursor-default text-muted-foreground/35"
                        : "hover:bg-primary/10",
                    !isSel && !off && !inMonth && "text-muted-foreground/55",
                    !isSel && !off && isToday && "font-semibold text-primary",
                    // a small dot marks today
                    isToday && "after:absolute after:bottom-1 after:left-1/2 after:size-1 after:-translate-x-1/2 after:rounded-full after:bg-current"
                  )}>
                  {day.getDate()}
                </button>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

export { Calendar };
