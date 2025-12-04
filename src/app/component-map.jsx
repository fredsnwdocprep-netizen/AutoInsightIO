import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useState, useEffect } from "react";
import {
  ChevronLeft,
  Map,
  MapPin,
  Wrench,
  Zap,
  CircleDot,
} from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";
import useVehicleStore from "@/store/vehicleStore";

export default function ComponentMapViewer() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [mapData, setMapData] = useState(null);

  const selectedVehicle = useVehicleStore((state) => state.selectedVehicle);
  const getVehicleParams = useVehicleStore((state) => state.getVehicleParams);

  useEffect(() => {
    async function fetchComponentMap() {
      try {
        setLoading(true);
        setError(null);

        const system = params.system || "general";
        const component = params.component || "";
        const area = params.area || "";

        let url = `/api/component-map?system=${encodeURIComponent(system)}`;
        if (component) url += `&component=${encodeURIComponent(component)}`;
        if (area) url += `&area=${encodeURIComponent(area)}`;

        const vehicleParams = getVehicleParams();
        if (Object.keys(vehicleParams).length > 0) {
          const queryParams = new URLSearchParams(vehicleParams);
          url += `&${queryParams.toString()}`;
        }

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("Failed to load component map");
        }

        const data = await response.json();

        if (data.success && data.maps) {
          setMapData(data);
        } else {
          throw new Error("Invalid component map data");
        }
      } catch (err) {
        console.error("Error fetching component map:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchComponentMap();
  }, [params.system, params.component, params.area, selectedVehicle]);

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
        <ActivityIndicator size="large" color="#6366f1" />
        <Text style={{ marginTop: 16, fontSize: 16, color: "#6b7280" }}>
          Loading component map...
        </Text>
      </View>
    );
  }

  if (error || !mapData) {
    return (
      <View style={{ flex: 1, backgroundColor: "#f9fafb" }}>
        <StatusBar style="light" />
        <LinearGradient
          colors={["#6366f1", "#8b5cf6"]}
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
          <Map size={64} color="#ef4444" strokeWidth={1.5} />
          <Text
            style={{
              fontSize: 20,
              fontWeight: "600",
              color: "#1f2937",
              marginTop: 16,
              textAlign: "center",
            }}
          >
            Component Map Not Available
          </Text>
          <Text
            style={{
              fontSize: 15,
              color: "#6b7280",
              marginTop: 8,
              textAlign: "center",
            }}
          >
            {error || "Unable to load component location information."}
          </Text>
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              marginTop: 24,
              backgroundColor: "#6366f1",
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

  const { maps } = mapData;

  return (
    <View style={{ flex: 1, backgroundColor: "#f9fafb" }}>
      <StatusBar style="light" />

      <LinearGradient
        colors={["#6366f1", "#8b5cf6"]}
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
            Component Locations
          </Text>

          <View style={{ width: 40 }} />
        </View>

        <View
          style={{
            backgroundColor: "rgba(255,255,255,0.95)",
            borderRadius: 16,
            padding: 16,
          }}
        >
          <Text
            style={{
              fontSize: 22,
              fontWeight: "bold",
              color: "#1f2937",
              marginBottom: 8,
            }}
          >
            {mapData.component || "All Components"}
          </Text>
          {mapData.vehicleSpecific && (
            <Text style={{ fontSize: 14, color: "#6b7280" }}>
              {mapData.vehicle}
            </Text>
          )}
        </View>
      </LinearGradient>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          padding: 20,
          paddingBottom: insets.bottom + 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        {maps.underHood && (
          <MapSection
            title={maps.underHood.title}
            icon={Map}
            iconColor="#2563eb"
            iconBg="#dbeafe"
            data={maps.underHood}
            cardBg="#f9fafb"
            itemBg="#f9fafb"
            borderColor="#2563eb"
          />
        )}

        {maps.underDash && (
          <MapSection
            title={maps.underDash.title}
            icon={MapPin}
            iconColor="#d97706"
            iconBg="#fef3c7"
            data={maps.underDash}
            cardBg="#fffbeb"
            itemBg="#fefce8"
            borderColor="#d97706"
          />
        )}

        {maps.fuseBox && <FuseBoxSection data={maps.fuseBox} />}

        {maps.relayCenter && <RelaySection data={maps.relayCenter} />}

        {maps.sensors && <SensorSection data={maps.sensors} />}
      </ScrollView>
    </View>
  );
}

function MapSection({
  title,
  icon: Icon,
  iconColor,
  iconBg,
  data,
  cardBg,
  itemBg,
  borderColor,
}) {
  return (
    <View style={{ marginBottom: 20 }}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 12,
        }}
      >
        <View
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            backgroundColor: iconBg,
            alignItems: "center",
            justifyContent: "center",
            marginRight: 10,
          }}
        >
          <Icon size={20} color={iconColor} strokeWidth={2} />
        </View>
        <Text style={{ fontSize: 18, fontWeight: "600", color: "#1f2937" }}>
          {title}
        </Text>
      </View>

      <View
        style={{
          backgroundColor: "#fff",
          borderRadius: 12,
          padding: 16,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.05,
          shadowRadius: 4,
          elevation: 2,
        }}
      >
        {data.view && (
          <Text
            style={{
              fontSize: 13,
              color: "#6b7280",
              marginBottom: 12,
              fontStyle: "italic",
            }}
          >
            {data.view}
          </Text>
        )}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 16 }}
        >
          <Text
            style={{
              fontFamily: "Courier",
              fontSize: 11,
              color: "#1f2937",
              lineHeight: 16,
            }}
          >
            {data.diagram}
          </Text>
        </ScrollView>

        {data.components && (
          <View>
            <Text
              style={{
                fontSize: 15,
                fontWeight: "600",
                color: "#1f2937",
                marginBottom: 12,
              }}
            >
              Component Details:
            </Text>
            {data.components.map((comp, idx) => (
              <View
                key={idx}
                style={{
                  backgroundColor: itemBg,
                  padding: 12,
                  borderRadius: 8,
                  marginBottom: 8,
                  borderLeftWidth: 3,
                  borderLeftColor: borderColor,
                }}
              >
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: "600",
                    color: "#1f2937",
                    marginBottom: 4,
                  }}
                >
                  {comp.id} {comp.name}
                </Text>
                <Text
                  style={{ fontSize: 13, color: "#6b7280", marginBottom: 2 }}
                >
                  Location: {comp.location}
                </Text>
                <Text
                  style={{ fontSize: 13, color: "#6b7280", marginBottom: 2 }}
                >
                  Access: {comp.access}
                </Text>
                {comp.tools && (
                  <Text style={{ fontSize: 13, color: "#6b7280" }}>
                    Tools: {comp.tools}
                  </Text>
                )}
              </View>
            ))}
          </View>
        )}

        {data.notes && (
          <View style={{ marginTop: 12 }}>
            <Text
              style={{
                fontSize: 14,
                fontWeight: "600",
                color: "#dc2626",
                marginBottom: 8,
              }}
            >
              Safety Notes:
            </Text>
            {data.notes.map((note, idx) => (
              <Text
                key={idx}
                style={{
                  fontSize: 13,
                  color: "#7f1d1d",
                  marginBottom: 4,
                  paddingLeft: 8,
                }}
              >
                • {note}
              </Text>
            ))}
          </View>
        )}
      </View>
    </View>
  );
}

