import { Tabs } from "expo-router";
import {
  Home,
  Sparkles,
  AlertTriangle,
  Car,
  Wrench,
} from "lucide-react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#fff",
          borderTopWidth: 1,
          borderColor: "#E5E7EB",
          paddingTop: 4,
        },
        tabBarActiveTintColor: "#2563EB",
        tabBarInactiveTintColor: "#6B7280",
        tabBarLabelStyle: {
          fontSize: 12,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => <Home color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="scan"
        options={{
          title: "Part ID",
          tabBarIcon: ({ color }) => <Sparkles color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="diagnose"
        options={{
          title: "Diagnose",
          tabBarIcon: ({ color }) => <AlertTriangle color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="diagnose/dtc-lookup"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="garage"
        options={{
          title: "Garage",
          tabBarIcon: ({ color }) => <Car color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="repair-guides"
        options={{
          title: "Guides",
          tabBarIcon: ({ color }) => <Wrench color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="garage/vehicle-details"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="recommendations"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}
