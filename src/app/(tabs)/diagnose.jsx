import { View, ScrollView, TouchableOpacity, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { useRouter } from "expo-router";
import { Search } from "lucide-react-native";
import KeyboardAvoidingAnimatedView from "@/components/KeyboardAvoidingAnimatedView";
import useVehicleStore from "@/store/vehicleStore";
import { DiagnosticHeader } from "@/components/Diagnose/DiagnosticHeader";
import { VehicleInfoCard } from "@/components/Diagnose/VehicleInfoCard";
import { FreeformSymptomCard } from "@/components/Diagnose/FreeformSymptomCard";
import { DiagnosticResultModal } from "@/components/Diagnose/DiagnosticResultModal";
import { useDiagnosticAPI } from "@/hooks/useDiagnosticAPI";

export default function DiagnosticModePage() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [year, setYear] = useState("");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [freeformSymptoms, setFreeformSymptoms] = useState("");

  // Get vehicle from store
  const selectedVehicle = useVehicleStore((state) => state.selectedVehicle);

  const {
    loading,
    result,
    resultType,
    showResultModal,
    handleDiagnoseProblem,
    closeResultModal,
  } = useDiagnosticAPI();

  return (
    <KeyboardAvoidingAnimatedView style={{ flex: 1 }} behavior="padding">
      <View style={{ flex: 1, backgroundColor: "#f0f9ff" }}>
        <StatusBar style="light" />

        <DiagnosticHeader insets={insets} />

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{
            paddingBottom: insets.bottom + 20,
            paddingHorizontal: 20,
          }}
          showsVerticalScrollIndicator={false}
        >
          <VehicleInfoCard
            year={year}
            setYear={setYear}
            make={make}
            setMake={setMake}
            model={model}
            setModel={setModel}
            selectedVehicle={selectedVehicle}
          />

          {/* DTC Lookup Button */}
          <TouchableOpacity
            onPress={() => router.push("/(tabs)/diagnose/dtc-lookup")}
            style={{
              backgroundColor: "#ffffff",
              borderRadius: 16,
              padding: 18,
              marginBottom: 16,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 8,
              elevation: 3,
            }}
            activeOpacity={0.7}
          >
            <View
              style={{ flexDirection: "row", alignItems: "center", flex: 1 }}
            >
              <View
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  backgroundColor: "#dbeafe",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 14,
                }}
              >
                <Search size={24} color="#3b82f6" strokeWidth={2} />
              </View>
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: "700",
                    color: "#1e293b",
                    marginBottom: 2,
                  }}
                >
                  Open DTC Lookup
                </Text>
                <Text
                  style={{
                    fontSize: 14,
                    color: "#64748b",
                  }}
                >
                  Search OBD-II trouble codes
                </Text>
              </View>
            </View>
            <View
              style={{
                width: 24,
                height: 24,
                borderRadius: 12,
                backgroundColor: "#f1f5f9",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text style={{ fontSize: 16, color: "#64748b" }}>›</Text>
            </View>
          </TouchableOpacity>

          <FreeformSymptomCard
            freeformSymptoms={freeformSymptoms}
            setFreeformSymptoms={setFreeformSymptoms}
            loading={loading}
            handleDiagnoseProblem={() =>
              handleDiagnoseProblem(
                freeformSymptoms,
                year,
                make,
                model,
                selectedVehicle,
              )
            }
          />
        </ScrollView>

        <DiagnosticResultModal
          showResultModal={showResultModal}
          closeResultModal={closeResultModal}
          result={result}
          resultType={resultType}
          insets={insets}
        />
      </View>
    </KeyboardAvoidingAnimatedView>
  );
}
