import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Animated,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useState, useRef, useEffect } from "react";
import {
  ChevronLeft,
  Bookmark,
  ChevronDown,
  CheckCircle2,
  AlertTriangle,
  Wrench,
  Clock,
  DollarSign,
  Zap,
  Shield,
  MapPin,
  Settings,
  Lightbulb,
  XCircle,
  CircuitBoard,
  Star,
} from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";
import useVehicleStore from "@/store/vehicleStore";
import useGuideStore from "@/store/guideStore";

// CollapsibleSection Component
function CollapsibleSection({
  title,
  icon: Icon,
  iconColor,
  children,
  defaultOpen = false,
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const animatedHeight = useRef(
    new Animated.Value(defaultOpen ? 1 : 0),
  ).current;

  const toggleSection = () => {
    const toValue = isOpen ? 0 : 1;
    Animated.spring(animatedHeight, {
      toValue,
      useNativeDriver: false,
      tension: 50,
      friction: 8,
    }).start();
    setIsOpen(!isOpen);
  };

  const rotation = animatedHeight.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "180deg"],
  });

  return (
    <View style={{ marginBottom: 12 }}>
      <Pressable
        onPress={toggleSection}
        style={({ pressed }) => ({
          backgroundColor: pressed ? "#f3f4f6" : "#fff",
          borderRadius: 16,
          padding: 16,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.05,
          shadowRadius: 4,
          elevation: 2,
        })}
      >
        <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
          <View
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              backgroundColor: iconColor + "15",
              alignItems: "center",
              justifyContent: "center",
              marginRight: 12,
            }}
          >
            <Icon size={20} color={iconColor} strokeWidth={2} />
          </View>
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: "#1f2937",
              flex: 1,
            }}
          >
            {title}
          </Text>
        </View>
        <Animated.View style={{ transform: [{ rotate: rotation }] }}>
          <ChevronDown size={20} color="#6b7280" />
        </Animated.View>
      </Pressable>

      <Animated.View
        style={{
          maxHeight: animatedHeight.interpolate({
            inputRange: [0, 1],
            outputRange: [0, 2000],
          }),
          opacity: animatedHeight,
          overflow: "hidden",
        }}
      >
        <View
          style={{
            backgroundColor: "#fff",
            borderBottomLeftRadius: 16,
            borderBottomRightRadius: 16,
            padding: 16,
            paddingTop: 8,
            marginTop: -12,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.05,
            shadowRadius: 4,
            elevation: 1,
          }}
        >
          {children}
        </View>
      </Animated.View>
    </View>
  );
}

// Badge Component
function Badge({ label, color, icon: Icon }) {
  return (
    <View
      style={{
        backgroundColor: color + "15",
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
      }}
    >
      {Icon && <Icon size={14} color={color} strokeWidth={2.5} />}
      <Text
        style={{
          color: color,
          fontSize: 13,
          fontWeight: "600",
        }}
      >
        {label}
      </Text>
    </View>
  );
}

