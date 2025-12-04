import { View, Text, ActivityIndicator } from "react-native";
import { Wrench } from "lucide-react-native";
import GuideCard from "./GuideCard";

export function GuidesList({
  guides,
  loading,
  onGuidePress,
  onToggleSave,
  isGuideSaved,
}) {
  return (
    <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
      <Text
        style={{
          fontSize: 20,
          fontWeight: "700",
          color: "#1f2937",
          marginBottom: 16,
        }}
      >
        Available Guides ({guides.length})
      </Text>

      {loading ? (
        <View
          style={{
            alignItems: "center",
            justifyContent: "center",
            paddingVertical: 40,
          }}
        >
          <ActivityIndicator size="large" color="#0891b2" />
          <Text style={{ marginTop: 12, fontSize: 15, color: "#6b7280" }}>
            Loading repair guides...
          </Text>
        </View>
      ) : guides.length === 0 ? (
        <View
          style={{
            backgroundColor: "#fff",
            borderRadius: 16,
            padding: 24,
            alignItems: "center",
          }}
        >
          <Wrench size={48} color="#d1d5db" strokeWidth={1.5} />
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: "#6b7280",
              marginTop: 12,
            }}
          >
            No guides found for this vehicle
          </Text>
          <Text
            style={{
              fontSize: 14,
              color: "#9ca3af",
              marginTop: 4,
              textAlign: "center",
            }}
          >
            Try adjusting your search or filters
          </Text>
        </View>
      ) : (
        <View style={{ gap: 12 }}>
          {guides.map((guide) => (
            <GuideCard
              key={guide.id}
              guide={guide}
              onPress={() => onGuidePress(guide.id)}
              onToggleSave={onToggleSave}
              isSaved={isGuideSaved(guide.id)}
            />
          ))}
        </View>
      )}
    </View>
  );
}
