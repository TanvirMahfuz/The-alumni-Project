import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { MessageCircle, UserRound } from "lucide-react";
import { FaUserFriends } from "react-icons/fa";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import EmptyState from "../../../../common/EmptyState/EmptyState.jsx";
import { useChatStore } from "../../../../../store/useChatStore.js";
import { useUserStore } from "../../../../../store/useUserStore.js";
import { roleLine } from "../../../alumni/utils/alumni.js";

const ICON_BUTTON =
  "grid size-9 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function RowAction({ label, children }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side="top">{label}</TooltipContent>
    </Tooltip>
  );
}

// People list in the home page's right column: who they are at a glance,
// plus one-click "Message" and "View profile". Online people come first.
function Users({ users, emptyTitle = "No users yet", emptyMessage = "People who join will show up here." }) {
  const navigate = useNavigate();
  const { authUser, onlineUsers } = useUserStore();
  const { setSelectedChatUser } = useChatStore();

  // Leave yourself out: you can't message yourself
  const people = (users ?? []).filter((u) => u?._id && u._id !== authUser?._id);

  if (!people.length) {
    return <EmptyState compact icon={FaUserFriends} title={emptyTitle} message={emptyMessage} />;
  }

  const onlineIds = new Set((onlineUsers ?? []).map((u) => u?._id));
  const sorted = [...people].sort(
    (a, b) => onlineIds.has(b._id) - onlineIds.has(a._id)
  );

  const openChat = (user) => {
    setSelectedChatUser(user);
    navigate("/chat");
  };

  return (
    <ul className="m-2 mt-3 h-[30rem] overflow-y-auto">
      {sorted.map((user) => {
        const online = onlineIds.has(user._id);
        const role = roleLine(user);
        return (
          // A hairline between people, starting after the photo (as in Bubbles)
          <li
            key={user._id}
            className="relative flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-primary/10 after:pointer-events-none after:absolute after:bottom-0 after:left-[3.75rem] after:right-2 after:h-px after:bg-border/80 last:after:hidden">
            <Link to={`/profile/${user._id}`} className="flex min-w-0 flex-1 items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <span className="relative shrink-0">
                <img
                  src={user.image || "/avatar.png"}
                  alt=""
                  className="size-10 rounded-full object-cover"
                />
                {online && (
                  <span
                    className="absolute bottom-0 right-0 size-3 rounded-full bg-primary ring-2 ring-card"
                    aria-label="Online"
                  />
                )}
              </span>
              <span className="min-w-0">
                <span className="block truncate font-medium text-foreground">{user.name ?? "Unnamed"}</span>
                {role && <span className="block truncate text-xs text-muted-foreground">{role}</span>}
              </span>
            </Link>

            {authUser && (
              <RowAction label={`Message ${user.name ?? ""}`}>
                <button
                  type="button"
                  onClick={() => openChat(user)}
                  aria-label={`Message ${user.name ?? "user"}`}
                  className={ICON_BUTTON}>
                  <MessageCircle className="size-[18px]" />
                </button>
              </RowAction>
            )}
            <RowAction label="View profile">
              <Link
                to={`/profile/${user._id}`}
                aria-label={`View ${user.name ?? "user"}'s profile`}
                className={`${ICON_BUTTON} -ms-2`}>
                <UserRound className="size-[18px]" />
              </Link>
            </RowAction>
          </li>
        );
      })}
    </ul>
  );
}

export default Users;
