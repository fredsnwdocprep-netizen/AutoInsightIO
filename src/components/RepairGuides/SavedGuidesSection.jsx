import { View, Text, TouchableOpacity } from "react-native";
import { Star, ChevronUp, ChevronDown } from "lucide-react-native";
import GuideCard from "./GuideCard";

export function SavedGuidesSection({
  savedGuides,
  showSavedSection,
  onToggleSection,
  onGuidePress,
  onToggleSave,
}) {
  if (savedGuides.length === 0) {
    return null;
  }

  return (
    <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
      <TouchableOpacity
        onPress={onToggleSection}
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "#fff",
          borderRadius: 16,
          padding: 16,
          marginBottom: 12,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.05,
          shadowRadius: 4,
          elevation: 2,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Star size={20} color="#FCD34D" fill="#FCD34D" strokeWidth={2} />
          <Text
            style={{
              fontSize: 18,
              fontWeight: "700",
              color: "#1f2937",
              marginLeft: 8,
            }}
          >
            Saved Guides ({savedGuides.length})
          </Text>
        </View>
        {showSavedSection ? (
          <ChevronUp size={20} color="#6b7280" />
        ) : (
          <ChevronDown size={20} color="#6b7280" />
        )}
      </TouchableOpacity>

      {showSavedSection && (
        <View style={{ gap: 12, marginBottom: 20 }}>
          {savedGuides.map((guide) => (
            <GuideCard
              key={guide.id}
              guide={guide}
              onPress={() => onGuidePress(guide.id)}
              onToggleSave={onToggleSave}
              isSaved={true}
            />
          ))}
        </View>
      )}
    </View>
  );
}
