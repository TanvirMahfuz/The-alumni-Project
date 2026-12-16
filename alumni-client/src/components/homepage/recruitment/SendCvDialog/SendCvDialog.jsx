import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FileText, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useRecruitmentStore } from "../../../../store/useRecruitmentStore";
import { useUserStore } from "../../../../store/useUserStore";

const LIMIT = 1000;

// Write a note to the person who shared the job; it goes with the CV on your profile
function SendCvDialog({ job, open, onOpenChange }) {
  const me = useUserStore((s) => s.authUser);
  const sendCv = useRecruitmentStore((s) => s.sendCv);
  const sending = useRecruitmentStore((s) => s.sendingCvId === job._id);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const name = job.author?.name;
  const firstName = name?.split(" ")[0] ?? "them";
  const hasCv = Boolean(me?.resume);

  const submit = async (e) => {
    e.preventDefault();
    if (!message.trim()) {
      setError(`Write a few lines to ${firstName}.`);
      return;
    }
    const sent = await sendCv(job._id, message.trim());
    if (sent) {
      setMessage("");
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <form onSubmit={submit} noValidate className="grid gap-4">
          <div>
            <DialogTitle className="leading-snug">
              {job.appliedByMe ? "Send your CV again" : name ? `Send your CV to ${firstName}` : "Send your CV"}
            </DialogTitle>
            <DialogDescription className="mt-1">
              For {job.position} at {job.company}.
              {job.appliedByMe && " This replaces what you sent before."}
            </DialogDescription>
          </div>

          {hasCv ? (
            <div className="flex items-center gap-3 rounded-xl bg-muted/50 px-3 py-2.5 text-sm">
              <FileText aria-hidden="true" className="size-4 shrink-0 text-primary" />
              <span className="flex-1">The CV on your profile</span>
              <a href={me.resume} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-primary hover:underline underline-offset-2">
                View
              </a>
            </div>
          ) : (
            <div role="status" className="rounded-xl bg-signal/15 px-3 py-2.5 text-sm">
              <p className="font-medium">There's no CV on your profile yet</p>
              <p className="mt-0.5 text-muted-foreground">
                Add one to your profile first, or message {firstName} directly.
              </p>
              {me && (
                <Link
                  to={`/profile/${me._id}`}
                  onClick={() => onOpenChange(false)}
                  className="mt-1.5 inline-block text-xs font-semibold text-primary hover:underline underline-offset-2">
                  Go to my profile
                </Link>
              )}
            </div>
          )}

          <div className="grid gap-1.5">
            <label htmlFor="cv-message" className="text-sm font-medium">
              Message
            </label>
            <Textarea
              id="cv-message"
              value={message}
              onChange={(e) => {
                setMessage(e.target.value.slice(0, LIMIT));
                if (error) setError("");
              }}
              disabled={!hasCv}
              placeholder={`Hi ${firstName}, I graduated in… and I'm interested because…`}
              aria-invalid={Boolean(error) || undefined}
              aria-describedby="cv-message-help"
              className="min-h-32 max-h-64 rounded-xl"
            />
            <p id="cv-message-help" className={`flex justify-between gap-3 text-xs ${error ? "text-destructive" : "text-muted-foreground"}`}>
              <span>{error || "Say who you are and why this role suits you."}</span>
              <span className="tabular-nums text-muted-foreground">
                {message.length}/{LIMIT}
              </span>
            </p>
          </div>

          <DialogFooter>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="cursor-pointer rounded-full px-4 py-2 text-sm font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              Cancel
            </button>
            <button
              type="submit"
              disabled={!hasCv || sending}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-[background-color,scale] hover:bg-primary/90 motion-safe:active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              {sending && <Loader2 aria-hidden="true" className="size-4 animate-spin" />}
              Send CV
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default SendCvDialog;
