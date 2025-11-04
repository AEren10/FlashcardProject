/**
 * ExploreScreen Component
 * Search and filter flashcard lists
 */

import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "../../themes/colors";
import apiService from "../../services/api";
import GridCard from "./components/GridCard";

const ExploreScreen = ({ navigation }) => {
  const [allLists, setAllLists] = useState([]);
  const [filteredLists, setFilteredLists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");

  const filters = [
    "All",
    "A1",
    "A2",
    "B1",
    "B2",
    "Daily Life",
    "Learning",
    "Travel",
  ];

  useEffect(() => {
    fetchAllLists();
  }, []);

  useEffect(() => {
    filterLists();
  }, [searchQuery, selectedFilter, allLists]);

  const fetchAllLists = async () => {
    try {
      setLoading(true);
      const lists = await apiService.getLists();

      // Transform API data
      const transformedLists = lists.map((list) => ({
        ...list,
        id: String(list.id),
        image: list.imageUrl || "https://via.placeholder.com/300x200",
        cardCount: list.wordCount || 0,
        rating: 4.5,
        category: getCategoryFromTitle(list.title),
        author: list.author || "Unknown",
        difficulty: list.level || "Beginner",
        avatars: [
          "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop&crop=face",
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face",
          "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face",
        ],
        studyCount: Math.floor(Math.random() * 2000) + 500,
      }));

      setAllLists(transformedLists);
    } catch (error) {
      console.error("Error fetching lists:", error);
      setAllLists([]);
    } finally {
      setLoading(false);
    }
  };

  const getCategoryFromTitle = (title) => {
    const lowerTitle = title.toLowerCase();

    if (
      lowerTitle.includes("home") ||
      lowerTitle.includes("restaurant") ||
      lowerTitle.includes("shopping") ||
      lowerTitle.includes("phrases")
    ) {
      return "Daily Life";
    }

    if (
      lowerTitle.includes("school") ||
      lowerTitle.includes("business") ||
      lowerTitle.includes("technology") ||
      lowerTitle.includes("essential") ||
      lowerTitle.includes("vocabulary") ||
      lowerTitle.includes("advanced")
    ) {
      return "Learning";
    }

    if (
      lowerTitle.includes("airport") ||
      lowerTitle.includes("travel") ||
      lowerTitle.includes("nature") ||
      lowerTitle.includes("hobbies") ||
      lowerTitle.includes("city") ||
      lowerTitle.includes("health")
    ) {
      return "Travel";
    }

    return "General";
  };

  const filterLists = () => {
    let filtered = allLists;

    // Search filter
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (list) =>
          list.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          list.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (selectedFilter !== "All") {
      if (["A1", "A2", "B1", "B2"].includes(selectedFilter)) {
        // Level filter
        filtered = filtered.filter((list) => list.level === selectedFilter);
      } else {
        // Category filter
        filtered = filtered.filter((list) => list.category === selectedFilter);
      }
    }

    setFilteredLists(filtered);
  };

  const handleCardPress = (item) => {
    navigation.navigate("FlashcardDetail", {
      listId: item.id,
      listTitle: item.title,
    });
  };

  const renderListItem = ({ item }) => {
    return <GridCard item={item} onPress={handleCardPress} />;
  };

  const renderFilterButton = (filter) => {
    const isSelected = selectedFilter === filter;
    return (
      <TouchableOpacity
        key={filter}
        style={[styles.filterButton, isSelected && styles.filterButtonActive]}
        onPress={() => setSelectedFilter(filter)}
      >
        <Text
          style={[
            styles.filterButtonText,
            isSelected && styles.filterButtonTextActive,
          ]}
        >
          {filter}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Explore Lists</Text>
        <Text style={styles.subtitle}>
          {filteredLists.length} lists available
        </Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search lists..."
          placeholderTextColor={Colors.text.secondary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Filter Buttons */}
      <View style={styles.filtersContainer}>
        <FlatList
          data={filters}
          renderItem={({ item }) => renderFilterButton(item)}
          keyExtractor={(item) => item}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersList}
        />
      </View>

      {/* Lists Grid */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.primary.main} />
          <Text style={styles.loadingText}>Loading lists...</Text>
        </View>
      ) : (
        <FlatList
          data={filteredLists}
          renderItem={renderListItem}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
        />
      )}

      {!loading && filteredLists.length === 0 && (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No lists found</Text>
          <Text style={styles.emptySubtext}>
            Try adjusting your search or filters
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.light,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.text.primary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.text.secondary,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchInput: {
    height: 48,
    backgroundColor: Colors.background.secondary,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: Colors.text.primary,
    borderWidth: 1,
    borderColor: Colors.border.light,
  },
  filtersContainer: {
    paddingVertical: 8,
  },
  filtersList: {
    paddingHorizontal: 16,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    borderRadius: 20,
    backgroundColor: Colors.background.secondary,
    borderWidth: 1,
    borderColor: Colors.border.light,
  },
  filterButtonActive: {
    backgroundColor: Colors.primary.main,
    borderColor: Colors.primary.main,
  },
  filterButtonText: {
    fontSize: 14,
    color: Colors.text.secondary,
    fontWeight: "500",
  },
  filterButtonTextActive: {
    color: Colors.neutral.white,
  },
  listContainer: {
    paddingVertical: 16,
  },
  row: {
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: Colors.text.secondary,
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.text.primary,
    marginBottom: 8,
    textAlign: "center",
  },
  emptySubtext: {
    fontSize: 14,
    color: Colors.text.secondary,
    textAlign: "center",
  },
});

export default ExploreScreen;
