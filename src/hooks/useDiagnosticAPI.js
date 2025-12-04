import { useState } from "react";
import { Alert, Keyboard } from "react-native";

export function useDiagnosticAPI() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [resultType, setResultType] = useState(null);
  const [showResultModal, setShowResultModal] = useState(false);

  const getVehicleData = (year, make, model, selectedVehicle) => {
    // Try to get from inputs first, then fall back to selected vehicle
    if (year.trim() && make.trim() && model.trim()) {
      return { year: year.trim(), make: make.trim(), model: model.trim() };
    } else if (selectedVehicle) {
      return {
        year: selectedVehicle.year?.toString() || "",
        make: selectedVehicle.make || "",
        model: selectedVehicle.model || "",
      };
    }
    return null;
  };

  const handleDtcSearch = async (
    dtcCode,
    year,
    make,
    model,
    selectedVehicle,
  ) => {
    if (!dtcCode.trim()) {
      Alert.alert("Input Required", "Please enter a DTC code");
      return;
    }

    Keyboard.dismiss();
    setLoading(true);
    try {
      const response = await fetch(
        `${process.env.EXPO_PUBLIC_PROXY_BASE_URL}/api/diagnostic/dtc`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            dtcCode: dtcCode.trim(),
            vehicle: getVehicleData(year, make, model, selectedVehicle),
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        Alert.alert("Error", data.error || "Failed to analyze DTC code");
        return;
      }

      setResult(data.data);
      setResultType("dtc");
      setShowResultModal(true);
    } catch (error) {
      console.error("DTC Analysis Error:", error);
      Alert.alert("Error", "Failed to connect to diagnostic service");
    } finally {
      setLoading(false);
    }
  };

  const handleStartWorkflow = async (
    workflowSymptoms,
    workflowDtc,
    year,
    make,
    model,
    selectedVehicle,
  ) => {
    if (!workflowSymptoms.trim() && !workflowDtc.trim()) {
      Alert.alert("Input Required", "Please provide symptoms or DTC codes");
      return;
    }

    Keyboard.dismiss();
    setLoading(true);
    try {
      const response = await fetch(
        `${process.env.EXPO_PUBLIC_PROXY_BASE_URL}/api/diagnostic/workflow`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            symptoms: workflowSymptoms.trim(),
            dtcCodes: workflowDtc.trim(),
            vehicle: getVehicleData(year, make, model, selectedVehicle),
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        Alert.alert(
          "Error",
          data.error || "Failed to perform diagnostic workflow",
        );
        return;
      }

      setResult(data.data);
      setResultType("workflow");
      setShowResultModal(true);
    } catch (error) {
      console.error("Workflow Analysis Error:", error);
      Alert.alert("Error", "Failed to connect to diagnostic service");
    } finally {
      setLoading(false);
    }
  };

  const handleDiagnoseProblem = async (
    freeformSymptoms,
    year,
    make,
    model,
    selectedVehicle,
  ) => {
    if (!freeformSymptoms.trim() || freeformSymptoms.trim().length < 10) {
      Alert.alert(
        "Input Required",
        "Please describe your symptoms in detail (at least 10 characters)",
      );
      return;
    }

    Keyboard.dismiss();
    setLoading(true);
    try {
      const response = await fetch(
        `${process.env.EXPO_PUBLIC_PROXY_BASE_URL}/api/diagnostic/symptoms`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            symptoms: freeformSymptoms.trim(),
            vehicle: getVehicleData(year, make, model, selectedVehicle),
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        Alert.alert("Error", data.error || "Failed to analyze symptoms");
        return;
      }

      setResult(data.data);
      setResultType("symptom");
      setShowResultModal(true);
    } catch (error) {
      console.error("Symptom Analysis Error:", error);
      Alert.alert("Error", "Failed to connect to diagnostic service");
    } finally {
      setLoading(false);
    }
  };

  const closeResultModal = () => {
    setShowResultModal(false);
    setResult(null);
    setResultType(null);
  };

  return {
    loading,
    result,
    resultType,
    showResultModal,
    handleDtcSearch,
    handleStartWorkflow,
    handleDiagnoseProblem,
    closeResultModal,
  };
}
