import React, { useLayoutEffect, useRef, useState } from "react";
import Tag from "../../../common/Tag/Tag.jsx";

function Menublock({ menuItems, selectedTag, setSelectedTag }) {
  const itemRefs = useRef({});
  const [pill, setPill] = useState(null);

  // Put the highlight over the selected tab; the CSS transition makes it slide there
  useLayoutEffect(() => {
    const place = () => {
      const el = itemRefs.current[selectedTag];
      setPill(el ? { top: el.offsetTop, height: el.offsetHeight } : null);
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [selectedTag]);

  return (
    <div className="glass relative rounded-2xl flex flex-col justify-center items-start gap-2 p-4 transition-colors duration-300">
      {pill && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 rounded-2xl bg-primary transition-[top,height] duration-300 ease-out motion-reduce:transition-none"
          style={{ top: pill.top, height: pill.height }}
        />
      )}
      {menuItems.map((item) => (
        <div
          key={item.id}
          ref={(el) => (itemRefs.current[item.id] = el)}
          className="w-full">
          <Tag
            Icon={item.Icon}
            label={item.label}
            selected={selectedTag === item.id}
            slidingHighlight
            onClick={() => setSelectedTag(item.id)}
          />
        </div>
      ))}
    </div>
  );
}

export default Menublock;
