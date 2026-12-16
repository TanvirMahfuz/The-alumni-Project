import { Link, useLocation } from "react-router-dom";
import { isActiveLink } from "../isActiveLink";

// Full-width rows; the whole row highlights on hover/tap.
const itemClass =
  "w-full flex items-center gap-3 px-5 py-3 text-base font-medium transition-colors cursor-pointer";
const linkClass = `${itemClass} text-gray-700 dark:text-gray-200 hover:bg-primary/10 hover:text-primary active:bg-primary/15`;
// The app's red for logging out, with a faint red wash on hover/tap
const logoutClass = `${itemClass} text-destructive hover:bg-destructive/10 active:bg-destructive/15`;
const loginClass = `${itemClass} text-primary hover:bg-primary/10 active:bg-primary/15`;

const exitIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" className="size-6 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
  </svg>
);

const MobileMenu = ({ open, navLinks, authUser, handleLogOut, onNavigate }) => {
  const { pathname } = useLocation();
  if (!open) return null;

  // Solid, not glass: the navbar above is already frosted, so a blur inside it
  // can't reach the page behind, and the menu showed the page through it
  return (
    <div
      className="absolute top-full left-0 w-full bg-popover text-popover-foreground rounded-b-2xl z-20 flex flex-col py-2 lg:hidden border-t border-border shadow-[0_16px_40px_-12px_rgb(0_0_0/0.35)]">
      {navLinks.map((item) => (
        <Link
          key={item.name}
          to={item.to}
          onClick={onNavigate}
          aria-current={isActiveLink(item, pathname) ? "page" : undefined}
          className={`${linkClass} aria-[current=page]:bg-primary/10 aria-[current=page]:text-primary`}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="size-6 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            aria-hidden="true">
            {item.icon}
          </svg>
          {item.name}
        </Link>
      ))}
      {authUser ? (
        <button
          type="button"
          className={`${logoutClass} text-left`}
          onClick={() => {
            onNavigate?.();
            handleLogOut();
          }}>
          {exitIcon}
          Log out
        </button>
      ) : (
        <Link to="/login" onClick={onNavigate} className={loginClass}>
          {exitIcon}
          Log in
        </Link>
      )}
    </div>
  );
};

export default MobileMenu;
