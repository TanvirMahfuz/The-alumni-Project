import { Router } from "express";
import {
  createEvent,
  updateEvent,
  readOneEvent,
  readAllEvents,
  onBoard,
  onBoardUsers,
  leaveEvent,
} from "../controllers/eventController.js";
import { isLoggedIn } from "../middlewares/auth.middleware.js";
const eventRouter = Router();

eventRouter.get("/allEvent", isLoggedIn, readAllEvents);
eventRouter.get("/getOne/:id", isLoggedIn, readOneEvent);
eventRouter.get("/onBoardUsers/:eventId", isLoggedIn, onBoardUsers);


eventRouter.post("/create",isLoggedIn, createEvent);
eventRouter.post("/update/:id", isLoggedIn, updateEvent);
eventRouter.post("/onBoard", isLoggedIn, onBoard);
eventRouter.post("/leave", isLoggedIn, leaveEvent);



export default eventRouter;
