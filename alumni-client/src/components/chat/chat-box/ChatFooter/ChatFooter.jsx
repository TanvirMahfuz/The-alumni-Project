import { sendIcon } from "../../../../assets/icons.jsx";
import React, { useRef } from "react";
import ImageInput from "../../../common/ImageInput/ImageInput";
import ImagePreview from "../../../common/ImagePreview/ImagePreview";

import { useChatStore } from "../../../../store/useChatStore";
import "./ChatFooter.css";
import { toast } from "sonner";
import { UPLOADS_DISABLED_MESSAGE } from "../../../../config/uploads";

function ChatFooter() {
  const [formdata, setFormdata] = React.useState({
    text: "",
    images:[]
  });
  const { sendMessage } = useChatStore();
const handleChange = (e) => {
  const { name, value, files } = e.target;
  if (name === "images") {
    Array.from(files).forEach((file) => {
        
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormdata((prev) => ({
          ...prev,
          images: [...(prev.images || []), reader.result],
        }));
      };

      if (file) {
        reader.readAsDataURL(file);
      }
    });
  } else {
    setFormdata((prev) => ({ ...prev, [name]: value }));
  }
};
const sendIconRef = useRef(null);
const sendingRef = useRef(false);
const formRef = useRef(null);

// How far across the box the text travels: 40% on large screens (lg), 70% on
// medium (md), 90% on phones, so it covers a similar distance on each.
const travelShare = () =>
  window.matchMedia("(min-width: 1024px)").matches
    ? 0.4
    : window.matchMedia("(min-width: 768px)").matches
      ? 0.7
      : 0.9;

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

// The typed text slides across the box and fades out while the box holds its size.
// A copy of the text does the sliding: moving the real text would re-wrap long
// messages mid-flight and make the box jump. Returns a function that undoes it.
const flyTextOut = () => {
  const box = formRef.current?.querySelector("textarea");
  if (!box?.animate || calm()) return { done: Promise.resolve(), cleanup: () => {} };

  const cs = getComputedStyle(box);
  box.style.height = `${box.offsetHeight}px`; // hold the current size
  box.style.color = "transparent";
  box.style.caretColor = "transparent";

  // Clip to the box's padding area, and line the copy up with the box's scroll position
  const clip = document.createElement("div");
  Object.assign(clip.style, {
    position: "absolute",
    left: `${box.offsetLeft + box.clientLeft}px`,
    top: `${box.offsetTop + box.clientTop}px`,
    width: `${box.clientWidth}px`,
    height: `${box.clientHeight}px`,
    overflow: "hidden",
    borderRadius: cs.borderRadius,
    pointerEvents: "none",
  });
  const ghost = document.createElement("div");
  ghost.textContent = box.value;
  Object.assign(ghost.style, {
    padding: cs.padding,
    font: cs.font,
    lineHeight: cs.lineHeight,
    letterSpacing: cs.letterSpacing,
    color: cs.color,
    whiteSpace: "pre-wrap",
    overflowWrap: "anywhere",
    marginTop: `${-box.scrollTop}px`,
    willChange: "transform, opacity",
  });
  clip.appendChild(ghost);
  formRef.current.appendChild(clip);

  const done = ghost
    .animate(
      [
        { transform: "translateX(0)", opacity: 1 },
        { transform: `translateX(${Math.round(box.clientWidth * travelShare())}px)`, opacity: 0 },
      ],
      { duration: 380, easing: "ease-in", fill: "forwards" }
    )
    .finished.catch(() => {});

  const cleanup = () => {
    clip.remove();
    box.style.color = "";
    box.style.caretColor = "";
  };
  return { done, cleanup };
};

// After the text is cleared, ease the box from its held height down to its new size
const settleBox = async (cleanup) => {
  const box = formRef.current?.querySelector("textarea");
  const from = box?.offsetHeight;
  await nextFrame(); // let React clear the text before the box shows its text colour again
  cleanup();
  if (!box) return;
  box.style.height = "";
  const to = box.offsetHeight;
  if (box.animate && from !== to && !calm()) {
    box.animate([{ height: `${from}px` }, { height: `${to}px` }], {
      duration: 220,
      easing: "cubic-bezier(0.2, 0, 0, 1)",
    });
  }
};

// Paper plane flies out to the right, then slides back in from the left
const playSendAnimation = () => {
  const el = sendIconRef.current;
  if (!el?.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  el.animate(
    [
      { transform: "translateX(0)", opacity: 1 },
      { transform: "translateX(140%)", opacity: 0, offset: 0.45 },
      { transform: "translateX(-140%)", opacity: 0, offset: 0.46 },
      { transform: "translateX(0)", opacity: 1 },
    ],
    { duration: 650, easing: "ease-in-out" }
  );
};

async function handleSubmit(e) {
  e.preventDefault();
    if (!formdata.text.trim() && formdata.images.length === 0) return;
    // Ignore Enter/click repeats while the previous send is still in flight
    if (sendingRef.current) return;
    sendingRef.current = true;
    playSendAnimation();
    const fly = flyTextOut();
    try {
      const [sent] = await Promise.all([sendMessage(formdata), fly.done]);
      if (sent) {
        setFormdata({ text: "", images: [] });
        await settleBox(fly.cleanup);
      } else {
        // Keep the text so nothing is lost; just release the held size
        fly.cleanup();
        const box = formRef.current?.querySelector("textarea");
        if (box) box.style.height = "";
      }
    } finally {
      sendingRef.current = false;
    }
  }

  return (
    <>
      {formdata.images.length > 0 && (
        <ImagePreview
          images={formdata.images}
          setImages={(imgs) =>
            setFormdata((prev) => ({ ...prev, images: imgs }))
          }
        />
      )}
      <div className="chat-footer-row flex shrink-0 items-end gap-2 border-t border-border/70 px-3 py-3 md:px-4">
        <ImageInput
          onChange={handleChange}
          name="images"
          multiple={true}
          onUnavailable={() => toast.info(UPLOADS_DISABLED_MESSAGE)}
        />
        <form ref={formRef} className="message-bar relative flex-1 min-w-0" onSubmit={handleSubmit}>
          {/* Wraps long text and grows up to ~5 lines, then scrolls (field-sizing: content).
              Enter sends; Shift+Enter starts a new line. */}
          <textarea
            rows={1}
            aria-label="Message"
            placeholder="Write a message…"
            value={formdata.text}
            name="text"
            onChange={handleChange}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
            className="block max-h-36 min-h-11 w-full resize-none overflow-y-auto rounded-[18px] border border-input bg-muted px-4 py-2.5 text-base leading-6 md:text-[15px] [field-sizing:content] [overflow-wrap:anywhere] placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:bg-gray-900"
          />
        </form>
        {/* Round green send button: grows and lifts its glow on hover, presses in on click */}
        <button
          type="button"
          onClick={handleSubmit}
          aria-label="Send message"
          title="Send"
          className="send-btn grid size-10 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-full bg-primary text-primary-foreground shadow-sm transition-[background-color,box-shadow,scale] duration-200 ease-out hover:bg-primary/90 hover:shadow-[0_6px_18px_-4px] hover:shadow-primary/50 motion-safe:hover:scale-110 motion-safe:active:scale-90 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background [&_svg]:size-5">
          <span ref={sendIconRef} className="block">
            {sendIcon}
          </span>
        </button>
      </div>
    </>
  );
}

export default ChatFooter;
