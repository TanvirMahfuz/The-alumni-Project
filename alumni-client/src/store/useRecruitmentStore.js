import { create } from "zustand";
import { toast } from "sonner";
import { API_BASE_URL, readError } from "../config/api";

export const useRecruitmentStore = create((set, get) => ({
  formOpen: false,
  isLoading: false,
  recruitments: [],
  loaded: false,
  formError: null,
  selectedJobId: null,
  sendingCvId: null,

  setFormOpen: (open) => set({ formOpen: open, formError: null }),

  // Clicking the open job again closes it
  toggleSelectedJob: (id) => set((s) => ({ selectedJobId: s.selectedJobId === id ? null : id })),
  closeSelectedJob: () => set({ selectedJobId: null }),

  getRecruitments: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/recruitment`, { credentials: "include" });
      if (!response.ok) throw new Error(await readError(response, "Couldn't load jobs"));
      const data = await response.json();
      set({ recruitments: Array.isArray(data.data) ? data.data : [] });
    } catch (error) {
      console.error("Error fetching recruitments:", error);
      toast.error(error.message || "Couldn't load jobs");
    } finally {
      set({ loaded: true });
    }
  },

  // Sends the CV on your profile, with a note, to the person who shared the job.
  // Returns true once it's sent, so the dialog can close.
  sendCv: async (id, message) => {
    set({ sendingCvId: id });
    try {
      const response = await fetch(`${API_BASE_URL}/recruitment/review`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ id, message }),
      });
      if (!response.ok) {
        const problem = await readError(response, "Couldn't send your CV");
        if (/no resume/i.test(problem)) {
          toast.error("Add a CV to your profile first", {
            description: "Then you can send it to the people who share jobs here.",
          });
        } else toast.error(problem);
        return false;
      }
      const job = get().recruitments.find((j) => j._id === id);
      set((s) => ({
        recruitments: s.recruitments.map((j) =>
          j._id === id
            ? { ...j, appliedByMe: true, applicationCount: (j.applicationCount ?? 0) + (j.appliedByMe ? 0 : 1) }
            : j
        ),
      }));
      toast.success(job?.appliedByMe ? "Your CV was sent again" : "Your CV was sent", {
        description: job?.author?.name ? `${job.author.name} can see it with your message.` : undefined,
      });
      return true;
    } catch {
      toast.error("Couldn't reach the server");
      return false;
    } finally {
      set({ sendingCvId: null });
    }
  },

  createJobPost: async (formData) => {
    set({ isLoading: true, formError: null });
    // Drop blank list entries and an empty expiry date before sending
    const clean = (list) => (list || []).map((v) => v.trim()).filter(Boolean);
    const { expiresAt, ...rest } = formData;
    const jobData = {
      ...rest,
      perks: clean(rest.perks),
      requirements: clean(rest.requirements),
      benefits: clean(rest.benefits),
      ...(expiresAt ? { expiresAt } : {}),
    };
    try {
      const response = await fetch(`${API_BASE_URL}/recruitment/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(jobData),
      });
      if (!response.ok) throw new Error(await readError(response, "Couldn't share the job"));
      set({ formOpen: false });
      toast.success(`${jobData.position} at ${jobData.company} is up`);
      await get().getRecruitments();
    } catch (error) {
      set({ formError: error.message || "Couldn't share the job" });
    } finally {
      set({ isLoading: false });
    }
  },
}));
