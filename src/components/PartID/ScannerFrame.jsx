import { View, Text, StyleSheet } from "react-native";

export default function ScannerFrame() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Scan Any Car Part</Text>
      <Text style={styles.subtitle}>
        Point your camera at a part. AI will identify it instantly.
      </Text>
      <View style={styles.frame}>
        <View style={[styles.corner, styles.topLeft]} />
        <View style={[styles.corner, styles.topRight]} />
        <View style={[styles.corner, styles.bottomLeft]} />
        <View style={[styles.corner, styles.bottomRight]} />
        <Text style={styles.placeholder}>Camera preview will appear here</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: "#b8c6d9",
    marginBottom: 16,
  },
  frame: {
    width: "90%",
    height: 240,
    borderRadius: 16,
    backgroundColor: "#0b1e39",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  corner: {
    width: 40,
    height: 40,
    borderColor: "#1ec8ff",
    position: "absolute",
  },
  topLeft: { top: 0, left: 0, borderLeftWidth: 4, borderTopWidth: 4 },
  topRight: { top: 0, right: 0, borderRightWidth: 4, borderTopWidth: 4 },
  bottomLeft: { bottom: 0, left: 0, borderLeftWidth: 4, borderBottomWidth: 4 },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderRightWidth: 4,
    borderBottomWidth: 4,
  },
  placeholder: {
    color: "#5da7d3",
    fontSize: 14,
    marginTop: 10,
  },
});
