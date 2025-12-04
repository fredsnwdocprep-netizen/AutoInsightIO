import { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import {
  Sparkles,
  AlertTriangle,
  Clock,
  Wrench,
  ChevronRight,
} from "lucide-react-native";
import useVehicleStore from "@/store/vehicleStore";

export default function RecommendationsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const selectedVehicle = useVehicleStore((state) => state.selectedVehicle);

  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecommendations();
  }, [selectedVehicle]);

  async function fetchRecommendations() {
    setLoading(true);
    try {
      const response = await fetch("/api/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          vehicle: selectedVehicle,
          limit: 10,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setRecommendations(data.recommendations || []);
      }
    } catch (error) {
      console.error("Error fetching recommendations:", error);
    } finally {
      setLoading(false);
    }
  }

  function getPriorityColor(priority) {
    switch (priority) {
      case "high":
        return "#EF4444";
      case "medium":
        return "#F59E0B";
      case "low":
        return "#10B981";
      default:
        return "#6B7280";
    }
  }

  function getPriorityIcon(priority) {
    switch (priority) {
      case "high":
        return AlertTriangle;
      case "medium":
        return Clock;
      case "low":
        return Wrench;
      default:
        return Wrench;
    }
  }

  function handleGuidePress(guideId) {
    router.push(`/repair-guide/${guideId}`);
  }

  return (
    <View
      style={{ flex: 1, backgroundColor: "#0F172A", paddingTop: insets.top }}
    >
      <StatusBar style="light" />

      {/* Header */}
      <View
        style={{
          padding: 16,
          borderBottomWidth: 1,
          borderBottomColor: "#1E293B",
          backgroundColor: "#1E293B",
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 8,
          }}
        >
          <Sparkles size={28} color="#A855F7" />
          <Text
            style={{
              fontSize: 28,
              fontWeight: "bold",
              color: "white",
              marginLeft: 12,
            }}
          >
            Smart Recommendations
          </Text>
        </View>

        {selectedVehicle && (
          <Text style={{ color: "#94A3B8", fontSize: 14 }}>
            Based on your {selectedVehicle.year} {selectedVehicle.make}{" "}
            {selectedVehicle.model}
          </Text>
        )}
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          padding: 16,
          paddingBottom: insets.bottom + 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        {loading ? (
          <View style={{ padding: 40, alignItems: "center" }}>
            <ActivityIndicator size="large" color="#A855F7" />
            <Text style={{ color: "#94A3B8", marginTop: 16 }}>
              Analyzing your vehicle...
            </Text>
          </View>
        ) : recommendations.length === 0 ? (
          <View style={{ padding: 40, alignItems: "center" }}>
            <Sparkles size={48} color="#64748B" />
            <Text
              style={{
                color: "#94A3B8",
                fontSize: 16,
                marginTop: 16,
                textAlign: "center",
              }}
            >
              No recommendations yet
            </Text>
            <Text
              style={{
                color: "#64748B",
                fontSize: 14,
                marginTop: 8,
                textAlign: "center",
              }}
            >
              Scan a DTC code or select a vehicle to get personalized repair
              guide recommendations
            </Text>
          </View>
        ) : (
          <>
            <Text style={{ color: "#94A3B8", fontSize: 14, marginBottom: 16 }}>
              {recommendations.length} recommended repair guide
              {recommendations.length !== 1 ? "s" : ""} for your vehicle
            </Text>

            {recommendations.map((rec, index) => {
              const PriorityIcon = getPriorityIcon(rec.priority);

              return (
                <TouchableOpacity
                  key={index}
                  onPress={() => handleGuidePress(rec.guideId)}
                  style={{
                    backgroundColor: "#1E293B",
                    borderRadius: 12,
                    padding: 16,
                    marginBottom: 12,
                    borderLeftWidth: 4,
                    borderLeftColor: getPriorityColor(rec.priority),
                  }}
                >
                  {/* Priority Badge */}
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      marginBottom: 12,
                    }}
                  >
                    <View
                      style={{
                        backgroundColor: getPriorityColor(rec.priority) + "20",
                        paddingHorizontal: 8,
                        paddingVertical: 4,
                        borderRadius: 6,
                        flexDirection: "row",
                        alignItems: "center",
                      }}
                    >
                      <PriorityIcon
                        size={14}
                        color={getPriorityColor(rec.priority)}
                      />
                      <Text
                        style={{
                          color: getPriorityColor(rec.priority),
                          fontSize: 12,
                          fontWeight: "600",
                          marginLeft: 4,
                          textTransform: "uppercase",
                        }}
                      >
                        {rec.priority} Priority
                      </Text>
                    </View>
                  </View>

                  {/* Title and System */}
                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                    }}
                  >
                    <View style={{ flex: 1 }}>
                      <Text
                        style={{
                          color: "white",
                          fontSize: 18,
                          fontWeight: "600",
                          marginBottom: 4,
                        }}
                      >
                        {rec.title}
                      </Text>
                      <Text
                        style={{
                          color: "#94A3B8",
                          fontSize: 14,
                          marginBottom: 8,
                        }}
                      >
                        {rec.system}
                      </Text>
                    </View>
                    <ChevronRight size={20} color="#64748B" />
                  </View>

                  {/* Overview */}
                  <Text
                    style={{ color: "#CBD5E1", fontSize: 14, marginBottom: 12 }}
                    numberOfLines={2}
                  >
                    {rec.overview}
                  </Text>

                  {/* Reasons */}
                  <View
                    style={{
                      backgroundColor: "#0F172A",
                      borderRadius: 8,
                      padding: 12,
                      marginBottom: 12,
                    }}
                  >
                    <Text
                      style={{
                        color: "#A855F7",
                        fontSize: 12,
                        fontWeight: "600",
                        marginBottom: 6,
                      }}
                    >
                      Why this is recommended:
                    </Text>
                    {rec.reasons.map((reason, idx) => (
                      <Text
                        key={idx}
                        style={{
                          color: "#CBD5E1",
                          fontSize: 13,
                          marginBottom: 4,
                        }}
                      >
                        • {reason}
                      </Text>
                    ))}
                  </View>

                  {/* Details */}
                  <View
                    style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}
                  >
                    <View
                      style={{
                        backgroundColor: "#3B82F620",
                        paddingHorizontal: 8,
                        paddingVertical: 4,
                        borderRadius: 6,
                      }}
                    >
                      <Text style={{ color: "#3B82F6", fontSize: 12 }}>
                        {rec.difficulty}
                      </Text>
                    </View>
                    <View
                      style={{
                        backgroundColor: "#10B98120",
                        paddingHorizontal: 8,
                        paddingVertical: 4,
                        borderRadius: 6,
                      }}
                    >
                      <Text style={{ color: "#10B981", fontSize: 12 }}>
                        {rec.estimatedTime}
                      </Text>
                    </View>
                    <View
                      style={{
                        backgroundColor: "#F59E0B20",
                        paddingHorizontal: 8,
                        paddingVertical: 4,
                        borderRadius: 6,
                      }}
                    >
                      <Text style={{ color: "#F59E0B", fontSize: 12 }}>
                        {rec.costRange}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })}
          </>
        )}
      </ScrollView>
    </View>
  );
}
