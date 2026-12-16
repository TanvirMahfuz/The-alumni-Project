import { useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { isActiveLink } from "../isActiveLink";
import "../navbar.css";

// The hovered link grows and its neighbours step away from it to make room;
// the highlight copies whatever its own link is doing so it never drifts off it
const PUSH = 6;
const hoverTransform = (index, hoverIndex) => {
  if (hoverIndex == null || index < 0) return "none";
  if (index === hoverIndex) return "scale(1.06)";
  if (index === hoverIndex - 1) return `translateX(-${PUSH}px)`;
  if (index === hoverIndex + 1) return `translateX(${PUSH}px)`;
  return "none";
};

const NavLinks = ({ links, hoverIndex, setHoverIndex }) => {
  const { pathname } = useLocation();
  const linkRefs = useRef({});
  const activeIndex = links.findIndex((link) => isActiveLink(link, pathname));
  const activeName = links[activeIndex]?.name;
  const [pill, setPill] = useState(null);

  // One highlight sits under the current page's link; the CSS transition
  // slides it across when the page changes, like the Home sidebar's highlight
  useLayoutEffect(() => {
    const place = () => {
      const el = linkRefs.current[activeName];
      setPill((prev) =>
        el
          ? {
              left: el.offsetLeft,
              top: el.offsetTop,
              width: el.offsetWidth,
              height: el.offsetHeight,
              visible: true,
            }
          : prev && { ...prev, visible: false }
      );
    };
    place();
    // Widths change once the web font has loaded
    document.fonts?.ready.then(place);
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [activeName]);

  return (
    <div
      className="navbar-group relative hidden lg:flex items-center"
      onMouseLeave={() => setHoverIndex(null)}>
      {pill && (
        <span
          aria-hidden="true"
          className={`nav-pill pointer-events-none absolute rounded-full ${
            pill.visible ? "opacity-100" : "opacity-0"
          }`}
          style={{
            left: pill.left,
            top: pill.top,
            width: pill.width,
            height: pill.height,
            transform: hoverTransform(activeIndex, hoverIndex),
          }}
        />
      )}
      {links.map((link, i) => {
        const active = i === activeIndex;
        return (
          <div
            key={link.name}
            className="nav-wrapper"
            style={{ transform: hoverTransform(i, hoverIndex), zIndex: hoverIndex === i ? 2 : 1 }}
            onMouseEnter={() => setHoverIndex(i)}>
            <Link
              ref={(el) => (linkRefs.current[link.name] = el?.parentElement ?? null)}
              to={link.to}
              aria-current={active ? "page" : undefined}
              className="nav-link relative flex items-center rounded-full py-1 px-3 text-muted-foreground hover:text-primary aria-[current=page]:hover:text-primary-foreground">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-6 hidden md:block shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor">
                {link.icon}
              </svg>
              <span className="hidden md:block mx-1 text-sm">{link.name}</span>
            </Link>
          </div>
        );
      })}
    </div>
  );
};

export default NavLinks;
