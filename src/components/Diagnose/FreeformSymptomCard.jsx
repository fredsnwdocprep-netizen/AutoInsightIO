import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MessageCircle, Brain, Sparkles } from "lucide-react-native";

export function FreeformSymptomCard({
  freeformSymptoms,
  setFreeformSymptoms,
  loading,
  handleDiagnoseProblem,
}) {
  return (
    <>
      <View
        style={{
          backgroundColor: "#fff",
          borderRadius: 20,
          padding: 24,
          shadowColor: "#0891b2",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.12,
          shadowRadius: 12,
          elevation: 5,
          marginBottom: 20,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 16,
          }}
        >
          <MessageCircle size={24} color="#0891b2" strokeWidth={2.5} />
          <Text
            style={{
              fontSize: 20,
              fontWeight: "700",
              color: "#1e293b",
              marginLeft: 12,
            }}
          >
            Describe Your Problem
          </Text>
        </View>

        <Text
          style={{
            fontSize: 14,
            color: "#64748b",
            marginBottom: 16,
            lineHeight: 20,
          }}
        >
          Tell us what's happening with your vehicle in your own words. Be as
          detailed as possible.
        </Text>

        <View style={{ position: "relative" }}>
          <TextInput
            placeholder="Example: My car shakes when I brake at highway speeds. The steering wheel vibrates and I hear a grinding noise from the front wheels. It started last week after driving through a pothole..."
            placeholderTextColor="#cbd5e1"
            value={freeformSymptoms}
            onChangeText={setFreeformSymptoms}
            multiline
            textAlignVertical="top"
            style={{
              backgroundColor: "#f8fafc",
              borderRadius: 16,
              paddingHorizontal: 18,
              paddingTop: 16,
              paddingBottom: 16,
              fontSize: 15,
              color: "#1e293b",
              borderWidth: 2,
              borderColor: freeformSymptoms ? "#0891b2" : "#e2e8f0",
              minHeight: 160,
            }}
          />
        </View>

        {/* Character count */}
        {freeformSymptoms.length > 0 && (
          <Text
            style={{
              fontSize: 12,
              color: freeformSymptoms.length >= 10 ? "#10b981" : "#f59e0b",
              marginTop: 8,
              textAlign: "right",
            }}
          >
            {freeformSymptoms.length} characters
            {freeformSymptoms.length < 10 && ` (minimum 10)`}
          </Text>
        )}
      </View>

      {/* Diagnose Button */}
      <TouchableOpacity
        onPress={handleDiagnoseProblem}
        disabled={
          loading || !freeformSymptoms.trim() || freeformSymptoms.length < 10
        }
        activeOpacity={0.9}
        style={{
          borderRadius: 20,
          overflow: "hidden",
          shadowColor: "#0891b2",
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.4,
          shadowRadius: 16,
          elevation: 8,
          marginBottom: 20,
        }}
      >
        <LinearGradient
          colors={
            loading || !freeformSymptoms.trim() || freeformSymptoms.length < 10
              ? ["#cbd5e1", "#94a3b8"]
              : ["#0891b2", "#06b6d4", "#14b8a6"]
          }
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            paddingVertical: 22,
            paddingHorizontal: 24,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {loading ? (
            <>
              <ActivityIndicator color="#fff" size="large" />
              <Text
                style={{
                  color: "#fff",
                  fontSize: 20,
                  fontWeight: "700",
                  marginLeft: 16,
                }}
              >
                Analyzing Problem...
              </Text>
            </>
          ) : (
            <>
              <Brain size={28} color="#fff" strokeWidth={2.5} />
              <Text
                style={{
                  color: "#fff",
                  fontSize: 20,
                  fontWeight: "700",
                  marginLeft: 12,
                  flex: 1,
                  textAlign: "center",
                }}
              >
                Diagnose Problem
              </Text>
              <Sparkles size={28} color="#fff" strokeWidth={2.5} />
            </>
          )}
        </LinearGradient>
      </TouchableOpacity>
    </>
  );
}
