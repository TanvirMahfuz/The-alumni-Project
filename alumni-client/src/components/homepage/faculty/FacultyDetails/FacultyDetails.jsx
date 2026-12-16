import React from "react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { initialsOf } from "../department";

// Everything about one teacher: portrait, research, contacts and their bio
function FacultyDetails({ person, onClose, onPickInterest }) {
  return (
    <Dialog open={Boolean(person)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[88dvh] overflow-y-auto sm:max-w-2xl">
        {person && (
          <div className="grid gap-6 sm:grid-cols-[11rem_minmax(0,1fr)]">
            <div className="mx-auto w-36 sm:mx-0 sm:w-full">
              <div className="aspect-[4/5] overflow-hidden rounded-lg bg-accent">
                {person.image ? (
                  <img src={person.image} alt="" className="size-full object-cover object-top" />
                ) : (
                  <div className="grid size-full place-items-center text-4xl font-extrabold text-accent-foreground">
                    {initialsOf(person.name)}
                  </div>
                )}
              </div>
            </div>

            <div className="min-w-0">
              <DialogTitle className="text-2xl font-bold leading-tight tracking-tight">{person.name}</DialogTitle>
              <DialogDescription className="mt-1 text-[15px] text-foreground/80">{person.position}</DialogDescription>

              <ul className="mt-4 space-y-2 text-sm">
                {person.email && (
                  <li>
                    <a href={`mailto:${person.email}`} className="inline-flex items-center gap-2.5 break-all hover:text-primary hover:underline underline-offset-2">
                      <Mail aria-hidden="true" className="size-4 shrink-0 text-primary" />
                      {person.email}
                    </a>
                  </li>
                )}
                {person.phone?.map((number) => (
                  <li key={number}>
                    <a href={`tel:${number.replace(/[^\d+]/g, "")}`} className="inline-flex items-center gap-2.5 tabular-nums hover:text-primary hover:underline underline-offset-2">
                      <Phone aria-hidden="true" className="size-4 shrink-0 text-primary" />
                      {number}
                    </a>
                  </li>
                ))}
              </ul>

              {person.researchInterests?.length > 0 && (
                <section className="mt-5">
                  <h3 className="mb-2 text-sm font-semibold">Research</h3>
                  <ul className="flex flex-wrap gap-1.5">
                    {person.researchInterests.map((interest) => (
                      <li key={interest}>
                        <button
                          type="button"
                          onClick={() => onPickInterest(interest)}
                          title={`Everyone working on ${interest}`}
                          className="cursor-pointer rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                          {interest}
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            {person.bio && (
              <section className="sm:col-span-2">
                <h3 className="mb-1.5 text-sm font-semibold">About</h3>
                <p className="max-w-[68ch] text-sm leading-relaxed text-foreground/85">{person.bio}</p>
              </section>
            )}

            {person.profileUrl && (
              <a
                href={person.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-1 text-sm font-semibold text-primary hover:underline underline-offset-2 sm:col-span-2">
                Full profile on the department website <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default FacultyDetails;
