import { View, Text } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export function RepairGuideHeader({ insets }) {
  return (
    <LinearGradient
      colors={["#1e3a8a", "#0891b2"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{
        paddingTop: insets.top + 16,
        paddingBottom: 24,
        paddingHorizontal: 20,
      }}
    >
      <Text
        style={{
          fontSize: 32,
          fontWeight: "bold",
          color: "#fff",
          marginBottom: 8,
        }}
      >
        Repair Guides
      </Text>
      <Text style={{ fontSize: 16, color: "#93c5fd" }}>
        Vehicle-specific service manuals
      </Text>
    </LinearGradient>
  );
}
