import React from "react";

import Sidebar from "../../components/chat/Sidebar/Sidebar";
import Chatbox from "../../components/chat/Chatbox/Chatbox";
import ChatBoxSkeleton from "../../skeleton/ChatBoxSkeleton";

import { useChatStore } from "../../store/useChatStore";

// Mobile (< md): the chat list OR the open conversation fills the screen.
// Desktop: two glass panels side by side, same height, same gaps all round.
const PANEL = "min-h-0 h-full md:glass md:rounded-2xl overflow-hidden";

function Chatpage() {
  const { selectedChatUser } = useChatStore();
  return (
    <div className="h-full w-full md:p-4 grid grid-cols-1 md:grid-cols-12 md:gap-4">
      <div className={`md:col-span-5 lg:col-span-4 xl:col-span-3 ${PANEL} ${selectedChatUser ? "hidden md:block" : "block"}`}>
        <Sidebar />
      </div>

      <div className={`md:col-span-7 lg:col-span-8 xl:col-span-9 ${PANEL} ${selectedChatUser ? "block" : "hidden md:block"}`}>
        {selectedChatUser ? <Chatbox /> : <ChatBoxSkeleton />}
      </div>
    </div>
  );
}

export default Chatpage;
