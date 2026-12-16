import React, { useState } from "react";
import { useUserStore } from "../../../../../store/useUserStore";
import { useChatStore } from "../../../../../store/useChatStore";
import TextAvatar from "../text/TextAvatar/TextAvatar.jsx";
import TextContent from "../text/TextContent/TextContent";
import TextDropdown from "../text/TextDropDown/TextDropDown.jsx";

function Text({ message }) {
  const { authUser } = useUserStore();
  const { selectedChatUser } = useChatStore();
  const isSender = message.senderId === authUser?._id;
  const textOwner = isSender ? authUser : selectedChatUser;
  const [editing, setEditing] = useState(false);


  return (
    <div
      className={`group flex ${
        isSender ? "flex-row-reverse" : ""
      } items-end gap-2.5`}>
      <TextAvatar
        image={textOwner?.image?.length > 0 ? textOwner?.image : null}
        isSender={isSender}
      />
      <TextContent
        isSender={isSender}
        name={textOwner?.name}
        text={message?.text}
        createdAt={message?.createdAt}
        messageId={message?._id}
        editedAt={message?.editedAt}
        editing={editing}
        onDoneEditing={() => setEditing(false)}
      />
      {!editing && (
        <TextDropdown
          messageId={message?._id}
          text={message?.text}
          isSender={isSender}
          onEdit={() => setEditing(true)}
        />
      )}
    </div>
  );
}

export default Text;
