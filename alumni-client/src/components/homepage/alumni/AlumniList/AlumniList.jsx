import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { FaUserGraduate } from "react-icons/fa";
import { useUserStore } from "../../../../store/useUserStore";
import EmptyState from "../../../common/EmptyState/EmptyState.jsx";
import AlumniRow from "../AlumniRow/AlumniRow";
import ClassBook from "../ClassBook/ClassBook";
import ClassTimeline from "../ClassTimeline/ClassTimeline";
import OpenToWork from "../OpenToWork/OpenToWork";
import CompanyIndex from "../CompanyIndex/CompanyIndex";
import { byName, companyOf, matchesQuery, sessionLabel, sessionOf } from "../utils/alumni";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

// Counts of a value across people, most common first
function tally(values) {
  const counts = new Map();
  for (const v of values) if (v) counts.set(v, (counts.get(v) ?? 0) + 1);
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

// One part of the page, with the heading every part shares
function Section({ id, title, intro, action, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="border-t border-border py-14 md:py-20">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <div className="max-w-2xl">
          <h2 id={`${id}-heading`} className="text-2xl md:text-3xl font-bold tracking-tight">
            {title}
          </h2>
          {intro && <p className="mt-2 text-muted-foreground">{intro}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

// Faces in one band, like a class photo. Each opens that person's profile.
function ClassPhoto({ users }) {
  const faces = users.filter((u) => u.image).slice(0, 24);
  if (faces.length < 6) return null;
  return (
    <ul
      aria-label="Some of our alumni"
      className="grid grid-cols-6 gap-2 sm:grid-cols-8 sm:gap-3 lg:grid-cols-12 [mask-image:linear-gradient(to_right,black_70%,transparent)]">
      {faces.map((u, i) => (
        <li key={u._id} className={i >= 12 ? "max-sm:hidden" : ""}>
          <Link
            to={`/profile/${u._id}`}
            title={u.name}
            className="group block aspect-square overflow-hidden rounded-xl bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <img
              src={u.image}
              alt={u.name}
              loading="lazy"
              className="size-full object-cover transition-[scale] duration-500 motion-safe:group-hover:scale-110"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}

function AlumniList() {
  const { allUsers, getAllUsers, authUser } = useUserStore();
  const [loaded, setLoaded] = useState(false);
  // The navbar search and the search here both write ?q=
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const [draft, setDraft] = useState(query);
  const [picked, setPicked] = useState(null);
  const [allOpen, setAllOpen] = useState(false);

  useEffect(() => setDraft(query), [query]);
  useEffect(() => {
    getAllUsers().finally(() => setLoaded(true));
  }, [getAllUsers]);

  const search = (value) => {
    const v = value.trim();
    setSearchParams(v ? { q: v } : {});
    document.getElementById("alumni-top")?.scrollIntoView({ block: "start" });
  };
  const clearSearch = () => search("");

  const users = useMemo(() => allUsers ?? [], [allUsers]);

  // Oldest to newest; people without a session get their own entry at the end
  const sessions = useMemo(() => {
    const named = [...new Set(users.map(sessionOf).filter(Boolean))].sort();
    return users.some((u) => !sessionOf(u)) ? [...named, ""] : named;
  }, [users]);
  const namedSessions = useMemo(() => sessions.filter(Boolean), [sessions]);

  const companies = useMemo(() => tally(users.map(companyOf)), [users]);
  const openToWork = useMemo(() => users.filter((u) => u.availableForWork).sort(byName), [users]);

  // Every class with its graduates, oldest first (left to right on the timeline); "not set" last
  const ownSession = authUser ? sessionOf(authUser) : "";
  const classes = useMemo(
    () =>
      sessions.map((session) => ({
        session,
        people: users.filter((u) => sessionOf(u) === session).sort(byName),
      })),
    [users, sessions]
  );
  // Start on the viewer's own class if we know it, otherwise the newest one
  const fallback = ownSession && sessions.includes(ownSession) ? ownSession : (namedSessions.at(-1) ?? "");
  const selected = picked !== null && sessions.includes(picked) ? picked : fallback;
  const selectedClass = classes.find((c) => c.session === selected);

  const q = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!q) return [];
    return users
      .filter((user) => matchesQuery(user, q))
      .sort((a, b) => sessionOf(b).localeCompare(sessionOf(a)) || byName(a, b));
  }, [users, q]);

  if (loaded && users.length === 0) {
    return (
      <div className="flex h-full flex-col px-6">
        <EmptyState
          icon={FaUserGraduate}
          title="No alumni yet"
          message="When graduates register, they'll appear here by class."
        />
      </div>
    );
  }

  return (
    <div id="alumni-top" className="text-foreground">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pb-24">
        {/* Hero: who the alumni are, a way to find someone, and their faces */}
        <header className="pt-10 pb-12 md:pt-16">
          <p className="font-medium text-primary">Alumni of ICT, MBSTU</p>
          <h1 className="mt-3 max-w-3xl text-4xl md:text-5xl font-bold leading-[1.08] tracking-tight text-balance">
            Everyone who studied here, and where they are now
          </h1>
          <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-foreground/80" aria-live="polite">
            {loaded
              ? `${plural(users.length, "graduate", "graduates")} from ${plural(
                  namedSessions.length,
                  "class",
                  "classes"
                )}, working at ${plural(companies.length, "company", "companies")}. Find your classmates, meet people who are open to work, or reach someone at a company you're curious about.`
              : "Loading the directory…"}
          </p>

          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              search(draft);
            }}
            className="mt-8 flex max-w-xl gap-2">
            <label htmlFor="alumni-search" className="sr-only">
              Search alumni
            </label>
            <div className="relative flex-1">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 z-10 size-5 -translate-y-1/2 text-muted-foreground"
              />
              <input
                id="alumni-search"
                type="search"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Name, company, job title or skill"
                className="glass h-12 w-full rounded-full pl-12 pr-4 text-base outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
            <Button type="submit" size="lg" className="h-12 rounded-full px-6">
              Search
            </Button>
          </form>

          <div className="mt-12">
            {loaded ? (
              <ClassPhoto users={users} />
            ) : (
              <div aria-hidden="true" className="grid grid-cols-6 gap-2 sm:grid-cols-8 sm:gap-3 lg:grid-cols-12">
                {Array.from({ length: 12 }, (_, i) => (
                  <Skeleton key={i} className="aspect-square rounded-xl" />
                ))}
              </div>
            )}
          </div>
        </header>

        {!loaded ? null : q ? (
          /* Search: matching people from every class, as rows */
          <Section
            id="results"
            title={
              results.length > 0
                ? `${plural(results.length, "person", "people")} matching "${query.trim()}"`
                : `No one matches "${query.trim()}"`
            }
            intro={
              results.length > 0
                ? undefined
                : "The search looks at names, job titles, companies, skills and class. Try a shorter word."
            }
            action={
              <Button variant="outline" className="rounded-full" onClick={clearSearch}>
                Clear search
              </Button>
            }>
            {results.length > 0 && (
              <ul className="space-y-1">
                {results.map((user) => (
                  <AlumniRow key={user._id} user={user} />
                ))}
              </ul>
            )}
          </Section>
        ) : (
          <>
            {/* Yearbook: a timeline of every class; the chosen one shows below */}
            <Section
              id="classes"
              title="Classes"
              intro={`${plural(namedSessions.length, "class", "classes")}. Choose a year to meet them.`}>
              <ClassTimeline classes={classes} selected={selected} ownSession={ownSession} onSelect={setPicked} />
              {selectedClass && (
                <ClassBook
                  key={selected}
                  session={selected}
                  people={selectedClass.people}
                  isOwn={Boolean(ownSession) && selected === ownSession}
                  label={selected ? `Class of ${sessionLabel(selected)}` : "Session not set"}
                />
              )}
            </Section>

            {/* People looking for their next job, in one sideways row */}
            {openToWork.length > 0 && (
              <Section
                id="open-to-work"
                title="Open to work"
                intro={`${plural(openToWork.length, "graduate is", "graduates are")} looking for their next role. If your team is hiring, say hello.`}
                action={
                  <Button variant="outline" className="rounded-full" onClick={() => setAllOpen(true)}>
                    Show all {openToWork.length}
                  </Button>
                }>
                <OpenToWork people={openToWork} showAll={allOpen} setShowAll={setAllOpen} />
              </Section>
            )}

            {/* Companies, like the index at the back of a book */}
            {companies.length > 0 && (
              <Section id="where" title="Where they work" intro="Choose a company to see who works there.">
                <CompanyIndex companies={companies} onSelect={search} />
              </Section>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default AlumniList;
