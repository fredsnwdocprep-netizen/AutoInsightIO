import { View, Text, TouchableOpacity, ScrollView, Modal } from "react-native";
import { useState, useEffect } from "react";
import { X, ChevronDown, Car } from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";

// Vehicle database - organized by make/model/year/engine
const VEHICLE_DATA = {
  makes: {
    Toyota: {
      models: {
        Camry: {
          years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
          engines: ["2.5L 4-Cylinder", "3.5L V6"],
        },
        Corolla: {
          years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
          engines: ["1.8L 4-Cylinder", "2.0L 4-Cylinder"],
        },
        RAV4: {
          years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
          engines: ["2.5L 4-Cylinder", "2.5L Hybrid"],
        },
      },
    },
    Honda: {
      models: {
        Accord: {
          years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
          engines: ["1.5L Turbo 4-Cylinder", "2.0L Turbo 4-Cylinder"],
        },
        Civic: {
          years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
          engines: ["1.5L Turbo 4-Cylinder", "2.0L 4-Cylinder"],
        },
        "CR-V": {
          years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
          engines: ["1.5L Turbo 4-Cylinder", "2.4L 4-Cylinder"],
        },
      },
    },
    Ford: {
      models: {
        "F-150": {
          years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
          engines: ["2.7L EcoBoost V6", "3.5L EcoBoost V6", "5.0L V8"],
        },
        Mustang: {
          years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
          engines: ["2.3L EcoBoost 4-Cylinder", "5.0L V8"],
        },
        Explorer: {
          years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
          engines: ["2.3L EcoBoost 4-Cylinder", "3.0L EcoBoost V6"],
        },
      },
    },
    Chevrolet: {
      models: {
        Silverado: {
          years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
          engines: ["2.7L Turbo 4-Cylinder", "5.3L V8", "6.2L V8"],
        },
        Malibu: {
          years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023],
          engines: ["1.5L Turbo 4-Cylinder", "2.0L Turbo 4-Cylinder"],
        },
        Equinox: {
          years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
          engines: ["1.5L Turbo 4-Cylinder", "2.0L Turbo 4-Cylinder"],
        },
      },
    },
    Nissan: {
      models: {
        Altima: {
          years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
          engines: ["2.5L 4-Cylinder", "2.0L Turbo 4-Cylinder"],
        },
        Rogue: {
          years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
          engines: ["2.5L 4-Cylinder"],
        },
        Sentra: {
          years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
          engines: ["1.8L 4-Cylinder", "2.0L 4-Cylinder"],
        },
      },
    },
  },
};

