import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Pressable,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useState, useEffect } from "react";
import {
  ChevronLeft,
  Zap,
  CircuitBoard,
  MapPin,
  Shield,
  Wrench,
  AlertTriangle,
} from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";
import useVehicleStore from "@/store/vehicleStore";

export default function WiringDiagramViewer() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams();
  const [diagramData, setDiagramData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getVehicleParams = useVehicleStore((state) => state.getVehicleParams);

  useEffect(() => {
    async function fetchDiagram() {
      try {
        setLoading(true);
        setError(null);

        const systemType = params.system;
        if (!systemType) {
          throw new Error("System type required");
        }

        // Build URL with vehicle parameters
        const vehicleParams = getVehicleParams();
        const queryParams = new URLSearchParams({
          system: systemType,
          ...vehicleParams,
        });

        const response = await fetch(
          `/api/wiring-diagram?${queryParams.toString()}`,
        );

        if (!response.ok) {
          throw new Error("Failed to load wiring diagram");
        }

        const data = await response.json();

        if (data.success && data.diagram) {
          setDiagramData(data);
        } else {
          throw new Error("Invalid diagram data");
        }
      } catch (err) {
        console.error("Error fetching wiring diagram:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchDiagram();
  }, [params.system]);

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: "#f9fafb",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <StatusBar style="dark" />
        <ActivityIndicator size="large" color="#7c3aed" />
        <Text style={{ marginTop: 16, fontSize: 16, color: "#6b7280" }}>
          Generating wiring diagram...
        </Text>
      </View>
    );
  }

  if (error || !diagramData) {
    return (
      <View style={{ flex: 1, backgroundColor: "#f9fafb" }}>
        <StatusBar style="light" />
        <LinearGradient
          colors={["#5b21b6", "#7c3aed"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            paddingTop: insets.top + 12,
            paddingBottom: 20,
            paddingHorizontal: 20,
          }}
        >
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              backgroundColor: "rgba(255,255,255,0.2)",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ChevronLeft size={24} color="#fff" strokeWidth={2.5} />
          </TouchableOpacity>
        </LinearGradient>
        <View
          style={{
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
            padding: 20,
          }}
        >
          <AlertTriangle size={64} color="#DC2626" strokeWidth={1.5} />
          <Text
            style={{
              fontSize: 20,
              fontWeight: "600",
              color: "#1f2937",
              marginTop: 16,
              textAlign: "center",
            }}
          >
            Diagram Not Available
          </Text>
          <Text
            style={{
              fontSize: 15,
              color: "#6b7280",
              marginTop: 8,
              textAlign: "center",
            }}
          >
            {error || "This wiring diagram could not be loaded."}
          </Text>
        </View>
      </View>
    );
  }

  const { diagram } = diagramData;

  return (
    <View style={{ flex: 1, backgroundColor: "#f9fafb" }}>
      <StatusBar style="light" />

      {/* Header */}
      <LinearGradient
        colors={["#5b21b6", "#7c3aed"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          paddingTop: insets.top + 12,
          paddingBottom: 20,
          paddingHorizontal: 20,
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
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              backgroundColor: "rgba(255,255,255,0.2)",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ChevronLeft size={24} color="#fff" strokeWidth={2.5} />
          </TouchableOpacity>

          <Text
            style={{
              fontSize: 18,
              fontWeight: "600",
              color: "#fff",
            }}
          >
            Wiring Diagram
          </Text>

          <View style={{ width: 40 }} />
        </View>

        {/* Title Card */}
        <View
          style={{
            backgroundColor: "rgba(255,255,255,0.95)",
            borderRadius: 16,
            padding: 20,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 12,
            }}
          >
            <CircuitBoard size={24} color="#7c3aed" strokeWidth={2} />
            <Text
              style={{
                fontSize: 20,
                fontWeight: "bold",
                color: "#1f2937",
                marginLeft: 12,
              }}
            >
              {diagram.name}
            </Text>
          </View>

          {diagramData.vehicle && (
            <View
              style={{
                backgroundColor: "#F3E8FF",
                paddingHorizontal: 12,
                paddingVertical: 8,
                borderRadius: 8,
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  color: "#5b21b6",
                  fontWeight: "600",
                }}
              >
                {diagramData.vehicle}
              </Text>
            </View>
          )}
        </View>
      </LinearGradient>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          padding: 20,
          paddingBottom: insets.bottom + 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Safety Warning */}
        <View
          style={{
            backgroundColor: "#FEE2E2",
            borderLeftWidth: 4,
            borderLeftColor: "#DC2626",
            borderRadius: 12,
            padding: 16,
            marginBottom: 16,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Shield size={20} color="#DC2626" strokeWidth={2.5} />
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: "#7F1D1D",
                marginLeft: 8,
              }}
            >
              Safety Notice
            </Text>
          </View>
          <Text
            style={{
              fontSize: 14,
              color: "#7F1D1D",
              marginTop: 8,
              lineHeight: 20,
            }}
          >
            {diagramData.safetyNote}
          </Text>
        </View>

        {/* ASCII Diagram */}
        <View
          style={{
            backgroundColor: "#1f2937",
            borderRadius: 16,
            padding: 16,
            marginBottom: 16,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 12,
            }}
          >
            <Zap size={18} color="#10b981" strokeWidth={2.5} />
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: "#10b981",
                marginLeft: 8,
              }}
            >
              Circuit Diagram
            </Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={true}>
            <Text
              style={{
                fontSize: 12,
                color: "#10b981",
                fontFamily: "Courier",
                lineHeight: 18,
              }}
            >
              {diagram.asciiDiagram}
            </Text>
          </ScrollView>
        </View>

        {/* Wire Colors */}
        <View
          style={{
            backgroundColor: "#fff",
            borderRadius: 16,
            padding: 16,
            marginBottom: 16,
          }}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: "#1f2937",
              marginBottom: 12,
            }}
          >
            Wire Color Reference
          </Text>
          {Object.entries(diagram.wireColors).map(([key, color], index) => (
            <View
              key={index}
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                paddingVertical: 8,
                borderBottomWidth: 1,
                borderBottomColor: "#e5e7eb",
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  color: "#6b7280",
                  textTransform: "capitalize",
                }}
              >
                {key.replace(/([A-Z])/g, " $1").trim()}
              </Text>
              <View
                style={{
                  backgroundColor: "#F3F4F6",
                  paddingHorizontal: 12,
                  paddingVertical: 4,
                  borderRadius: 6,
                }}
              >
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: "600",
                    color: "#1f2937",
                  }}
                >
                  {color}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Fuses */}
        {diagram.fuses && diagram.fuses.length > 0 && (
          <View
            style={{
              backgroundColor: "#fff",
              borderRadius: 16,
              padding: 16,
              marginBottom: 16,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <Zap size={18} color="#EA580C" strokeWidth={2.5} />
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "600",
                  color: "#1f2937",
                  marginLeft: 8,
                }}
              >
                Fuses
              </Text>
            </View>
            {diagram.fuses.map((fuse, index) => (
              <View
                key={index}
                style={{
                  backgroundColor: "#FFF7ED",
                  padding: 12,
                  borderRadius: 8,
                  marginBottom: 8,
                  borderLeftWidth: 3,
                  borderLeftColor: "#EA580C",
                }}
              >
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: "600",
                    color: "#7C2D12",
                  }}
                >
                  {fuse.id} - {fuse.rating}
                </Text>
                <Text
                  style={{
                    fontSize: 13,
                    color: "#78350F",
                    marginTop: 4,
                  }}
                >
                  Location: {fuse.location}
                </Text>
                <Text
                  style={{
                    fontSize: 13,
                    color: "#78350F",
                  }}
                >
                  Circuit: {fuse.circuit}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* Grounds */}
        {diagram.grounds && diagram.grounds.length > 0 && (
          <View
            style={{
              backgroundColor: "#fff",
              borderRadius: 16,
              padding: 16,
              marginBottom: 16,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <MapPin size={18} color="#0891b2" strokeWidth={2.5} />
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "600",
                  color: "#1f2937",
                  marginLeft: 8,
                }}
              >
                Ground Points
              </Text>
            </View>
            {diagram.grounds.map((ground, index) => (
              <View
                key={index}
                style={{
                  backgroundColor: "#F0FDFA",
                  padding: 12,
                  borderRadius: 8,
                  marginBottom: 8,
                  borderLeftWidth: 3,
                  borderLeftColor: "#0891b2",
                }}
              >
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: "600",
                    color: "#134E4A",
                  }}
                >
                  {ground.id}
                </Text>
                <Text
                  style={{
                    fontSize: 13,
                    color: "#0F766E",
                    marginTop: 4,
                  }}
                >
                  Location: {ground.location}
                </Text>
                <Text
                  style={{
                    fontSize: 13,
                    color: "#0F766E",
                  }}
                >
                  Max Resistance: {ground.resistance}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* Relays */}
        {diagram.relays && diagram.relays.length > 0 && (
          <View
            style={{
              backgroundColor: "#fff",
              borderRadius: 16,
              padding: 16,
              marginBottom: 16,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <Wrench size={18} color="#7c3aed" strokeWidth={2.5} />
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "600",
                  color: "#1f2937",
                  marginLeft: 8,
                }}
              >
                Relays
              </Text>
            </View>
            {diagram.relays.map((relay, index) => (
              <View
                key={index}
                style={{
                  backgroundColor: "#F5F3FF",
                  padding: 12,
                  borderRadius: 8,
                  marginBottom: 8,
                  borderLeftWidth: 3,
                  borderLeftColor: "#7c3aed",
                }}
              >
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: "600",
                    color: "#5B21B6",
                  }}
                >
                  {relay.id}
                </Text>
                <Text
                  style={{
                    fontSize: 13,
                    color: "#6B21A8",
                    marginTop: 4,
                  }}
                >
                  Location: {relay.location}
                </Text>
                <Text
                  style={{
                    fontSize: 13,
                    color: "#6B21A8",
                  }}
                >
                  Function: {relay.function}
                </Text>
                {relay.pinout && (
                  <Text
                    style={{
                      fontSize: 12,
                      color: "#7C3AED",
                      marginTop: 4,
                      fontFamily: "Courier",
                    }}
                  >
                    {relay.pinout}
                  </Text>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Safety Warnings */}
        {diagram.safetyWarnings && (
          <View
            style={{
              backgroundColor: "#FEE2E2",
              borderRadius: 12,
              padding: 16,
              marginBottom: 16,
            }}
          >
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: "#7F1D1D",
                marginBottom: 12,
              }}
            >
              Safety Warnings
            </Text>
            {diagram.safetyWarnings.map((warning, index) => (
              <View
                key={index}
                style={{
                  flexDirection: "row",
                  alignItems: "flex-start",
                  marginBottom: 8,
                }}
              >
                <Text
                  style={{
                    fontSize: 16,
                    color: "#DC2626",
                    marginRight: 8,
                  }}
                >
                  •
                </Text>
                <Text
                  style={{
                    flex: 1,
                    fontSize: 14,
                    color: "#7F1D1D",
                    lineHeight: 20,
                  }}
                >
                  {warning}
                </Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}
