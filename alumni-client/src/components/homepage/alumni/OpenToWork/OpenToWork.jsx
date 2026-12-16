import { Link, useNavigate } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import SideScroller from "../../../common/SideScroller/SideScroller.jsx";
import { PeopleList } from "../../event/GoingPeople/GoingPeople.jsx";
import { useUserStore } from "../../../../store/useUserStore";
import { useChatStore } from "../../../../store/useChatStore";
import { companyOf, initials, sessionLabel, titleOf } from "../utils/alumni";

// Graduates looking for work, as a sideways row of cards. "Show all" lists everyone.
function OpenToWork({ people, showAll, setShowAll }) {
  const me = useUserStore((s) => s.authUser);
  const setSelectedChatUser = useChatStore((s) => s.setSelectedChatUser);
  const navigate = useNavigate();

  const message = (person) => {
    setSelectedChatUser(person);
    navigate("/chat");
  };

  return (
    <>
      <SideScroller label="Open to work" className="gap-4 pb-1">
        {people.map((person) => {
          const title = titleOf(person);
          const company = companyOf(person);
          return (
            <li key={person._id} className="w-44 shrink-0 snap-start sm:w-52">
              <div className="group relative">
                <div className="aspect-[4/5] overflow-hidden rounded-xl bg-accent">
                  {person.image ? (
                    <img src={person.image} alt="" loading="lazy" className="size-full object-cover" />
                  ) : (
                    <div className="grid size-full place-items-center text-4xl font-extrabold text-accent-foreground">
                      {initials(person.name)}
                    </div>
                  )}
                </div>
                {me && me._id !== person._id && (
                  <button
                    type="button"
                    onClick={() => message(person)}
                    aria-label={`Message ${person.name}`}
                    title="Message"
                    className="glass-popover absolute right-2 bottom-2 z-10 grid size-9 cursor-pointer place-items-center rounded-full text-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <MessageCircle className="size-[18px]" />
                  </button>
                )}
                <Link
                  to={`/profile/${person._id}`}
                  className="mt-3 block font-semibold leading-snug outline-none after:absolute after:inset-0 after:rounded-xl after:content-[''] hover:underline underline-offset-4 focus-visible:after:ring-2 focus-visible:after:ring-ring">
                  {person.name}
                </Link>
              </div>
              {title && <p className="text-sm leading-snug text-foreground/80">{title}</p>}
              <p className="text-sm leading-snug text-muted-foreground">
                {[company && `at ${company}`, person.session && `Class of ${sessionLabel(person.session)}`]
                  .filter(Boolean)
                  .join(", ")}
              </p>
            </li>
          );
        })}
      </SideScroller>

      <Dialog open={showAll} onOpenChange={setShowAll}>
        <DialogContent className="flex max-h-[80dvh] flex-col gap-3 sm:max-w-md">
          <div>
            <DialogTitle>Open to work</DialogTitle>
            <DialogDescription className="mt-1">
              {people.length === 1 ? "1 graduate" : `${people.length} graduates`} looking for their next role
            </DialogDescription>
          </div>
          <PeopleList people={people} onNavigate={() => setShowAll(false)} />
        </DialogContent>
      </Dialog>
    </>
  );
}

export default OpenToWork;
