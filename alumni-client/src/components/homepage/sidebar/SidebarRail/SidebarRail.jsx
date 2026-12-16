import { Link } from "react-router-dom";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useUserStore } from "../../../../store/useUserStore.js";

const ROUND_BUTTON =
  "grid size-12 cursor-pointer place-items-center rounded-full border transition-[background-color,color,border-color,box-shadow] duration-300 ease-out motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

function RailTooltip({ label, children }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side="right" sideOffset={10}>
        {label}
      </TooltipContent>
    </Tooltip>
  );
}

// Floating round icon buttons, stacked vertically: the desktop twin of the
// mobile FloatingNav, shown when the sidebar is collapsed. The viewer's own
// photo sits on top and opens their profile (or the login page for guests).
function SidebarRail({ menuItems, selectedTag, setSelectedTag }) {
  const { authUser } = useUserStore();
  const profileLabel = authUser ? "View profile" : "Log in";

  return (
    <nav aria-label="Sections" className="flex flex-col items-center gap-3">
      <RailTooltip label={profileLabel}>
        <Link
          to={authUser ? `/profile/${authUser._id}` : "/login"}
          aria-label={profileLabel}
          className={`${ROUND_BUTTON} mb-3 overflow-hidden glass hover:border-primary`}>
          <img
            src={authUser?.image || "/avatar.png"}
            alt=""
            className="size-full object-cover"
          />
        </Link>
      </RailTooltip>

      {menuItems.map((item) => {
        const selected = selectedTag === item.id;
        return (
          <RailTooltip key={item.id} label={item.label}>
            <button
              type="button"
              aria-label={item.label}
              aria-current={selected ? "page" : undefined}
              onClick={() => setSelectedTag(item.id)}
              className={`${ROUND_BUTTON} [&_svg]:size-6 ${
                selected
                  ? "bg-primary text-primary-foreground border-primary shadow-lg"
                  : "glass text-muted-foreground hover:bg-primary/10 hover:text-primary/70"
              }`}>
              {item.Icon}
            </button>
          </RailTooltip>
        );
      })}
    </nav>
  );
}

export default SidebarRail;
