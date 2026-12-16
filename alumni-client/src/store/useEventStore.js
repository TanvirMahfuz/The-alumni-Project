import { create } from "zustand";
import { API_BASE_URL, readError } from "../config/api";
import { toast } from "sonner";
import { useUserStore } from "./useUserStore";


export const useEventStore = create((set, get) => ({
  events: [],
  selectedEvent: null,
  eventOrganizer: null,
  openForm: false,
  isLoading: false,
  onBoardingId: null, // event currently being joined (per-card spinner)
  submissionError: null, // general error state for form submission
  fetchError: null, // error state for fetch operations

  toggleSelectedEvent: (eventId) => {
    if (get().selectedEvent && get().selectedEvent._id === eventId) {
      set({ selectedEvent: null });
    } else {
      get().setSelectedEvent(eventId);
    }
  },

  // Opens the details panel straight away; `attendees` (full profiles) is null while loading.
  // `onBoard` stays the list of ids that the event list uses for counts.
  setSelectedEvent: async (eventId) => {
    set({ fetchError: null });
    const event = get().events.find((e) => e._id === eventId);
    if (!event) {
      set({ fetchError: "Event not found" });
      return;
    }
    set({ selectedEvent: { ...event, attendees: null } });
    const attendees = await get().getOnBoardUsers(eventId);
    if (get().selectedEvent?._id === eventId) {
      set({ selectedEvent: { ...get().selectedEvent, attendees } });
    }
  },

  closeSelectedEvent: () => set({ selectedEvent: null }),

  setOpenForm: (openForm) => set({ openForm }),

  setEvents: (events) => set({ events }),

  addEvent: (event) =>
    set((state) => ({
      events: [...state.events, event],
    })),

  getEvents: async () => {
    set({ fetchError: null });
    try {
      const response = await fetch(`${API_BASE_URL}/event/allEvent`, {
        credentials: "include",
      });
      if (!response.ok) throw new Error("Failed to fetch events");
      const data = await response.json();
      set({ events: Array.isArray(data.data) ? data.data : [] });
    } catch (error) {
      set({ fetchError: error.message || "Error fetching events" });
      console.error("getEvents error:", error);
    }
  },

  getEvent: async (eventId) => {
    set({ fetchError: null });
    try {
      const response = await fetch(`${API_BASE_URL}/event/getOne/${eventId}`, {
        credentials: "include",
      });
      if (!response.ok) throw new Error("Failed to fetch event");
      const data = await response.json();
      return data.data;
    } catch (error) {
      set({ fetchError: error.message || "Error fetching event" });
      console.error("getEvent error:", error);
      return null;
    }
  },

  setOrganizer: (organizer) => set({ eventOrganizer: organizer }),

  getOrganizer: async (organizerId) => {
    set({ fetchError: null });
    try {
      const response = await fetch(`${API_BASE_URL}/user/info/${organizerId}`, {
        credentials: "include",
      });
      if (!response.ok) throw new Error("Failed to fetch organizer");
      const data = await response.json();
      set({ eventOrganizer: data.user });
    } catch (error) {
      set({ fetchError: error.message || "Error fetching organizer" });
      console.error("getOrganizer error:", error);
      return null;
    }
  },

  saveEvent: async (event) => {
    set({ isLoading: true, submissionError: null });
    try {
      const response = await fetch(`${API_BASE_URL}/event/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(event),
      });

      if (!response.ok) {
        throw new Error(await readError(response, "Failed to save event"));
      }

      const data = await response.json();
      set((state) => ({
        events: [...state.events, data.data],
        openForm: false,
      }));
      get().getEvents();
    } catch (error) {
      set({ submissionError: error.message || "Error saving event" });
      console.error("saveEvent error:", error);
    } finally {
      set({ isLoading: false });
    }
  },

  setOnBoard: async (eventId) => {
    const me = useUserStore.getState().authUser;
    if (!me) {
      toast.error("Log in to join events");
      return;
    }
    // Mark the event as joined everywhere it is shown
    const markJoined = () =>
      set((state) => ({
        events: state.events.map((e) =>
          e._id === eventId && !(e.onBoard ?? []).includes(me._id)
            ? { ...e, onBoard: [...(e.onBoard ?? []), me._id] }
            : e
        ),
        selectedEvent:
          state.selectedEvent?._id === eventId
            ? {
                ...state.selectedEvent,
                onBoard: [...new Set([...(state.selectedEvent.onBoard ?? []), me._id])],
                attendees: state.selectedEvent.attendees?.some((u) => u._id === me._id)
                  ? state.selectedEvent.attendees
                  : [...(state.selectedEvent.attendees ?? []), me],
              }
            : state.selectedEvent,
      }));
    set({ fetchError: null, onBoardingId: eventId });
    try {
      const data = { eventId };
      const response = await fetch(`${API_BASE_URL}/event/onBoard`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const message = await readError(response, "Couldn't join the event");
        // Already on the list (e.g. joined in another tab): treat as joined
        if (/already/i.test(message)) {
          markJoined();
          return;
        }
        throw new Error(message);
      }
      markJoined();
      const title = get().events.find((e) => e._id === eventId)?.title;
      toast.success(title ? `You're going to ${title}` : "You're going");
    } catch (error) {
      set({ fetchError: error.message || "Couldn't join the event" });
      toast.error(error.message || "Couldn't join the event");
    } finally {
      set({ onBoardingId: null });
    }
  },

  // Take yourself off the list. Updates the screen first and puts it back if the request fails.
  leaveEvent: async (eventId) => {
    const me = useUserStore.getState().authUser;
    if (!me) return;
    const before = { events: get().events, selectedEvent: get().selectedEvent };
    set((state) => ({
      onBoardingId: eventId,
      events: state.events.map((e) =>
        e._id === eventId ? { ...e, onBoard: (e.onBoard ?? []).filter((id) => id !== me._id) } : e
      ),
      selectedEvent:
        state.selectedEvent?._id === eventId
          ? {
              ...state.selectedEvent,
              onBoard: (state.selectedEvent.onBoard ?? []).filter((id) => id !== me._id),
              attendees: state.selectedEvent.attendees?.filter((u) => u._id !== me._id) ?? null,
            }
          : state.selectedEvent,
    }));
    try {
      const response = await fetch(`${API_BASE_URL}/event/leave`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ eventId }),
      });
      if (!response.ok) throw new Error(await readError(response, "Couldn't leave the event"));
      const title = get().events.find((e) => e._id === eventId)?.title;
      toast(title ? `You're no longer going to ${title}` : "You're no longer going");
    } catch (error) {
      set(before);
      toast.error(error.message || "Couldn't leave the event");
    } finally {
      set({ onBoardingId: null });
    }
  },

  getOnBoardUsers: async (eventId) => {
    set({ fetchError: null });
    try {
      const response = await fetch(
        `${API_BASE_URL}/event/onBoardUsers/${eventId}`,
        {
          credentials: "include",
        }
      );
      if (!response.ok) throw new Error("Failed to fetch applicants");
      const data = await response.json();
      return data.data;
    } catch (error) {
      set({ fetchError: error.message || "Error fetching applicants" });
      console.error("getOnBoardUsers error:", error);
      return [];
    }
  },
}));
