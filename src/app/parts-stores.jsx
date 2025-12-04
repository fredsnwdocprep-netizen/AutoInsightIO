import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { ChevronLeft } from "lucide-react-native";
import { useRouter } from "expo-router";
import {
  OReilly,
  AutoZone,
  NAPA,
  AdvanceAutoParts,
  RockAuto,
  TireRack,
} from "@/components/StoreIcons";

export default function PartsStoresPage() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const stores = [
    { Component: OReilly, name: "O'Reilly Auto Parts", badge: "Popular" },
    { Component: AutoZone, name: "AutoZone", badge: "Nearby" },
    { Component: NAPA, name: "NAPA Auto Parts", badge: "Premium" },
    { Component: AdvanceAutoParts, name: "Advance Auto Parts", badge: null },
    { Component: RockAuto, name: "RockAuto", badge: "Online" },
    { Component: TireRack, name: "Tire Rack", badge: "Tires" },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: "#0f172a" }}>
      <StatusBar style="light" />

      {/* Header with gradient */}
      <View
        style={{
          paddingTop: insets.top + 16,
          paddingBottom: 20,
          paddingHorizontal: 20,
          backgroundColor: "#1e293b",
          borderBottomWidth: 1,
          borderBottomColor: "rgba(148, 163, 184, 0.1)",
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              backgroundColor: "rgba(100, 116, 139, 0.2)",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ChevronLeft size={24} color="#fff" strokeWidth={2} />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontSize: 28,
                fontWeight: "bold",
                color: "#fff",
                letterSpacing: -0.5,
              }}
            >
              Parts Stores
            </Text>
            <Text style={{ fontSize: 14, color: "#94a3b8", marginTop: 2 }}>
              Find parts at trusted retailers
            </Text>
          </View>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          padding: 20,
          paddingBottom: insets.bottom + 100,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Store Grid */}
        <View style={{ gap: 16 }}>
          {stores.map((store, index) => (
            <View
              key={index}
              style={{
                backgroundColor: "#1e293b",
                borderRadius: 20,
                overflow: "hidden",
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 12,
                elevation: 6,
                borderWidth: 1,
                borderColor: "rgba(148, 163, 184, 0.1)",
              }}
            >
              {/* Badge */}
              {store.badge && (
                <View
                  style={{
                    position: "absolute",
                    top: 12,
                    right: 12,
                    backgroundColor: "#06b6d4",
                    paddingHorizontal: 12,
                    paddingVertical: 4,
                    borderRadius: 12,
                    zIndex: 10,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 11,
                      fontWeight: "700",
                      color: "#fff",
                      textTransform: "uppercase",
                      letterSpacing: 0.5,
                    }}
                  >
                    {store.badge}
                  </Text>
                </View>
              )}

              {/* Logo Container */}
              <View
                style={{
                  height: 160,
                  backgroundColor: "#f8fafc",
                  padding: 20,
                }}
              >
                <store.Component />
              </View>

              {/* Store Info */}
              <View
                style={{
                  padding: 16,
                  backgroundColor: "#1e293b",
                }}
              >
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: "600",
                    color: "#fff",
                    marginBottom: 4,
                  }}
                >
                  {store.name}
                </Text>
                <Text
                  style={{
                    fontSize: 13,
                    color: "#64748b",
                  }}
                >
                  Tap to open store
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Footer Note */}
        <View
          style={{
            marginTop: 24,
            padding: 16,
            backgroundColor: "rgba(30, 41, 59, 0.6)",
            borderRadius: 16,
            borderWidth: 1,
            borderColor: "rgba(148, 163, 184, 0.1)",
          }}
        >
          <Text
            style={{
              fontSize: 13,
              color: "#94a3b8",
              textAlign: "center",
              lineHeight: 20,
            }}
          >
            💡 Stores will open in their app if installed, or in your browser
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}
