import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { format } from "date-fns";
import { ArrowUpRight, Banknote, CalendarClock, Check, FileText, MapPin, MessageCircle, X } from "lucide-react";
import { useRecruitmentStore } from "../../../../store/useRecruitmentStore";
import { useUserStore } from "../../../../store/useUserStore";
import { useChatStore } from "../../../../store/useChatStore";
import CompanyTile from "../CompanyTile/CompanyTile";
import SendCvDialog from "../SendCvDialog/SendCvDialog";
import { closesLabel, closingSoon, perksOf, postedLabel } from "../utils/jobs";
import { roleLine } from "../../alumni/utils/alumni.js";

const SECONDARY =
  "inline-flex h-10 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full text-sm font-semibold ring-1 ring-border transition-[background-color,color,scale] duration-200 hover:bg-primary/10 hover:text-primary hover:ring-primary/30 motion-safe:active:scale-95 disabled:cursor-wait disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function Section({ title, children }) {
  return (
    <section>
      <h3 className="mb-1.5 text-sm font-semibold">{title}</h3>
      {children}
    </section>
  );
}

// Everything about the chosen job. Used as the side panel (desktop) and inside a dialog (phones).
function JobDetails({ showClose = true }) {
  const job = useRecruitmentStore((s) => s.recruitments.find((j) => j._id === s.selectedJobId));
  const close = useRecruitmentStore((s) => s.closeSelectedJob);
  const me = useUserStore((s) => s.authUser);
  const setSelectedChatUser = useChatStore((s) => s.setSelectedChatUser);
  const navigate = useNavigate();
  const [cvOpen, setCvOpen] = useState(false);
  if (!job) return null;

  const author = typeof job.author === "object" ? job.author : null;
  const mine = Boolean(me && author && author._id === me._id);
  const firstName = author?.name?.split(" ")[0];
  const perks = perksOf(job);

  const message = () => {
    setSelectedChatUser(author);
    navigate("/chat");
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-start gap-3">
        <CompanyTile company={job.company} logo={job.logo} size="size-12" />
        <div className="min-w-0 flex-1">
          <p className="text-xs text-muted-foreground">
            {job.isUrgent && (
              <span className="font-semibold text-destructive">
                Hiring urgently <span aria-hidden="true" className="font-normal text-muted-foreground">·</span>{" "}
              </span>
            )}
            {job.type}
          </p>
          <h2 className="mt-0.5 text-xl font-semibold leading-snug tracking-tight">{job.position}</h2>
          <p className="text-sm font-medium text-foreground/80">{job.company}</p>
        </div>
        {showClose && (
          <button
            type="button"
            onClick={close}
            aria-label="Close job details"
            className="-me-1 -mt-1 grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-primary/10 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <X className="size-4" />
          </button>
        )}
      </div>

      <ul className="space-y-2.5 text-sm">
        <li className="flex gap-2.5">
          <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
          {job.location}
        </li>
        <li className="flex gap-2.5">
          <Banknote aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
          {job.salary}
        </li>
        <li className="flex gap-2.5">
          <CalendarClock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
          <span>
            <span className={closingSoon(job.expiresAt) ? "font-medium text-signal-foreground" : ""}>
              {closesLabel(job.expiresAt)}
            </span>
            <span className="text-muted-foreground"> · {format(new Date(job.expiresAt), "EEE, MMM d")}</span>
          </span>
        </li>
      </ul>

      {author && (
        <div className="flex items-center gap-3 rounded-xl bg-muted/50 p-2.5">
          <Link to={`/profile/${author._id}`} className="shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <img src={author.image || "/avatar.png"} alt="" className="size-9 rounded-full object-cover" />
          </Link>
          <div className="min-w-0 flex-1 text-sm">
            <p className="truncate">
              {mine ? "You" : <Link to={`/profile/${author._id}`} className="font-medium hover:underline underline-offset-2">{author.name}</Link>}{" "}
              <span className="text-muted-foreground">shared this {postedLabel(job.postedAt)}</span>
            </p>
            {roleLine(author) && <p className="truncate text-xs text-muted-foreground">{roleLine(author)}</p>}
          </div>
        </div>
      )}

      {job.description && (
        <Section title="About the role">
          <p className="whitespace-pre-line text-sm leading-relaxed text-foreground/85">{job.description}</p>
        </Section>
      )}

      {job.requirements?.length > 0 && (
        <Section title="What they're looking for">
          {/* Written as one piece of text: show it as written */}
          {job.requirements.length === 1 ? (
            <p className="whitespace-pre-line text-sm leading-relaxed text-foreground/85">{job.requirements[0]}</p>
          ) : (
          <ul className="space-y-1.5 text-sm text-foreground/85">
            {job.requirements.map((req, i) => (
              <li key={i} className="flex gap-2">
                <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                {req}
              </li>
            ))}
          </ul>
          )}
        </Section>
      )}

      {perks.length > 0 && (
        <Section title="Perks and benefits">
          <ul className="flex flex-wrap gap-1.5">
            {perks.map((perk) => (
              <li key={perk} className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                {perk}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {job.applicationProcess && (
        <Section title="How to apply">
          <p className="whitespace-pre-line text-sm leading-relaxed text-foreground/85">{job.applicationProcess}</p>
        </Section>
      )}

      <div className="flex flex-col gap-2 border-t border-border pt-4">
        <a
          href={job.applyLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-primary text-sm font-semibold text-primary-foreground transition-[background-color,scale] hover:bg-primary/90 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
          Apply on {job.company}'s site <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
        {mine ? (
          <p className="text-center text-sm text-muted-foreground">
            {job.applicationCount === 1 ? "1 person has" : `${job.applicationCount ?? 0} people have`} sent you their CV
          </p>
        ) : (
          <div className="flex gap-2">
            {author && (
              <button type="button" onClick={message} className={SECONDARY}>
                <MessageCircle aria-hidden="true" className="size-4" /> Message {firstName}
              </button>
            )}
            <button
              type="button"
              onClick={() => setCvOpen(true)}
              title={author ? `Send the CV on your profile to ${author.name}` : "Send the CV on your profile"}
              className={`${SECONDARY} ${job.appliedByMe ? "bg-primary/10 text-primary ring-primary/30" : ""}`}>
              {job.appliedByMe ? (
                <Check aria-hidden="true" className="size-4" />
              ) : (
                <FileText aria-hidden="true" className="size-4" />
              )}
              {job.appliedByMe ? "CV sent" : "Send my CV"}
            </button>
          </div>
        )}
      </div>
      {!mine && <SendCvDialog job={job} open={cvOpen} onOpenChange={setCvOpen} />}
    </div>
  );
}

export default JobDetails;
