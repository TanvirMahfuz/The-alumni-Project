import mongoose from "mongoose";
import Message from "../../models/MessageModel.js";
import { getReceiverSocketId, io } from "../../sockets/socket.js";

const MAX_TEXT = 5000;

// Tell the other person (and the sender's other open tabs) about the change
const notify = (message, event, payload) => {
  for (const userId of [message.receiverId, message.senderId]) {
    const room = getReceiverSocketId(userId);
    if (room && io) io.to(room).emit(event, payload);
  }
};

// Only the sender may edit, and only the text of a text message
export const editMessage = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid message" });
    }
    const text = typeof req.body?.text === "string" ? req.body.text.trim() : "";
    if (!text) return res.status(400).json({ error: "Message cannot be empty" });
    if (text.length > MAX_TEXT) {
      return res.status(400).json({ error: `Message can be at most ${MAX_TEXT} characters` });
    }

    const message = await Message.findById(id);
    if (!message) return res.status(404).json({ error: "Message not found" });
    if (String(message.senderId) !== String(req.user._id)) {
      return res.status(403).json({ error: "You can only edit your own messages" });
    }
    if (!message.text) {
      return res.status(400).json({ error: "Only text messages can be edited" });
    }

    if (message.text !== text) {
      message.text = text;
      message.editedAt = new Date();
      await message.save();
      notify(message, "messageUpdated", message);
    }
    return res.status(200).json(message);
  } catch (error) {
    console.error("Error editing message:", error);
    return res.status(500).json({ error: "Error editing message" });
  }
};

// Only the sender may delete; it is removed for both people
export const deleteMessage = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid message" });
    }
    const message = await Message.findById(id);
    if (!message) return res.status(404).json({ error: "Message not found" });
    if (String(message.senderId) !== String(req.user._id)) {
      return res.status(403).json({ error: "You can only delete your own messages" });
    }
    await message.deleteOne();
    notify(message, "messageDeleted", {
      _id: String(message._id),
      senderId: String(message.senderId),
      receiverId: String(message.receiverId),
    });
    return res.status(200).json({ _id: String(message._id) });
  } catch (error) {
    console.error("Error deleting message:", error);
    return res.status(500).json({ error: "Error deleting message" });
  }
};
