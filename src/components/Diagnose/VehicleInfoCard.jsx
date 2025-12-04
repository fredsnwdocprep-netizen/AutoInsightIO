import { View, Text, TextInput } from "react-native";
import { Car } from "lucide-react-native";

export function VehicleInfoCard({
  year,
  setYear,
  make,
  setMake,
  model,
  setModel,
  selectedVehicle,
}) {
  return (
    <View
      style={{
        backgroundColor: "#fff",
        borderRadius: 20,
        padding: 20,
        marginTop: -20,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <Car size={24} color="#2563eb" strokeWidth={2} />
        <Text
          style={{
            fontSize: 18,
            fontWeight: "700",
            color: "#1e293b",
            marginLeft: 10,
          }}
        >
          Vehicle Information
        </Text>
        {selectedVehicle && (
          <View
            style={{
              backgroundColor: "#dbeafe",
              paddingHorizontal: 10,
              paddingVertical: 4,
              borderRadius: 8,
              marginLeft: "auto",
            }}
          >
            <Text
              style={{
                fontSize: 12,
                fontWeight: "600",
                color: "#2563eb",
              }}
            >
              From Garage
            </Text>
          </View>
        )}
      </View>

      <View style={{ flexDirection: "row", gap: 10 }}>
        <TextInput
          placeholder="Year"
          placeholderTextColor="#cbd5e1"
          value={year || selectedVehicle?.year?.toString() || ""}
          onChangeText={setYear}
          keyboardType="numeric"
          maxLength={4}
          style={{
            flex: 1,
            backgroundColor: "#f8fafc",
            borderRadius: 12,
            paddingHorizontal: 14,
            paddingVertical: 14,
            fontSize: 15,
            color: "#1e293b",
            borderWidth: 2,
            borderColor: year || selectedVehicle?.year ? "#2563eb" : "#e2e8f0",
          }}
        />
        <TextInput
          placeholder="Make"
          placeholderTextColor="#cbd5e1"
          value={make || selectedVehicle?.make || ""}
          onChangeText={setMake}
          style={{
            flex: 1,
            backgroundColor: "#f8fafc",
            borderRadius: 12,
            paddingHorizontal: 14,
            paddingVertical: 14,
            fontSize: 15,
            color: "#1e293b",
            borderWidth: 2,
            borderColor: make || selectedVehicle?.make ? "#2563eb" : "#e2e8f0",
          }}
        />
        <TextInput
          placeholder="Model"
          placeholderTextColor="#cbd5e1"
          value={model || selectedVehicle?.model || ""}
          onChangeText={setModel}
          style={{
            flex: 1,
            backgroundColor: "#f8fafc",
            borderRadius: 12,
            paddingHorizontal: 14,
            paddingVertical: 14,
            fontSize: 15,
            color: "#1e293b",
            borderWidth: 2,
            borderColor:
              model || selectedVehicle?.model ? "#2563eb" : "#e2e8f0",
          }}
        />
      </View>
    </View>
  );
}
