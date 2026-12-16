import React, { useState } from "react";
import { X } from "lucide-react";
import { useEventStore } from "../../../../store/useEventStore.js";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { DateTimePicker } from "@/components/ui/date-picker";
import ImageUpload from "./ImageUpload/ImageUpload.jsx";
import Field from "../../../common/FormField/FormField.jsx";

const CATEGORIES = ["conference", "workshop", "seminar", "training", "meeting", "webinar", "hackathon", "contest"];
const FIELD_INPUT = "h-10 rounded-xl";

const EventForm = ({ setOpenForm }) => {
  const { saveEvent, submissionError } = useEventStore();
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    title: "",
    startsAt: null,
    location: "",
    category: "",
    isFree: true,
    description: "",
    image: null,
  });
  const update = (key) => (value) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = {};
    if (!form.title.trim()) found.title = "Give the event a name.";
    if (!form.startsAt) found.startsAt = "Pick a day and a start time.";
    else if (form.startsAt <= new Date()) found.startsAt = "Pick a time in the future.";
    if (!form.location.trim()) found.location = "Say where it happens, or which app if it's online.";
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(Object.keys(found)[0])?.focus();
      return;
    }
    saveEvent({
      title: form.title.trim(),
      location: form.location.trim(),
      description: form.description.trim(),
      date: form.startsAt.toISOString(),
      isFree: form.isFree,
      time: form.startsAt.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true }),
      ...(form.category ? { category: form.category } : {}),
      ...(form.image ? { image: form.image } : {}),
    });
  };

  const invalid = (key) => (errors[key] ? { "aria-invalid": true, "aria-describedby": `${key}-error` } : {});

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col">
      <header className="flex items-start justify-between gap-4 px-6 pt-6">
        <div>
          <h2 className="text-xl font-bold">Create event</h2>
          <p className="mt-1 text-sm text-muted-foreground">It goes on the Events page, where alumni can join it.</p>
        </div>
        <button
          type="button"
          onClick={() => setOpenForm(false)}
          aria-label="Close"
          className="-me-2 -mt-1 grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <X className="size-4" />
        </button>
      </header>

      <div className="grid gap-5 px-6 py-5">
        {submissionError && (
          <p role="alert" className="rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {submissionError}
          </p>
        )}

        <Field id="title" label="Name" error={errors.title}>
          <Input
            id="title"
            value={form.title}
            onChange={(e) => update("title")(e.target.value)}
            placeholder="What is it called?"
            maxLength={120}
            className={FIELD_INPUT}
            {...invalid("title")}
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="startsAt" label="Starts" error={errors.startsAt}>
            <DateTimePicker id="startsAt" value={form.startsAt} onChange={update("startsAt")} min={new Date()} {...invalid("startsAt")} />
          </Field>
          <Field id="location" label="Where" error={errors.location}>
            <Input
              id="location"
              value={form.location}
              onChange={(e) => update("location")(e.target.value)}
              placeholder="Seminar Room, ICT or Online (Zoom)"
              className={FIELD_INPUT}
              {...invalid("location")}
            />
          </Field>
        </div>

        <div className="grid gap-1.5">
          <p id="category-label" className="text-sm font-medium">
            Type <span className="ms-1.5 font-normal text-muted-foreground">optional</span>
          </p>
          <div role="radiogroup" aria-labelledby="category-label" className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((c) => {
              const on = form.category === c;
              return (
                <button
                  key={c}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => update("category")(on ? "" : c)}
                  className={`cursor-pointer rounded-full px-3 py-1 text-sm capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    on ? "bg-primary font-medium text-primary-foreground" : "bg-muted/70 text-foreground hover:bg-primary/10 hover:text-primary"
                  }`}>
                  {c}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-1.5">
          <p id="cost-label" className="text-sm font-medium">Cost</p>
          <div role="radiogroup" aria-labelledby="cost-label" className="inline-grid w-fit grid-cols-2 rounded-full bg-muted/70 p-0.5">
            {[
              [true, "Free"],
              [false, "Paid"],
            ].map(([free, label]) => (
              <button
                key={label}
                type="button"
                role="radio"
                aria-checked={form.isFree === free}
                onClick={() => update("isFree")(free)}
                className={`cursor-pointer rounded-full px-4 py-1 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  form.isFree === free ? "bg-card font-medium shadow-sm" : "text-muted-foreground hover:text-foreground"
                }`}>
                {label}
              </button>
            ))}
          </div>
        </div>

        <Field id="description" label="About" optional hint="What happens, who it's for, anything to bring.">
          <Textarea
            id="description"
            value={form.description}
            onChange={(e) => update("description")(e.target.value)}
            placeholder="We'll cover…"
            className="min-h-28 max-h-64 rounded-xl"
          />
        </Field>

        <ImageUpload image={form.image} setImage={update("image")} />
      </div>

      <footer className="flex justify-end gap-2 border-t border-border px-6 py-4">
        <button
          type="button"
          onClick={() => setOpenForm(false)}
          className="cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          Cancel
        </button>
        <button
          type="submit"
          className="cursor-pointer rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-[background-color,scale] hover:bg-primary/90 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          Create event
        </button>
      </footer>
    </form>
  );
};

export default EventForm;
