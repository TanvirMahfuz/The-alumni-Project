import React, { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Mail, MapPin, Clock, Phone } from "lucide-react";
import { FaChalkboardTeacher } from "react-icons/fa";
import { useFacultyStore } from "../../../store/useFacultyStore.js";
import EmptyState from "../../common/EmptyState/EmptyState.jsx";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import FacultyGrid from "./FacultyGrid/FacultyGrid.jsx";
import FacultyDetails from "./FacultyDetails/FacultyDetails.jsx";
import CompanyIndex from "../alumni/CompanyIndex/CompanyIndex.jsx";
import { DEPARTMENT, RANKS, initialsOf, isChair, rankOf } from "./department";

const key = (s) => s.trim().toLowerCase();

const goTo = (id) =>
  document.getElementById(id)?.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start",
  });

// One part of the page, with the heading every part shares
function Section({ id, title, intro, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24 border-t border-border py-14 md:py-20">
      <div className="mb-8 max-w-2xl">
        <h2 id={`${id}-heading`} className="text-2xl md:text-3xl font-bold tracking-tight">
          {title}
        </h2>
        {intro && <p className="mt-2 text-muted-foreground">{intro}</p>}
      </div>
      {children}
    </section>
  );
}

// A few faces of the department, in staggered columns like a yearbook spread
function FaceWall({ people, onOpen }) {
  const faces = people.filter((p) => p.image).slice(0, 6);
  if (faces.length < 3) return null;
  return (
    <div className="grid grid-cols-3 gap-3 sm:gap-4">
      {faces.map((p, i) => (
        <button
          key={p._id}
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          onClick={() => onOpen(p)}
          className={`group aspect-[4/5] cursor-pointer overflow-hidden rounded-xl bg-accent shadow-sm ${
            i % 3 === 1 ? "translate-y-8" : ""
          }`}>
          <img
            src={p.image}
            alt=""
            className="size-full object-cover object-top transition-[scale] duration-500 motion-safe:group-hover:scale-[1.04]"
          />
        </button>
      ))}
    </div>
  );
}

