import { View, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useState, useEffect } from "react";
import { useRouter } from "expo-router";
import useGuideStore from "@/store/guideStore";
import { useRepairGuides } from "@/hooks/useRepairGuides";
import { useVehicleForm } from "@/hooks/useVehicleForm";
import { RepairGuideHeader } from "@/components/RepairGuides/RepairGuideHeader";
import { VehicleFilterCard } from "@/components/RepairGuides/VehicleFilterCard";
import { SearchBar } from "@/components/RepairGuides/SearchBar";
import { SavedGuidesSection } from "@/components/RepairGuides/SavedGuidesSection";
import { GuidesList } from "@/components/RepairGuides/GuidesList";

export default function RepairGuidesPage() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  // Vehicle form state
  const {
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
  } = useVehicleForm();

  // Guide states
  const [searchQuery, setSearchQuery] = useState("");
  const [showSavedSection, setShowSavedSection] = useState(true);

  // Get guides from hook
  const { guides, loading } = useRepairGuides(year, make, model, engineSize);

  // Get guide store methods
  const savedGuides = useGuideStore((state) => state.savedGuides);
  const loadSavedGuides = useGuideStore((state) => state.loadSavedGuides);
  const isGuideSaved = useGuideStore((state) => state.isGuideSaved);
  const toggleSaveGuide = useGuideStore((state) => state.toggleSaveGuide);

  useEffect(() => {
    // Load saved guides on mount
    loadSavedGuides();
  }, []);

  const filteredGuides = guides.filter(
    (guide) =>
      guide.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guide.system.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (guide.category &&
        guide.category.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (guide.keywords &&
        guide.keywords.some((kw) =>
          kw.toLowerCase().includes(searchQuery.toLowerCase()),
        )),
  );

  const handleSearch = () => {
    // Search is already reactive via filteredGuides
    // This function can be used for analytics or other purposes
    console.log("Searching for:", searchQuery);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#f9fafb" }}>
      <StatusBar style="light" />

      <RepairGuideHeader insets={insets} />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingBottom: insets.bottom + 100,
        }}
        showsVerticalScrollIndicator={false}
      >
        <VehicleFilterCard
          year={year}
          setYear={setYear}
          make={make}
          setMake={setMake}
          model={model}
          setModel={setModel}
          trim={trim}
          setTrim={setTrim}
          engineSize={engineSize}
          setEngineSize={setEngineSize}
          bodyStyle={bodyStyle}
          setBodyStyle={setBodyStyle}
          hasFilters={hasFilters}
          onClearAll={clearAll}
        />

        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSearch={handleSearch}
        />

        <SavedGuidesSection
          savedGuides={savedGuides}
          showSavedSection={showSavedSection}
          onToggleSection={() => setShowSavedSection(!showSavedSection)}
          onGuidePress={(id) => router.push(`/repair-guide/${id}`)}
          onToggleSave={toggleSaveGuide}
        />

        <GuidesList
          guides={filteredGuides}
          loading={loading}
          onGuidePress={(id) => router.push(`/repair-guide/${id}`)}
          onToggleSave={toggleSaveGuide}
          isGuideSaved={isGuideSaved}
        />
      </ScrollView>
    </View>
  );
}
