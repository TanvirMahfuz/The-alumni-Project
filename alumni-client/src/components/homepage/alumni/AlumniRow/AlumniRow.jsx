import { Link } from "react-router-dom";
import { FaFacebook, FaGithub, FaGlobe, FaLinkedin } from "react-icons/fa";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { initials, roleLine, sessionLabel } from "../utils/alumni";



const SOCIALS = [
  { key: "github", Icon: FaGithub, label: "GitHub" },
  { key: "linkedin", Icon: FaLinkedin, label: "LinkedIn" },
  { key: "facebook", Icon: FaFacebook, label: "Facebook" },
  { key: "portfolio", Icon: FaGlobe, label: "Website" },
];

// One person in the register. The name link stretches over the whole row (::after),
// so the row is one click target while the social links stay separately clickable.
function AlumniRow({ user }) {
  const role = roleLine(user);
  const skills = (user.skills ?? []).map((s) => s.title).filter(Boolean).slice(0, 4);
  const socials = SOCIALS.filter(({ key }) => user.contacts?.[key]);

  return (
    <li className="relative grid grid-cols-[auto_1fr] sm:grid-cols-[auto_1fr_auto] items-start gap-x-4 gap-y-1 rounded-lg px-3 py-3.5 -mx-3 transition-colors hover:bg-muted/70 has-[[data-row-link]:focus-visible]:bg-muted/70 has-[[data-row-link]:focus-visible]:ring-2 has-[[data-row-link]:focus-visible]:ring-ring">
      <Avatar className="size-11 row-span-2 sm:row-span-1">
        <AvatarImage src={user.image || undefined} alt="" className="object-cover" />
        <AvatarFallback className="bg-accent text-accent-foreground font-semibold">
          {initials(user.name)}
        </AvatarFallback>
      </Avatar>

      <div className="min-w-0">
        <Link
          to={`/profile/${user._id}`}
          data-row-link
          className="text-base font-semibold leading-snug text-foreground outline-none after:absolute after:inset-0 after:content-['']">
          {user.name}
        </Link>
        {role && <p className="text-[15px] leading-snug text-muted-foreground truncate">{role}</p>}
        {skills.length > 0 && (
          <p className="mt-1 text-sm text-muted-foreground/90">{skills.join(", ")}</p>
        )}
      </div>

      <div className="col-start-2 sm:col-start-auto flex items-center gap-3 sm:justify-end sm:self-center">
        {user.session && (
          <span className="text-sm tabular-nums text-muted-foreground whitespace-nowrap">
            Class of {sessionLabel(user.session)}
          </span>
        )}
        {user.availableForWork && (
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-signal-foreground whitespace-nowrap">
            <span aria-hidden="true" className="size-2 rounded-full bg-signal" />
            Open to work
          </span>
        )}
        {socials.length > 0 && (
          <span className="relative z-10 -ml-2 flex items-center">
            {socials.map(({ key, Icon: SocialIcon, label }) => {
              const Icon = SocialIcon;
              return (
              <a
                key={key}
                href={user.contacts[key]}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${user.name} on ${label}`}
                className="grid size-8 place-items-center rounded-md text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <Icon className="size-[17px]" />
              </a>
              );
            })}
          </span>
        )}
      </div>
    </li>
  );
}

export default AlumniRow;
