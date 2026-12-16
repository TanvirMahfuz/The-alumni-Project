import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, UserRound } from "lucide-react";
import { useChatStore } from "../../../../store/useChatStore";
import { useUserStore } from "../../../../store/useUserStore";
import { roleLine } from "../../../homepage/alumni/utils/alumni.js";

const ICON_BUTTON =
  "grid size-9 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function ChatHeader() {
  const { selectedChatUser, setSelectedChatUser } = useChatStore();
  const { onlineUsers } = useUserStore();
  const isOnline = onlineUsers.some((u) => u?._id === selectedChatUser?._id);
  const role = roleLine(selectedChatUser ?? {});

  return (
    <div className="flex shrink-0 items-center gap-3 border-b border-border/70 px-3 py-3 md:px-5">
      {/* Mobile only: back to the chat list */}
      <button
        type="button"
        onClick={() => setSelectedChatUser(null)}
        aria-label="Back to chats"
        className={`${ICON_BUTTON} md:hidden -ml-1`}>
        <ArrowLeft className="size-5" />
      </button>
      <span className="relative shrink-0">
        <img
          src={selectedChatUser?.image?.length > 0 ? selectedChatUser.image : "/avatar.png"}
          alt=""
          className="size-10 rounded-full object-cover"
        />
        {isOnline && <span className="absolute bottom-0 right-0 size-3 rounded-full bg-primary ring-2 ring-card" />}
      </span>
      <div className="min-w-0 flex-1">
        <h2 className="truncate font-semibold leading-tight text-foreground">
          {selectedChatUser?.name ?? "Selected user"}
        </h2>
        <p className="truncate text-xs text-muted-foreground">
          {isOnline ? <span className="text-primary">Online</span> : "Offline"}
          {role && <> · {role}</>}
        </p>
      </div>
      {selectedChatUser?._id && (
        <Link
          to={`/profile/${selectedChatUser._id}`}
          aria-label={`View ${selectedChatUser.name}'s profile`}
          title="View profile"
          className={ICON_BUTTON}>
          <UserRound className="size-[18px]" />
        </Link>
      )}
    </div>
  );
}

export default ChatHeader;
