import React, { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useChatStore } from "../../../../../../store/useChatStore.js";
import { formatSmartDateTime } from "../../../../../../bin/DateTime.js";
// A message you just sent: your photo eases in, the bubble grows out of it,
// then the time and "Delivered" line fades up underneath.
function useGrowFromAvatar(bubbleRef, messageId) {
  const lastSentId = useChatStore((s) => s.lastSentId);
  const played = useRef(false);

  useEffect(() => {
    const bubble = bubbleRef.current;
    if (played.current || !messageId || messageId !== lastSentId || !bubble?.animate) return;
    played.current = true;
    // Animate once only: forget the marker so this bubble stays still when drawn again
    useChatStore.getState().clearLastSent();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // The photo sits in the same row, so both move together with the scroll
    const avatar = bubble.closest(".group")?.querySelector("img");
    const to = bubble.getBoundingClientRect();
    // On phones your photo is hidden: then the bubble grows from its own corner
    const from = avatar?.getClientRects().length ? avatar.getBoundingClientRect() : null;
    const dx = from ? from.left + from.width / 2 - (to.left + to.width) : 0;
    const dy = from ? from.top + from.height / 2 - to.bottom : 0;

    bubble.animate(
      [
        { transform: `translate(${dx}px, ${dy}px) scale(0.35)`, opacity: 0 },
        { opacity: 1, offset: 0.4 },
        { transform: "translate(0, 0) scale(1)", opacity: 1 },
      ],
      { duration: 600, delay: 120, fill: "backwards", easing: "cubic-bezier(0.45, 0, 0.2, 1)" }
    );

    // The photo eases in first, then the bubble grows out of it, then the time line fades up
    if (from) avatar.animate(
      [
        { transform: "scale(0.6)", opacity: 0 },
        { transform: "scale(1)", opacity: 1 },
      ],
      { duration: 320, easing: "cubic-bezier(0.45, 0, 0.2, 1)" }
    );
    bubble.nextElementSibling?.animate(
      [
        { transform: "translateY(4px)", opacity: 0 },
        { transform: "translateY(0)", opacity: 1 },
      ],
      { duration: 320, delay: 480, fill: "backwards", easing: "ease-out" }
    );

  }, [bubbleRef, messageId, lastSentId]);
}

// Edit in place: Enter saves, Shift+Enter adds a line, Escape cancels
function EditBox({ messageId, text, onDone }) {
  const editMessage = useChatStore((s) => s.editMessage);
  const [draft, setDraft] = useState(text ?? "");
  const [saving, setSaving] = useState(false);
  const ref = useRef(null);
  const boxRef = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.focus({ preventScroll: true });
    boxRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    el.setSelectionRange(el.value.length, el.value.length);
  }, []);

  const save = async () => {
    const next = draft.trim();
    if (!next || next === text) return onDone();
    setSaving(true);
    const error = await editMessage(messageId, next);
    setSaving(false);
    if (error) toast.error(error);
    else onDone();
  };

  return (
    <div ref={boxRef} className="flex flex-col gap-2 scroll-mb-4">
      <textarea
        ref={ref}
        aria-label="Edit message"
        value={draft}
        disabled={saving}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape") onDone();
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            save();
          }
        }}
        className="block max-h-40 min-w-[min(16rem,60vw)] resize-none rounded-xl bg-background/95 px-3 py-2 text-[15px] leading-relaxed text-foreground [field-sizing:content] [overflow-wrap:anywhere] focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
      <div className="flex justify-end gap-1.5 text-xs font-semibold">
        <button type="button" onClick={onDone} disabled={saving} className="rounded-full px-3 py-1.5 text-white/85 hover:bg-white/15 hover:text-white">
          Cancel
        </button>
        <button
          type="button"
          onClick={save}
          disabled={saving || !draft.trim()}
          className="rounded-full bg-white px-3 py-1.5 text-[#16895f] hover:bg-white/90 disabled:opacity-60">
          {saving ? "Saving…" : "Save"}
        </button>
      </div>
    </div>
  );
}

// iMessage-style tail curling off the bubble's bottom corner, painted in the bubble's colour
function BubbleTail({ isSender }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 17 21"
      className={`pointer-events-none absolute bottom-0 h-[21px] w-[17px] ${
        isSender ? "-right-[5px]" : "-left-[5px] -scale-x-100"
      }`}>
      <path d="M0 0h5c0 9 4.5 15.5 12 20.6C9.5 21.6 3.5 19.6 0 16.4z" fill="var(--bubble-tail)" />
    </svg>
  );
}

function TextContent({ isSender, text, createdAt, messageId, editedAt, editing = false, onDoneEditing }) {
  const bubbleRef = useRef(null);
  useGrowFromAvatar(bubbleRef, isSender ? messageId : null);

  return (
    <div className="flex flex-col gap-1 min-w-0 max-w-[78%] md:max-w-[min(25rem,62%)] break-words">
      <div
        ref={bubbleRef}
        className={`relative min-w-0 rounded-[18px] px-3.5 py-2 leading-[1.45] ${
          isSender ? "self-end origin-bottom-right bubble-sent" : "self-start origin-bottom-left bubble-received"
        }`}>
        <BubbleTail isSender={isSender} />
        {/* overflow-wrap:anywhere lets a long word with no spaces wrap instead of widening the bubble */}
        {editing ? (
          <EditBox messageId={messageId} text={text} onDone={onDoneEditing} />
        ) : (
          <p className="whitespace-pre-wrap text-[15px] [overflow-wrap:anywhere]">{text}</p>
        )}
      </div>
      <span className={`px-1 text-xs text-muted-foreground ${isSender ? "self-end" : "self-start"}`}>
        {(createdAt && formatSmartDateTime(createdAt)) || "Just now"}
        {editedAt && " · Edited"}
        {isSender && " · Delivered"}
      </span>
    </div>
  );
}

export default TextContent;
