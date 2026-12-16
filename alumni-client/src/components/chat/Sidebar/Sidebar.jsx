import React, { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";
import { FaUserFriends } from "react-icons/fa";
import Users from "../side-bar/Users/Users";
import SwitchUserType from "../../homepage/main-body/sidebar-left/users/SwitchUserType/SwitchUserType.jsx";
import { useUserStore } from "../../../store/useUserStore";
import { useChatStore } from "../../../store/useChatStore";
import EmptyState from "../../common/EmptyState/EmptyState.jsx";

// The conversation list: title, a name filter, All / Online, then people.
function Sidebar() {
  const [userType, setUserType] = useState("all");
  const [filter, setFilter] = useState("");
  const { authUser, onlineUsers, allUsers, getOnlineUsers, getAllUsers } = useUserStore();
  const setSelectedChatUser = useChatStore((s) => s.setSelectedChatUser);
  const inputRef = useRef(null);

  useEffect(() => {
    getOnlineUsers();
    getAllUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const notMe = (list) => (list ?? []).filter((u) => u?._id && u._id !== authUser?._id);
  const everyone = notMe(allUsers);
  const online = notMe(onlineUsers);
  const q = filter.trim().toLowerCase();
  const shown = (userType === "online" ? online : everyone).filter(
    (u) => !q || u.name?.toLowerCase().includes(q)
  );

  // The list filters as you type; the button (or Enter) opens the first match
  const openFirstMatch = (e) => {
    e.preventDefault();
    if (!q) return inputRef.current?.focus();
    if (shown[0]) setSelectedChatUser(shown[0]);
  };

  return (
    <div className="flex h-full flex-col text-foreground">
      <div className="shrink-0 px-5 pt-5">
        {/* Title on the left, the Online / All switch on the right */}
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-2xl font-bold tracking-tight">Bubbles</h1>
          <SwitchUserType
            userType={userType}
            setUserType={setUserType}
            counts={{ all: everyone.length, online: online.length }}
          />
        </div>
        <form role="search" onSubmit={openFirstMatch} className="relative mt-4">
          <input
            ref={inputRef}
            type="search"
            aria-label="Find someone"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Find someone"
            className="h-10 w-full rounded-full border border-border bg-background/60 pl-4 pr-11 text-sm placeholder:text-muted-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-search-cancel-button]:hidden"
          />
          <button
            type="submit"
            aria-label="Search"
            className="absolute right-1 top-1/2 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-muted-foreground transition-[color,background-color,scale] duration-200 hover:bg-primary/10 hover:text-primary motion-safe:hover:scale-105 motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <Search className="size-4" />
          </button>
        </form>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-3 py-3">
        {shown.length > 0 ? (
          <Users users={shown} onlineIds={new Set(online.map((u) => u._id))} />
        ) : q ? (
          <EmptyState compact icon={FaUserFriends} title="No one by that name" message="Check the spelling and try again." />
        ) : userType === "online" ? (
          <EmptyState compact icon={FaUserFriends} title="No one is online" message="Switch to All to message someone who's offline." />
        ) : (
          <EmptyState compact icon={FaUserFriends} title="No one to message yet" message="People who join will show up here." />
        )}
      </div>
    </div>
  );
}

export default Sidebar;
