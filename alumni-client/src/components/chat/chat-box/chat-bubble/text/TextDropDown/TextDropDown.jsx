import React, { useState } from "react";
import { Copy, EllipsisVertical, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { useChatStore } from "../../../../../../store/useChatStore.js";

// The "⋯" beside a bubble: copy any message; edit or delete your own
function TextDropdown({ messageId, text, isSender, onEdit }) {
  const deleteMessage = useChatStore((s) => s.deleteMessage);
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text ?? "");
      toast.success("Message copied");
    } catch {
      toast.error("Couldn't copy the message");
    }
  };

  const confirmDelete = async () => {
    setDeleting(true);
    const error = await deleteMessage(messageId);
    setDeleting(false);
    if (error) toast.error(error);
    else setConfirming(false);
  };

  return (
    <>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger
          aria-label="Message options"
          className="inline-flex self-center items-center rounded-full p-2 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 data-[state=open]:opacity-100 data-[state=open]:bg-muted hover:bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <EllipsisVertical className="size-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align={isSender ? "end" : "start"} className="min-w-36">
          <DropdownMenuItem onSelect={copy}>
            <Copy /> Copy
          </DropdownMenuItem>
          {isSender && (
            <>
              <DropdownMenuItem onSelect={onEdit}>
                <Pencil /> Edit
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive" onSelect={() => setConfirming(true)}>
                <Trash2 /> Delete
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog open={confirming} onOpenChange={(open) => !deleting && setConfirming(open)}>
        <DialogContent showCloseButton={false} className="max-w-sm sm:max-w-sm">
          <DialogTitle>Delete this message?</DialogTitle>
          <DialogDescription>It will be removed for both of you. This can't be undone.</DialogDescription>
          <DialogFooter>
            <DialogClose
              disabled={deleting}
              className="rounded-full px-4 py-2 text-sm font-medium hover:bg-muted disabled:opacity-50">
              Cancel
            </DialogClose>
            <button
              type="button"
              onClick={confirmDelete}
              disabled={deleting}
              className="rounded-full bg-destructive px-4 py-2 text-sm font-semibold text-white hover:bg-destructive/90 disabled:opacity-60">
              {deleting ? "Deleting…" : "Delete"}
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default TextDropdown;
