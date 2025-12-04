import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "@saved_guides";

const useGuideStore = create((set, get) => ({
  savedGuides: [],
  isLoading: true,

  // Load saved guides from AsyncStorage
  loadSavedGuides: async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        const guides = JSON.parse(stored);
        set({ savedGuides: guides, isLoading: false });
      } else {
        set({ isLoading: false });
      }
    } catch (error) {
      console.error("Error loading saved guides:", error);
      set({ isLoading: false });
    }
  },

  // Check if a guide is saved
  isGuideSaved: (guideId) => {
    const { savedGuides } = get();
    return savedGuides.some((g) => g.id === guideId);
  },

  // Save a guide to favorites
  saveGuide: async (guide) => {
    try {
      const { savedGuides } = get();
      const updated = [...savedGuides, guide];
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      set({ savedGuides: updated });
    } catch (error) {
      console.error("Error saving guide:", error);
    }
  },

  // Remove a guide from favorites
  removeGuide: async (guideId) => {
    try {
      const { savedGuides } = get();
      const updated = savedGuides.filter((g) => g.id !== guideId);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      set({ savedGuides: updated });
    } catch (error) {
      console.error("Error removing guide:", error);
    }
  },

  // Toggle save/unsave
  toggleSaveGuide: async (guide) => {
    const { isGuideSaved, saveGuide, removeGuide } = get();
    if (isGuideSaved(guide.id)) {
      await removeGuide(guide.id);
    } else {
      await saveGuide(guide);
    }
  },
}));

export default useGuideStore;
