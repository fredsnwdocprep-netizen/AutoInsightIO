import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import {
  Camera,
  Settings,
  Search,
  Wrench,
  Zap,
  Activity,
  FileText,
  Gauge,
  Car,
  AlertTriangle,
  BookOpen,
  Store,
  Sparkles,
} from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

export default function HomePage() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const circleIcons = [
    { Icon: Settings, top: 80, left: "50%", translateX: -20 },
    { Icon: Search, top: 160, right: 80 },
    { Icon: Wrench, top: 260, right: 60 },
    { Icon: Gauge, bottom: 210, right: 90 },
    { Icon: FileText, bottom: 150, left: "50%", translateX: -20 },
    { Icon: Activity, bottom: 210, left: 80 },
    { Icon: Zap, top: 260, left: 60 },
    { Icon: Camera, top: 160, left: 80 },
  ];

  const features = [
    {
      icon: Sparkles,
      iconBg: "#10b981",
      title: "Part Identifier",
      description: "AI-powered part recognition",
      route: "/part-identifier",
    },
    {
      icon: AlertTriangle,
      iconBg: "#EA580C",
      title: "Diagnostics",
      description: "AI-powered trouble diagnosis",
      route: "/diagnose",
    },
    {
      icon: Car,
      iconBg: "#0891b2",
      title: "My Garage",
      description: "Manage your vehicles",
      route: "/garage",
    },
    {
      icon: Store,
      iconBg: "#7c3aed",
      title: "Parts Stores",
      description: "Find auto parts retailers",
      route: "/parts-stores",
    },
    {
      icon: Wrench,
      iconBg: "#D97706",
      title: "Repair Guides",
      description: "Step-by-step service manuals",
      route: "/(tabs)/repair-guides",
    },
  ];

  return (
    <View style={{ flex: 1 }}>
      <StatusBar style="light" />
      <LinearGradient
        colors={["#1e3a8a", "#0891b2", "#14b8a6"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ flex: 1 }}
      >
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{
            paddingTop: insets.top + 40,
            paddingBottom: insets.bottom + 20,
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={{ alignItems: "center", marginBottom: 60 }}>
            <Text
              style={{
                fontSize: 42,
                fontWeight: "bold",
                color: "#fff",
                marginBottom: 8,
              }}
            >
              AutoInsight IO
            </Text>
            <Text style={{ fontSize: 18, color: "#93c5fd" }}>
              Smart Automotive Diagnostics
            </Text>
          </View>

          {/* Circular Icon Layout */}
          <View
            style={{
              height: 400,
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 40,
            }}
          >
            {/* Circle border */}
            <View
              style={{
                position: "absolute",
                width: 320,
                height: 320,
                borderRadius: 160,
                borderWidth: 1,
                borderColor: "rgba(255,255,255,0.2)",
              }}
            />

            {/* Center car icon */}
            <View
              style={{
                width: 100,
                height: 100,
                borderRadius: 50,
                backgroundColor: "rgba(6,182,212,0.3)",
                alignItems: "center",
                justifyContent: "center",
                borderWidth: 2,
                borderColor: "#06b6d4",
              }}
            >
              <Car size={50} color="#06b6d4" strokeWidth={1.5} />
            </View>

            {/* Icons around circle */}
            {circleIcons.map(
              ({ Icon, top, bottom, left, right, translateX }, index) => (
                <View
                  key={index}
                  style={{
                    position: "absolute",
                    top,
                    bottom,
                    left: typeof left === "string" ? left : left,
                    right,
                    transform: translateX ? [{ translateX }] : undefined,
                  }}
                >
                  <View
                    style={{
                      width: 40,
                      height: 40,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Icon size={28} color="#06b6d4" strokeWidth={1.5} />
                  </View>
                </View>
              ),
            )}

            {/* Decorative dots */}
            <View
              style={{
                position: "absolute",
                top: 200,
                right: 100,
                width: 8,
                height: 8,
                borderRadius: 4,
                backgroundColor: "rgba(6,182,212,0.5)",
              }}
            />
            <View
              style={{
                position: "absolute",
                bottom: 120,
                left: 110,
                width: 12,
                height: 12,
                borderRadius: 6,
                backgroundColor: "rgba(20,184,166,0.5)",
              }}
            />
          </View>

          {/* Bottom Card with Feature Grid */}
          <View
            style={{
              backgroundColor: "#f3f4f6",
              borderTopLeftRadius: 32,
              borderTopRightRadius: 32,
              paddingTop: 32,
              paddingHorizontal: 24,
              paddingBottom: 40,
              minHeight: 500,
            }}
          >
            <Text
              style={{
                fontSize: 28,
                fontWeight: "bold",
                color: "#1f2937",
                textAlign: "center",
                marginBottom: 8,
              }}
            >
              Explore Features
            </Text>
            <View
              style={{
                width: 80,
                height: 4,
                backgroundColor: "#06b6d4",
                alignSelf: "center",
                borderRadius: 2,
                marginBottom: 32,
              }}
            />

            {/* Feature Cards Grid */}
            <View style={{ gap: 16 }}>
              {features.map((feature, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => router.push(feature.route)}
                  style={{
                    backgroundColor: "#fff",
                    borderRadius: 24,
                    padding: 20,
                    flexDirection: "row",
                    alignItems: "center",
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.1,
                    shadowRadius: 8,
                    elevation: 3,
                  }}
                >
                  <View
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 16,
                      backgroundColor: feature.iconBg,
                      alignItems: "center",
                      justifyContent: "center",
                      marginRight: 16,
                    }}
                  >
                    <feature.icon size={28} color="#fff" strokeWidth={2} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text
                      style={{
                        fontSize: 18,
                        fontWeight: "600",
                        color: "#1f2937",
                        marginBottom: 4,
                      }}
                    >
                      {feature.title}
                    </Text>
                    <Text style={{ fontSize: 14, color: "#6b7280" }}>
                      {feature.description}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </View>
  );
}
