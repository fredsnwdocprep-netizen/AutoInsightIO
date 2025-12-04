import { View, Text, TouchableOpacity } from "react-native";
import {
  ChevronRight,
  Star,
  Zap,
  Clock,
  DollarSign,
} from "lucide-react-native";

function getDifficultyColor(difficulty) {
  switch (difficulty) {
    case "Easy":
      return "#059669";
    case "Moderate":
      return "#D97706";
    case "Difficult":
      return "#DC2626";
    default:
      return "#6b7280";
  }
}

export default function GuideCard({ guide, onPress, onToggleSave, isSaved }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "flex-start",
          justifyContent: "space-between",
          marginBottom: 8,
        }}
      >
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontSize: 17,
              fontWeight: "600",
              color: "#1f2937",
              marginBottom: 4,
            }}
          >
            {guide.title}
          </Text>
          <Text
            style={{
              fontSize: 13,
              color: "#6b7280",
              marginBottom: 8,
            }}
          >
            {guide.system}
          </Text>
        </View>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
          }}
        >
          <TouchableOpacity
            onPress={(e) => {
              e.stopPropagation();
              onToggleSave(guide);
            }}
          >
            <Star
              size={24}
              color={isSaved ? "#FCD34D" : "#d1d5db"}
              fill={isSaved ? "#FCD34D" : "transparent"}
              strokeWidth={2}
            />
          </TouchableOpacity>
          <ChevronRight size={24} color="#d1d5db" />
        </View>
      </View>

      {/* Badges */}
      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 8,
        }}
      >
        <View
          style={{
            backgroundColor: getDifficultyColor(guide.difficulty) + "15",
            paddingHorizontal: 10,
            paddingVertical: 4,
            borderRadius: 8,
            flexDirection: "row",
            alignItems: "center",
            gap: 4,
          }}
        >
          <Zap
            size={12}
            color={getDifficultyColor(guide.difficulty)}
            strokeWidth={2.5}
          />
          <Text
            style={{
              fontSize: 12,
              fontWeight: "600",
              color: getDifficultyColor(guide.difficulty),
            }}
          >
            {guide.difficulty}
          </Text>
        </View>

        <View
          style={{
            backgroundColor: "#E0F2FE",
            paddingHorizontal: 10,
            paddingVertical: 4,
            borderRadius: 8,
            flexDirection: "row",
            alignItems: "center",
            gap: 4,
          }}
        >
          <Clock size={12} color="#0891b2" strokeWidth={2.5} />
          <Text
            style={{
              fontSize: 12,
              fontWeight: "600",
              color: "#0891b2",
            }}
          >
            {guide.estimatedTime}
          </Text>
        </View>

        <View
          style={{
            backgroundColor: "#D1FAE5",
            paddingHorizontal: 10,
            paddingVertical: 4,
            borderRadius: 8,
            flexDirection: "row",
            alignItems: "center",
            gap: 4,
          }}
        >
          <DollarSign size={12} color="#059669" strokeWidth={2.5} />
          <Text
            style={{
              fontSize: 12,
              fontWeight: "600",
              color: "#059669",
            }}
          >
            {guide.costRange}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}
