import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { Car } from "lucide-react-native";

export function VehicleFilterCard({
  year,
  setYear,
  make,
  setMake,
  model,
  setModel,
  trim,
  setTrim,
  engineSize,
  setEngineSize,
  bodyStyle,
  setBodyStyle,
  hasFilters,
  onClearAll,
}) {
  return (
    <View
      style={{
        backgroundColor: "#fff",
        marginHorizontal: 20,
        marginTop: -20,
        borderRadius: 20,
        padding: 20,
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
        <Car size={24} color="#0891b2" strokeWidth={2} />
        <Text
          style={{
            fontSize: 18,
            fontWeight: "700",
            color: "#1f2937",
            marginLeft: 8,
          }}
        >
          Filter by Vehicle
        </Text>
      </View>

      {/* Input Grid */}
      <View style={{ gap: 12 }}>
        {/* Year */}
        <View>
          <Text
            style={{
              fontSize: 13,
              fontWeight: "600",
              color: "#6b7280",
              marginBottom: 6,
            }}
          >
            Year
          </Text>
          <TextInput
            value={year}
            onChangeText={setYear}
            placeholder="2020"
            placeholderTextColor="#9ca3af"
            keyboardType="numeric"
            style={{
              backgroundColor: "#f3f4f6",
              borderRadius: 12,
              paddingHorizontal: 16,
              paddingVertical: 12,
              fontSize: 15,
              color: "#1f2937",
              borderWidth: 1,
              borderColor: year ? "#0891b2" : "#e5e7eb",
            }}
          />
        </View>

        {/* Make */}
        <View>
          <Text
            style={{
              fontSize: 13,
              fontWeight: "600",
              color: "#6b7280",
              marginBottom: 6,
            }}
          >
            Make
          </Text>
          <TextInput
            value={make}
            onChangeText={setMake}
            placeholder="Toyota"
            placeholderTextColor="#9ca3af"
            style={{
              backgroundColor: "#f3f4f6",
              borderRadius: 12,
              paddingHorizontal: 16,
              paddingVertical: 12,
              fontSize: 15,
              color: "#1f2937",
              borderWidth: 1,
              borderColor: make ? "#0891b2" : "#e5e7eb",
            }}
          />
        </View>

        {/* Model */}
        <View>
          <Text
            style={{
              fontSize: 13,
              fontWeight: "600",
              color: "#6b7280",
              marginBottom: 6,
            }}
          >
            Model
          </Text>
          <TextInput
            value={model}
            onChangeText={setModel}
            placeholder="Camry"
            placeholderTextColor="#9ca3af"
            style={{
              backgroundColor: "#f3f4f6",
              borderRadius: 12,
              paddingHorizontal: 16,
              paddingVertical: 12,
              fontSize: 15,
              color: "#1f2937",
              borderWidth: 1,
              borderColor: model ? "#0891b2" : "#e5e7eb",
            }}
          />
        </View>

        {/* Trim */}
        <View>
          <Text
            style={{
              fontSize: 13,
              fontWeight: "600",
              color: "#6b7280",
              marginBottom: 6,
            }}
          >
            Trim (Optional)
          </Text>
          <TextInput
            value={trim}
            onChangeText={setTrim}
            placeholder="SE, XLE, etc."
            placeholderTextColor="#9ca3af"
            style={{
              backgroundColor: "#f3f4f6",
              borderRadius: 12,
              paddingHorizontal: 16,
              paddingVertical: 12,
              fontSize: 15,
              color: "#1f2937",
              borderWidth: 1,
              borderColor: trim ? "#0891b2" : "#e5e7eb",
            }}
          />
        </View>

        {/* Engine Size */}
        <View>
          <Text
            style={{
              fontSize: 13,
              fontWeight: "600",
              color: "#6b7280",
              marginBottom: 6,
            }}
          >
            Engine Size (Optional)
          </Text>
          <TextInput
            value={engineSize}
            onChangeText={setEngineSize}
            placeholder="2.5L, V6, etc."
            placeholderTextColor="#9ca3af"
            style={{
              backgroundColor: "#f3f4f6",
              borderRadius: 12,
              paddingHorizontal: 16,
              paddingVertical: 12,
              fontSize: 15,
              color: "#1f2937",
              borderWidth: 1,
              borderColor: engineSize ? "#0891b2" : "#e5e7eb",
            }}
          />
        </View>

        {/* Body Style */}
        <View>
          <Text
            style={{
              fontSize: 13,
              fontWeight: "600",
              color: "#6b7280",
              marginBottom: 6,
            }}
          >
            Body Style (Optional)
          </Text>
          <TextInput
            value={bodyStyle}
            onChangeText={setBodyStyle}
            placeholder="Sedan, SUV, Truck, etc."
            placeholderTextColor="#9ca3af"
            style={{
              backgroundColor: "#f3f4f6",
              borderRadius: 12,
              paddingHorizontal: 16,
              paddingVertical: 12,
              fontSize: 15,
              color: "#1f2937",
              borderWidth: 1,
              borderColor: bodyStyle ? "#0891b2" : "#e5e7eb",
            }}
          />
        </View>
      </View>

      {/* Clear Button */}
      {hasFilters && (
        <TouchableOpacity
          onPress={onClearAll}
          style={{
            marginTop: 16,
            backgroundColor: "#f3f4f6",
            paddingVertical: 12,
            borderRadius: 12,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: 15,
              fontWeight: "600",
              color: "#6b7280",
            }}
          >
            Clear All Filters
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
