import { UserRound } from "lucide-react";
import Timeline from "../Timeline/Timeline.jsx";
import { span } from "../Timeline/dates.js";
import ProfileEmpty from "../ProfileEmpty/ProfileEmpty.jsx";

const clean = (s) => (typeof s === "string" ? s.trim() : "");

function TimelineSection({ user, isOwn, onEdit }) {
  const education = (user?.education ?? [])
    .filter((e) => clean(e.degree) || clean(e.institute))
    .map((e) => ({
      when: span(e.startDate, e.endDate),
      title: clean(e.degree) || clean(e.institute),
      subtitle: clean(e.degree) ? clean(e.institute) : "",
    }));
  const experience = (user?.jobExperience ?? [])
    .filter((e) => clean(e.title) || clean(e.company))
    .map((e) => ({
      when: span(e.startDate, e.endDate),
      title: clean(e.title) || clean(e.company),
      subtitle: clean(e.title) ? clean(e.company) : "",
      description: clean(e.description),
    }));
  const projects = (user?.haveWorkedIn ?? [])
    .filter((p) => clean(p.title))
    .map((p) => ({
      when: "Project",
      title: clean(p.title),
      subtitle: clean(p.techStack),
      description: clean(p.description),
    }));
  const participation = (user?.participatedIn ?? [])
    .filter((p) => clean(p.title))
    .map((p) => ({
      when: span(p.startDate, p.endDate, ""),
      title: clean(p.title),
      subtitle: clean(p.institute),
    }));

  if (!education.length && !experience.length && !projects.length && !participation.length) {
    const first = user?.name?.split(" ")[0];
    return isOwn ? (
      <ProfileEmpty
        icon={UserRound}
        title="Your profile is empty"
        message="Add where you studied and worked, so classmates and recruiters can find you."
        actionLabel="Add details"
        onAction={onEdit}
      />
    ) : (
      <ProfileEmpty
        icon={UserRound}
        title="Nothing here yet"
        message={`${first || "They"} hasn't added their education or work yet.`}
      />
    );
  }

  return (
    <div className="space-y-10">
      <Timeline title="Experience" items={experience} />
      <Timeline title="Education" items={education} />
      <Timeline title="Projects" items={projects} />
      <Timeline title="Participation" items={participation} />
    </div>
  );
}

export default TimelineSection;
