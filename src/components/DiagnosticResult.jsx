import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import {
  AlertTriangle,
  CheckCircle2,
  Wrench,
  DollarSign,
  Clock,
  Shield,
  ChevronRight,
  TrendingUp,
} from "lucide-react-native";

const SeverityBadge = ({ severity }) => {
  const colors = {
    Low: { bg: "#d1fae5", text: "#065f46", icon: "#10b981" },
    Moderate: { bg: "#fef3c7", text: "#92400e", icon: "#f59e0b" },
    High: { bg: "#fed7aa", text: "#9a3412", icon: "#ea580c" },
    Critical: { bg: "#fecaca", text: "#991b1b", icon: "#ef4444" },
  };

  const color = colors[severity] || colors.Moderate;

  return (
    <View
      style={{
        backgroundColor: color.bg,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
      }}
    >
      <AlertTriangle size={16} color={color.icon} strokeWidth={2} />
      <Text style={{ color: color.text, fontSize: 14, fontWeight: "600" }}>
        {severity}
      </Text>
    </View>
  );
};

const DifficultyBadge = ({ difficulty }) => {
  const colors = {
    Easy: { bg: "#d1fae5", text: "#065f46" },
    Moderate: { bg: "#dbeafe", text: "#1e40af" },
    Difficult: { bg: "#fef3c7", text: "#92400e" },
    "Professional Required": { bg: "#fecaca", text: "#991b1b" },
  };

  const color = colors[difficulty] || colors.Moderate;

  return (
    <View
      style={{
        backgroundColor: color.bg,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
      }}
    >
      <Text style={{ color: color.text, fontSize: 14, fontWeight: "600" }}>
        {difficulty}
      </Text>
    </View>
  );
};

const Section = ({ title, icon: Icon, children, iconColor = "#0ea5e9" }) => (
  <View
    style={{
      backgroundColor: "#fff",
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
    }}
  >
    <View
      style={{ flexDirection: "row", alignItems: "center", marginBottom: 12 }}
    >
      <Icon size={20} color={iconColor} strokeWidth={2} />
      <Text
        style={{
          fontSize: 16,
          fontWeight: "600",
          color: "#1e293b",
          marginLeft: 8,
        }}
      >
        {title}
      </Text>
    </View>
    {children}
  </View>
);

const BulletList = ({ items }) => (
  <View style={{ gap: 8 }}>
    {items.map((item, index) => (
      <View key={index} style={{ flexDirection: "row", gap: 8 }}>
        <Text style={{ color: "#0ea5e9", fontSize: 16, marginTop: 2 }}>•</Text>
        <Text
          style={{ flex: 1, fontSize: 14, color: "#475569", lineHeight: 20 }}
        >
          {item}
        </Text>
      </View>
    ))}
  </View>
);

