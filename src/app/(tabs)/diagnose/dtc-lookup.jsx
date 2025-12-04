import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Search, ArrowLeft } from "lucide-react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";

export default function DtcLookupScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [dtcCode, setDtcCode] = useState("");
  const [showResult, setShowResult] = useState(false);

  const handleLookup = () => {
    if (dtcCode.trim()) {
      setShowResult(true);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#f0f9ff" }}>
      <StatusBar style="light" />

      {/* Header */}
      <LinearGradient
        colors={["#1e40af", "#3b82f6"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          paddingTop: insets.top + 20,
          paddingBottom: 24,
          paddingHorizontal: 20,
        }}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: "rgba(255,255,255,0.2)",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 16,
          }}
        >
          <ArrowLeft size={24} color="#fff" />
        </TouchableOpacity>

        <Text
          style={{
            fontSize: 28,
            fontWeight: "700",
            color: "#fff",
            marginBottom: 6,
          }}
        >
          DTC Code Lookup
        </Text>
        <Text
          style={{
            fontSize: 16,
            color: "#bfdbfe",
          }}
        >
          Search and view detailed OBD-II trouble codes
        </Text>
      </LinearGradient>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingTop: 20,
          paddingBottom: insets.bottom + 20,
          paddingHorizontal: 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Search Card */}
        <View
          style={{
            backgroundColor: "#ffffff",
            borderRadius: 16,
            padding: 20,
            marginBottom: 16,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            elevation: 3,
          }}
        >
          <Text
            style={{
              fontSize: 18,
              fontWeight: "700",
              color: "#1e293b",
              marginBottom: 4,
            }}
          >
            Enter Trouble Code
          </Text>
          <Text
            style={{
              fontSize: 14,
              color: "#64748b",
              marginBottom: 16,
            }}
          >
            Enter a diagnostic trouble code to see details
          </Text>

          <View style={{ marginBottom: 12 }}>
            <TextInput
              style={{
                backgroundColor: "#f8fafc",
                borderRadius: 12,
                paddingHorizontal: 16,
                paddingVertical: 14,
                fontSize: 16,
                color: "#1e293b",
                borderWidth: 1,
                borderColor: "#e2e8f0",
              }}
              placeholder="Enter DTC Code (P0300, etc.)"
              placeholderTextColor="#94a3b8"
              value={dtcCode}
              onChangeText={setDtcCode}
              autoCapitalize="characters"
              autoCorrect={false}
            />
          </View>

          <TouchableOpacity
            style={{
              backgroundColor: "#3b82f6",
              borderRadius: 12,
              paddingVertical: 14,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
            onPress={handleLookup}
            activeOpacity={0.8}
          >
            <Search size={20} color="#ffffff" />
            <Text
              style={{
                color: "#ffffff",
                fontSize: 16,
                fontWeight: "600",
              }}
            >
              Look Up Code
            </Text>
          </TouchableOpacity>
        </View>

        {/* Results Card */}
        {showResult && dtcCode.trim() && (
          <View
            style={{
              backgroundColor: "#ffffff",
              borderRadius: 16,
              padding: 20,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 8,
              elevation: 3,
            }}
          >
            <View
              style={{
                backgroundColor: "#f0f9ff",
                borderRadius: 12,
                padding: 16,
                borderWidth: 1,
                borderColor: "#bfdbfe",
              }}
            >
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "700",
                  color: "#1e40af",
                  marginBottom: 12,
                }}
              >
                Code: {dtcCode.toUpperCase()}
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  color: "#475569",
                  lineHeight: 20,
                  marginBottom: 12,
                }}
              >
                <Text style={{ fontWeight: "600" }}>Definition:</Text>{" "}
                Random/Multiple Cylinder Misfire Detected
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  color: "#475569",
                  lineHeight: 20,
                  marginBottom: 12,
                }}
              >
                <Text style={{ fontWeight: "600" }}>Common Causes:</Text>{" "}
                Ignition coils, spark plugs, fuel injectors, or vacuum leaks
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  color: "#475569",
                  lineHeight: 20,
                }}
              >
                <Text style={{ fontWeight: "600" }}>Severity:</Text> Moderate -
                Address soon to prevent engine damage
              </Text>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
