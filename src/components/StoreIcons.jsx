import { View, Text, Linking, Pressable, Alert } from "react-native";
import { Image } from "expo-image";

// Store icon image URLs
const STORE_IMAGES = {
  oreilly:
    "https://ucarecdn.com/5cdc4509-e3a5-46a3-aba5-bc939b3e2bbc/-/format/auto/",
  autozone:
    "https://ucarecdn.com/50a58c48-9dd2-4bff-bdb1-ab0cee189038/-/format/auto/",
  napa: "https://ucarecdn.com/f4ec30d1-d1f6-412d-ae7d-ace12589dddd/-/format/auto/",
  advance:
    "https://ucarecdn.com/95d8e884-0cd0-4252-8b9b-9b6516c49d96/-/format/auto/",
  rockauto:
    "https://ucarecdn.com/c31c08c2-9121-4f64-abde-03918e171225/-/format/auto/",
  tirerack:
    "https://ucarecdn.com/ceaf22a6-9b6f-42b0-be62-9bd198f057ec/-/format/auto/",
};

export function OReilly() {
  return (
    <Pressable
      onPress={() => Linking.openURL("https://www.oreillyauto.com/")}
      style={({ pressed }) => [
        {
          width: "100%",
          height: "100%",
          borderRadius: 16,
          overflow: "hidden",
          backgroundColor: "#ffffff",
          transform: [{ scale: pressed ? 0.96 : 1 }],
          borderWidth: 2,
          borderColor: pressed ? "#06b6d4" : "transparent",
        },
      ]}
    >
      <Image
        source={{ uri: STORE_IMAGES.oreilly }}
        style={{ width: "100%", height: "100%" }}
        contentFit="contain"
        transition={200}
        cachePolicy="memory-disk"
      />
    </Pressable>
  );
}

export function AutoZone() {
  return (
    <Pressable
      onPress={() => Linking.openURL("https://www.autozone.com/")}
      style={({ pressed }) => [
        {
          width: "100%",
          height: "100%",
          borderRadius: 16,
          overflow: "hidden",
          backgroundColor: "#ffffff",
          transform: [{ scale: pressed ? 0.96 : 1 }],
          borderWidth: 2,
          borderColor: pressed ? "#06b6d4" : "transparent",
        },
      ]}
    >
      <Image
        source={{ uri: STORE_IMAGES.autozone }}
        style={{ width: "100%", height: "100%" }}
        contentFit="contain"
        transition={200}
        cachePolicy="memory-disk"
      />
    </Pressable>
  );
}

export function NAPA() {
  return (
    <Pressable
      onPress={() => Linking.openURL("https://www.napaonline.com/")}
      style={({ pressed }) => [
        {
          width: "100%",
          height: "100%",
          borderRadius: 16,
          overflow: "hidden",
          backgroundColor: "#ffffff",
          transform: [{ scale: pressed ? 0.96 : 1 }],
          borderWidth: 2,
          borderColor: pressed ? "#06b6d4" : "transparent",
        },
      ]}
    >
      <Image
        source={{ uri: STORE_IMAGES.napa }}
        style={{ width: "100%", height: "100%" }}
        contentFit="contain"
        transition={200}
        cachePolicy="memory-disk"
      />
    </Pressable>
  );
}

export function AdvanceAutoParts() {
  return (
    <Pressable
      onPress={() => Linking.openURL("https://shop.advanceautoparts.com/")}
      style={({ pressed }) => [
        {
          width: "100%",
          height: "100%",
          borderRadius: 16,
          overflow: "hidden",
          backgroundColor: "#ffffff",
          transform: [{ scale: pressed ? 0.96 : 1 }],
          borderWidth: 2,
          borderColor: pressed ? "#06b6d4" : "transparent",
        },
      ]}
    >
      <Image
        source={{ uri: STORE_IMAGES.advance }}
        style={{ width: "100%", height: "100%" }}
        contentFit="contain"
        transition={200}
        cachePolicy="memory-disk"
      />
    </Pressable>
  );
}

export function RockAuto() {
  return (
    <Pressable
      onPress={() => Linking.openURL("https://www.rockauto.com/")}
      style={({ pressed }) => [
        {
          width: "100%",
          height: "100%",
          borderRadius: 16,
          overflow: "hidden",
          backgroundColor: "#ffffff",
          transform: [{ scale: pressed ? 0.96 : 1 }],
          borderWidth: 2,
          borderColor: pressed ? "#06b6d4" : "transparent",
        },
      ]}
    >
      <Image
        source={{ uri: STORE_IMAGES.rockauto }}
        style={{ width: "100%", height: "100%" }}
        contentFit="contain"
        transition={200}
        cachePolicy="memory-disk"
      />
    </Pressable>
  );
}

export function TireRack() {
  return (
    <Pressable
      onPress={() => Linking.openURL("https://www.tirerack.com/")}
      style={({ pressed }) => [
        {
          width: "100%",
          height: "100%",
          borderRadius: 16,
          overflow: "hidden",
          backgroundColor: "#ffffff",
          transform: [{ scale: pressed ? 0.96 : 1 }],
          borderWidth: 2,
          borderColor: pressed ? "#06b6d4" : "transparent",
        },
      ]}
    >
      <Image
        source={{ uri: STORE_IMAGES.tirerack }}
        style={{ width: "100%", height: "100%" }}
        contentFit="contain"
        transition={200}
        cachePolicy="memory-disk"
      />
    </Pressable>
  );
}