function FuseBoxSection({ data }) {
  return (
    <View style={{ marginBottom: 20 }}>
      <View
        style={{ flexDirection: "row", alignItems: "center", marginBottom: 12 }}
      >
        <View
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            backgroundColor: "#fee2e2",
            alignItems: "center",
            justifyContent: "center",
            marginRight: 10,
          }}
        >
          <Zap size={20} color="#dc2626" strokeWidth={2} />
        </View>
        <Text style={{ fontSize: 18, fontWeight: "600", color: "#1f2937" }}>
          {data.title}
        </Text>
      </View>

      <View
        style={{
          backgroundColor: "#fff",
          borderRadius: 12,
          padding: 16,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.05,
          shadowRadius: 4,
          elevation: 2,
        }}
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 16 }}
        >
          <Text
            style={{
              fontFamily: "Courier",
              fontSize: 11,
              color: "#1f2937",
              lineHeight: 16,
            }}
          >
            {data.diagram}
          </Text>
        </ScrollView>

        {(data.highlightedFuses || data.fuseList?.slice(0, 10)) && (
          <View>
            <Text
              style={{
                fontSize: 15,
                fontWeight: "600",
                color: "#1f2937",
                marginBottom: 12,
              }}
            >
              {data.highlightedFuses ? "Relevant Fuses:" : "Common Fuses:"}
            </Text>
            {(data.highlightedFuses || data.fuseList.slice(0, 10)).map(
              (fuse, idx) => (
                <View
                  key={idx}
                  style={{
                    backgroundColor: "#fef2f2",
                    padding: 12,
                    borderRadius: 8,
                    marginBottom: 8,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: "600",
                      color: "#1f2937",
                    }}
                  >
                    {fuse.id} - {fuse.rating}
                  </Text>
                  <Text style={{ fontSize: 13, color: "#6b7280" }}>
                    {fuse.circuit}
                  </Text>
                  {fuse.symptoms && (
                    <Text
                      style={{ fontSize: 12, color: "#dc2626", marginTop: 4 }}
                    >
                      {fuse.symptoms}
                    </Text>
                  )}
                </View>
              ),
            )}
          </View>
        )}
      </View>
    </View>
  );
}

