import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    receiverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    text: {
      type: String,
    },
    images: {
      type: [String],
    },
    documents:{
      type: String,
    },
    // Set when the sender changes the text, so both sides can show "Edited"
    editedAt: {
      type: Date,
    }
  },{timestamps:true})

const Message = mongoose.model("Message", messageSchema);
export default Message;
