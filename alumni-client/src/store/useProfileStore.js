import { create } from "zustand";
import { API_BASE_URL } from "../config/api";


export const useProfileStore = create((set) => ({
  profile: null,
  posts: [],
  isLoading: false,
  setProfile: (profile) => set({ profile }),

  getProfile: async (id) => {
    try {
      const res = await fetch(`${API_BASE_URL}/user/info/${id}`, {
        credentials: "include",
      });
      const data = await res.json();
      set({ profile: res.ok ? data.user : null });
    } catch (err) {
      console.error("Error fetching profile:", err);
    }
  },
  getUserPosts: async (id) => {
    // Clear the last person's posts so they don't flash up
    set({ isLoading: true, posts: [] });
    try {
      const res = await fetch(`${API_BASE_URL}/user/userPosts/${id}`, {
        credentials: "include",
      });
      const data = await res.json();
      set({ posts: Array.isArray(data.posts) ? data.posts : [], isLoading: false });
      
    } catch (err) {
      console.error("Error fetching posts:", err);
      set({ isLoading: false });
    }
  },
}));
