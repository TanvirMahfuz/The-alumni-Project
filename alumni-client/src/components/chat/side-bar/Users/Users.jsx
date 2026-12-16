import React from "react";
import { useChatStore } from "../../../../store/useChatStore.js";
import { roleLine } from "../../../homepage/alumni/utils/alumni.js";

// One row per person: photo (green dot when online), name, what they do.
function Users({ users, onlineIds = new Set() }) {
  const { selectedChatUser, setSelectedChatUser } = useChatStore();

  return (
    <ul>
      {users.map((user) => {
        const selected = selectedChatUser?._id === user._id;
        const role = roleLine(user);
        return (
          // A hairline between people, starting after the photo like iOS lists
          <li
            key={user._id}
            className="relative pb-px after:pointer-events-none after:absolute after:bottom-0 after:left-[3.875rem] after:right-2.5 after:h-px after:bg-border/80 last:after:hidden">
            <button
              type="button"
              onClick={() => setSelectedChatUser(user)}
              aria-current={selected ? "true" : undefined}
              className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                selected ? "bg-primary/20" : "hover:bg-primary/10"
              }`}>
              <span className="relative shrink-0">
                <img
                  src={user?.image?.length > 0 ? user.image : "/avatar.png"}
                  alt=""
                  className="size-10 rounded-full object-cover"
                />
                {onlineIds.has(user._id) && (
                  <span aria-label="Online" className="absolute bottom-0 right-0 size-3 rounded-full bg-primary ring-2 ring-card" />
                )}
              </span>
              <span className="min-w-0">
                <span className={`block truncate font-medium ${selected ? "text-primary" : ""}`}>{user.name}</span>
                {role && <span className="block truncate text-xs text-muted-foreground">{role}</span>}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export default Users;
