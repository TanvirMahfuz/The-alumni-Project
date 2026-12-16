import { create } from "zustand";
import { API_BASE_URL } from "../config/api";

export const useFacultyStore = create((set) => ({
  faculty: [],
  loaded: false,
  fetchFaculty: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/faculty`, { credentials: "include" });
      if (!response.ok) throw new Error("Couldn't load the faculty");
      const data = await response.json();
      set({ faculty: Array.isArray(data.faculties) ? data.faculties : [] });
    } catch (error) {
      console.error("Error fetching faculty data:", error);
    } finally {
      set({ loaded: true });
    }
  },
}));
