import { useEffect, useMemo, useState } from "react";
import { BriefcaseBusiness, Loader2 } from "lucide-react";
import { useRecruitmentStore } from "../../../store/useRecruitmentStore.js";
import { useWide } from "../../../hooks/useWide";
import PageHeader from "../../common/PageHeader/PageHeader.jsx";
import ListToolbar, { FilterChips } from "../../common/ListToolbar/ListToolbar.jsx";
import JobRow from "./JobRow/JobRow.jsx";
import JobDetails from "./JobDetails/JobDetails.jsx";
import RecruitmentForm from "./recruitment-form/RecruitmentForm.jsx";
import Modal from "../../common/Modal/Modal.jsx";
import EmptyState from "../../common/EmptyState/EmptyState.jsx";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { JOB_TYPES, matchesSearch } from "./utils/jobs";

function Recruitment() {
  const { recruitments, loaded, getRecruitments, formOpen, setFormOpen, isLoading, selectedJobId, closeSelectedJob } =
    useRecruitmentStore();
  const wide = useWide();
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");

  useEffect(() => {
    getRecruitments();
    // Leaving the page closes the details, so it doesn't reopen on return
    return () => closeSelectedJob();
  }, [getRecruitments, closeSelectedJob]);

  // Only offer the job types that are actually posted
  const types = useMemo(() => JOB_TYPES.filter((t) => recruitments.some((j) => j.type === t)), [recruitments]);
  const shown = recruitments.filter((j) => (type === "All" || j.type === type) && matchesSearch(j, query));
  const urgent = recruitments.filter((j) => j.isUrgent).length;
  const summary = !loaded
    ? ""
    : recruitments.length === 0
      ? "No openings right now."
      : `${recruitments.length} open ${recruitments.length === 1 ? "role" : "roles"} shared by alumni${urgent ? `, ${urgent} of them urgent` : ""}. Apply directly or send your CV to the person who shared it.`;
  const selected = recruitments.find((j) => j._id === selectedJobId);

  return (
    <div className="relative h-full overflow-y-auto">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pb-32">
        <PageHeader title="Hiring" summary={summary} actionLabel="Share a job" onAction={() => setFormOpen(true)} />

        {recruitments.length > 0 && (
          <ListToolbar query={query} onQuery={setQuery} placeholder="Role, company or city" searchLabel="Search jobs">
            {types.length > 1 && (
              <FilterChips
                label="Job type"
                value={type}
                onChange={setType}
                options={["All", ...types].map((t) => ({
                  value: t,
                  label: t,
                  count: t === "All" ? recruitments.length : recruitments.filter((j) => j.type === t).length,
                }))}
              />
            )}
          </ListToolbar>
        )}

        <div className={`pt-4 ${selected && wide ? "grid grid-cols-[minmax(0,1fr)_24rem] gap-8" : ""}`}>
          <div>
            {!loaded ? (
              <p className="flex items-center gap-2 py-10 text-sm text-muted-foreground">
                <Loader2 aria-hidden="true" className="size-4 animate-spin" /> Loading jobs…
              </p>
            ) : recruitments.length === 0 ? (
              <EmptyState
                icon={BriefcaseBusiness}
                title="No openings yet"
                message="When alumni share jobs at their companies, they show up here. Know of one? Share it."
              />
            ) : shown.length === 0 ? (
              <div className="py-12 text-center">
                <p className="font-medium">Nothing matches that</p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setType("All");
                  }}
                  className="mt-2 cursor-pointer text-sm font-semibold text-primary hover:underline underline-offset-2">
                  Show all jobs
                </button>
              </div>
            ) : (
              <ul>
                {shown.map((job) => (
                  <li
                    key={job._id}
                    className="relative after:pointer-events-none after:absolute after:bottom-0 after:left-[4.75rem] sm:after:left-[5.25rem] after:right-3 after:h-px after:bg-border/80 last:after:hidden">
                    <JobRow job={job} />
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Details beside the list on wide screens */}
          {selected && wide && (
            <aside aria-label="Job details" className="glass sticky top-6 self-start rounded-2xl p-5">
              <JobDetails />
            </aside>
          )}
        </div>
      </div>

      {/* ...and in a dialog on narrower ones */}
      <Dialog open={Boolean(selected) && !wide} onOpenChange={(open) => !open && closeSelectedJob()}>
        <DialogContent className="max-h-[85dvh] overflow-y-auto">
          <DialogTitle className="sr-only">{selected ? `${selected.position} at ${selected.company}` : "Job details"}</DialogTitle>
          <JobDetails showClose={false} />
        </DialogContent>
      </Dialog>

      {formOpen && (
        <Modal isOpen={formOpen} onClose={() => setFormOpen(false)} title="Share a job">
          {isLoading ? (
            <div className="flex h-48 flex-col items-center justify-center gap-4">
              <Loader2 aria-hidden="true" className="size-10 animate-spin text-primary" />
              <p className="text-lg font-semibold">Sharing the job…</p>
            </div>
          ) : (
            <RecruitmentForm />
          )}
        </Modal>
      )}
    </div>
  );
}

export default Recruitment;
