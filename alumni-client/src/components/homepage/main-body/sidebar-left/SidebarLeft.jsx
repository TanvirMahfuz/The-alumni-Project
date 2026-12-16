import React, { useState, useEffect } from "react";
import { Bell } from "lucide-react";
import Users from "./users/Users.jsx";
import SwitchUserType from "./users/SwitchUserType/SwitchUserType.jsx";
import { useUserStore } from "../../../../store/useUserStore.js";

const VIEWS = [
  { id: "people", label: "People" },
  { id: "notifications", label: "Notifications" },
];

// The panel beside the feed: people on the site, or your notifications
function SidebarLeft() {
  const [view, setView] = useState("people");
  const [userType, setUserType] = useState("all");
  const { authUser, onlineUsers, allUsers, getOnlineUsers, getAllUsers } = useUserStore();
  const counts = {
    all: (allUsers ?? []).filter((u) => u?._id && u._id !== authUser?._id).length,
    online: (onlineUsers ?? []).length,
  };

  useEffect(() => {
    getOnlineUsers();
    getAllUsers();
  }, [getOnlineUsers, getAllUsers]);

  return (
    <div className="glass rounded-2xl m-4 pb-2">
      <div className="pt-5 px-2">
        {/* Two titles that switch the panel; the one not shown is faded */}
        <div role="tablist" aria-label="Panel" className="flex items-baseline gap-4 px-3">
          {VIEWS.map((v) => {
            const active = v.id === view;
            return (
              <button
                key={v.id}
                type="button"
                role="tab"
                id={`panel-tab-${v.id}`}
                aria-selected={active}
                aria-controls={`panel-${v.id}`}
                onClick={() => setView(v.id)}
                className={`cursor-pointer rounded-md font-bold tracking-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  active ? "text-2xl text-foreground" : "text-lg text-foreground/35 hover:text-foreground/65"
                }`}>
                {v.label}
              </button>
            );
          })}
        </div>

        {view === "people" ? (
          <div role="tabpanel" id="panel-people" aria-labelledby="panel-tab-people">
            <div className="mt-3 flex justify-end px-3">
              <SwitchUserType userType={userType} setUserType={setUserType} counts={counts} />
            </div>
            {userType === "all" ? (
              <Users users={allUsers} />
            ) : (
              <Users
                users={onlineUsers}
                emptyTitle="No one is online"
                emptyMessage="People who are online right now will show up here."
              />
            )}
          </div>
        ) : (
          <div
            role="tabpanel"
            id="panel-notifications"
            aria-labelledby="panel-tab-notifications"
            className="flex h-[32rem] flex-col items-center justify-center gap-3 px-6 text-center">
            <span className="grid size-12 place-items-center rounded-full bg-primary/10 text-primary">
              <Bell aria-hidden="true" className="size-6" />
            </span>
            <p className="font-semibold">Nothing new</p>
            <p className="text-sm text-muted-foreground">
              {authUser ? "Your notifications will show up here." : "Log in to see your notifications."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default SidebarLeft;
