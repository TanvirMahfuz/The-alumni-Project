import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import { useUserStore } from "../../../store/useUserStore";
import {
  byName,
  initials,
  matchesQuery,
  roleLine,
  sessionLabel,
} from "../../homepage/alumni/utils/alumni";

const MAX_SUGGESTIONS = 6;
const resultsUrl = (q) => `/alumni?q=${encodeURIComponent(q)}`;

// One search for the whole app: names, job titles, companies, skills and sessions.
// On the Alumni page it filters the page as you type (the query lives in ?q=).
// Everywhere else it suggests matching people; Enter shows every result on Alumni.
const SearchBar = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const { allUsers, getAllUsers } = useUserStore();

  const onAlumni = pathname.toLowerCase() === "/alumni";
  const urlQuery = onAlumni ? searchParams.get("q") ?? "" : "";

  const [text, setText] = useState(urlQuery);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const boxRef = useRef(null);
  const listId = "global-search-suggestions";

  // Follow the URL (company links, "Clear search", Back) and start fresh on other pages
  useEffect(() => {
    setText(urlQuery);
    setOpen(false);
  }, [pathname, urlQuery]);

  const q = text.trim();
  const suggestions = useMemo(() => {
    if (onAlumni || !q) return [];
    return (allUsers ?? []).filter((user) => matchesQuery(user, q)).sort(byName);
  }, [allUsers, onAlumni, q]);
  const shown = suggestions.slice(0, MAX_SUGGESTIONS);

  const handleChange = (value) => {
    setText(value);
    setActive(-1);
    if (onAlumni) {
      setSearchParams(value ? { q: value } : {}, { replace: true });
      return;
    }
    setOpen(Boolean(value.trim()));
    if (!allUsers?.length) getAllUsers();
  };

  const openProfile = (user) => {
    setOpen(false);
    navigate(`/profile/${user._id}`);
  };
  const showAllResults = () => {
    if (!q) return;
    setOpen(false);
    navigate(resultsUrl(q));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      setOpen(false);
      return;
    }
    if (onAlumni) return;
    if (e.key === "ArrowDown" && shown.length) {
      e.preventDefault();
      setOpen(true);
      setActive((i) => (i + 1) % shown.length);
    } else if (e.key === "ArrowUp" && shown.length) {
      e.preventDefault();
      setActive((i) => (i <= 0 ? shown.length - 1 : i - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (open && active >= 0 && shown[active]) openProfile(shown[active]);
      else showAllResults();
    }
  };

  const showDropdown = open && !onAlumni && q;

  return (
    <div
      ref={boxRef}
      onBlur={(e) => {
        if (!boxRef.current?.contains(e.relatedTarget)) setOpen(false);
      }}
      className="relative flex w-auto items-center rounded-3xl border-2 border-gray-200 bg-white transition-colors duration-300 dark:border-gray-700 dark:bg-gray-900">
      <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-[220px] lg:max-w-md rounded-3xl">
        <input
          type="search"
          value={text}
          onChange={(e) => handleChange(e.target.value)}
          onFocus={() => q && !onAlumni && setOpen(true)}
          onKeyDown={handleKeyDown}
          role="combobox"
          aria-label="Search people, companies or skills"
          aria-expanded={Boolean(showDropdown)}
          aria-controls={listId}
          aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
          autoComplete="off"
          placeholder="Search people, companies, skills…"
          className="w-full rounded-3xl bg-transparent py-2 ps-5 pe-12 text-gray-700 placeholder-gray-400 focus:outline-none dark:text-gray-300 dark:placeholder-gray-500 [&::-webkit-search-cancel-button]:cursor-pointer"
        />
        <button
          type="button"
          aria-label="Search"
          onClick={showAllResults}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-2 text-gray-600 transition duration-300 hover:scale-110 hover:cursor-pointer dark:text-gray-400">
          <FaSearch className="h-4 w-4" />
        </button>
      </div>

      {showDropdown && (
        <div className="absolute left-0 top-full z-50 mt-2 w-[min(28rem,calc(100vw-2rem))] overflow-hidden glass-popover rounded-xl text-popover-foreground">
          {shown.length > 0 ? (
            <ul id={listId} role="listbox" aria-label="Matching people" className="py-1.5">
              {shown.map((user, i) => (
                <li
                  key={user._id}
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={i === active}
                  // mousedown keeps focus in the input until the click lands
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => openProfile(user)}
                  onMouseEnter={() => setActive(i)}
                  className={`flex cursor-pointer items-center gap-3 px-3 py-2 ${
                    i === active ? "bg-accent" : ""
                  }`}>
                  {user.image ? (
                    <img src={user.image} alt="" className="size-9 shrink-0 rounded-full object-cover" />
                  ) : (
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-accent text-sm font-semibold text-accent-foreground">
                      {initials(user.name)}
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">{user.name}</span>
                    {roleLine(user) && (
                      <span className="block truncate text-sm text-muted-foreground">{roleLine(user)}</span>
                    )}
                  </span>
                  {user.session && (
                    <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                      {sessionLabel(user.session)}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-4 text-sm text-muted-foreground">
              {allUsers?.length ? `No one matches "${q}".` : "Searching…"}
            </p>
          )}
          {suggestions.length > 0 && (
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={showAllResults}
              className="block w-full cursor-pointer border-t border-border px-4 py-2.5 text-left text-sm font-medium text-primary hover:bg-accent">
              {suggestions.length > MAX_SUGGESTIONS
                ? `See all ${suggestions.length} results`
                : "Show on the Alumni page"}
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