function Faculty() {
  const { faculty, loaded, fetchFaculty } = useFacultyStore();
  const [open, setOpen] = useState(null);
  const [interest, setInterest] = useState(null);

  useEffect(() => {
    fetchFaculty();
  }, [fetchFaculty]);

  const people = useMemo(() => faculty ?? [], [faculty]);
  const chair = people.find((p) => isChair(p.position));
  const groups = [
    ...RANKS.map((rank) => ({ ...rank, people: people.filter((p) => rankOf(p.position) === rank.key) })),
    { key: "other", heading: "Other teachers", people: people.filter((p) => rankOf(p.position) === "other") },
  ].filter((g) => g.people.length);

  // Research areas, like the index at the back of a book
  const areas = useMemo(() => {
    const counts = new Map();
    for (const p of people)
      for (const r of p.researchInterests ?? []) {
        const k = key(r);
        const entry = counts.get(k) ?? { name: r, count: 0 };
        entry.count++;
        counts.set(k, entry);
      }
    return [...counts.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  }, [people]);

  const working = interest
    ? people.filter((p) => (p.researchInterests ?? []).some((r) => key(r) === key(interest)))
    : [];

  // Choosing an area shows its teachers in the Teachers section
  const pickInterest = (name) => {
    setOpen(null);
    setInterest(name);
    goTo("teachers");
  };

  if (loaded && people.length === 0) {
    return (
      <div className="flex h-full flex-col px-6">
        <EmptyState
          icon={FaChalkboardTeacher}
          title="No faculty listed yet"
          message="The department's teachers will appear here once they're added."
        />
      </div>
    );
  }

  const contacts = [
    { Icon: MapPin, label: "Office", value: `${DEPARTMENT.address}, Bangladesh` },
    { Icon: Clock, label: "Open", value: DEPARTMENT.hours },
    { Icon: Phone, label: "Phone", value: DEPARTMENT.phone, href: `tel:${DEPARTMENT.phone.replace(/[^\d+]/g, "")}` },
    { Icon: Mail, label: "Email", value: DEPARTMENT.email, href: `mailto:${DEPARTMENT.email}` },
  ];

  return (
    <div className="text-foreground">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pb-24">
        {/* Hero: who the department is, with some of its people */}
        <header className="grid items-center gap-x-14 gap-y-12 pt-10 pb-12 md:pt-16 md:pb-20 lg:grid-cols-[minmax(0,1fr)_26rem]">
          <div>
            <p className="font-medium text-primary">{DEPARTMENT.university}</p>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold leading-[1.08] tracking-tight text-balance">
              {DEPARTMENT.name}
            </h1>
            <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-foreground/80">{DEPARTMENT.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" className="rounded-full" onClick={() => goTo("teachers")}>
                Meet the teachers
              </Button>
              <Button size="lg" variant="outline" className="rounded-full" asChild>
                <a href={DEPARTMENT.website} target="_blank" rel="noopener noreferrer">
                  Department website <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              </Button>
            </div>
          </div>
          <div className="pb-8">
            {loaded ? (
              <FaceWall people={people} onOpen={setOpen} />
            ) : (
              <div aria-hidden="true" className="grid grid-cols-3 gap-4">
                {Array.from({ length: 6 }, (_, i) => (
                  <Skeleton key={i} className={`aspect-[4/5] rounded-xl ${i % 3 === 1 ? "translate-y-8" : ""}`} />
                ))}
              </div>
            )}
          </div>
        </header>

        {/* Vision and mission */}
        <Section id="about" title="What the department stands for">
          <div className="grid gap-x-14 gap-y-12 lg:grid-cols-2">
            <div>
              <h3 className="text-lg font-semibold">Vision</h3>
              <p className="mt-2 leading-relaxed text-foreground/85">{DEPARTMENT.vision}</p>
              <dl className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2">
                {DEPARTMENT.goals.map((g) => (
                  <div key={g.title} className="border-l-2 border-primary/60 pl-4">
                    <dt className="font-semibold">{g.title}</dt>
                    <dd className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{g.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h3 className="text-lg font-semibold">Mission</h3>
              <p className="mt-2 leading-relaxed text-foreground/85">{DEPARTMENT.mission}</p>
              <ul className="mt-6 space-y-3">
                {DEPARTMENT.aims.map((aim) => (
                  <li key={aim} className="flex gap-3 leading-relaxed">
                    <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
                    {aim}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* The chairman's welcome */}
        <Section id="message" title="A word from the chairman">
          <figure className="glass grid gap-8 rounded-3xl p-6 sm:p-10 md:grid-cols-[13rem_minmax(0,1fr)] md:items-center">
            <button
              type="button"
              onClick={() => chair && setOpen(chair)}
              disabled={!chair}
              aria-label={chair ? `About ${chair.name}` : "The chairman"}
              className="mx-auto w-40 cursor-pointer overflow-hidden rounded-2xl bg-accent md:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <div className="aspect-[4/5]">
                {chair?.image ? (
                  <img src={chair.image} alt="" className="size-full object-cover object-top" />
                ) : (
                  <div className="grid size-full place-items-center text-4xl font-extrabold text-accent-foreground">
                    {initialsOf(chair?.name ?? "")}
                  </div>
                )}
              </div>
            </button>
            <div>
              <blockquote className="space-y-4 text-lg md:text-xl leading-relaxed text-foreground/90">
                {DEPARTMENT.chairmanMessage.map((para) => (
                  <p key={para.slice(0, 24)}>{para}</p>
                ))}
              </blockquote>
              <figcaption className="mt-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
                <span>
                  <span className="font-semibold">{chair ? `Professor ${chair.name}` : "The chairman"}</span>
                  <span className="block text-sm text-muted-foreground">Chairman, Department of ICT</span>
                </span>
                <a
                  href={DEPARTMENT.chairmanMessageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline underline-offset-2">
                  Read the full message <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              </figcaption>
            </div>
          </figure>
        </Section>

        {/* Teachers, by rank, or everyone working on one research area */}
        <Section
          id="teachers"
          title={interest ? `Working on ${interest}` : "Teachers"}
          intro={
            interest
              ? `${working.length} ${working.length === 1 ? "teacher works" : "teachers work"} on this.`
              : loaded
                ? `${people.length} teachers, from lecturers to professors. Choose anyone to see their research and how to reach them.`
                : "Loading the faculty…"
          }>
          {interest && (
            <Button variant="outline" className="-mt-2 mb-8 rounded-full" onClick={() => setInterest(null)}>
              Show everyone
            </Button>
          )}
          {!loaded ? (
            <div aria-hidden="true" className="grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
              {Array.from({ length: 5 }, (_, i) => (
                <div key={i}>
                  <Skeleton className="aspect-[4/5] w-full rounded-lg" />
                  <Skeleton className="mt-3 h-4 w-3/4" />
                </div>
              ))}
            </div>
          ) : interest ? (
            <div className="@container">
              <FacultyGrid people={working} onOpen={setOpen} />
            </div>
          ) : (
            <div className="@container space-y-14">
              {groups.map((group) => (
                <div key={group.key}>
                  <div className="mb-6 flex items-baseline gap-3">
                    <h3 className="text-xl font-semibold tracking-tight">{group.heading}</h3>
                    <span className="text-sm tabular-nums text-muted-foreground">{group.people.length}</span>
                  </div>
                  <FacultyGrid people={group.people} onOpen={setOpen} />
                </div>
              ))}
            </div>
          )}
        </Section>

        {/* Research areas */}
        {areas.length > 0 && (
          <Section
            id="research"
            title="Research"
            intro={`${areas.length} areas the teachers work on. Choose one to see who works on it.`}>
            <CompanyIndex companies={areas} onSelect={pickInterest} noun={["teacher", "teachers"]} />
          </Section>
        )}

        {/* Visiting and contacting the department */}
        <Section id="contact" title="Visit or get in touch">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {contacts.map(({ Icon: ContactIcon, label, value, href }) => (
              <li key={label} className="glass rounded-2xl p-5">
                {React.createElement(ContactIcon, { "aria-hidden": true, className: "size-5 text-primary" })}
                <p className="mt-3 text-sm text-muted-foreground">{label}</p>
                {href ? (
                  <a
                    href={href}
                    className="mt-0.5 block break-all font-medium hover:text-primary hover:underline underline-offset-2">
                    {value}
                  </a>
                ) : (
                  <p className="mt-0.5 font-medium">{value}</p>
                )}
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <FacultyDetails person={open} onClose={() => setOpen(null)} onPickInterest={pickInterest} />
    </div>
  );
}

export default Faculty;