export default function RepairGuideViewer() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams();
  const [guideData, setGuideData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Get vehicle from global store
  const selectedVehicle = useVehicleStore((state) => state.selectedVehicle);
  const getVehicleParams = useVehicleStore((state) => state.getVehicleParams);

  // Get guide store methods
  const isGuideSaved = useGuideStore((state) => state.isGuideSaved);
  const toggleSaveGuide = useGuideStore((state) => state.toggleSaveGuide);
  const loadSavedGuides = useGuideStore((state) => state.loadSavedGuides);

  useEffect(() => {
    loadSavedGuides();
  }, []);

  useEffect(() => {
    async function fetchGuideData() {
      try {
        setLoading(true);
        setError(null);

        // Build URL with vehicle parameters if available
        let url = `/api/repair-guides/${params.id}`;
        const vehicleParams = getVehicleParams();

        if (Object.keys(vehicleParams).length > 0) {
          const queryParams = new URLSearchParams(vehicleParams);
          url += `?${queryParams.toString()}`;
        }

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("Failed to load repair guide");
        }

        const data = await response.json();

        if (data.success && data.guide) {
          setGuideData(data.guide);
        } else {
          throw new Error("Invalid guide data");
        }
      } catch (err) {
        console.error("Error fetching repair guide:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    if (params.id) {
      fetchGuideData();
    }
  }, [params.id, selectedVehicle]);

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Easy":
        return "#059669";
      case "Moderate":
        return "#D97706";
      case "Difficult":
        return "#DC2626";
      case "Professional Required":
        return "#7C3AED";
      default:
        return "#6b7280";
    }
  };

  // Loading state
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
        <ActivityIndicator size="large" color="#0891b2" />
        <Text style={{ marginTop: 16, fontSize: 16, color: "#6b7280" }}>
          Loading repair guide...
        </Text>
      </View>
    );
  }

  // Error state
  if (error || !guideData) {
    return (
      <View style={{ flex: 1, backgroundColor: "#f9fafb" }}>
        <StatusBar style="light" />
        <LinearGradient
          colors={["#1e3a8a", "#0891b2"]}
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
            Repair Guide Not Found
          </Text>
          <Text
            style={{
              fontSize: 15,
              color: "#6b7280",
              marginTop: 8,
              textAlign: "center",
            }}
          >
            {error || "This repair guide could not be loaded."}
          </Text>
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              marginTop: 24,
              backgroundColor: "#0891b2",
              paddingHorizontal: 24,
              paddingVertical: 12,
              borderRadius: 12,
            }}
          >
            <Text style={{ color: "#fff", fontSize: 16, fontWeight: "600" }}>
              Go Back
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const isSaved = isGuideSaved(guideData?.id);

  return (
    <View style={{ flex: 1, backgroundColor: "#f9fafb" }}>
      <StatusBar style="light" />

      {/* Header with Gradient */}
      <LinearGradient
        colors={["#1e3a8a", "#0891b2"]}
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
            Repair Guide
          </Text>

          <TouchableOpacity
            onPress={() => toggleSaveGuide(guideData)}
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              backgroundColor: "rgba(255,255,255,0.2)",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Star
              size={22}
              color={isSaved ? "#FCD34D" : "#fff"}
              fill={isSaved ? "#FCD34D" : "transparent"}
              strokeWidth={2}
            />
          </TouchableOpacity>
        </View>

        {/* Title Card */}
        <View
          style={{
            backgroundColor: "rgba(255,255,255,0.95)",
            borderRadius: 16,
            padding: 20,
          }}
        >
          <Text
            style={{
              fontSize: 24,
              fontWeight: "bold",
              color: "#1f2937",
              marginBottom: 8,
            }}
          >
            {guideData.title}
          </Text>

          <Text
            style={{
              fontSize: 15,
              color: "#6b7280",
              marginBottom: 16,
            }}
          >
            {guideData.vehicleInfo}
          </Text>

          {/* Badges */}
          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              gap: 8,
            }}
          >
            <Badge
              label={guideData.difficulty}
              color={getDifficultyColor(guideData.difficulty)}
              icon={Zap}
            />
            <Badge
              label={guideData.estimatedTimeDisplay}
              color="#0891b2"
              icon={Clock}
            />
            <Badge
              label={guideData.costRange}
              color="#059669"
              icon={DollarSign}
            />
            <Badge label={guideData.system} color="#7c3aed" icon={Settings} />
          </View>
        </View>
      </LinearGradient>

      {/* Content */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          padding: 20,
          paddingBottom: insets.bottom + 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Overview Section */}
        <CollapsibleSection
          title="Overview"
          icon={CheckCircle2}
          iconColor="#0891b2"
          defaultOpen={true}
        >
          <Text
            style={{
              fontSize: 15,
              color: "#4b5563",
              lineHeight: 24,
            }}
          >
            {guideData.overview}
          </Text>
        </CollapsibleSection>

        {/* Symptoms Section */}
        <CollapsibleSection
          title="Symptoms"
          icon={AlertTriangle}
          iconColor="#EA580C"
          defaultOpen={false}
        >
          {guideData.symptoms.map((symptom, index) => (
            <View
              key={index}
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
                marginBottom: 12,
              }}
            >
              <View
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: 3,
                  backgroundColor: "#EA580C",
                  marginTop: 8,
                  marginRight: 12,
                }}
              />
              <Text
                style={{
                  flex: 1,
                  fontSize: 15,
                  color: "#4b5563",
                  lineHeight: 24,
                }}
              >
                {symptom}
              </Text>
            </View>
          ))}
        </CollapsibleSection>

        {/* Step-by-Step Instructions */}
        <CollapsibleSection
          title="Step-by-Step Instructions"
          icon={CheckCircle2}
          iconColor="#059669"
          defaultOpen={false}
        >
          {guideData.steps.map((stepObj, index) => (
            <View
              key={index}
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
                marginBottom: 16,
              }}
            >
              <View
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 14,
                  backgroundColor: "#059669",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 12,
                }}
              >
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: "600",
                    color: "#fff",
                  }}
                >
                  {stepObj.step}
                </Text>
              </View>
              <Text
                style={{
                  flex: 1,
                  fontSize: 15,
                  color: "#4b5563",
                  lineHeight: 24,
                }}
              >
                {stepObj.instruction}
              </Text>
            </View>
          ))}
        </CollapsibleSection>

        {/* Tools Needed */}
        <CollapsibleSection
          title="Tools Needed"
          icon={Wrench}
          iconColor="#2563EB"
          defaultOpen={false}
        >
          {guideData.tools.map((tool, index) => (
            <View
              key={index}
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <CheckCircle2 size={18} color="#2563EB" strokeWidth={2.5} />
              <Text
                style={{
                  flex: 1,
                  fontSize: 15,
                  color: "#4b5563",
                  marginLeft: 12,
                  lineHeight: 24,
                }}
              >
                {tool}
              </Text>
            </View>
          ))}
        </CollapsibleSection>

        {/* Parts Needed */}
        <CollapsibleSection
          title="Parts Needed"
          icon={Settings}
          iconColor="#7c3aed"
          defaultOpen={false}
        >
          {guideData.parts.map((part, index) => (
            <View
              key={index}
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <CheckCircle2 size={18} color="#7c3aed" strokeWidth={2.5} />
              <Text
                style={{
                  flex: 1,
                  fontSize: 15,
                  color: "#4b5563",
                  marginLeft: 12,
                  lineHeight: 24,
                }}
              >
                {part}
              </Text>
            </View>
          ))}
        </CollapsibleSection>

        {/* Torque Specifications */}
        <CollapsibleSection
          title="Torque Specifications"
          icon={Zap}
          iconColor="#D97706"
          defaultOpen={false}
        >
          {guideData.torqueSpecs.map((spec, index) => (
            <View
              key={index}
              style={{
                backgroundColor: "#FEF3C7",
                padding: 12,
                borderRadius: 8,
                marginBottom: 8,
                borderLeftWidth: 3,
                borderLeftColor: "#D97706",
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  color: "#78350F",
                  fontWeight: "600",
                  marginBottom: 4,
                }}
              >
                {spec.component}
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  color: "#78350F",
                }}
              >
                {spec.torque}
              </Text>
            </View>
          ))}
        </CollapsibleSection>

        {/* Wiring Diagram Viewer */}
        {guideData.wiringDiagram && (
          <CollapsibleSection
            title="Wiring Diagrams"
            icon={CircuitBoard}
            iconColor="#EC4899"
            defaultOpen={false}
          >
            <View
              style={{
                backgroundColor: "#1f2937",
                borderRadius: 12,
                padding: 16,
              }}
            >
              <Text
                style={{
                  fontSize: 13,
                  color: "#10b981",
                  fontFamily: "Courier",
                  lineHeight: 20,
                }}
              >
                {guideData.wiringDiagram}
              </Text>
            </View>
          </CollapsibleSection>
        )}

        {/* Component Location Maps */}
        {guideData.componentLocations && (
          <CollapsibleSection
            title="Component Locations"
            icon={MapPin}
            iconColor="#14b8a6"
            defaultOpen={false}
          >
            {Object.entries(guideData.componentLocations).map(
              ([location, description], index) => {
                if (description && description !== "N/A for this repair") {
                  return (
                    <View
                      key={index}
                      style={{
                        backgroundColor: "#f0fdfa",
                        padding: 12,
                        borderRadius: 8,
                        marginBottom: 8,
                        borderLeftWidth: 3,
                        borderLeftColor: "#14b8a6",
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 14,
                          color: "#0f766e",
                          fontWeight: "600",
                          marginBottom: 4,
                          textTransform: "capitalize",
                        }}
                      >
                        {location.replace(/([A-Z])/g, " $1").trim()}
                      </Text>
                      <Text
                        style={{
                          fontSize: 14,
                          color: "#134e4a",
                        }}
                      >
                        {description}
                      </Text>
                    </View>
                  );
                }
                return null;
              },
            )}
          </CollapsibleSection>
        )}

        {/* Safety Warnings */}
        <CollapsibleSection
          title="Safety Warnings"
          icon={Shield}
          iconColor="#DC2626"
          defaultOpen={true}
        >
          {guideData.safetyWarnings.map((warning, index) => (
            <View
              key={index}
              style={{
                backgroundColor: "#FEE2E2",
                padding: 12,
                borderRadius: 8,
                marginBottom: 8,
                flexDirection: "row",
                alignItems: "flex-start",
                borderLeftWidth: 4,
                borderLeftColor: "#DC2626",
              }}
            >
              <Shield
                size={18}
                color="#DC2626"
                strokeWidth={2.5}
                style={{ marginTop: 2 }}
              />
              <Text
                style={{
                  flex: 1,
                  fontSize: 14,
                  color: "#7F1D1D",
                  marginLeft: 10,
                  lineHeight: 22,
                  fontWeight: "500",
                }}
              >
                {warning}
              </Text>
            </View>
          ))}
        </CollapsibleSection>

        {/* Common Mistakes */}
        <CollapsibleSection
          title="Common Mistakes to Avoid"
          icon={XCircle}
          iconColor="#DC2626"
          defaultOpen={false}
        >
          {guideData.commonMistakes.map((mistake, index) => (
            <View
              key={index}
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
                marginBottom: 12,
              }}
            >
              <XCircle
                size={18}
                color="#DC2626"
                strokeWidth={2.5}
                style={{ marginTop: 2 }}
              />
              <Text
                style={{
                  flex: 1,
                  fontSize: 15,
                  color: "#4b5563",
                  marginLeft: 12,
                  lineHeight: 24,
                }}
              >
                {mistake}
              </Text>
            </View>
          ))}
        </CollapsibleSection>

        {/* Tips for Success */}
        <CollapsibleSection
          title="Tips for Successful Repair"
          icon={Lightbulb}
          iconColor="#FCD34D"
          defaultOpen={false}
        >
          {guideData.tips.map((tip, index) => (
            <View
              key={index}
              style={{
                backgroundColor: "#FFFBEB",
                padding: 12,
                borderRadius: 8,
                marginBottom: 8,
                flexDirection: "row",
                alignItems: "flex-start",
                borderLeftWidth: 3,
                borderLeftColor: "#F59E0B",
              }}
            >
              <Lightbulb
                size={18}
                color="#F59E0B"
                strokeWidth={2.5}
                style={{ marginTop: 2 }}
              />
              <Text
                style={{
                  flex: 1,
                  fontSize: 14,
                  color: "#78350F",
                  marginLeft: 10,
                  lineHeight: 22,
                }}
              >
                {tip}
              </Text>
            </View>
          ))}
        </CollapsibleSection>
      </ScrollView>
    </View>
  );
}
