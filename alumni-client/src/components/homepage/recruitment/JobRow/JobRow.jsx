import React from "react";
import { ArrowUpRight, Info, MapPin } from "lucide-react";
import { useRecruitmentStore } from "../../../../store/useRecruitmentStore";
import CompanyTile from "../CompanyTile/CompanyTile";
import { closesLabel, closingSoon, postedLabel } from "../utils/jobs";

export const PILL =
  "inline-flex h-8 min-w-[5.5rem] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 text-xs font-semibold transition-[background-color,color,scale] duration-200 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

// One opening: company tile, what and where, who shared it, and Details / Apply
function JobRow({ job }) {
  const toggle = useRecruitmentStore((s) => s.toggleSelectedJob);
  const selected = useRecruitmentStore((s) => s.selectedJobId === job._id);
  const soon = closingSoon(job.expiresAt);
  const meta = [job.type, job.salary].filter(Boolean);

  return (
    <article
      className={`relative flex flex-wrap items-center gap-x-4 gap-y-3 max-sm:items-start rounded-2xl px-3 py-3 transition-colors ${
        selected ? "bg-primary/15" : "hover:bg-primary/10"
      }`}>
      <CompanyTile company={job.company} logo={job.logo} size="size-12 sm:size-14" />

      <div className="min-w-0 flex-1">
        <p className="text-xs text-muted-foreground">
          {job.isUrgent && (
            <span className="font-semibold text-destructive">
              Hiring urgently <span aria-hidden="true" className="font-normal text-muted-foreground">·</span>{" "}
            </span>
          )}
          {meta.join(" · ")}
        </p>
        <h3 className="mt-0.5 font-semibold leading-snug text-foreground">
          {/* The whole row opens the details */}
          <button
            type="button"
            tabIndex={-1}
            onClick={() => toggle(job._id)}
            aria-expanded={selected}
            className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-2xl">
            {job.position}
          </button>
        </h3>
        <p className="mt-0.5 flex min-w-0 items-center gap-1 text-sm text-muted-foreground">
          <span className="shrink-0 font-medium text-foreground/80">{job.company}</span>
          <span aria-hidden="true">·</span>
          <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
          <span className="truncate">{job.location}</span>
        </p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {job.author?.name && <>Shared by {job.author.name} {postedLabel(job.postedAt)} · </>}
          <span className={soon ? "font-medium text-signal-foreground" : ""}>{closesLabel(job.expiresAt)}</span>
        </p>
      </div>

      <div className="relative z-10 flex shrink-0 items-center gap-2 max-sm:w-full max-sm:ps-16 max-sm:[&>*]:flex-1">
        <button
          type="button"
          onClick={() => toggle(job._id)}
          aria-expanded={selected}
          aria-label={`${selected ? "Hide" : "Show"} details for ${job.position} at ${job.company}`}
          className={`${PILL} ${
            selected
              ? "bg-foreground/10 text-foreground"
              : "text-muted-foreground ring-1 ring-border hover:bg-primary/10 hover:text-primary hover:ring-primary/30"
          }`}>
          <Info aria-hidden="true" className="size-3.5" /> Details
        </button>
        <a
          href={job.applyLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Apply for ${job.position} at ${job.company} (opens the company's site)`}
          className={`${PILL} bg-primary text-primary-foreground hover:bg-primary/90`}>
          Apply <ArrowUpRight aria-hidden="true" className="size-3.5" />
        </a>
      </div>
    </article>
  );
}

export default JobRow;
