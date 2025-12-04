import { View, Text } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Brain } from "lucide-react-native";

export function DiagnosticHeader({ insets }) {
  return (
    <LinearGradient
      colors={["#1e3a8a", "#2563eb", "#0891b2"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{
        paddingTop: insets.top + 20,
        paddingBottom: 32,
        paddingHorizontal: 20,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 12,
        }}
      >
        <View
          style={{
            width: 56,
            height: 56,
            borderRadius: 16,
            backgroundColor: "rgba(255,255,255,0.2)",
            alignItems: "center",
            justifyContent: "center",
            marginRight: 16,
          }}
        >
          <Brain size={32} color="#fff" strokeWidth={2.5} />
        </View>
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontSize: 32,
              fontWeight: "bold",
              color: "#fff",
              marginBottom: 4,
            }}
          >
            AI Diagnostics
          </Text>
          <Text style={{ fontSize: 16, color: "#93c5fd" }}>
            Smart vehicle analysis powered by AI
          </Text>
        </View>
      </View>
    </LinearGradient>
  );
}
