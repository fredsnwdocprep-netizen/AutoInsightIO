import { View, TextInput, TouchableOpacity, Text } from "react-native";
import { Search } from "lucide-react-native";

export function SearchBar({ searchQuery, onSearchChange, onSearch }) {
  return (
    <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: "#fff",
          borderRadius: 16,
          paddingHorizontal: 16,
          paddingVertical: 12,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.05,
          shadowRadius: 4,
          elevation: 2,
        }}
      >
        <Search size={20} color="#6b7280" />
        <TextInput
          value={searchQuery}
          onChangeText={onSearchChange}
          placeholder="Search repair guides..."
          placeholderTextColor="#9ca3af"
          onSubmitEditing={onSearch}
          style={{
            flex: 1,
            marginLeft: 12,
            fontSize: 15,
            color: "#1f2937",
          }}
        />
        <TouchableOpacity
          onPress={onSearch}
          style={{
            backgroundColor: "#0891b2",
            paddingHorizontal: 16,
            paddingVertical: 8,
            borderRadius: 10,
            marginLeft: 8,
          }}
        >
          <Text
            style={{
              color: "#fff",
              fontSize: 14,
              fontWeight: "600",
            }}
          >
            Search
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