export default function DiagnosticResult({ result, type, onClose }) {
  if (!result) return null;

  // DTC Code Result
  if (type === "dtc") {
    return (
      <View style={{ flex: 1, backgroundColor: "#f0f9ff" }}>
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
        >
          {/* Header */}
          <View
            style={{
              backgroundColor: "#fff",
              borderRadius: 12,
              padding: 20,
              marginBottom: 16,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: 12,
              }}
            >
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 24,
                    fontWeight: "bold",
                    color: "#1e293b",
                    marginBottom: 4,
                  }}
                >
                  {result.code}
                </Text>
                <Text style={{ fontSize: 14, color: "#64748b" }}>
                  {result.category}
                </Text>
              </View>
              <SeverityBadge severity={result.severity} />
            </View>

            <Text
              style={{
                fontSize: 15,
                color: "#1e293b",
                lineHeight: 22,
                marginBottom: 12,
              }}
            >
              {result.description}
            </Text>

            <DifficultyBadge difficulty={result.diyDifficulty} />
          </View>

          {/* Probability Factors */}
          {result.probabilityFactors && (
            <Section title="Probability Analysis" icon={TrendingUp}>
              <View style={{ gap: 10 }}>
                <View>
                  <Text
                    style={{
                      fontSize: 13,
                      color: "#64748b",
                      marginBottom: 4,
                    }}
                  >
                    Most Likely
                  </Text>
                  <Text
                    style={{
                      fontSize: 15,
                      color: "#1e293b",
                      fontWeight: "600",
                    }}
                  >
                    {result.probabilityFactors.mostLikely}
                  </Text>
                </View>
                <View>
                  <Text
                    style={{
                      fontSize: 13,
                      color: "#64748b",
                      marginBottom: 4,
                    }}
                  >
                    Second Most Likely
                  </Text>
                  <Text style={{ fontSize: 15, color: "#1e293b" }}>
                    {result.probabilityFactors.secondMost}
                  </Text>
                </View>
                <View>
                  <Text
                    style={{
                      fontSize: 13,
                      color: "#64748b",
                      marginBottom: 4,
                    }}
                  >
                    Less Likely
                  </Text>
                  <Text style={{ fontSize: 15, color: "#1e293b" }}>
                    {result.probabilityFactors.lessLikely}
                  </Text>
                </View>
              </View>
            </Section>
          )}

          {/* Common Causes */}
          {result.commonCauses && result.commonCauses.length > 0 && (
            <Section title="Common Causes" icon={AlertTriangle}>
              <BulletList items={result.commonCauses} />
            </Section>
          )}

          {/* Diagnostic Steps */}
          {result.diagnosticSteps && result.diagnosticSteps.length > 0 && (
            <Section title="Diagnostic Steps" icon={CheckCircle2}>
              {result.diagnosticSteps.map((step, index) => (
                <View
                  key={index}
                  style={{
                    flexDirection: "row",
                    marginBottom: 12,
                    alignItems: "flex-start",
                  }}
                >
                  <View
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: 12,
                      backgroundColor: "#dbeafe",
                      alignItems: "center",
                      justifyContent: "center",
                      marginRight: 10,
                      marginTop: 2,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 12,
                        fontWeight: "600",
                        color: "#1e40af",
                      }}
                    >
                      {index + 1}
                    </Text>
                  </View>
                  <Text
                    style={{
                      flex: 1,
                      fontSize: 14,
                      color: "#475569",
                      lineHeight: 20,
                    }}
                  >
                    {step}
                  </Text>
                </View>
              ))}
            </Section>
          )}

          {/* Repair Recommendations */}
          {result.repairRecommendations &&
            result.repairRecommendations.length > 0 && (
              <Section title="Repair Recommendations" icon={Wrench}>
                <BulletList items={result.repairRecommendations} />
              </Section>
            )}

          {/* Tools Needed */}
          {result.toolsNeeded && result.toolsNeeded.length > 0 && (
            <Section title="Tools Needed" icon={Wrench}>
              <BulletList items={result.toolsNeeded} />
            </Section>
          )}

          {/* Cost Estimate */}
          {result.estimatedCostRange && (
            <Section title="Estimated Cost" icon={DollarSign}>
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "600",
                  color: "#1e293b",
                }}
              >
                {result.estimatedCostRange}
              </Text>
            </Section>
          )}

          {/* Safety Notes */}
          {result.safetyNotes && result.safetyNotes.length > 0 && (
            <Section title="Safety Warnings" icon={Shield} iconColor="#ef4444">
              <BulletList items={result.safetyNotes} />
            </Section>
          )}

          {/* Related Codes */}
          {result.relatedCodes && result.relatedCodes.length > 0 && (
            <Section title="Related DTC Codes" icon={AlertTriangle}>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
                {result.relatedCodes.map((code, index) => (
                  <View
                    key={index}
                    style={{
                      backgroundColor: "#f1f5f9",
                      paddingHorizontal: 12,
                      paddingVertical: 6,
                      borderRadius: 8,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 13,
                        fontWeight: "600",
                        color: "#475569",
                      }}
                    >
                      {code}
                    </Text>
                  </View>
                ))}
              </View>
            </Section>
          )}

          {/* Close Button */}
          <TouchableOpacity
            onPress={onClose}
            style={{
              backgroundColor: "#0ea5e9",
              borderRadius: 12,
              paddingVertical: 16,
              alignItems: "center",
              marginTop: 8,
            }}
          >
            <Text style={{ color: "#fff", fontSize: 16, fontWeight: "600" }}>
              Close
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  // Symptom Analysis Result
  if (type === "symptom") {
    return (
      <View style={{ flex: 1, backgroundColor: "#f0f9ff" }}>
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
        >
          {/* Header */}
          <View
            style={{
              backgroundColor: "#fff",
              borderRadius: 12,
              padding: 20,
              marginBottom: 16,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: 12,
              }}
            >
              <Text
                style={{
                  flex: 1,
                  fontSize: 20,
                  fontWeight: "bold",
                  color: "#1e293b",
                }}
              >
                Diagnostic Analysis
              </Text>
              <SeverityBadge severity={result.severity} />
            </View>

            <Text
              style={{
                fontSize: 15,
                color: "#1e293b",
                lineHeight: 22,
                marginBottom: 12,
              }}
            >
              {result.summary}
            </Text>

            <DifficultyBadge difficulty={result.diyDifficulty} />
          </View>

          {/* Most Probable Cause */}
          {result.mostProbableCause && (
            <View
              style={{
                backgroundColor: "#dbeafe",
                borderRadius: 12,
                padding: 16,
                marginBottom: 12,
                borderWidth: 2,
                borderColor: "#3b82f6",
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 8,
                }}
              >
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: "600",
                    color: "#1e40af",
                  }}
                >
                  Most Probable Cause
                </Text>
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: "600",
                    color: "#3b82f6",
                  }}
                >
                  {result.mostProbableCause.probability}
                </Text>
              </View>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "600",
                  color: "#1e293b",
                  marginBottom: 6,
                }}
              >
                {result.mostProbableCause.issue}
              </Text>
              <Text style={{ fontSize: 14, color: "#475569", lineHeight: 20 }}>
                {result.mostProbableCause.reasoning}
              </Text>
            </View>
          )}

          {/* Other Possible Causes */}
          {result.otherPossibleCauses &&
            result.otherPossibleCauses.length > 0 && (
              <Section title="Other Possible Causes" icon={AlertTriangle}>
                {result.otherPossibleCauses.map((cause, index) => (
                  <View
                    key={index}
                    style={{
                      backgroundColor: "#f8fafc",
                      padding: 12,
                      borderRadius: 8,
                      marginBottom: 8,
                    }}
                  >
                    <View
                      style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                        marginBottom: 4,
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 15,
                          fontWeight: "600",
                          color: "#1e293b",
                          flex: 1,
                        }}
                      >
                        {cause.issue}
                      </Text>
                      <Text
                        style={{
                          fontSize: 13,
                          fontWeight: "600",
                          color: "#64748b",
                        }}
                      >
                        {cause.probability}
                      </Text>
                    </View>
                    <Text
                      style={{
                        fontSize: 13,
                        color: "#64748b",
                        lineHeight: 18,
                      }}
                    >
                      {cause.reasoning}
                    </Text>
                  </View>
                ))}
              </Section>
            )}

          {/* Diagnostic Steps */}
          {result.diagnosticSteps && result.diagnosticSteps.length > 0 && (
            <Section title="Verification Steps" icon={CheckCircle2}>
              {result.diagnosticSteps.map((step, index) => (
                <View
                  key={index}
                  style={{
                    flexDirection: "row",
                    marginBottom: 12,
                    alignItems: "flex-start",
                  }}
                >
                  <View
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: 12,
                      backgroundColor: "#dbeafe",
                      alignItems: "center",
                      justifyContent: "center",
                      marginRight: 10,
                      marginTop: 2,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 12,
                        fontWeight: "600",
                        color: "#1e40af",
                      }}
                    >
                      {index + 1}
                    </Text>
                  </View>
                  <Text
                    style={{
                      flex: 1,
                      fontSize: 14,
                      color: "#475569",
                      lineHeight: 20,
                    }}
                  >
                    {step}
                  </Text>
                </View>
              ))}
            </Section>
          )}

          {/* Repair Recommendations */}
          {result.repairRecommendations &&
            result.repairRecommendations.length > 0 && (
              <Section title="Repair Recommendations" icon={Wrench}>
                <BulletList items={result.repairRecommendations} />
              </Section>
            )}

          {/* Cost Estimate */}
          {result.estimatedCostRange && (
            <Section title="Estimated Cost" icon={DollarSign}>
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "600",
                  color: "#1e293b",
                }}
              >
                {result.estimatedCostRange}
              </Text>
            </Section>
          )}

          {/* Safety Notes */}
          {result.safetyNotes && result.safetyNotes.length > 0 && (
            <Section title="Safety Warnings" icon={Shield} iconColor="#ef4444">
              <BulletList items={result.safetyNotes} />
            </Section>
          )}

          {/* What If Ignored */}
          {result.whatIfIgnored && (
            <View
              style={{
                backgroundColor: "#fef3c7",
                borderRadius: 12,
                padding: 16,
                marginBottom: 12,
                borderLeftWidth: 4,
                borderLeftColor: "#f59e0b",
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "600",
                  color: "#92400e",
                  marginBottom: 6,
                }}
              >
                If Ignored:
              </Text>
              <Text style={{ fontSize: 14, color: "#78350f", lineHeight: 20 }}>
                {result.whatIfIgnored}
              </Text>
            </View>
          )}

          {/* Close Button */}
          <TouchableOpacity
            onPress={onClose}
            style={{
              backgroundColor: "#0ea5e9",
              borderRadius: 12,
              paddingVertical: 16,
              alignItems: "center",
              marginTop: 8,
            }}
          >
            <Text style={{ color: "#fff", fontSize: 16, fontWeight: "600" }}>
              Close
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  // Workflow Result
  if (type === "workflow") {
    return (
      <View style={{ flex: 1, backgroundColor: "#f0f9ff" }}>
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
        >
          {/* Header */}
          <View
            style={{
              backgroundColor: "#fff",
              borderRadius: 12,
              padding: 20,
              marginBottom: 16,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: 12,
              }}
            >
              <Text
                style={{
                  flex: 1,
                  fontSize: 20,
                  fontWeight: "bold",
                  color: "#1e293b",
                }}
              >
                Guided Diagnostic Workflow
              </Text>
              <SeverityBadge severity={result.severity} />
            </View>

            <Text
              style={{
                fontSize: 15,
                color: "#1e293b",
                lineHeight: 22,
                marginBottom: 12,
              }}
            >
              {result.workflowSummary}
            </Text>

            <DifficultyBadge difficulty={result.diyDifficulty} />
          </View>

          {/* Root Cause */}
          {result.rootCause && (
            <View
              style={{
                backgroundColor: "#dbeafe",
                borderRadius: 12,
                padding: 16,
                marginBottom: 12,
                borderWidth: 2,
                borderColor: "#3b82f6",
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 8,
                }}
              >
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: "600",
                    color: "#1e40af",
                  }}
                >
                  Root Cause
                </Text>
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: "600",
                    color: "#3b82f6",
                  }}
                >
                  {result.rootCause.confidence}
                </Text>
              </View>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "600",
                  color: "#1e293b",
                  marginBottom: 6,
                }}
              >
                {result.rootCause.issue}
              </Text>
              <Text style={{ fontSize: 14, color: "#475569", lineHeight: 20 }}>
                {result.rootCause.reasoning}
              </Text>
            </View>
          )}

          {/* Combined Diagnosis */}
          {result.combinedDiagnosis && (
            <Section title="Combined Diagnosis" icon={AlertTriangle}>
              <Text style={{ fontSize: 14, color: "#475569", lineHeight: 20 }}>
                {result.combinedDiagnosis}
              </Text>
            </Section>
          )}

          {/* Action Plan */}
          {result.actionPlan && (
            <>
              {result.actionPlan.immediateSteps &&
                result.actionPlan.immediateSteps.length > 0 && (
                  <Section
                    title="Immediate Steps"
                    icon={Clock}
                    iconColor="#ef4444"
                  >
                    <BulletList items={result.actionPlan.immediateSteps} />
                  </Section>
                )}

              {result.actionPlan.diagnosticProcedure &&
                result.actionPlan.diagnosticProcedure.length > 0 && (
                  <Section title="Diagnostic Procedure" icon={CheckCircle2}>
                    {result.actionPlan.diagnosticProcedure.map(
                      (step, index) => (
                        <View
                          key={index}
                          style={{
                            flexDirection: "row",
                            marginBottom: 12,
                            alignItems: "flex-start",
                          }}
                        >
                          <View
                            style={{
                              width: 24,
                              height: 24,
                              borderRadius: 12,
                              backgroundColor: "#dbeafe",
                              alignItems: "center",
                              justifyContent: "center",
                              marginRight: 10,
                              marginTop: 2,
                            }}
                          >
                            <Text
                              style={{
                                fontSize: 12,
                                fontWeight: "600",
                                color: "#1e40af",
                              }}
                            >
                              {index + 1}
                            </Text>
                          </View>
                          <Text
                            style={{
                              flex: 1,
                              fontSize: 14,
                              color: "#475569",
                              lineHeight: 20,
                            }}
                          >
                            {step}
                          </Text>
                        </View>
                      ),
                    )}
                  </Section>
                )}

              {result.actionPlan.repairSequence &&
                result.actionPlan.repairSequence.length > 0 && (
                  <Section title="Repair Sequence" icon={Wrench}>
                    <BulletList items={result.actionPlan.repairSequence} />
                  </Section>
                )}
            </>
          )}

          {/* Tools and Parts */}
          {result.toolsAndParts && (
            <>
              {result.toolsAndParts.toolsNeeded &&
                result.toolsAndParts.toolsNeeded.length > 0 && (
                  <Section title="Tools Needed" icon={Wrench}>
                    <BulletList items={result.toolsAndParts.toolsNeeded} />
                  </Section>
                )}

              {result.toolsAndParts.likelyParts &&
                result.toolsAndParts.likelyParts.length > 0 && (
                  <View
                    style={{
                      backgroundColor: "#fff",
                      borderRadius: 12,
                      padding: 16,
                      marginBottom: 12,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 16,
                        fontWeight: "600",
                        color: "#1e293b",
                        marginBottom: 12,
                      }}
                    >
                      Parts Likely Needed
                    </Text>
                    <BulletList items={result.toolsAndParts.likelyParts} />
                  </View>
                )}
            </>
          )}

          {/* Cost Estimate */}
          {result.costEstimate && (
            <Section title="Cost Estimate" icon={DollarSign}>
              <View style={{ gap: 10 }}>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                  }}
                >
                  <Text style={{ fontSize: 14, color: "#64748b" }}>
                    Diagnostic:
                  </Text>
                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: "600",
                      color: "#1e293b",
                    }}
                  >
                    {result.costEstimate.diagnostic}
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                  }}
                >
                  <Text style={{ fontSize: 14, color: "#64748b" }}>Parts:</Text>
                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: "600",
                      color: "#1e293b",
                    }}
                  >
                    {result.costEstimate.partsCost}
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                  }}
                >
                  <Text style={{ fontSize: 14, color: "#64748b" }}>Labor:</Text>
                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: "600",
                      color: "#1e293b",
                    }}
                  >
                    {result.costEstimate.laborCost}
                  </Text>
                </View>
                <View
                  style={{
                    height: 1,
                    backgroundColor: "#e2e8f0",
                    marginVertical: 4,
                  }}
                />
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                  }}
                >
                  <Text
                    style={{
                      fontSize: 15,
                      fontWeight: "600",
                      color: "#1e293b",
                    }}
                  >
                    Total Range:
                  </Text>
                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: "bold",
                      color: "#0ea5e9",
                    }}
                  >
                    {result.costEstimate.totalRange}
                  </Text>
                </View>
              </View>
            </Section>
          )}

          {/* Timeline and Risk */}
          {result.timelineAndRisk && (
            <View
              style={{
                backgroundColor: "#fef3c7",
                borderRadius: 12,
                padding: 16,
                marginBottom: 12,
                borderLeftWidth: 4,
                borderLeftColor: "#f59e0b",
              }}
            >
              <Text
                style={{
                  fontSize: 15,
                  fontWeight: "600",
                  color: "#92400e",
                  marginBottom: 8,
                }}
              >
                Timeline & Risk
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  color: "#78350f",
                  lineHeight: 20,
                  marginBottom: 6,
                }}
              >
                <Text style={{ fontWeight: "600" }}>Urgency:</Text>{" "}
                {result.timelineAndRisk.howUrgent}
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  color: "#78350f",
                  lineHeight: 20,
                  marginBottom: 6,
                }}
              >
                <Text style={{ fontWeight: "600" }}>Repair Time:</Text>{" "}
                {result.timelineAndRisk.estimatedRepairTime}
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  color: "#78350f",
                  lineHeight: 20,
                }}
              >
                <Text style={{ fontWeight: "600" }}>If Ignored:</Text>{" "}
                {result.timelineAndRisk.whatIfIgnored}
              </Text>
            </View>
          )}

          {/* Safety Warnings */}
          {result.safetyWarnings && result.safetyWarnings.length > 0 && (
            <Section title="Safety Warnings" icon={Shield} iconColor="#ef4444">
              <BulletList items={result.safetyWarnings} />
            </Section>
          )}

          {/* Close Button */}
          <TouchableOpacity
            onPress={onClose}
            style={{
              backgroundColor: "#0ea5e9",
              borderRadius: 12,
              paddingVertical: 16,
              alignItems: "center",
              marginTop: 8,
            }}
          >
            <Text style={{ color: "#fff", fontSize: 16, fontWeight: "600" }}>
              Close
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  return null;
}
