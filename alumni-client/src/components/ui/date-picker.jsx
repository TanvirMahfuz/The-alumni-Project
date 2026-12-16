import * as React from "react";
import { CalendarDays, Clock, X } from "lucide-react";
import { format, isValid, parse, startOfDay } from "date-fns";
import { cn } from "cn";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

/*
  Date and time pickers for the whole app.

  <DatePicker value="2026-12-21" onChange={(ymd) => …} />
    value/onChange use "YYYY-MM-DD", like <input type="date">, so it drops into
    existing forms. ISO strings from the API are accepted too.

  <TimePicker value="18:00" onChange={(hhmm) => …} />
    24-hour "HH:mm", like <input type="time">; shown as "6:00 PM".

  <DateTimePicker value={Date | null} onChange={(date) => …} min={new Date()} />
    One field for a moment in time: a calendar beside a list of times.
*/

const FIELD =
  "flex h-10 w-full min-w-0 cursor-pointer items-center gap-2 rounded-xl border border-input bg-transparent px-3 text-left text-base shadow-xs transition-[color,box-shadow,border-color] outline-none md:text-sm dark:bg-input/30 hover:border-ring/60 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[state=open]:border-ring data-[state=open]:ring-[3px] data-[state=open]:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 disabled:cursor-not-allowed disabled:opacity-50";

const toDate = (value) => {
  if (!value) return null;
  if (value instanceof Date) return isValid(value) ? value : null;
  const ymd = String(value).match(/^\d{4}-\d{2}-\d{2}/)?.[0];
  if (!ymd) return null;
  const d = parse(ymd, "yyyy-MM-dd", new Date());
  return isValid(d) ? d : null;
};
const toYmd = (d) => format(d, "yyyy-MM-dd");
const timeLabel = (hhmm) => (hhmm ? format(parse(hhmm, "HH:mm", new Date()), "h:mm a") : "");

// The field itself: icon, text, and an optional clear button beside it
function Field({ icon, text, placeholder, onClear, clearLabel, className, ...props }) {
  return (
    <div className={cn("relative", className)}>
      <PopoverTrigger asChild>
        <button type="button" className={cn(FIELD, onClear && text && "pe-9")} {...props}>
          {icon}
          <span className={cn("truncate", !text && "text-muted-foreground")}>{text || placeholder}</span>
        </button>
      </PopoverTrigger>
      {onClear && text && (
        <button
          type="button"
          onClick={onClear}
          aria-label={clearLabel}
          className="absolute end-1.5 top-1/2 grid size-7 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <X className="size-3.5" />
        </button>
      )}
    </div>
  );
}

