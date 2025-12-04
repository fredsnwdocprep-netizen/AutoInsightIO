import { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import * as ImagePicker from "expo-image-picker";
import { Image } from "expo-image";
import {
  Camera,
  Upload,
  X,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  Sparkles,
  ArrowLeft,
  Info,
} from "lucide-react-native";
import { useRouter } from "expo-router";
import ScannerFrame from "@/components/PartID/ScannerFrame";

export default function PartIdentifierPage() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [selectedImage, setSelectedImage] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  // Request camera permission and take photo
  const handleTakePhoto = async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();

      if (status !== "granted") {
        Alert.alert(
          "Camera Permission Required",
          "Please enable camera access in your device settings to use this feature.",
          [{ text: "OK", style: "default" }],
        );
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 0.8,
        allowsEditing: true,
      });

      if (!result.canceled && result.assets && result.assets[0]) {
        setSelectedImage(result.assets[0].uri);
        setResult(null);
      }
    } catch (error) {
      console.error("Error taking photo:", error);
      Alert.alert("Camera Error", "Failed to access camera. Please try again.");
    }
  };

  // Pick image from library
  const handleUploadPhoto = async () => {
    try {
      const { status } =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (status !== "granted") {
        Alert.alert(
          "Photo Library Permission Required",
          "Please enable photo library access in your device settings to upload images.",
          [{ text: "OK", style: "default" }],
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 0.8,
        allowsMultipleSelection: false,
      });

      if (!result.canceled && result.assets && result.assets[0]) {
        setSelectedImage(result.assets[0].uri);
        setResult(null);
      }
    } catch (error) {
      console.error("Error picking image:", error);
      Alert.alert(
        "Upload Failed",
        "Failed to select image. Please try again.",
        [{ text: "OK", style: "default" }],
      );
    }
  };

  // Analyze the selected image
  const handleAnalyzeImage = async () => {
    if (!selectedImage) {
      Alert.alert("No Image", "Please take or upload a photo first.");
      return;
    }

    setAnalyzing(true);
    setResult(null);

    try {
      // Create FormData for image upload
      const formData = new FormData();

      // Extract filename and determine type
      const uriParts = selectedImage.split("/");
      const filename = uriParts[uriParts.length - 1];

      // Determine file type from extension
      let type = "image/jpeg";
      if (filename.toLowerCase().endsWith(".png")) {
        type = "image/png";
      } else if (
        filename.toLowerCase().endsWith(".jpg") ||
        filename.toLowerCase().endsWith(".jpeg")
      ) {
        type = "image/jpeg";
      } else if (filename.toLowerCase().endsWith(".heic")) {
        type = "image/heic";
      }

      // Append image with proper format for React Native
      formData.append("image", {
        uri: selectedImage,
        name: filename || "part-photo.jpg",
        type: type,
      });

      const response = await fetch(
        `${process.env.EXPO_PUBLIC_PROXY_BASE_URL}/api/identify-part`,
        {
          method: "POST",
          body: formData,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      const data = await response.json();

      if (!response.ok) {
        // Handle security part detection
        if (response.status === 403) {
          Alert.alert(
            "Security Part Detected",
            data.message || "This appears to be a security-sensitive part.",
            [{ text: "OK", style: "default" }],
          );
          setAnalyzing(false);
          return;
        }

        throw new Error(data.message || `Server error: ${response.status}`);
      }

      setResult(data);
    } catch (error) {
      console.error("Error analyzing image:", error);
      Alert.alert(
        "Analysis Failed",
        error.message ||
          "We couldn't identify this part. Try another angle or better lighting.",
        [{ text: "OK", style: "default" }],
      );
    } finally {
      setAnalyzing(false);
    }
  };

  // Clear selection and start over
  const handleClearImage = () => {
    setSelectedImage(null);
    setResult(null);
  };

  // Main Screen
  return (
    <View style={{ flex: 1, backgroundColor: "#f0f9ff" }}>
      <StatusBar style="dark" />

      {/* Back Button */}
      <View
        style={{
          position: "absolute",
          top: insets.top + 12,
          left: 20,
          zIndex: 10,
        }}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: "#fff",
            alignItems: "center",
            justifyContent: "center",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 2,
          }}
        >
          <ArrowLeft size={24} color="#1e293b" strokeWidth={2} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingTop: insets.top + 70,
          paddingBottom: insets.bottom + 20,
          paddingHorizontal: 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={{ marginBottom: 28 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            <Sparkles size={28} color="#2563EB" strokeWidth={2} />
            <Text
              style={{
                fontSize: 28,
                fontWeight: "bold",
                color: "#1e293b",
                marginLeft: 12,
              }}
            >
              Part Identifier
            </Text>
          </View>
          <Text style={{ fontSize: 16, color: "#64748b", lineHeight: 22 }}>
            Take a photo or upload an image to identify automotive parts using
            AI
          </Text>
        </View>

        {/* Scanner Frame - Only show when no image is selected */}
        {!selectedImage && <ScannerFrame />}

        {/* Image Preview */}
        {selectedImage && (
          <View
            style={{
              backgroundColor: "#fff",
              borderRadius: 16,
              overflow: "hidden",
              marginBottom: 24,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 8,
              elevation: 3,
            }}
          >
            <Image
              source={{ uri: selectedImage }}
              style={{ width: "100%", height: 300 }}
              contentFit="contain"
              transition={200}
            />
            <TouchableOpacity
              onPress={handleClearImage}
              style={{
                position: "absolute",
                top: 12,
                right: 12,
                width: 36,
                height: 36,
                borderRadius: 18,
                backgroundColor: "rgba(0,0,0,0.6)",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <X size={20} color="#fff" strokeWidth={2} />
            </TouchableOpacity>
          </View>
        )}

        {/* Action Buttons */}
        {!selectedImage && (
          <View style={{ gap: 16, marginBottom: 24 }}>
            <TouchableOpacity
              onPress={handleTakePhoto}
              style={{
                backgroundColor: "#2563EB",
                borderRadius: 16,
                padding: 20,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                shadowColor: "#2563EB",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
                elevation: 4,
              }}
            >
              <Camera size={24} color="#fff" strokeWidth={2} />
              <Text
                style={{
                  color: "#fff",
                  fontSize: 18,
                  fontWeight: "600",
                  marginLeft: 12,
                }}
              >
                Take Photo
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleUploadPhoto}
              style={{
                backgroundColor: "#0ea5e9",
                borderRadius: 16,
                padding: 20,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                shadowColor: "#0ea5e9",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.2,
                shadowRadius: 8,
                elevation: 3,
              }}
            >
              <Upload size={24} color="#fff" strokeWidth={2} />
              <Text
                style={{
                  color: "#fff",
                  fontSize: 18,
                  fontWeight: "600",
                  marginLeft: 12,
                }}
              >
                Upload Photo
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Analyze Button */}
        {selectedImage && !result && (
          <TouchableOpacity
            onPress={handleAnalyzeImage}
            disabled={analyzing}
            style={{
              backgroundColor: analyzing ? "#94a3b8" : "#10b981",
              borderRadius: 16,
              padding: 20,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 24,
              shadowColor: analyzing ? "#94a3b8" : "#10b981",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 4,
            }}
          >
            {analyzing ? (
              <>
                <ActivityIndicator color="#fff" size="small" />
                <Text
                  style={{
                    color: "#fff",
                    fontSize: 18,
                    fontWeight: "600",
                    marginLeft: 12,
                  }}
                >
                  Analyzing...
                </Text>
              </>
            ) : (
              <>
                <Sparkles size={24} color="#fff" strokeWidth={2} />
                <Text
                  style={{
                    color: "#fff",
                    fontSize: 18,
                    fontWeight: "600",
                    marginLeft: 12,
                  }}
                >
                  Analyze Part
                </Text>
              </>
            )}
          </TouchableOpacity>
        )}

        {/* Results */}
        {result && (
          <View style={{ gap: 16 }}>
            {/* Primary Identification */}
            <View
              style={{
                backgroundColor: "#fff",
                borderRadius: 16,
                padding: 20,
                borderWidth: 2,
                borderColor: "#10b981",
                shadowColor: "#10b981",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.15,
                shadowRadius: 12,
                elevation: 4,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginBottom: 12,
                }}
              >
                <CheckCircle2 size={24} color="#10b981" strokeWidth={2} />
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: "600",
                    color: "#1e293b",
                    marginLeft: 8,
                  }}
                >
                  Identified Part
                </Text>
              </View>

              <Text
                style={{
                  fontSize: 24,
                  fontWeight: "bold",
                  color: "#1e293b",
                  marginBottom: 8,
                }}
              >
                {result.partName}
              </Text>

              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginBottom: 12,
                }}
              >
                <View
                  style={{
                    backgroundColor: "#d1fae5",
                    paddingHorizontal: 12,
                    paddingVertical: 6,
                    borderRadius: 8,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: "600",
                      color: "#065f46",
                    }}
                  >
                    {Math.round(result.probability * 100)}% Confidence
                  </Text>
                </View>
              </View>

              {result.reasoning && (
                <Text
                  style={{
                    fontSize: 14,
                    color: "#64748b",
                    lineHeight: 20,
                  }}
                >
                  {result.reasoning}
                </Text>
              )}
            </View>

            {/* Possible Matches */}
            {result.possibleMatches && result.possibleMatches.length > 0 && (
              <View
                style={{
                  backgroundColor: "#fff",
                  borderRadius: 16,
                  padding: 20,
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 8,
                  elevation: 3,
                }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginBottom: 12,
                  }}
                >
                  <AlertCircle size={20} color="#0ea5e9" strokeWidth={2} />
                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: "600",
                      color: "#1e293b",
                      marginLeft: 8,
                    }}
                  >
                    Other Possible Matches
                  </Text>
                </View>

                {result.possibleMatches.map((match, index) => (
                  <View
                    key={index}
                    style={{
                      backgroundColor: "#f8fafc",
                      padding: 12,
                      borderRadius: 8,
                      marginBottom: 8,
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 15,
                        color: "#1e293b",
                        fontWeight: "500",
                        flex: 1,
                      }}
                    >
                      {match.part}
                    </Text>
                    <Text
                      style={{
                        fontSize: 14,
                        color: "#64748b",
                        fontWeight: "600",
                      }}
                    >
                      {Math.round(match.score * 100)}%
                    </Text>
                  </View>
                ))}
              </View>
            )}

            {/* Related Repair Guides */}
            {result.relatedRepairGuides &&
              result.relatedRepairGuides.length > 0 && (
                <View
                  style={{
                    backgroundColor: "#fff",
                    borderRadius: 16,
                    padding: 20,
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.1,
                    shadowRadius: 8,
                    elevation: 3,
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
                    Related Repair Guides
                  </Text>

                  {result.relatedRepairGuides.map((guide, index) => (
                    <TouchableOpacity
                      key={index}
                      onPress={() => router.push("/repair-guide/o2-sensor")}
                      style={{
                        backgroundColor: "#f8fafc",
                        padding: 14,
                        borderRadius: 8,
                        marginBottom: 8,
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 15,
                          color: "#1e293b",
                          fontWeight: "500",
                          flex: 1,
                        }}
                      >
                        {guide}
                      </Text>
                      <ChevronRight size={20} color="#64748b" strokeWidth={2} />
                    </TouchableOpacity>
                  ))}
                </View>
              )}

            {/* Try Another Button */}
            <TouchableOpacity
              onPress={handleClearImage}
              style={{
                backgroundColor: "#f1f5f9",
                borderRadius: 16,
                padding: 18,
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  color: "#475569",
                  fontSize: 16,
                  fontWeight: "600",
                }}
              >
                Analyze Another Part
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Info Section */}
        {!selectedImage && !result && (
          <View
            style={{
              backgroundColor: "#fff",
              borderRadius: 16,
              padding: 20,
              borderLeftWidth: 4,
              borderLeftColor: "#0ea5e9",
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.08,
              shadowRadius: 8,
              elevation: 2,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <Info size={20} color="#0ea5e9" strokeWidth={2} />
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "600",
                  color: "#1e293b",
                  marginLeft: 8,
                }}
              >
                How it works
              </Text>
            </View>
            <Text
              style={{
                fontSize: 14,
                color: "#64748b",
                lineHeight: 20,
                marginBottom: 8,
              }}
            >
              • Take a clear photo of the automotive part
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: "#64748b",
                lineHeight: 20,
                marginBottom: 8,
              }}
            >
              • AI will identify the part and provide confidence level
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: "#64748b",
                lineHeight: 20,
              }}
            >
              • Get related repair guides and recommendations
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
