import { View, Text, TouchableOpacity, Modal } from "react-native";
import { X } from "lucide-react-native";
import DiagnosticResult from "@/components/DiagnosticResult";

export function DiagnosticResultModal({
  showResultModal,
  closeResultModal,
  result,
  resultType,
  insets,
}) {
  return (
    <Modal
      visible={showResultModal}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={closeResultModal}
    >
      <View style={{ flex: 1, backgroundColor: "#f0f9ff" }}>
        {/* Modal Header */}
        <View
          style={{
            paddingTop: insets.top + 16,
            paddingBottom: 16,
            paddingHorizontal: 20,
            backgroundColor: "#fff",
            borderBottomWidth: 1,
            borderBottomColor: "#e2e8f0",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Text
            style={{
              fontSize: 20,
              fontWeight: "600",
              color: "#1e293b",
            }}
          >
            Diagnostic Results
          </Text>
          <TouchableOpacity
            onPress={closeResultModal}
            style={{
              width: 36,
              height: 36,
              borderRadius: 18,
              backgroundColor: "#f1f5f9",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <X size={20} color="#64748b" strokeWidth={2} />
          </TouchableOpacity>
        </View>

        <DiagnosticResult
          result={result}
          type={resultType}
          onClose={closeResultModal}
        />
      </View>
    </Modal>
  );
}
