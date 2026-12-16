import React from "react";
import { initialsOf, isChair } from "../department";

// One teacher in the yearbook grid: portrait, name, rank and a hint of their research.
// Opens their details.
function Portrait({ person, onOpen }) {
  const interests = (person.researchInterests ?? []).slice(0, 2);
  return (
    <li>
      <button
        type="button"
        onClick={() => onOpen(person)}
        className="group block w-full cursor-pointer rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background">
        <div className="aspect-[4/5] overflow-hidden rounded-lg bg-accent">
          {person.image ? (
            <img
              src={person.image}
              alt=""
              loading="lazy"
              className="size-full object-cover object-top transition-[scale] duration-500 motion-safe:group-hover:scale-[1.03]"
            />
          ) : (
            <div className="grid size-full place-items-center text-4xl font-extrabold text-accent-foreground">
              {initialsOf(person.name)}
            </div>
          )}
        </div>
        <p className="mt-3 font-semibold leading-snug text-foreground group-hover:underline underline-offset-4">
          {person.name}
        </p>
        {isChair(person.position) && (
          <p className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-medium text-signal-foreground">
            <span aria-hidden="true" className="size-2 rounded-full bg-signal" />
            Chairman
          </p>
        )}
        {interests.length > 0 && (
          <p className="mt-0.5 text-sm leading-snug text-muted-foreground">{interests.join(", ")}</p>
        )}
      </button>
    </li>
  );
}

function FacultyGrid({ people, onOpen }) {
  return (
    <ul className="grid grid-cols-2 gap-x-5 gap-y-9 @xl:grid-cols-3 @3xl:grid-cols-4 @5xl:grid-cols-5">
      {people.map((person) => (
        <Portrait key={person._id} person={person} onOpen={onOpen} />
      ))}
    </ul>
  );
}

export default FacultyGrid;
