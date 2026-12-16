import React from "react";

// Like iMessage, your own photo is left out on phones to give the bubbles room
function TextAvatar({ image, isSender = false }) {
  return (
    <div className={`mb-5 shrink-0 ${isSender ? "hidden md:flex" : "flex"}`}>
      <img className="size-8 rounded-full object-cover" src={image || "/avatar.png"} alt="Sender" />
    </div>
  );
}

export default TextAvatar;
