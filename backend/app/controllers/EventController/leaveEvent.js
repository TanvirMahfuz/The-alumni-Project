import Event from "../../models/eventModel.js";
import mongoose from "mongoose";

// Take yourself off an event's "going" list. Users can only remove themselves.
export const leaveEvent = async (req, res) => {
  try {
    const { eventId } = req.body;
    if (!mongoose.Types.ObjectId.isValid(eventId)) {
      return res.status(400).json({ success: false, message: "Invalid event ID format" });
    }
    // Atomic update, like joining, so the date validator on past events doesn't interfere
    const result = await Event.updateOne({ _id: eventId }, { $pull: { onBoard: req.user._id } });
    if (result.matchedCount === 0) {
      return res.status(404).json({ success: false, message: "Event not found" });
    }
    return res.status(200).json({ success: true, message: "You've left the event" });
  } catch (error) {
    console.error("Leaving event failed:", error.message);
    return res.status(500).json({ success: false, message: "Leaving the event failed" });
  }
};
