import React from "react";
import { MessageCircle } from "lucide-react";

// Shown on desktop until a conversation is picked
function ChatBoxSkeleton() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
      <span className="grid size-16 place-items-center rounded-full bg-primary/10 text-primary">
        <MessageCircle className="size-7" aria-hidden="true" />
      </span>
      <h2 className="mt-5 text-xl font-bold tracking-tight text-foreground">Bubbles</h2>
      <p className="mt-1.5 max-w-xs text-sm text-muted-foreground">
        Pick someone from the list to start a conversation.
      </p>
    </div>
  );
}

export default ChatBoxSkeleton;