function DatePicker({
  value,
  onChange,
  min,
  max,
  placeholder = "Pick a date",
  clearable = true,
  displayFormat = "EEE, MMM d, yyyy",
  className,
  ...props
}) {
  const [open, setOpen] = React.useState(false);
  const selected = toDate(value);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <Field
        icon={<CalendarDays aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />}
        text={selected ? format(selected, displayFormat) : ""}
        placeholder={placeholder}
        onClear={clearable ? () => onChange?.("") : undefined}
        clearLabel="Clear date"
        className={className}
        {...props}
      />
      <PopoverContent className="w-auto">
        <Calendar
          selected={selected}
          min={toDate(min)}
          max={toDate(max)}
          onSelect={(d) => {
            onChange?.(toYmd(d));
            setOpen(false);
          }}
        />
        <div className="mt-2 flex justify-end border-t border-border pt-2">
          <button
            type="button"
            onClick={() => {
              onChange?.(toYmd(new Date()));
              setOpen(false);
            }}
            className="cursor-pointer rounded-full px-3 py-1 text-xs font-semibold text-primary hover:bg-primary/10">
            Today
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

// A scrolling list of times. The chosen time (or the next sensible one) is
// scrolled into the middle when it opens.
function TimeList({ value, onChange, step = 15, isDisabled = () => false, className }) {
  const listRef = React.useRef(null);
  const slots = React.useMemo(() => {
    const all = [];
    for (let m = 0; m < 24 * 60; m += step) all.push(`${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
    if (value && !all.includes(value)) all.push(value);
    return all.sort();
  }, [step, value]);

  React.useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const target =
      list.querySelector('[aria-selected="true"]') ??
      list.querySelector('[data-time="09:00"]:not([aria-disabled])') ??
      list.querySelector("[data-time]:not([aria-disabled])");
    if (!target) return;
    // Centre it, whichever way the list scrolls (sideways strip on phones)
    if (list.scrollWidth > list.clientWidth) list.scrollLeft = target.offsetLeft - list.clientWidth / 2 + target.clientWidth / 2;
    else list.scrollTop = target.offsetTop - list.clientHeight / 2 + target.clientHeight / 2;
    // only when the list opens
  }, []);

  return (
    <div ref={listRef} role="listbox" aria-label="Time" className={cn("relative overflow-y-auto overscroll-contain [scrollbar-width:thin]", className)}>
      {slots.map((t) => {
        const off = isDisabled(t);
        const sel = t === value;
        return (
          <button
            key={t}
            type="button"
            role="option"
            data-time={t}
            aria-selected={sel}
            aria-disabled={off || undefined}
            onClick={() => !off && onChange(t)}
            className={cn(
              "block w-full shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-left text-sm tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              sel ? "bg-primary font-semibold text-primary-foreground" : off ? "cursor-default text-muted-foreground/35" : "hover:bg-primary/10"
            )}>
            {timeLabel(t)}
          </button>
        );
      })}
    </div>
  );
}

function TimePicker({ value, onChange, step = 15, placeholder = "Pick a time", clearable = false, className, ...props }) {
  const [open, setOpen] = React.useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <Field
        icon={<Clock aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />}
        text={timeLabel(value)}
        placeholder={placeholder}
        onClear={clearable ? () => onChange?.("") : undefined}
        clearLabel="Clear time"
        className={className}
        {...props}
      />
      <PopoverContent className="w-40 p-1.5">
        <TimeList
          value={value}
          step={step}
          className="max-h-64"
          onChange={(t) => {
            onChange?.(t);
            setOpen(false);
          }}
        />
      </PopoverContent>
    </Popover>
  );
}

function DateTimePicker({ value, onChange, min, step = 15, placeholder = "Pick a date and time", className, ...props }) {
  const [open, setOpen] = React.useState(false);
  // A day picked before a time is kept here until the time is chosen
  const [draftDay, setDraftDay] = React.useState(null);
  const day = value ? startOfDay(value) : draftDay;
  const time = value ? format(value, "HH:mm") : "";
  const minDate = min instanceof Date ? min : toDate(min);

  const combine = (d, t) => {
    const [h, m] = t.split(":").map(Number);
    const next = new Date(d);
    next.setHours(h, m, 0, 0);
    return next;
  };
  const tooEarly = (d, t) => Boolean(minDate && d && combine(d, t) < minDate);

  const pickDay = (d) => {
    if (time && !tooEarly(d, time)) {
      onChange?.(combine(d, time));
    } else {
      // keep the day; the old time doesn't fit it, so ask for a new one
      if (value) onChange?.(null);
      setDraftDay(d);
    }
  };
  const pickTime = (t) => {
    if (!day) return;
    onChange?.(combine(day, t));
    setDraftDay(null);
    setOpen(false);
  };

  const text = value
    ? format(value, "EEE, MMM d, yyyy · h:mm a")
    : draftDay
      ? `${format(draftDay, "EEE, MMM d, yyyy")} · pick a time`
      : "";

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <Field icon={<CalendarDays aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />} text={text} placeholder={placeholder} className={className} {...props} />
      <PopoverContent className="w-auto max-w-[calc(100vw-1rem)] max-h-(--radix-popover-content-available-height) overflow-y-auto">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Calendar selected={day} min={minDate} onSelect={pickDay} className="max-sm:w-[min(20rem,calc(100vw-2.5rem))]" />
          <div className="flex flex-col border-border max-sm:border-t max-sm:pt-3 sm:w-32 sm:border-s sm:ps-3">
            <p className="mb-1.5 px-1 text-xs font-medium text-muted-foreground">
              {day ? format(day, "EEE, MMM d") : "Pick a day first"}
            </p>
            <TimeList
              key={day ? toYmd(day) : "none"}
              value={time}
              step={step}
              isDisabled={(t) => !day || tooEarly(day, t)}
              onChange={pickTime}
              className="max-sm:flex max-sm:gap-1 max-sm:overflow-x-auto max-sm:overflow-y-hidden max-sm:pb-1 max-sm:[&>button]:w-auto max-sm:[&>button]:rounded-full max-sm:[&>button]:bg-muted/60 max-sm:[&>button[aria-selected=true]]:bg-primary sm:h-[17.25rem]"
            />
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export { DatePicker, TimePicker, DateTimePicker, TimeList };
