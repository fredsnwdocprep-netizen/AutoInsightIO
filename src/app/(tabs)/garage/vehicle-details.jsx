import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { ArrowLeft, Car, Wrench, ChevronRight } from "lucide-react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";

export default function VehicleDetailsPage() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams();

  const vehicle = params.vehicleData ? JSON.parse(params.vehicleData) : {};

  const displayName =
    vehicle.nickname ||
    vehicle.fullName ||
    `${vehicle.year} ${vehicle.make} ${vehicle.model}`;

  const details = [
    { label: "Year", value: vehicle.year },
    { label: "Make", value: vehicle.make },
    { label: "Model", value: vehicle.model },
    { label: "Trim", value: vehicle.trim },
    { label: "Engine Size", value: vehicle.engineSize },
    { label: "Body Style", value: vehicle.bodyStyle },
    {
      label: "Mileage",
      value: vehicle.mileage ? `${vehicle.mileage} miles` : null,
    },
    { label: "License Plate", value: vehicle.licensePlate },
    { label: "State", value: vehicle.state },
  ].filter((item) => item.value);

  // Common repair guides for this vehicle
  const commonRepairGuides = [
    {
      id: "o2-sensor",
      title: "Oxygen Sensor Replacement",
      difficulty: "Moderate",
    },
    { id: "brake-pads", title: "Brake Pad Replacement", difficulty: "Easy" },
    { id: "oil-change", title: "Oil Change Service", difficulty: "Easy" },
    {
      id: "air-filter",
      title: "Engine Air Filter Replacement",
      difficulty: "Easy",
    },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: "#f9fafb" }}>
      <StatusBar style="light" />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingTop: insets.top,
          paddingBottom: insets.bottom + 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header with Back Button */}
        <LinearGradient
          colors={["#1E78FF", "#4CAFFF"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            marginHorizontal: 20,
            marginTop: 20,
            marginBottom: 16,
            borderRadius: 16,
            padding: 24,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            elevation: 3,
          }}
        >
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <ArrowLeft size={24} color="#fff" strokeWidth={2} />
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: "#fff",
                marginLeft: 8,
              }}
            >
              Back to Garage
            </Text>
          </TouchableOpacity>

          <View
            style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              backgroundColor: "rgba(255,255,255,0.2)",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 16,
            }}
          >
            <Car size={40} color="#fff" strokeWidth={2} />
          </View>

          <Text
            style={{
              fontSize: 28,
              fontWeight: "bold",
              color: "#fff",
              marginBottom: 4,
            }}
          >
            {displayName}
          </Text>
          {vehicle.nickname && (
            <Text style={{ fontSize: 15, color: "rgba(255,255,255,0.9)" }}>
              {vehicle.fullName}
            </Text>
          )}
        </LinearGradient>

        {/* Vehicle Details Card */}
        <View
          style={{
            marginHorizontal: 20,
            backgroundColor: "#fff",
            borderRadius: 16,
            padding: 24,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.08,
            shadowRadius: 12,
            elevation: 2,
          }}
        >
          <Text
            style={{
              fontSize: 20,
              fontWeight: "600",
              color: "#1f2937",
              marginBottom: 20,
            }}
          >
            Vehicle Information
          </Text>

          {details.map((item, index) => (
            <View
              key={index}
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                paddingVertical: 14,
                borderBottomWidth: index < details.length - 1 ? 1 : 0,
                borderBottomColor: "#f3f4f6",
              }}
            >
              <Text
                style={{
                  fontSize: 15,
                  color: "#6b7280",
                  fontWeight: "500",
                }}
              >
                {item.label}
              </Text>
              <Text
                style={{
                  fontSize: 16,
                  color: "#1f2937",
                  fontWeight: "600",
                }}
              >
                {item.value}
              </Text>
            </View>
          ))}
        </View>

        {/* Maintenance Card */}
        <View
          style={{
            marginHorizontal: 20,
            marginTop: 16,
            backgroundColor: "#fff",
            borderRadius: 16,
            padding: 24,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.08,
            shadowRadius: 12,
            elevation: 2,
          }}
        >
          <Text
            style={{
              fontSize: 20,
              fontWeight: "600",
              color: "#1f2937",
              marginBottom: 12,
            }}
          >
            Maintenance History
          </Text>
          <Text style={{ fontSize: 15, color: "#6b7280" }}>
            {vehicle.lastMaintenance || "No records yet"}
          </Text>
        </View>

        {/* Common Repair Guides Card */}
        <View
          style={{
            marginHorizontal: 20,
            marginTop: 16,
            backgroundColor: "#fff",
            borderRadius: 16,
            padding: 24,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.08,
            shadowRadius: 12,
            elevation: 2,
          }}
        >
          <Text
            style={{
              fontSize: 20,
              fontWeight: "600",
              color: "#1f2937",
              marginBottom: 16,
            }}
          >
            Common Repair Guides
          </Text>

          {commonRepairGuides.map((guide, index) => (
            <TouchableOpacity
              key={guide.id}
              onPress={() => router.push(`/repair-guide/${guide.id}`)}
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                paddingVertical: 14,
                borderBottomWidth:
                  index < commonRepairGuides.length - 1 ? 1 : 0,
                borderBottomColor: "#f3f4f6",
              }}
            >
              <View
                style={{ flexDirection: "row", alignItems: "center", flex: 1 }}
              >
                <View
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    backgroundColor: "#D9770615",
                    alignItems: "center",
                    justifyContent: "center",
                    marginRight: 12,
                  }}
                >
                  <Wrench size={20} color="#D97706" strokeWidth={2} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      fontSize: 16,
                      color: "#1f2937",
                      fontWeight: "600",
                      marginBottom: 2,
                    }}
                  >
                    {guide.title}
                  </Text>
                  <Text style={{ fontSize: 13, color: "#6b7280" }}>
                    Difficulty: {guide.difficulty}
                  </Text>
                </View>
              </View>
              <ChevronRight size={20} color="#9ca3af" strokeWidth={2} />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
