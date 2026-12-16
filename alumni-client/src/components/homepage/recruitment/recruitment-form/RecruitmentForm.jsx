import React, { useState } from "react";
import { X } from "lucide-react";
import { useRecruitmentStore } from "../../../../store/useRecruitmentStore.js";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { DatePicker } from "@/components/ui/date-picker";
import Field, { invalidProps } from "../../../common/FormField/FormField.jsx";
import { JOB_TYPES } from "../utils/jobs";

const INPUT = "h-10 rounded-xl";
const isUrl = (value) => {
  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
};

function Group({ title, children }) {
  return (
    <fieldset className="grid gap-5">
      <legend className="mb-4 text-xs font-semibold text-muted-foreground">{title}</legend>
      {children}
    </fieldset>
  );
}

const RecruitmentForm = () => {
  const { createJobPost, formError, setFormOpen } = useRecruitmentStore();
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    position: "",
    company: "",
    location: "",
    type: "Full-time",
    salary: "",
    description: "",
    requirements: "",
    perks: "",
    applyLink: "",
    applicationProcess: "",
    expiresAt: "",
    isUrgent: false,
    logo: "",
  });
  const set = (key) => (value) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };
  const text = (key) => (e) => set(key)(e.target.value);

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = {};
    if (!form.position.trim()) found.position = "Add the job title.";
    if (!form.company.trim()) found.company = "Add the company.";
    if (!form.location.trim()) found.location = "Say where the job is, or that it's remote.";
    if (!form.salary.trim()) found.salary = "Add a range, or write “Negotiable”.";
    if (!form.description.trim()) found.description = "Describe the job in a few lines.";
    if (!form.requirements.trim()) found.requirements = "Add at least one thing applicants need.";
    if (!isUrl(form.applyLink.trim())) found.applyLink = "Paste the full link, starting with https://";
    if (!form.applicationProcess.trim()) found.applicationProcess = "Say what happens after someone applies.";
    if (form.logo.trim() && !isUrl(form.logo.trim())) found.logo = "Paste the full link to the image, or leave it empty.";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    createJobPost({
      ...form,
      // Requirements stay as written; perks are short, so commas split them into chips
      requirements: [form.requirements.trim()],
      perks: form.perks.split(",").map((p) => p.trim()).filter(Boolean),
      benefits: [],
      applyLink: form.applyLink.trim(),
      logo: form.logo.trim(),
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col">
      <header className="flex items-start justify-between gap-4 px-6 pt-6">
        <div>
          <h2 className="text-xl font-bold">Share a job</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Alumni will see it on the Hiring page, and can message you or send you their CV.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setFormOpen(false)}
          aria-label="Close"
          className="-me-2 -mt-1 grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <X className="size-4" />
        </button>
      </header>

      <div className="grid gap-8 px-6 py-5">
        {formError && (
          <p role="alert" className="rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {formError}
          </p>
        )}

        <Group title="The job">
          <Field id="position" label="Job title" error={errors.position}>
            <Input id="position" value={form.position} onChange={text("position")} placeholder="Junior Backend Engineer" className={INPUT} {...invalidProps(errors, "position")} />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="company" label="Company" error={errors.company}>
              <Input id="company" value={form.company} onChange={text("company")} placeholder="bKash" className={INPUT} {...invalidProps(errors, "company")} />
            </Field>
            <Field id="location" label="Where" error={errors.location}>
              <Input id="location" value={form.location} onChange={text("location")} placeholder="Dhaka, hybrid" className={INPUT} {...invalidProps(errors, "location")} />
            </Field>
          </div>
          <div className="grid gap-1.5">
            <p id="type-label" className="text-sm font-medium">Type</p>
            <div role="radiogroup" aria-labelledby="type-label" className="flex flex-wrap gap-1.5">
              {JOB_TYPES.map((t) => (
                <button
                  key={t}
                  type="button"
                  role="radio"
                  aria-checked={form.type === t}
                  onClick={() => set("type")(t)}
                  className={`cursor-pointer rounded-full px-3 py-1 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    form.type === t ? "bg-primary font-medium text-primary-foreground" : "bg-muted/70 hover:bg-primary/10 hover:text-primary"
                  }`}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <Field id="salary" label="Salary" error={errors.salary} hint={!errors.salary && "A range helps people decide. “Negotiable” is fine too."}>
            <Input id="salary" value={form.salary} onChange={text("salary")} placeholder="BDT 60,000 – 80,000 / month" className={INPUT} {...invalidProps(errors, "salary")} />
          </Field>
        </Group>

        <Group title="Details">
          <Field id="description" label="About the role" error={errors.description}>
            <Textarea id="description" value={form.description} onChange={text("description")} placeholder="What the team does and what this person will work on" className="min-h-28 max-h-64 rounded-xl" {...invalidProps(errors, "description")} />
          </Field>
          <Field id="requirements" label="What they're looking for" error={errors.requirements}>
            <Textarea id="requirements" value={form.requirements} onChange={text("requirements")} placeholder="2+ years with React, comfortable with SQL, has shipped something people use" className="min-h-20 max-h-48 rounded-xl" {...invalidProps(errors, "requirements")} />
          </Field>
          <Field id="perks" label="Perks and benefits" optional hint="Separate them with commas.">
            <Input id="perks" value={form.perks} onChange={text("perks")} placeholder="Health insurance, Lunch, Hybrid" className={INPUT} />
          </Field>
        </Group>

        <Group title="Applying">
          <Field id="applyLink" label="Link to apply" error={errors.applyLink}>
            <Input id="applyLink" type="url" inputMode="url" value={form.applyLink} onChange={text("applyLink")} placeholder="https://company.com/careers/…" className={INPUT} {...invalidProps(errors, "applyLink")} />
          </Field>
          <Field id="applicationProcess" label="What happens next" error={errors.applicationProcess}>
            <Textarea id="applicationProcess" value={form.applicationProcess} onChange={text("applicationProcess")} placeholder="A take-home task, then two interviews. Message me if you'd like a referral." className="min-h-20 max-h-48 rounded-xl" {...invalidProps(errors, "applicationProcess")} />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="expiresAt" label="Closes on" optional hint="If empty, 30 days from today.">
              <DatePicker id="expiresAt" value={form.expiresAt} min={new Date()} onChange={set("expiresAt")} placeholder="30 days from today" />
            </Field>
            <Field id="logo" label="Company logo link" optional error={errors.logo}>
              <Input id="logo" type="url" inputMode="url" value={form.logo} onChange={text("logo")} placeholder="https://…/logo.png" className={INPUT} {...invalidProps(errors, "logo")} />
            </Field>
          </div>
          <label htmlFor="isUrgent" className="flex cursor-pointer items-center justify-between gap-4 rounded-xl bg-muted/50 px-3 py-2.5">
            <span>
              <span className="block text-sm font-medium">Hiring urgently</span>
              <span className="block text-xs text-muted-foreground">Shown first, with a red label.</span>
            </span>
            <Switch id="isUrgent" checked={form.isUrgent} onCheckedChange={set("isUrgent")} />
          </label>
        </Group>
      </div>

      <footer className="flex justify-end gap-2 border-t border-border px-6 py-4">
        <button
          type="button"
          onClick={() => setFormOpen(false)}
          className="cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          Cancel
        </button>
        <button
          type="submit"
          className="cursor-pointer rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-[background-color,scale] hover:bg-primary/90 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          Share job
        </button>
      </footer>
    </form>
  );
};

export default RecruitmentForm;