export default function VehicleSelector({
  visible,
  onClose,
  onVehicleSelected,
  initialVehicle,
}) {
  const [step, setStep] = useState(1); // 1=Make, 2=Model, 3=Year, 4=Engine
  const [selectedMake, setSelectedMake] = useState(
    initialVehicle?.make || null,
  );
  const [selectedModel, setSelectedModel] = useState(
    initialVehicle?.model || null,
  );
  const [selectedYear, setSelectedYear] = useState(
    initialVehicle?.year || null,
  );
  const [selectedEngine, setSelectedEngine] = useState(
    initialVehicle?.engine || null,
  );

  useEffect(() => {
    if (visible && initialVehicle) {
      setSelectedMake(initialVehicle.make);
      setSelectedModel(initialVehicle.model);
      setSelectedYear(initialVehicle.year);
      setSelectedEngine(initialVehicle.engine);
      setStep(1);
    }
  }, [visible, initialVehicle]);

  const handleMakeSelect = (make) => {
    setSelectedMake(make);
    setSelectedModel(null);
    setSelectedYear(null);
    setSelectedEngine(null);
    setStep(2);
  };

  const handleModelSelect = (model) => {
    setSelectedModel(model);
    setSelectedYear(null);
    setSelectedEngine(null);
    setStep(3);
  };

  const handleYearSelect = (year) => {
    setSelectedYear(year);
    setSelectedEngine(null);
    setStep(4);
  };

  const handleEngineSelect = (engine) => {
    setSelectedEngine(engine);

    // Complete selection
    const vehicle = {
      make: selectedMake,
      model: selectedModel,
      year: selectedYear,
      engine: engine,
    };

    onVehicleSelected(vehicle);

    // Reset and close
    setTimeout(() => {
      setStep(1);
      onClose();
    }, 300);
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      onClose();
    }
  };

  const getAvailableModels = () => {
    if (!selectedMake) return [];
    return Object.keys(VEHICLE_DATA.makes[selectedMake].models);
  };

  const getAvailableYears = () => {
    if (!selectedMake || !selectedModel) return [];
    return VEHICLE_DATA.makes[selectedMake].models[selectedModel].years.sort(
      (a, b) => b - a,
    );
  };

  const getAvailableEngines = () => {
    if (!selectedMake || !selectedModel) return [];
    return VEHICLE_DATA.makes[selectedMake].models[selectedModel].engines;
  };

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <>
            <Text
              style={{
                fontSize: 20,
                fontWeight: "700",
                color: "#1f2937",
                marginBottom: 8,
              }}
            >
              Select Make
            </Text>
            <Text style={{ fontSize: 15, color: "#6b7280", marginBottom: 24 }}>
              Choose your vehicle manufacturer
            </Text>
            <ScrollView
              style={{ flex: 1 }}
              showsVerticalScrollIndicator={false}
            >
              {Object.keys(VEHICLE_DATA.makes).map((make) => (
                <TouchableOpacity
                  key={make}
                  onPress={() => handleMakeSelect(make)}
                  style={{
                    backgroundColor: selectedMake === make ? "#EFF6FF" : "#fff",
                    padding: 16,
                    borderRadius: 12,
                    marginBottom: 8,
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderWidth: 2,
                    borderColor: selectedMake === make ? "#0891b2" : "#e5e7eb",
                  }}
                >
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Car
                      size={24}
                      color={selectedMake === make ? "#0891b2" : "#6b7280"}
                    />
                    <Text
                      style={{
                        fontSize: 16,
                        fontWeight: selectedMake === make ? "600" : "500",
                        color: selectedMake === make ? "#0891b2" : "#1f2937",
                        marginLeft: 12,
                      }}
                    >
                      {make}
                    </Text>
                  </View>
                  <ChevronDown
                    size={20}
                    color={selectedMake === make ? "#0891b2" : "#9ca3af"}
                    style={{ transform: [{ rotate: "-90deg" }] }}
                  />
                </TouchableOpacity>
              ))}
            </ScrollView>
          </>
        );

      case 2:
        return (
          <>
            <Text
              style={{
                fontSize: 20,
                fontWeight: "700",
                color: "#1f2937",
                marginBottom: 8,
              }}
            >
              Select Model
            </Text>
            <Text style={{ fontSize: 15, color: "#6b7280", marginBottom: 24 }}>
              {selectedMake} models
            </Text>
            <ScrollView
              style={{ flex: 1 }}
              showsVerticalScrollIndicator={false}
            >
              {getAvailableModels().map((model) => (
                <TouchableOpacity
                  key={model}
                  onPress={() => handleModelSelect(model)}
                  style={{
                    backgroundColor:
                      selectedModel === model ? "#EFF6FF" : "#fff",
                    padding: 16,
                    borderRadius: 12,
                    marginBottom: 8,
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderWidth: 2,
                    borderColor:
                      selectedModel === model ? "#0891b2" : "#e5e7eb",
                  }}
                >
                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: selectedModel === model ? "600" : "500",
                      color: selectedModel === model ? "#0891b2" : "#1f2937",
                    }}
                  >
                    {model}
                  </Text>
                  <ChevronDown
                    size={20}
                    color={selectedModel === model ? "#0891b2" : "#9ca3af"}
                    style={{ transform: [{ rotate: "-90deg" }] }}
                  />
                </TouchableOpacity>
              ))}
            </ScrollView>
          </>
        );

      case 3:
        return (
          <>
            <Text
              style={{
                fontSize: 20,
                fontWeight: "700",
                color: "#1f2937",
                marginBottom: 8,
              }}
            >
              Select Year
            </Text>
            <Text style={{ fontSize: 15, color: "#6b7280", marginBottom: 24 }}>
              {selectedMake} {selectedModel}
            </Text>
            <ScrollView
              style={{ flex: 1 }}
              showsVerticalScrollIndicator={false}
            >
              {getAvailableYears().map((year) => (
                <TouchableOpacity
                  key={year}
                  onPress={() => handleYearSelect(year)}
                  style={{
                    backgroundColor: selectedYear === year ? "#EFF6FF" : "#fff",
                    padding: 16,
                    borderRadius: 12,
                    marginBottom: 8,
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderWidth: 2,
                    borderColor: selectedYear === year ? "#0891b2" : "#e5e7eb",
                  }}
                >
                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: selectedYear === year ? "600" : "500",
                      color: selectedYear === year ? "#0891b2" : "#1f2937",
                    }}
                  >
                    {year}
                  </Text>
                  <ChevronDown
                    size={20}
                    color={selectedYear === year ? "#0891b2" : "#9ca3af"}
                    style={{ transform: [{ rotate: "-90deg" }] }}
                  />
                </TouchableOpacity>
              ))}
            </ScrollView>
          </>
        );

      case 4:
        return (
          <>
            <Text
              style={{
                fontSize: 20,
                fontWeight: "700",
                color: "#1f2937",
                marginBottom: 8,
              }}
            >
              Select Engine
            </Text>
            <Text style={{ fontSize: 15, color: "#6b7280", marginBottom: 24 }}>
              {selectedYear} {selectedMake} {selectedModel}
            </Text>
            <ScrollView
              style={{ flex: 1 }}
              showsVerticalScrollIndicator={false}
            >
              {getAvailableEngines().map((engine) => (
                <TouchableOpacity
                  key={engine}
                  onPress={() => handleEngineSelect(engine)}
                  style={{
                    backgroundColor:
                      selectedEngine === engine ? "#EFF6FF" : "#fff",
                    padding: 16,
                    borderRadius: 12,
                    marginBottom: 8,
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderWidth: 2,
                    borderColor:
                      selectedEngine === engine ? "#0891b2" : "#e5e7eb",
                  }}
                >
                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: selectedEngine === engine ? "600" : "500",
                      color: selectedEngine === engine ? "#0891b2" : "#1f2937",
                    }}
                  >
                    {engine}
                  </Text>
                  <ChevronDown
                    size={20}
                    color={selectedEngine === engine ? "#0891b2" : "#9ca3af"}
                    style={{ transform: [{ rotate: "-90deg" }] }}
                  />
                </TouchableOpacity>
              ))}
            </ScrollView>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={false}>
      <View style={{ flex: 1, backgroundColor: "#f9fafb" }}>
        {/* Header */}
        <LinearGradient
          colors={["#1e3a8a", "#0891b2"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            paddingTop: 60,
            paddingBottom: 20,
            paddingHorizontal: 20,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <TouchableOpacity
              onPress={handleBack}
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                backgroundColor: "rgba(255,255,255,0.2)",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ChevronDown
                size={24}
                color="#fff"
                style={{ transform: [{ rotate: "90deg" }] }}
              />
            </TouchableOpacity>

            <Text style={{ fontSize: 18, fontWeight: "600", color: "#fff" }}>
              Step {step} of 4
            </Text>

            <TouchableOpacity
              onPress={onClose}
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                backgroundColor: "rgba(255,255,255,0.2)",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <X size={24} color="#fff" />
            </TouchableOpacity>
          </View>

          {/* Progress Indicator */}
          <View
            style={{
              flexDirection: "row",
              marginTop: 16,
              gap: 8,
            }}
          >
            {[1, 2, 3, 4].map((i) => (
              <View
                key={i}
                style={{
                  flex: 1,
                  height: 4,
                  borderRadius: 2,
                  backgroundColor: i <= step ? "#fff" : "rgba(255,255,255,0.3)",
                }}
              />
            ))}
          </View>
        </LinearGradient>

        {/* Content */}
        <View style={{ flex: 1, padding: 20 }}>{renderStepContent()}</View>
      </View>
    </Modal>
  );
}
