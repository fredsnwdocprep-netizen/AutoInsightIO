import { useState, useEffect } from "react";
import useVehicleStore from "@/store/vehicleStore";

export function useVehicleForm() {
  const [year, setYear] = useState("");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [trim, setTrim] = useState("");
  const [engineSize, setEngineSize] = useState("");
  const [bodyStyle, setBodyStyle] = useState("");

  const selectedVehicle = useVehicleStore((state) => state.selectedVehicle);

  useEffect(() => {
    // Pre-fill from selected vehicle if available
    if (selectedVehicle) {
      setYear(selectedVehicle.year?.toString() || "");
      setMake(selectedVehicle.make || "");
      setModel(selectedVehicle.model || "");
    }
  }, [selectedVehicle]);

  const clearAll = () => {
    setYear("");
    setMake("");
    setModel("");
    setTrim("");
    setEngineSize("");
    setBodyStyle("");
  };

  const hasFilters = year || make || model || trim || engineSize || bodyStyle;

  return {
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
    clearAll,
    hasFilters,
  };
}
