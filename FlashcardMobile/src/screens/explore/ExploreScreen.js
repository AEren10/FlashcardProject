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
import { colors } from "../../themes/colors";
import supabaseApiService from "../../services/supabaseApi";
import { useAuth } from "../../contexts/AuthContext";
import GridCard from "./components/GridCard";

const ExploreScreen = ({ navigation }) => {
  const [allLists, setAllLists] = useState([]);
  const [filteredLists, setFilteredLists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [filters, setFilters] = useState(["All"]);

  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated()) {
      fetchAllLists();
    }
  }, [isAuthenticated]);

  useEffect(() => {
    filterLists();
  }, [searchQuery, selectedFilter, allLists]);

  const fetchAllLists = async () => {
    try {
      setLoading(true);
      const result = await supabaseApiService.getLists();

      if (result.success) {
        const lists = result.data;

        // Transform Supabase data
        const transformedLists = lists.map((list) => ({
          ...list,
          id: String(list.id),
          image: list.image_url || "https://via.placeholder.com/300x200",
          cardCount: 0,
          rating: 4.5,
          category: getCategoryFromList(list),
          author: "User",
          difficulty: list.level || "Beginner",
          avatars: [
            "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop&crop=face",
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face",
            "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face",
          ],
          studyCount: Math.floor(Math.random() * 2000) + 500,
        }));

        setAllLists(transformedLists);

        // Dinamik filtreleri oluştur
        const uniqueCategories = new Set();
        const uniqueLevels = new Set();

        transformedLists.forEach((list) => {
          if (list.category && list.category !== "General") {
            uniqueCategories.add(list.category);
          }
          if (list.level) {
            uniqueLevels.add(list.level);
          }
        });

        // Filtreleri sırala: All, Level'lar (alfabetik), Kategoriler (alfabetik)
        const sortedLevels = Array.from(uniqueLevels).sort();
        const sortedCategories = Array.from(uniqueCategories).sort();

        const dynamicFilters = ["All", ...sortedLevels, ...sortedCategories];
        setFilters(dynamicFilters);
      } else {
        setAllLists([]);
      }
    } catch (error) {
      setAllLists([]);
    } finally {
      setLoading(false);
    }
  };

  // Database'den category'yi kullan, yoksa direkt category'yi göster
  const getCategoryFromList = (list) => {
    // Database'den gelen category'yi kontrol et ve normalize et
    if (list.category) {
      const categoryMap = {
        daily: "Daily Life",
        "daily-life": "Daily Life",
        learning: "Learning",
        education: "Learning",
        travel: "Travel",
        "travel-fun": "Travel",
        popular: "All",
        beginner: "All",
        intermediate: "Learning",
        advanced: "Learning",
      };

      const mappedCategory = categoryMap[list.category.toLowerCase()];
      if (mappedCategory) return mappedCategory;

      // Eğer map'te yoksa direkt category'yi capitalize et
      return (
        list.category.charAt(0).toUpperCase() +
        list.category.slice(1).toLowerCase()
      );
    }

    // Category yoksa "General" döndür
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

    // Category/Level filter
    if (selectedFilter !== "All") {
      // Level filter kontrolü - tüm listelerde bu level var mı kontrol et
      const isLevelFilter = allLists.some(
        (list) => list.level === selectedFilter
      );

      if (isLevelFilter) {
        // Level filtreleme
        filtered = filtered.filter((list) => list.level === selectedFilter);
      } else {
        // Category filtreleme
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
          placeholderTextColor={colors.text.secondary}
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
          <ActivityIndicator size="large" color={colors.primary} />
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
    backgroundColor: colors.background.primary,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.primary,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: colors.text.primary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: colors.text.secondary,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchInput: {
    height: 48,
    backgroundColor: colors.background.secondary,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: colors.text.primary,
    borderWidth: 1,
    borderColor: colors.border.primary,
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
    backgroundColor: colors.background.secondary,
    borderWidth: 1,
    borderColor: colors.border.primary,
  },
  filterButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterButtonText: {
    fontSize: 14,
    color: colors.text.secondary,
    fontWeight: "500",
  },
  filterButtonTextActive: {
    color: colors.white,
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
    color: colors.text.secondary,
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
    color: colors.text.primary,
    marginBottom: 8,
    textAlign: "center",
  },
  emptySubtext: {
    fontSize: 14,
    color: colors.text.secondary,
    textAlign: "center",
  },
});

export default ExploreScreen;
