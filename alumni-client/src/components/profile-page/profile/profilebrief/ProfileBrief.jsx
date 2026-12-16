import { useNavigate } from "react-router-dom";
import { MessageCircle, Pencil } from "lucide-react";
import { useUserStore } from "../../../../store/useUserStore.js";
import { useChatStore } from "../../../../store/useChatStore";
import Contacts from "./Contacts/Contacts";
import AvatarSection from "./AvatarSection/AvatarSection.jsx";

const clean = (s) => (typeof s === "string" ? s.trim() : "");
const sinceOf = (date) => {
  if (!date) return "";
  const d = new Date(date);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("en-US", { month: "long", year: "numeric" });
};

function Chips({ title, items, emptyAction }) {
  if (!items.length && !emptyAction) return null;
  return (
    <section aria-label={title} className="border-t border-border/70 pt-5">
      <h3 className="text-sm font-semibold">{title}</h3>
      {items.length ? (
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {items.map((item, i) => (
            <li key={i} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              {item}
            </li>
          ))}
        </ul>
      ) : (
        emptyAction
      )}
    </section>
  );
}

// The card on the left: who this is, what they do now, how to reach them
const ProfileBrief = ({ user, isOwn, onEdit }) => {
  const authUser = useUserStore((s) => s.authUser);
  const setSelectedChatUser = useChatStore((s) => s.setSelectedChatUser);
  const navigate = useNavigate();

  const job = (user?.currentPost ?? []).find((j) => clean(j.title) || clean(j.company));
  const role = job ? [clean(job.title), clean(job.company)].filter(Boolean).join(" at ") : "";
  const since = job ? sinceOf(job.startDate) : "";
  const session = clean(user?.session);
  const skills = (user?.skills ?? []).map((s) => clean(s?.title)).filter(Boolean);
  const interests = (user?.futureInterests ?? []).map(clean).filter(Boolean);

  const addLink = (label) => (
    <button
      type="button"
      onClick={onEdit}
      className="mt-2 cursor-pointer text-sm font-medium text-primary hover:underline underline-offset-2">
      {label}
    </button>
  );

  return (
    <div className="glass relative rounded-3xl p-6 sm:p-7">
      {/* The card's one action, kept small in the corner */}
      {isOwn ? (
        <button
          type="button"
          onClick={onEdit}
          className="absolute right-4 top-4 inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <Pencil aria-hidden="true" className="size-3.5" />
          Edit
        </button>
      ) : (
        authUser && (
          <button
            type="button"
            onClick={() => {
              setSelectedChatUser(user);
              navigate("/chat");
            }}
            className="absolute right-4 top-4 inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full bg-primary px-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
            <MessageCircle aria-hidden="true" className="size-3.5" />
            Message
          </button>
        )
      )}
      <div className={`flex items-center gap-5 ${isOwn ? "pr-16" : authUser ? "pr-24" : ""}`}>
        <div className="shrink-0">
          {isOwn ? (
            <AvatarSection />
          ) : (
            <img
              src={user?.image || "/avatar.png"}
              alt=""
              onError={(e) => (e.currentTarget.src = "/avatar.png")}
              className="size-28 rounded-full object-cover shadow-md ring-4 ring-background"
            />
          )}
        </div>
        <div className="min-w-0">
          <h1 className="text-2xl font-bold leading-tight tracking-tight">{user?.name}</h1>
          {session && <p className="mt-1 text-sm text-muted-foreground">Class of {session.replace("-", "–")}</p>}
        </div>
      </div>

      {role && (
        <p className="mt-5 font-medium">
          {role}
          {since && <span className="mt-0.5 block text-sm font-normal text-muted-foreground">Since {since}</span>}
        </p>
      )}

      {clean(user?.bio) ? (
        <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{user.bio}</p>
      ) : (
        isOwn && addLink("Add a short bio")
      )}

      <div className="mt-5 empty:hidden">
        <Contacts contacts={user?.contacts} />
      </div>

      <div className="mt-6 space-y-5">
        <Chips title="Skills" items={skills} emptyAction={isOwn && addLink("Add your skills")} />
        <Chips title="Interests" items={interests} emptyAction={isOwn && addLink("Add what you're interested in")} />
      </div>
    </div>
  );
};

export default ProfileBrief;
