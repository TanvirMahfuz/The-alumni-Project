import { Link } from "react-router-dom";
import { companyOf, initials, titleOf } from "../utils/alumni";

// One graduate in the yearbook grid: portrait, name, where they work
function Portrait({ user }) {
  const company = companyOf(user);
  const title = titleOf(user);

  return (
    <li>
      <Link
        to={`/profile/${user._id}`}
        className="group block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background">
        <div className="aspect-[4/5] overflow-hidden rounded-lg bg-accent">
          {user.image ? (
            <img
              src={user.image}
              alt=""
              loading="lazy"
              className="size-full object-cover"
            />
          ) : (
            <div className="grid size-full place-items-center text-4xl font-extrabold text-accent-foreground">
              {initials(user.name)}
            </div>
          )}
        </div>
        <p className="mt-3 font-semibold leading-snug text-foreground group-hover:underline underline-offset-4">
          {user.name}
        </p>
        {company && <p className="text-[15px] leading-snug text-foreground/80">{company}</p>}
        {title && <p className="text-sm leading-snug text-muted-foreground">{title}</p>}
        {user.availableForWork && (
          <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-signal-foreground">
            <span aria-hidden="true" className="size-2 rounded-full bg-signal" />
            Open to work
          </p>
        )}
      </Link>
    </li>
  );
}

function ClassGrid({ users, className = "grid grid-cols-2 gap-x-5 gap-y-9 @xl:grid-cols-3 @3xl:grid-cols-4 @5xl:grid-cols-5" }) {
  return (
    <ul className={className}>
      {users.map((user) => (
        <Portrait key={user._id} user={user} />
      ))}
    </ul>
  );
}

export default ClassGrid;
