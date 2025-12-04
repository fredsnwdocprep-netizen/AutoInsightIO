import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";

const VEHICLES_KEY = "user_vehicles";
const SELECTED_VEHICLE_KEY = "selected_vehicle_id";

// Vehicle Store for global vehicle state management
const useVehicleStore = create((set, get) => ({
  // All saved vehicles
  vehicles: [],

  // Current selected vehicle
  selectedVehicle: null,

  // Load all vehicles from storage
  loadVehicles: async () => {
    try {
      const stored = await AsyncStorage.getItem(VEHICLES_KEY);
      const vehicles = stored ? JSON.parse(stored) : [];
      set({ vehicles });

      // Load selected vehicle
      const selectedId = await AsyncStorage.getItem(SELECTED_VEHICLE_KEY);
      if (selectedId) {
        const selected = vehicles.find((v) => v.id === selectedId);
        if (selected) {
          set({ selectedVehicle: selected });
        }
      }
    } catch (error) {
      console.error("Failed to load vehicles:", error);
    }
  },

  // Add a new vehicle
  addVehicle: async (vehicle) => {
    try {
      const { vehicles } = get();
      const newVehicles = [...vehicles, vehicle];
      await AsyncStorage.setItem(VEHICLES_KEY, JSON.stringify(newVehicles));
      set({ vehicles: newVehicles });

      // If this is the first vehicle, select it automatically
      if (vehicles.length === 0) {
        await get().setSelectedVehicle(vehicle);
      }
    } catch (error) {
      console.error("Failed to add vehicle:", error);
    }
  },

  // Update an existing vehicle
  updateVehicle: async (vehicleId, updates) => {
    try {
      const { vehicles, selectedVehicle } = get();
      const newVehicles = vehicles.map((v) =>
        v.id === vehicleId ? { ...v, ...updates } : v,
      );
      await AsyncStorage.setItem(VEHICLES_KEY, JSON.stringify(newVehicles));
      set({ vehicles: newVehicles });

      // Update selected vehicle if it was updated
      if (selectedVehicle?.id === vehicleId) {
        const updated = newVehicles.find((v) => v.id === vehicleId);
        set({ selectedVehicle: updated });
        await AsyncStorage.setItem(SELECTED_VEHICLE_KEY, vehicleId);
      }
    } catch (error) {
      console.error("Failed to update vehicle:", error);
    }
  },

  // Delete a vehicle
  deleteVehicle: async (vehicleId) => {
    try {
      const { vehicles, selectedVehicle } = get();
      const newVehicles = vehicles.filter((v) => v.id !== vehicleId);
      await AsyncStorage.setItem(VEHICLES_KEY, JSON.stringify(newVehicles));
      set({ vehicles: newVehicles });

      // If deleted vehicle was selected, clear selection or select first vehicle
      if (selectedVehicle?.id === vehicleId) {
        const newSelected = newVehicles.length > 0 ? newVehicles[0] : null;
        set({ selectedVehicle: newSelected });
        if (newSelected) {
          await AsyncStorage.setItem(SELECTED_VEHICLE_KEY, newSelected.id);
        } else {
          await AsyncStorage.removeItem(SELECTED_VEHICLE_KEY);
        }
      }
    } catch (error) {
      console.error("Failed to delete vehicle:", error);
    }
  },

  // Set selected vehicle and persist to storage
  setSelectedVehicle: async (vehicle) => {
    try {
      set({ selectedVehicle: vehicle });
      if (vehicle) {
        await AsyncStorage.setItem(SELECTED_VEHICLE_KEY, vehicle.id);
      } else {
        await AsyncStorage.removeItem(SELECTED_VEHICLE_KEY);
      }
    } catch (error) {
      console.error("Error saving selected vehicle:", error);
    }
  },

  // Load vehicle from storage on app start (backwards compatibility)
  loadSelectedVehicle: async () => {
    await get().loadVehicles();
  },

  // Clear selected vehicle
  clearSelectedVehicle: async () => {
    try {
      set({ selectedVehicle: null });
      await AsyncStorage.removeItem(SELECTED_VEHICLE_KEY);
    } catch (error) {
      console.error("Error clearing selected vehicle:", error);
    }
  },

  // Get vehicle query params for API calls
  getVehicleParams: () => {
    const vehicle = get().selectedVehicle;
    if (!vehicle) return {};

    return {
      year: vehicle.year,
      make: vehicle.make,
      model: vehicle.model,
      engine: vehicle.engine,
    };
  },
}));

export default useVehicleStore;
