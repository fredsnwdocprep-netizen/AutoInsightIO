import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Modal,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
} from "react-native";
import { X, Search, Car } from "lucide-react-native";
import { useState } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function AddVehicleModal({ visible, onClose, onVehicleAdded }) {
  const insets = useSafeAreaInsets();
  const [vin, setVin] = useState("");
  const [nickname, setNickname] = useState("");
  const [year, setYear] = useState("");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [trim, setTrim] = useState("");
  const [engineSize, setEngineSize] = useState("");
  const [bodyStyle, setBodyStyle] = useState("");
  const [mileage, setMileage] = useState("");
  const [licensePlate, setLicensePlate] = useState("");
  const [state, setState] = useState("");
  const [isDecoding, setIsDecoding] = useState(false);

  const handleDecodeVin = async () => {
    if (!vin || vin.length !== 17) {
      Alert.alert("Invalid VIN", "Please enter a full 17-character VIN.");
      return;
    }
    try {
      setIsDecoding(true);

      // Use the backend route that connects to NHTSA
      const response = await fetch("/api/vehicles/decode-vin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vin: vin.toUpperCase() }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to decode VIN");
      }

      const vehicleInfo = await response.json();

      // Auto-fill form fields with NHTSA data
      setYear(vehicleInfo.year || "");
      setMake(vehicleInfo.make || "");
      setModel(vehicleInfo.model || "");
      setTrim(vehicleInfo.trim || "");
      setEngineSize(vehicleInfo.engine || "");
      setBodyStyle(vehicleInfo.bodyStyle || "");

      Alert.alert("Success", "Vehicle information loaded from VIN!");
    } catch (error) {
      console.error("VIN decode error", error);
      Alert.alert(
        "Decode failed",
        error.message || "Unable to decode VIN. Please check it and try again.",
      );
    } finally {
      setIsDecoding(false);
    }
  };

  const handleSave = () => {
    if (!year || !make || !model) {
      Alert.alert("Required Fields", "Please fill in Year, Make, and Model");
      return;
    }

    const vehicleData = {
      id: Date.now().toString(),
      vin: vin.toUpperCase() || "",
      nickname: nickname || `${year} ${make} ${model}`,
      year,
      make,
      model,
      trim,
      engine: engineSize,
      bodyStyle,
      mileage,
      licensePlate: licensePlate.toUpperCase(),
      state: state.toUpperCase(),
    };

    onVehicleAdded(vehicleData);

    // Reset form
    setVin("");
    setNickname("");
    setYear("");
    setMake("");
    setModel("");
    setTrim("");
    setEngineSize("");
    setBodyStyle("");
    setMileage("");
    setLicensePlate("");
    setState("");
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        style={{ flex: 1, backgroundColor: "#fff" }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View style={{ flex: 1 }}>
          {/* Header */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              paddingHorizontal: 20,
              paddingTop: insets.top + 16,
              paddingBottom: 16,
              borderBottomWidth: 1,
              borderBottomColor: "#e5e7eb",
            }}
          >
            <Text
              style={{ fontSize: 28, fontWeight: "bold", color: "#1f2937" }}
            >
              Add Vehicle
            </Text>
            <TouchableOpacity
              onPress={onClose}
              style={{
                width: 40,
                height: 40,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <X size={28} color="#6b7280" strokeWidth={2} />
            </TouchableOpacity>
          </View>

          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{
              padding: 20,
              paddingBottom: insets.bottom + 100,
            }}
            showsVerticalScrollIndicator={false}
          >
            {/* VIN Decoder Section */}
            <View
              style={{
                backgroundColor: "#d1fae5",
                borderRadius: 16,
                padding: 20,
                marginBottom: 24,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginBottom: 16,
                }}
              >
                <Car size={24} color="#059669" strokeWidth={2} />
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: "600",
                    color: "#059669",
                    marginLeft: 8,
                  }}
                >
                  VIN Decoder{" "}
                  <Text style={{ fontWeight: "400", fontSize: 16 }}>
                    (Auto-fill vehicle info)
                  </Text>
                </Text>
              </View>

              <View style={{ flexDirection: "row", gap: 12 }}>
                <TextInput
                  value={vin}
                  onChangeText={(text) => setVin(text.toUpperCase())}
                  placeholder="Enter 17-char VIN"
                  placeholderTextColor="#9ca3af"
                  maxLength={17}
                  autoCapitalize="characters"
                  editable={!isDecoding}
                  style={{
                    flex: 1,
                    backgroundColor: "#fff",
                    borderRadius: 12,
                    paddingHorizontal: 16,
                    paddingVertical: 14,
                    fontSize: 16,
                    color: "#1f2937",
                    borderWidth: 2,
                    borderColor: "#10b981",
                    opacity: isDecoding ? 0.6 : 1,
                  }}
                />
                <TouchableOpacity
                  onPress={handleDecodeVin}
                  disabled={vin.length !== 17 || isDecoding}
                  style={{
                    backgroundColor:
                      vin.length !== 17 || isDecoding ? "#9ca3af" : "#10b981",
                    paddingHorizontal: 24,
                    paddingVertical: 14,
                    borderRadius: 12,
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  {isDecoding ? (
                    <ActivityIndicator size="small" color="#fff" />
                  ) : (
                    <Search size={20} color="#fff" strokeWidth={2.5} />
                  )}
                  <Text
                    style={{
                      color: "#fff",
                      fontSize: 16,
                      fontWeight: "600",
                    }}
                  >
                    {isDecoding ? "..." : "Decode"}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Divider */}
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 24,
              }}
            >
              <View
                style={{ flex: 1, height: 1, backgroundColor: "#e5e7eb" }}
              />
              <Text
                style={{
                  marginHorizontal: 16,
                  color: "#9ca3af",
                  fontSize: 15,
                }}
              >
                or enter manually
              </Text>
              <View
                style={{ flex: 1, height: 1, backgroundColor: "#e5e7eb" }}
              />
            </View>

            {/* Nickname */}
            <View style={{ marginBottom: 16 }}>
              <TextInput
                value={nickname}
                onChangeText={setNickname}
                placeholder="Nickname (optional)"
                placeholderTextColor="#9ca3af"
                style={{
                  backgroundColor: "#f9fafb",
                  borderRadius: 12,
                  paddingHorizontal: 16,
                  paddingVertical: 16,
                  fontSize: 16,
                  color: "#1f2937",
                  borderWidth: 1,
                  borderColor: "#e5e7eb",
                }}
              />
            </View>

            {/* Year, Make, Model Row */}
            <View
              style={{
                flexDirection: "row",
                gap: 12,
                marginBottom: 16,
              }}
            >
              <View style={{ flex: 1 }}>
                <TextInput
                  value={year}
                  onChangeText={setYear}
                  placeholder="Year *"
                  placeholderTextColor="#9ca3af"
                  keyboardType="number-pad"
                  maxLength={4}
                  style={{
                    backgroundColor: "#f9fafb",
                    borderRadius: 12,
                    paddingHorizontal: 16,
                    paddingVertical: 16,
                    fontSize: 16,
                    color: "#1f2937",
                    borderWidth: 1,
                    borderColor: "#e5e7eb",
                  }}
                />
              </View>
              <View style={{ flex: 1 }}>
                <TextInput
                  value={make}
                  onChangeText={setMake}
                  placeholder="Make *"
                  placeholderTextColor="#9ca3af"
                  style={{
                    backgroundColor: "#f9fafb",
                    borderRadius: 12,
                    paddingHorizontal: 16,
                    paddingVertical: 16,
                    fontSize: 16,
                    color: "#1f2937",
                    borderWidth: 1,
                    borderColor: "#e5e7eb",
                  }}
                />
              </View>
              <View style={{ flex: 1 }}>
                <TextInput
                  value={model}
                  onChangeText={setModel}
                  placeholder="Model *"
                  placeholderTextColor="#9ca3af"
                  style={{
                    backgroundColor: "#f9fafb",
                    borderRadius: 12,
                    paddingHorizontal: 16,
                    paddingVertical: 16,
                    fontSize: 16,
                    color: "#1f2937",
                    borderWidth: 1,
                    borderColor: "#e5e7eb",
                  }}
                />
              </View>
            </View>

            {/* Trim, Engine Size, Body Style Row */}
            <View
              style={{
                flexDirection: "row",
                gap: 12,
                marginBottom: 16,
              }}
            >
              <View style={{ flex: 1 }}>
                <TextInput
                  value={trim}
                  onChangeText={setTrim}
                  placeholder="Trim"
                  placeholderTextColor="#9ca3af"
                  style={{
                    backgroundColor: "#f9fafb",
                    borderRadius: 12,
                    paddingHorizontal: 16,
                    paddingVertical: 16,
                    fontSize: 16,
                    color: "#1f2937",
                    borderWidth: 1,
                    borderColor: "#e5e7eb",
                  }}
                />
              </View>
              <View style={{ flex: 1 }}>
                <TextInput
                  value={engineSize}
                  onChangeText={setEngineSize}
                  placeholder="Engine Size"
                  placeholderTextColor="#9ca3af"
                  style={{
                    backgroundColor: "#f9fafb",
                    borderRadius: 12,
                    paddingHorizontal: 16,
                    paddingVertical: 16,
                    fontSize: 16,
                    color: "#1f2937",
                    borderWidth: 1,
                    borderColor: "#e5e7eb",
                  }}
                />
              </View>
              <View style={{ flex: 1 }}>
                <TextInput
                  value={bodyStyle}
                  onChangeText={setBodyStyle}
                  placeholder="Body Style"
                  placeholderTextColor="#9ca3af"
                  style={{
                    backgroundColor: "#f9fafb",
                    borderRadius: 12,
                    paddingHorizontal: 16,
                    paddingVertical: 16,
                    fontSize: 16,
                    color: "#1f2937",
                    borderWidth: 1,
                    borderColor: "#e5e7eb",
                  }}
                />
              </View>
            </View>

            {/* Mileage */}
            <View style={{ marginBottom: 16 }}>
              <TextInput
                value={mileage}
                onChangeText={setMileage}
                placeholder="Mileage"
                placeholderTextColor="#9ca3af"
                keyboardType="number-pad"
                style={{
                  backgroundColor: "#f9fafb",
                  borderRadius: 12,
                  paddingHorizontal: 16,
                  paddingVertical: 16,
                  fontSize: 16,
                  color: "#1f2937",
                  borderWidth: 1,
                  borderColor: "#e5e7eb",
                }}
              />
            </View>

            {/* License Plate and State Row */}
            <View
              style={{
                flexDirection: "row",
                gap: 12,
                marginBottom: 16,
              }}
            >
              <View style={{ flex: 1 }}>
                <TextInput
                  value={licensePlate}
                  onChangeText={setLicensePlate}
                  placeholder="License Plate"
                  placeholderTextColor="#9ca3af"
                  autoCapitalize="characters"
                  style={{
                    backgroundColor: "#f9fafb",
                    borderRadius: 12,
                    paddingHorizontal: 16,
                    paddingVertical: 16,
                    fontSize: 16,
                    color: "#1f2937",
                    borderWidth: 1,
                    borderColor: "#e5e7eb",
                  }}
                />
              </View>
              <View style={{ flex: 1 }}>
                <TextInput
                  value={state}
                  onChangeText={setState}
                  placeholder="State"
                  placeholderTextColor="#9ca3af"
                  autoCapitalize="characters"
                  maxLength={2}
                  style={{
                    backgroundColor: "#f9fafb",
                    borderRadius: 12,
                    paddingHorizontal: 16,
                    paddingVertical: 16,
                    fontSize: 16,
                    color: "#1f2937",
                    borderWidth: 1,
                    borderColor: "#e5e7eb",
                  }}
                />
              </View>
            </View>
          </ScrollView>

          {/* Save Button */}
          <View
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              backgroundColor: "#fff",
              paddingHorizontal: 20,
              paddingTop: 16,
              paddingBottom: insets.bottom + 16,
              borderTopWidth: 1,
              borderTopColor: "#e5e7eb",
            }}
          >
            <TouchableOpacity
              onPress={handleSave}
              style={{
                backgroundColor: "#6B9BFF",
                paddingVertical: 16,
                borderRadius: 12,
                alignItems: "center",
                shadowColor: "#6B9BFF",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
                elevation: 4,
              }}
            >
              <Text
                style={{
                  color: "#fff",
                  fontSize: 18,
                  fontWeight: "600",
                }}
              >
                Save Vehicle
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
