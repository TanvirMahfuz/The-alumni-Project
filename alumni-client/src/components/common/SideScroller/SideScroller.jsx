import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const ARROW =
  "glass-popover absolute top-1/2 z-10 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-foreground shadow-md transition-opacity hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

// A row that scrolls sideways, for lists that can grow without limit. Arrows show
// only when there's more on that side; the far edges fade so it's clear it continues.
function SideScroller({ label, trackRef: outerRef, className = "", listProps = {}, children }) {
  const innerRef = useRef(null);
  const trackRef = outerRef ?? innerRef;
  const [edges, setEdges] = useState({ start: true, end: true });

  const measure = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft <= 1, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1 });
  }, [trackRef]);

  useEffect(() => {
    measure();
    const el = trackRef.current;
    const observer = new ResizeObserver(measure);
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, [measure, trackRef, children]);

  const page = (direction) => {
    const el = trackRef.current;
    el?.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const fade = `${edges.start ? "black" : "transparent"}, black 3rem, black calc(100% - 3rem), ${edges.end ? "black" : "transparent"}`;

  return (
    <div className="relative">
      <ul
        ref={trackRef}
        aria-label={label}
        onScroll={measure}
        style={{ maskImage: `linear-gradient(to right, ${fade})` }}
        className={`flex snap-x overflow-x-auto scroll-smooth [scrollbar-width:none] ${className}`}
        {...listProps}>
        {children}
      </ul>
      {!edges.start && (
        <button type="button" tabIndex={-1} aria-hidden="true" onClick={() => page(-1)} className={`${ARROW} -left-3`}>
          <ChevronLeft className="size-5" />
        </button>
      )}
      {!edges.end && (
        <button type="button" tabIndex={-1} aria-hidden="true" onClick={() => page(1)} className={`${ARROW} -right-3`}>
          <ChevronRight className="size-5" />
        </button>
      )}
    </div>
  );
}

export default SideScroller;