function RelaySection({ data }) {
  return (
    <View style={{ marginBottom: 20 }}>
      <View
        style={{ flexDirection: "row", alignItems: "center", marginBottom: 12 }}
      >
        <View
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            backgroundColor: "#f3e8ff",
            alignItems: "center",
            justifyContent: "center",
            marginRight: 10,
          }}
        >
          <CircleDot size={20} color="#7c3aed" strokeWidth={2} />
        </View>
        <Text style={{ fontSize: 18, fontWeight: "600", color: "#1f2937" }}>
          {data.title}
        </Text>
      </View>

      <View
        style={{
          backgroundColor: "#fff",
          borderRadius: 12,
          padding: 16,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.05,
          shadowRadius: 4,
          elevation: 2,
        }}
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 16 }}
        >
          <Text
            style={{
              fontFamily: "Courier",
              fontSize: 11,
              color: "#1f2937",
              lineHeight: 16,
            }}
          >
            {data.diagram}
          </Text>
        </ScrollView>

        {(data.highlightedRelays || data.relayList?.slice(0, 8)) && (
          <View>
            <Text
              style={{
                fontSize: 15,
                fontWeight: "600",
                color: "#1f2937",
                marginBottom: 12,
              }}
            >
              {data.highlightedRelays ? "Relevant Relays:" : "Common Relays:"}
            </Text>
            {(data.highlightedRelays || data.relayList.slice(0, 8)).map(
              (relay, idx) => (
                <View
                  key={idx}
                  style={{
                    backgroundColor: "#faf5ff",
                    padding: 12,
                    borderRadius: 8,
                    marginBottom: 8,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: "600",
                      color: "#1f2937",
                    }}
                  >
                    {relay.id} - {relay.name}
                  </Text>
                  <Text style={{ fontSize: 13, color: "#6b7280" }}>
                    {relay.function}
                  </Text>
                  {relay.symptoms && (
                    <Text
                      style={{ fontSize: 12, color: "#7c3aed", marginTop: 4 }}
                    >
                      Symptoms: {relay.symptoms}
                    </Text>
                  )}
                </View>
              ),
            )}
          </View>
        )}
      </View>
    </View>
  );
}

function SensorSection({ data }) {
  return (
    <View style={{ marginBottom: 20 }}>
      <View
        style={{ flexDirection: "row", alignItems: "center", marginBottom: 12 }}
      >
        <View
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            backgroundColor: "#dcfce7",
            alignItems: "center",
            justifyContent: "center",
            marginRight: 10,
          }}
        >
          <Wrench size={20} color="#059669" strokeWidth={2} />
        </View>
        <Text style={{ fontSize: 18, fontWeight: "600", color: "#1f2937" }}>
          {data.title}
        </Text>
      </View>

      <View
        style={{
          backgroundColor: "#fff",
          borderRadius: 12,
          padding: 16,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.05,
          shadowRadius: 4,
          elevation: 2,
        }}
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 16 }}
        >
          <Text
            style={{
              fontFamily: "Courier",
              fontSize: 11,
              color: "#1f2937",
              lineHeight: 16,
            }}
          >
            {data.diagram}
          </Text>
        </ScrollView>

        {data.sensors && (
          <View>
            <Text
              style={{
                fontSize: 15,
                fontWeight: "600",
                color: "#1f2937",
                marginBottom: 12,
              }}
            >
              Sensor Details:
            </Text>
            {data.sensors.map((sensor, idx) => (
              <View
                key={idx}
                style={{
                  backgroundColor: "#f0fdf4",
                  padding: 12,
                  borderRadius: 8,
                  marginBottom: 8,
                  borderLeftWidth: 3,
                  borderLeftColor: "#059669",
                }}
              >
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: "600",
                    color: "#1f2937",
                    marginBottom: 4,
                  }}
                >
                  {sensor.id} {sensor.name}
                </Text>
                <Text
                  style={{ fontSize: 13, color: "#6b7280", marginBottom: 2 }}
                >
                  Location: {sensor.location}
                </Text>
                <Text
                  style={{ fontSize: 13, color: "#6b7280", marginBottom: 2 }}
                >
                  Access: {sensor.access}
                </Text>
                {sensor.tools && (
                  <Text style={{ fontSize: 13, color: "#6b7280" }}>
                    Tools: {sensor.tools}
                  </Text>
                )}
              </View>
            ))}
          </View>
        )}
      </View>
    </View>
  );
}
