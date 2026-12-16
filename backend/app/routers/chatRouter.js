import { Router } from "express";
import {
  sendMessage,
  getMessagesByChat,
  editMessage,
  deleteMessage,
} from "../controllers/messageController.js";
import {isLoggedIn} from "../middlewares/auth.middleware.js";
const chatRouter = Router();

chatRouter.post("/send-message", isLoggedIn, sendMessage);
chatRouter.get("/get-messages/:id", isLoggedIn, getMessagesByChat);
chatRouter.patch("/messages/:id", isLoggedIn, editMessage);
chatRouter.delete("/messages/:id", isLoggedIn, deleteMessage);

export default chatRouter;
