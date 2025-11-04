/**
 * HomeScreen Component
 * Main home screen with flashcard lists, categories, and explore sections
 */

import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Colors } from "../../themes/colors";
import apiService from "../../services/api";
import CategoryTabs from "./components/CategoryTabs";
import SectionHeader from "./components/SectionHeader";
import ExploreCard from "./components/ExploreCard";

const HomeScreen = ({ navigation }) => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [apiLists, setApiLists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch lists from API
  useEffect(() => {
    fetchLists();
  }, []);

  const fetchLists = async () => {
    try {
      setLoading(true);
      setError(null);
      const lists = await apiService.getLists();

      // Validate and transform API data
      const validatedLists = lists.map((list) => ({
        ...list,
        id: String(list.id),
        image: list.imageUrl || "https://via.placeholder.com/300x200",
        cardCount: list.wordCount || 0,
        rating: 4.5,
        category: list.category || "General",
        author: list.author || "Unknown",
        difficulty: "Beginner",
      }));

      setApiLists(validatedLists);
    } catch (err) {
      setError(err.message);
      setApiLists([]);
    } finally {
      setLoading(false);
    }
  };

  // Kategorilere göre listeleri ayır
  const categorizeList = (list) => {
    const title = list.title.toLowerCase();

    // Daily Life kategorisi
    if (
      title.includes("home") ||
      title.includes("restaurant") ||
      title.includes("shopping") ||
      title.includes("phrases")
    ) {
      return "daily";
    }

    // Learning kategorisi
    if (
      title.includes("school") ||
      title.includes("business") ||
      title.includes("technology") ||
      title.includes("essential") ||
      title.includes("vocabulary") ||
      title.includes("advanced")
    ) {
      return "learning";
    }

    // Travel & Fun kategorisi
    if (
      title.includes("airport") ||
      title.includes("travel") ||
      title.includes("nature") ||
      title.includes("hobbies") ||
      title.includes("city") ||
      title.includes("health")
    ) {
      return "travel";
    }

    // Varsayılan popular
    return "popular";
  };

  // Kategorilere göre listeleri filtrele
  const getListsByCategory = (category) => {
    return apiLists.filter((list) => categorizeList(list) === category);
  };

  const popularLists = getListsByCategory("popular");
  const dailyLists = getListsByCategory("daily");
  const learningLists = getListsByCategory("learning");
  const travelLists = getListsByCategory("travel");

  const handleCategoryPress = (category) => {
    setActiveCategory(category);
  };

  const handleCardPress = (item) => {
    navigation.navigate("FlashcardDetail", {
      listId: item.id,
      listTitle: item.title,
    });
  };

  const handleSeeAllPress = () => {
    // Navigate to all lists screen
    // TODO: Implement navigation to all lists screen
  };

  const renderListItem = ({ item }) => {
    // Tüm kartları ExploreCard tipi yap
    const cardItem = {
      ...item,
      avatars: [
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face",
      ],
      studyCount: Math.floor(Math.random() * 2000) + 500, // Random study count
    };
    return <ExploreCard item={cardItem} onPress={handleCardPress} />;
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Title */}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Explore the world!</Text>
        </View>

        {/* Popular Lists Section */}
        <SectionHeader
          title="Popular Lists"
          showSeeAll
          onSeeAllPress={handleSeeAllPress}
        />
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={Colors.primary.main} />
            <Text style={styles.loadingText}>Loading lists...</Text>
          </View>
        ) : popularLists.length > 0 ? (
          <FlatList
            data={popularLists}
            renderItem={renderListItem}
            keyExtractor={(item) => String(item.id)}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No popular lists available</Text>
          </View>
        )}

        {/* Daily Life Section */}
        <SectionHeader
          title="Daily Life"
          showSeeAll
          onSeeAllPress={handleSeeAllPress}
        />
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={Colors.primary.main} />
            <Text style={styles.loadingText}>Loading daily lists...</Text>
          </View>
        ) : dailyLists.length > 0 ? (
          <FlatList
            data={dailyLists}
            renderItem={renderListItem}
            keyExtractor={(item) => String(item.id)}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No daily lists available</Text>
          </View>
        )}

        {/* Learning Section */}
        <SectionHeader
          title="Learning & Education"
          showSeeAll
          onSeeAllPress={handleSeeAllPress}
        />
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={Colors.primary.main} />
            <Text style={styles.loadingText}>Loading learning lists...</Text>
          </View>
        ) : learningLists.length > 0 ? (
          <FlatList
            data={learningLists}
            renderItem={renderListItem}
            keyExtractor={(item) => String(item.id)}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No learning lists available</Text>
          </View>
        )}

        {/* Travel & Fun Section */}
        <SectionHeader
          title="Travel & Fun"
          showSeeAll
          onSeeAllPress={handleSeeAllPress}
        />
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={Colors.primary.main} />
            <Text style={styles.loadingText}>Loading travel lists...</Text>
          </View>
        ) : travelLists.length > 0 ? (
          <FlatList
            data={travelLists}
            renderItem={renderListItem}
            keyExtractor={(item) => String(item.id)}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No travel lists available</Text>
          </View>
        )}

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  menuButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.background.secondary,
    alignItems: "center",
    justifyContent: "center",
  },
  menuIcon: {
    fontSize: 18,
    color: Colors.text.primary,
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.background.secondary,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  notificationIcon: {
    fontSize: 18,
  },
  titleContainer: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.text.primary,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  searchInput: {
    flex: 1,
    height: 48,
    backgroundColor: Colors.background.secondary,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: Colors.text.primary,
    borderWidth: 1,
    borderColor: Colors.border.light,
  },
  searchButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: Colors.primary.main,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 12,
  },
  searchIcon: {
    fontSize: 18,
  },
  horizontalList: {
    paddingLeft: 16,
    paddingRight: 16,
    marginBottom: 32,
  },
  bottomSpacing: {
    height: 20,
  },
  loadingContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: Colors.text.secondary,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.text.secondary,
  },
});

export default HomeScreen;
