import React, { useState } from "react";
import { Check, Loader2, X } from "lucide-react";
import { useEventStore } from "../../../../store/useEventStore";
import { useUserStore } from "../../../../store/useUserStore";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";

// "Join" until you're on the list, then a calm "Going" with a tick. Going is a
// button too: hovering (or focusing) it shows "Leave"; clicking asks you to confirm.
// `wide` stretches it for the details panel.
function JoinButton({ event, wide = false, className = "" }) {
  const setOnBoard = useEventStore((s) => s.setOnBoard);
  const leaveEvent = useEventStore((s) => s.leaveEvent);
  const joiningId = useEventStore((s) => s.onBoardingId);
  const me = useUserStore((s) => s.authUser);
  const [confirming, setConfirming] = useState(false);

  const going = Boolean(me && (event?.onBoard ?? []).includes(me._id));
  const joining = joiningId === event?._id;
  const size = wide ? "w-full h-10 text-sm" : "h-8 min-w-[5.5rem] px-4 text-xs";

  if (going) {
    return (
      <>
      <button
        type="button"
        onClick={() => setConfirming(true)}
        disabled={joining}
        aria-label={`Going. Leave ${event.title}`}
        className={`group/going inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-primary/15 font-semibold text-primary transition-[background-color,color,scale] duration-200 hover:bg-destructive/10 hover:text-destructive focus-visible:bg-destructive/10 focus-visible:text-destructive motion-safe:active:scale-95 disabled:cursor-wait focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${size} ${className}`}>
        <span className="inline-flex items-center gap-1.5 group-hover/going:hidden group-focus-visible/going:hidden">
          <Check aria-hidden="true" className="size-3.5" /> Going
        </span>
        <span className="hidden items-center gap-1.5 group-hover/going:inline-flex group-focus-visible/going:inline-flex">
          <X aria-hidden="true" className="size-3.5" /> Leave
        </span>
      </button>

      <Dialog open={confirming} onOpenChange={setConfirming}>
        <DialogContent showCloseButton={false} className="max-w-sm sm:max-w-sm">
          <DialogTitle>Leave this event?</DialogTitle>
          <DialogDescription>
            You won't be on the list of people going to {event.title}. You can join again any time.
          </DialogDescription>
          <DialogFooter>
            <DialogClose className="cursor-pointer rounded-full px-4 py-2 text-sm font-medium hover:bg-muted">
              Stay
            </DialogClose>
            <button
              type="button"
              onClick={() => {
                setConfirming(false);
                leaveEvent(event._id);
              }}
              className="cursor-pointer rounded-full bg-destructive px-4 py-2 text-sm font-semibold text-white hover:bg-destructive/90">
              Leave event
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      </>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setOnBoard(event._id)}
      disabled={joining}
      className={`inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-primary font-semibold text-primary-foreground transition-[background-color,scale] duration-200 hover:bg-primary/90 motion-safe:active:scale-95 disabled:cursor-wait disabled:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${size} ${className}`}>
      {joining && <Loader2 aria-hidden="true" className="size-3.5 animate-spin" />}
      {joining ? "Joining…" : "Join"}
    </button>
  );
}

export default JoinButton;
