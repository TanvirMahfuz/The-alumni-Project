import React from "react";
import ChatHeader from "../chat-box/ChatHeader/ChatHeader";
import ChatFooter from "../chat-box/ChatFooter/ChatFooter";
import ChatBody from "../chat-box/ChatBody/ChatBody";

function Chatbox() {
  return (
    <div className="flex h-full flex-col bg-background md:bg-transparent">
      <ChatHeader />
      <ChatBody />
      <ChatFooter />
    </div>
  );
}

export default Chatbox;
