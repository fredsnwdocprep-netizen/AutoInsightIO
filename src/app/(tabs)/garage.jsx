import { View, Text, TouchableOpacity, ScrollView, Alert } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useState, useEffect } from "react";
import {
  Car,
  Plus,
  Settings,
  ChevronRight,
  Wrench,
  Trash2,
  ExternalLink,
} from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";
import AddVehicleModal from "@/components/AddVehicleModal";
import useVehicleStore from "@/store/vehicleStore";
import {
  OReilly,
  NAPA,
  AdvanceAutoParts,
  RockAuto,
  TireRack,
  AutoZone,
} from "@/components/StoreIcons";

export default function GaragePage() {
  const insets = useSafeAreaInsets();
  const [modalVisible, setModalVisible] = useState(false);

  // Get vehicle state from global store
  const vehicles = useVehicleStore((state) => state.vehicles);
  const selectedVehicle = useVehicleStore((state) => state.selectedVehicle);
  const loadVehicles = useVehicleStore((state) => state.loadVehicles);
  const setSelectedVehicle = useVehicleStore(
    (state) => state.setSelectedVehicle,
  );
  const addVehicle = useVehicleStore((state) => state.addVehicle);
  const deleteVehicle = useVehicleStore((state) => state.deleteVehicle);

  // Load vehicles on mount
  useEffect(() => {
    loadVehicles();
  }, []);

  const handleVehicleAdded = async (vehicle) => {
    await addVehicle(vehicle);
  };

  const handleSelectVehicle = async (vehicle) => {
    await setSelectedVehicle(vehicle);
  };

  const handleDeleteVehicle = (vehicleId) => {
    Alert.alert(
      "Delete Vehicle",
      "Are you sure you want to remove this vehicle from your garage?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => deleteVehicle(vehicleId),
        },
      ],
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#f9fafb" }}>
      <StatusBar style="light" />

      {/* Header */}
      <LinearGradient
        colors={["#1e3a8a", "#0891b2"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          paddingTop: insets.top + 16,
          paddingBottom: 20,
          paddingHorizontal: 20,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <View>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            <Car size={32} color="#fff" strokeWidth={2} />
            <Text
              style={{
                fontSize: 28,
                fontWeight: "bold",
                color: "#fff",
                marginLeft: 12,
              }}
            >
              My Vehicles
            </Text>
          </View>
          <Text
            style={{
              fontSize: 15,
              color: "rgba(255,255,255,0.8)",
            }}
          >
            Manage your vehicle profiles
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          style={{
            backgroundColor: "rgba(255,255,255,0.2)",
            borderRadius: 12,
            paddingHorizontal: 20,
            paddingVertical: 12,
            borderWidth: 1,
            borderColor: "rgba(255,255,255,0.3)",
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Plus size={20} color="#fff" strokeWidth={2.5} />
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: "#fff",
                marginLeft: 6,
              }}
            >
              Add
            </Text>
          </View>
        </TouchableOpacity>
      </LinearGradient>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          padding: 20,
          paddingBottom: insets.bottom + 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        {vehicles.length === 0 ? (
          // No vehicles - show empty state
          <View
            style={{
              backgroundColor: "#fff",
              borderRadius: 24,
              padding: 48,
              alignItems: "center",
              borderWidth: 2,
              borderColor: "#e5e7eb",
              marginTop: 40,
            }}
          >
            <View
              style={{
                width: 120,
                height: 120,
                borderRadius: 60,
                backgroundColor: "#EFF6FF",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 24,
              }}
            >
              <Car size={56} color="#9ca3af" strokeWidth={1.5} />
            </View>

            <Text
              style={{
                fontSize: 20,
                fontWeight: "600",
                color: "#6b7280",
                marginBottom: 12,
                textAlign: "center",
              }}
            >
              No vehicles saved yet
            </Text>

            <TouchableOpacity
              onPress={() => setModalVisible(true)}
              style={{
                backgroundColor: "#2563EB",
                borderRadius: 16,
                paddingHorizontal: 32,
                paddingVertical: 16,
                marginTop: 16,
                shadowColor: "#2563EB",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
                elevation: 4,
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Plus size={24} color="#fff" strokeWidth={2.5} />
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: "600",
                    color: "#fff",
                    marginLeft: 8,
                  }}
                >
                  Add Your First Vehicle
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        ) : (
          // Vehicle List
          <>
            {vehicles.map((vehicle) => {
              const isSelected = selectedVehicle?.id === vehicle.id;
              return (
                <TouchableOpacity
                  key={vehicle.id}
                  onPress={() => handleSelectVehicle(vehicle)}
                  style={{
                    backgroundColor: "#fff",
                    borderRadius: 16,
                    padding: 20,
                    marginBottom: 16,
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.1,
                    shadowRadius: 8,
                    elevation: 3,
                    borderWidth: isSelected ? 2 : 0,
                    borderColor: isSelected ? "#10b981" : "transparent",
                  }}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: 16,
                    }}
                  >
                    {vehicle.nickname && (
                      <Text
                        style={{
                          fontSize: 16,
                          fontWeight: "600",
                          color: "#6b7280",
                        }}
                      >
                        {vehicle.nickname}
                      </Text>
                    )}
                    <View style={{ flex: 1 }} />
                    {isSelected && (
                      <View
                        style={{
                          backgroundColor: "#DCFCE7",
                          paddingHorizontal: 12,
                          paddingVertical: 4,
                          borderRadius: 12,
                          marginRight: 8,
                        }}
                      >
                        <Text
                          style={{
                            fontSize: 12,
                            fontWeight: "600",
                            color: "#059669",
                          }}
                        >
                          Active
                        </Text>
                      </View>
                    )}
                    <TouchableOpacity
                      onPress={() => handleDeleteVehicle(vehicle.id)}
                      style={{
                        padding: 8,
                      }}
                    >
                      <Trash2 size={20} color="#ef4444" />
                    </TouchableOpacity>
                  </View>

                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      marginBottom: 16,
                    }}
                  >
                    <LinearGradient
                      colors={
                        isSelected
                          ? ["#10b981", "#059669"]
                          : ["#0891b2", "#1e3a8a"]
                      }
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={{
                        width: 60,
                        height: 60,
                        borderRadius: 16,
                        alignItems: "center",
                        justifyContent: "center",
                        marginRight: 16,
                      }}
                    >
                      <Car size={32} color="#fff" strokeWidth={2} />
                    </LinearGradient>

                    <View style={{ flex: 1 }}>
                      <Text
                        style={{
                          fontSize: 20,
                          fontWeight: "700",
                          color: "#1f2937",
                          marginBottom: 4,
                        }}
                      >
                        {vehicle.year} {vehicle.make} {vehicle.model}
                      </Text>
                      {vehicle.engine && (
                        <Text
                          style={{
                            fontSize: 14,
                            color: "#6b7280",
                          }}
                        >
                          {vehicle.engine}
                        </Text>
                      )}
                    </View>

                    {!isSelected && <ChevronRight size={24} color="#9ca3af" />}
                  </View>

                  <View
                    style={{
                      flexDirection: "row",
                      gap: 8,
                      paddingTop: 16,
                      borderTopWidth: 1,
                      borderTopColor: "#e5e7eb",
                    }}
                  >
                    {vehicle.mileage && (
                      <View
                        style={{
                          flex: 1,
                          backgroundColor: "#f9fafb",
                          padding: 12,
                          borderRadius: 12,
                        }}
                      >
                        <Text
                          style={{
                            fontSize: 12,
                            color: "#6b7280",
                            marginBottom: 4,
                          }}
                        >
                          Mileage
                        </Text>
                        <Text
                          style={{
                            fontSize: 16,
                            fontWeight: "600",
                            color: "#1f2937",
                          }}
                        >
                          {parseInt(vehicle.mileage).toLocaleString()} mi
                        </Text>
                      </View>
                    )}

                    {vehicle.licensePlate && (
                      <View
                        style={{
                          flex: 1,
                          backgroundColor: "#f9fafb",
                          padding: 12,
                          borderRadius: 12,
                        }}
                      >
                        <Text
                          style={{
                            fontSize: 12,
                            color: "#6b7280",
                            marginBottom: 4,
                          }}
                        >
                          Plate
                        </Text>
                        <Text
                          style={{
                            fontSize: 16,
                            fontWeight: "600",
                            color: "#1f2937",
                          }}
                        >
                          {vehicle.licensePlate}
                        </Text>
                      </View>
                    )}
                  </View>
                </TouchableOpacity>
              );
            })}
          </>
        )}

        {/* Parts Stores Section */}
        <View style={{ marginTop: 24 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 16,
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Wrench size={24} color="#0891b2" strokeWidth={2} />
              <Text
                style={{
                  fontSize: 20,
                  fontWeight: "700",
                  color: "#1f2937",
                  marginLeft: 8,
                }}
              >
                Parts Stores
              </Text>
            </View>
            <ExternalLink size={20} color="#6b7280" strokeWidth={2} />
          </View>

          <Text
            style={{
              fontSize: 14,
              color: "#6b7280",
              marginBottom: 16,
              lineHeight: 20,
            }}
          >
            Tap any store to browse parts for your vehicle
          </Text>

          {/* Store Grid */}
          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            {/* O'Reilly Auto Parts */}
            <View
              style={{
                width: "48%",
                aspectRatio: 1,
                backgroundColor: "#fff",
                borderRadius: 16,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 8,
                elevation: 3,
                overflow: "hidden",
              }}
            >
              <View style={{ flex: 1, padding: 12 }}>
                <View style={{ flex: 1 }}>
                  <OReilly />
                </View>
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: "600",
                    color: "#1f2937",
                    textAlign: "center",
                    marginTop: 8,
                  }}
                >
                  O'Reilly Auto Parts
                </Text>
              </View>
            </View>

            {/* AutoZone */}
            <View
              style={{
                width: "48%",
                aspectRatio: 1,
                backgroundColor: "#fff",
                borderRadius: 16,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 8,
                elevation: 3,
                overflow: "hidden",
              }}
            >
              <View style={{ flex: 1, padding: 12 }}>
                <View style={{ flex: 1 }}>
                  <AutoZone />
                </View>
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: "600",
                    color: "#1f2937",
                    textAlign: "center",
                    marginTop: 8,
                  }}
                >
                  AutoZone
                </Text>
              </View>
            </View>

            {/* NAPA Auto Parts */}
            <View
              style={{
                width: "48%",
                aspectRatio: 1,
                backgroundColor: "#fff",
                borderRadius: 16,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 8,
                elevation: 3,
                overflow: "hidden",
              }}
            >
              <View style={{ flex: 1, padding: 12 }}>
                <View style={{ flex: 1 }}>
                  <NAPA />
                </View>
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: "600",
                    color: "#1f2937",
                    textAlign: "center",
                    marginTop: 8,
                  }}
                >
                  NAPA Auto Parts
                </Text>
              </View>
            </View>

            {/* Advance Auto Parts */}
            <View
              style={{
                width: "48%",
                aspectRatio: 1,
                backgroundColor: "#fff",
                borderRadius: 16,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 8,
                elevation: 3,
                overflow: "hidden",
              }}
            >
              <View style={{ flex: 1, padding: 12 }}>
                <View style={{ flex: 1 }}>
                  <AdvanceAutoParts />
                </View>
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: "600",
                    color: "#1f2937",
                    textAlign: "center",
                    marginTop: 8,
                  }}
                >
                  Advance Auto Parts
                </Text>
              </View>
            </View>

            {/* RockAuto */}
            <View
              style={{
                width: "48%",
                aspectRatio: 1,
                backgroundColor: "#fff",
                borderRadius: 16,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 8,
                elevation: 3,
                overflow: "hidden",
              }}
            >
              <View style={{ flex: 1, padding: 12 }}>
                <View style={{ flex: 1 }}>
                  <RockAuto />
                </View>
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: "600",
                    color: "#1f2937",
                    textAlign: "center",
                    marginTop: 8,
                  }}
                >
                  RockAuto
                </Text>
              </View>
            </View>

            {/* Tire Rack */}
            <View
              style={{
                width: "48%",
                aspectRatio: 1,
                backgroundColor: "#fff",
                borderRadius: 16,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 8,
                elevation: 3,
                overflow: "hidden",
              }}
            >
              <View style={{ flex: 1, padding: 12 }}>
                <View style={{ flex: 1 }}>
                  <TireRack />
                </View>
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: "600",
                    color: "#1f2937",
                    textAlign: "center",
                    marginTop: 8,
                  }}
                >
                  Tire Rack
                </Text>
              </View>
            </View>
          </View>

          {/* Store Info Card */}
          <View
            style={{
              backgroundColor: "#EFF6FF",
              borderRadius: 16,
              padding: 16,
              marginTop: 16,
              borderLeftWidth: 4,
              borderLeftColor: "#0891b2",
            }}
          >
            <Text
              style={{
                fontSize: 14,
                color: "#1e3a8a",
                lineHeight: 20,
              }}
            >
              💡 <Text style={{ fontWeight: "600" }}>Pro Tip:</Text> Compare
              prices across stores to find the best deals on parts for your
              vehicle.
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Add Vehicle Modal */}
      <AddVehicleModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onVehicleAdded={handleVehicleAdded}
      />
    </View>
  );
}
