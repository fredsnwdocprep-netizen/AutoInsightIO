import { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import {
  Search,
  X,
  Clock,
  Bookmark,
  Star,
  Filter,
  ChevronRight,
} from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function SearchScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState(null);

  const categories = [
    "Engine",
    "Brakes",
    "Electrical",
    "HVAC",
    "Fuel",
    "Cooling",
  ];
  const difficulties = ["Easy", "Moderate", "Advanced"];

  useEffect(() => {
    loadRecentSearches();
    loadBookmarks();
  }, []);

  useEffect(() => {
    if (searchQuery.length > 2) {
      const delayDebounce = setTimeout(() => {
        fetchSuggestions();
        performSearch();
      }, 300);
      return () => clearTimeout(delayDebounce);
    } else {
      setSuggestions([]);
      setSearchResults([]);
    }
  }, [searchQuery, selectedCategory, selectedDifficulty]);

  async function loadRecentSearches() {
    try {
      const recent = await AsyncStorage.getItem("recentSearches");
      if (recent) {
        setRecentSearches(JSON.parse(recent));
      }
    } catch (error) {
      console.error("Error loading recent searches:", error);
    }
  }

  async function loadBookmarks() {
    try {
      const saved = await AsyncStorage.getItem("bookmarkedGuides");
      if (saved) {
        setBookmarks(JSON.parse(saved));
      }
    } catch (error) {
      console.error("Error loading bookmarks:", error);
    }
  }

  async function saveRecentSearch(query) {
    try {
      const updated = [
        query,
        ...recentSearches.filter((s) => s !== query),
      ].slice(0, 10);
      setRecentSearches(updated);
      await AsyncStorage.setItem("recentSearches", JSON.stringify(updated));
    } catch (error) {
      console.error("Error saving recent search:", error);
    }
  }

  async function toggleBookmark(guideId) {
    try {
      const updated = bookmarks.includes(guideId)
        ? bookmarks.filter((id) => id !== guideId)
        : [...bookmarks, guideId];

      setBookmarks(updated);
      await AsyncStorage.setItem("bookmarkedGuides", JSON.stringify(updated));
    } catch (error) {
      console.error("Error toggling bookmark:", error);
    }
  }

  async function fetchSuggestions() {
    try {
      const response = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: searchQuery, limit: 5 }),
      });
      const data = await response.json();
      if (data.success) {
        setSuggestions(data.suggestions || []);
      }
    } catch (error) {
      console.error("Error fetching suggestions:", error);
    }
  }

  async function performSearch() {
    if (!searchQuery.trim()) return;

    setLoading(true);
    try {
      let url = `/api/search?q=${encodeURIComponent(searchQuery)}&limit=20`;
      if (selectedCategory) {
        url += `&category=${encodeURIComponent(selectedCategory)}`;
      }
      if (selectedDifficulty) {
        url += `&difficulty=${encodeURIComponent(selectedDifficulty)}`;
      }

      const response = await fetch(url);
      const data = await response.json();

      if (data.success) {
        setSearchResults(data.results || []);
        await saveRecentSearch(searchQuery);
      }
    } catch (error) {
      console.error("Search error:", error);
    } finally {
      setLoading(false);
    }
  }

  function clearSearch() {
    setSearchQuery("");
    setSearchResults([]);
    setSuggestions([]);
  }

  function handleSuggestionPress(suggestion) {
    setSearchQuery(suggestion);
    setSuggestions([]);
  }

  function handleGuidePress(guideId) {
    router.push(`/repair-guide/${guideId}`);
  }

  function getDifficultyColor(difficulty) {
    switch (difficulty?.toLowerCase()) {
      case "easy":
        return "#10B981";
      case "moderate":
        return "#F59E0B";
      case "advanced":
        return "#EF4444";
      default:
        return "#6B7280";
    }
  }

  return (
    <View
      style={{ flex: 1, backgroundColor: "#0F172A", paddingTop: insets.top }}
    >
      <StatusBar style="light" />

      {/* Header */}
      <View
        style={{
          padding: 16,
          borderBottomWidth: 1,
          borderBottomColor: "#1E293B",
          backgroundColor: "#1E293B",
        }}
      >
        <Text
          style={{
            fontSize: 28,
            fontWeight: "bold",
            color: "white",
            marginBottom: 12,
          }}
        >
          Search Repair Guides
        </Text>

        {/* Search Bar */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "#0F172A",
            borderRadius: 12,
            paddingHorizontal: 12,
            borderWidth: 2,
            borderColor: "#A855F7",
          }}
        >
          <Search size={20} color="#A855F7" />
          <TextInput
            style={{
              flex: 1,
              color: "white",
              fontSize: 16,
              paddingVertical: 12,
              paddingHorizontal: 12,
            }}
            placeholder="Search by symptom, code, or repair..."
            placeholderTextColor="#64748B"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCapitalize="none"
            autoCorrect={false}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={clearSearch}>
              <X size={20} color="#64748B" />
            </TouchableOpacity>
          )}
          <TouchableOpacity
            onPress={() => setShowFilters(!showFilters)}
            style={{ marginLeft: 8 }}
          >
            <Filter size={20} color={showFilters ? "#A855F7" : "#64748B"} />
          </TouchableOpacity>
        </View>

        {/* Filters */}
        {showFilters && (
          <View style={{ marginTop: 12 }}>
            {/* Category Filter */}
            <Text style={{ color: "#94A3B8", fontSize: 12, marginBottom: 8 }}>
              Category
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={{ marginBottom: 12 }}
            >
              <TouchableOpacity
                onPress={() => setSelectedCategory(null)}
                style={{
                  paddingHorizontal: 16,
                  paddingVertical: 8,
                  borderRadius: 20,
                  backgroundColor: !selectedCategory ? "#A855F7" : "#1E293B",
                  marginRight: 8,
                }}
              >
                <Text style={{ color: "white", fontSize: 14 }}>All</Text>
              </TouchableOpacity>
              {categories.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  onPress={() => setSelectedCategory(cat)}
                  style={{
                    paddingHorizontal: 16,
                    paddingVertical: 8,
                    borderRadius: 20,
                    backgroundColor:
                      selectedCategory === cat ? "#A855F7" : "#1E293B",
                    marginRight: 8,
                  }}
                >
                  <Text style={{ color: "white", fontSize: 14 }}>{cat}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Difficulty Filter */}
            <Text style={{ color: "#94A3B8", fontSize: 12, marginBottom: 8 }}>
              Difficulty
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <TouchableOpacity
                onPress={() => setSelectedDifficulty(null)}
                style={{
                  paddingHorizontal: 16,
                  paddingVertical: 8,
                  borderRadius: 20,
                  backgroundColor: !selectedDifficulty ? "#A855F7" : "#1E293B",
                  marginRight: 8,
                }}
              >
                <Text style={{ color: "white", fontSize: 14 }}>All</Text>
              </TouchableOpacity>
              {difficulties.map((diff) => (
                <TouchableOpacity
                  key={diff}
                  onPress={() => setSelectedDifficulty(diff)}
                  style={{
                    paddingHorizontal: 16,
                    paddingVertical: 8,
                    borderRadius: 20,
                    backgroundColor:
                      selectedDifficulty === diff ? "#A855F7" : "#1E293B",
                    marginRight: 8,
                  }}
                >
                  <Text style={{ color: "white", fontSize: 14 }}>{diff}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
      >
        {/* Suggestions */}
        {suggestions.length > 0 && searchQuery.length > 0 && (
          <View style={{ padding: 16 }}>
            <Text style={{ color: "#94A3B8", fontSize: 14, marginBottom: 8 }}>
              Suggestions
            </Text>
            {suggestions.map((suggestion, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleSuggestionPress(suggestion)}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  padding: 12,
                  backgroundColor: "#1E293B",
                  borderRadius: 8,
                  marginBottom: 8,
                }}
              >
                <Search size={16} color="#64748B" />
                <Text
                  style={{
                    color: "white",
                    fontSize: 16,
                    marginLeft: 12,
                    flex: 1,
                  }}
                >
                  {suggestion}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Search Results */}
        {loading && (
          <View style={{ padding: 40, alignItems: "center" }}>
            <ActivityIndicator size="large" color="#A855F7" />
          </View>
        )}

        {!loading && searchResults.length > 0 && (
          <View style={{ padding: 16 }}>
            <Text style={{ color: "#94A3B8", fontSize: 14, marginBottom: 12 }}>
              {searchResults.length} results for "{searchQuery}"
            </Text>
            {searchResults.map((guide, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleGuidePress(guide.id)}
                style={{
                  backgroundColor: "#1E293B",
                  borderRadius: 12,
                  padding: 16,
                  marginBottom: 12,
                  borderLeftWidth: 4,
                  borderLeftColor: getDifficultyColor(guide.difficulty),
                }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                  }}
                >
                  <View style={{ flex: 1 }}>
                    <Text
                      style={{
                        color: "white",
                        fontSize: 18,
                        fontWeight: "600",
                        marginBottom: 4,
                      }}
                    >
                      {guide.title}
                    </Text>
                    <Text
                      style={{
                        color: "#94A3B8",
                        fontSize: 14,
                        marginBottom: 8,
                      }}
                    >
                      {guide.system}
                    </Text>
                  </View>
                  <TouchableOpacity onPress={() => toggleBookmark(guide.id)}>
                    <Bookmark
                      size={24}
                      color={
                        bookmarks.includes(guide.id) ? "#F59E0B" : "#64748B"
                      }
                      fill={
                        bookmarks.includes(guide.id) ? "#F59E0B" : "transparent"
                      }
                    />
                  </TouchableOpacity>
                </View>

                <Text
                  style={{ color: "#CBD5E1", fontSize: 14, marginBottom: 12 }}
                  numberOfLines={2}
                >
                  {guide.overview}
                </Text>

                <View
                  style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}
                >
                  <View
                    style={{
                      backgroundColor:
                        getDifficultyColor(guide.difficulty) + "20",
                      paddingHorizontal: 8,
                      paddingVertical: 4,
                      borderRadius: 6,
                    }}
                  >
                    <Text
                      style={{
                        color: getDifficultyColor(guide.difficulty),
                        fontSize: 12,
                      }}
                    >
                      {guide.difficulty}
                    </Text>
                  </View>
                  <View
                    style={{
                      backgroundColor: "#3B82F620",
                      paddingHorizontal: 8,
                      paddingVertical: 4,
                      borderRadius: 6,
                    }}
                  >
                    <Text style={{ color: "#3B82F6", fontSize: 12 }}>
                      {guide.estimatedTime}
                    </Text>
                  </View>
                  <View
                    style={{
                      backgroundColor: "#10B98120",
                      paddingHorizontal: 8,
                      paddingVertical: 4,
                      borderRadius: 6,
                    }}
                  >
                    <Text style={{ color: "#10B981", fontSize: 12 }}>
                      {guide.costRange}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Recent Searches */}
        {!searchQuery && recentSearches.length > 0 && (
          <View style={{ padding: 16 }}>
            <Text
              style={{
                color: "white",
                fontSize: 18,
                fontWeight: "600",
                marginBottom: 12,
              }}
            >
              Recent Searches
            </Text>
            {recentSearches.map((query, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => setSearchQuery(query)}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  padding: 12,
                  backgroundColor: "#1E293B",
                  borderRadius: 8,
                  marginBottom: 8,
                }}
              >
                <Clock size={16} color="#64748B" />
                <Text
                  style={{
                    color: "white",
                    fontSize: 16,
                    marginLeft: 12,
                    flex: 1,
                  }}
                >
                  {query}
                </Text>
                <ChevronRight size={16} color="#64748B" />
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Bookmarked Guides */}
        {!searchQuery && bookmarks.length > 0 && (
          <View style={{ padding: 16 }}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <Star size={20} color="#F59E0B" fill="#F59E0B" />
              <Text
                style={{
                  color: "white",
                  fontSize: 18,
                  fontWeight: "600",
                  marginLeft: 8,
                }}
              >
                Bookmarked Guides
              </Text>
            </View>
            <Text style={{ color: "#94A3B8", fontSize: 14 }}>
              You have {bookmarks.length} bookmarked guide
              {bookmarks.length !== 1 ? "s" : ""}
            </Text>
          </View>
        )}

        {/* Empty State */}
        {!loading && searchQuery && searchResults.length === 0 && (
          <View style={{ padding: 40, alignItems: "center" }}>
            <Search size={48} color="#64748B" />
            <Text
              style={{
                color: "#94A3B8",
                fontSize: 16,
                marginTop: 16,
                textAlign: "center",
              }}
            >
              No results found for "{searchQuery}"
            </Text>
            <Text
              style={{
                color: "#64748B",
                fontSize: 14,
                marginTop: 8,
                textAlign: "center",
              }}
            >
              Try adjusting your filters or search terms
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
