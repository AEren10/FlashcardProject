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

import { colors } from "../../themes/colors";
import supabaseApiService from "../../services/supabaseApi";
import { useAuth } from "../../contexts/AuthContext";
import CategoryTabs from "./components/CategoryTabs";
import SectionHeader from "./components/SectionHeader";
import ExploreCard from "./components/ExploreCard";

const HomeScreen = ({ navigation }) => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [apiLists, setApiLists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const { isAuthenticated } = useAuth();

  // Fetch lists from Supabase
  useEffect(() => {
    if (isAuthenticated()) {
      fetchLists();
    }
  }, [isAuthenticated]);

  const fetchLists = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const result = await supabaseApiService.getLists();
      
      if (result.success) {
        // Transform Supabase data to match UI expectations
        const validatedLists = result.data.map((list) => ({
          ...list,
          id: String(list.id),
          image: list.image_url || "https://via.placeholder.com/300x200",
          cardCount: 0,
          rating: 4.5,
          category: list.category || list.level || "General",
          author: "User",
          difficulty: list.level || "Beginner",
          title: list.title,
          description: list.description,
        }));

        setApiLists(validatedLists);
      } else {
        setError(result.error);
        setApiLists([]);
      }
    } catch (err) {
      setError(err.message);
      setApiLists([]);
    } finally {
      setLoading(false);
    }
  };

  // Database'den gelen kategorilere göre dinamik olarak grupla
  const getCategoryLists = () => {
    const categoryMap = {
      'daily': 'Daily Life',
      'daily-life': 'Daily Life',
      'learning': 'Learning',
      'education': 'Learning',
      'travel': 'Travel',
      'travel-fun': 'Travel',
      'popular': 'Popular',
      'beginner': 'Popular',
      'intermediate': 'Learning',
      'advanced': 'Learning',
    };

    // Database'den gelen kategorileri normalize et ve grupla
    const categorized = {};
    
    apiLists.forEach((list) => {
      if (list.category) {
        const normalizedCategory = categoryMap[list.category.toLowerCase()] || list.category;
        if (!categorized[normalizedCategory]) {
          categorized[normalizedCategory] = [];
        }
        categorized[normalizedCategory].push(list);
      }
    });

    return categorized;
  };

  // Kategorileri ve listelerini al
  const categoryLists = getCategoryLists();
  
  // Kategori başlıklarını sırala: Popular ilk, sonra alfabetik
  const categories = Object.keys(categoryLists).sort((a, b) => {
    if (a === 'Popular') return -1;
    if (b === 'Popular') return 1;
    return a.localeCompare(b);
  });

  // Kategori başlıklarını ekranda gösterilecek formata çevir
  const getCategoryTitle = (category) => {
    const titleMap = {
      'Popular': 'Popular Lists',
      'Daily Life': 'Daily Life',
      'Learning': 'Learning & Education',
      'Travel': 'Travel & Fun',
    };
    return titleMap[category] || category;
  };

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

        {/* Error Message */}
        {error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>⚠️ {error}</Text>
            <TouchableOpacity 
              style={styles.retryButton}
              onPress={fetchLists}
            >
              <Text style={styles.retryButtonText}>Tekrar Dene</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Dinamik Kategori Slider'ları */}
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={styles.loadingText}>Loading lists...</Text>
          </View>
        ) : (
          categories.map((category) => {
            const lists = categoryLists[category];
            if (!lists || lists.length === 0) return null;

            return (
              <View key={category}>
                <SectionHeader
                  title={getCategoryTitle(category)}
                  showSeeAll
                  onSeeAllPress={handleSeeAllPress}
                />
                <FlatList
                  data={lists}
                  renderItem={renderListItem}
                  keyExtractor={(item) => String(item.id)}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.horizontalList}
                />
              </View>
            );
          })
        )}

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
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
    backgroundColor: colors.background.secondary,
    alignItems: "center",
    justifyContent: "center",
  },
  menuIcon: {
    fontSize: 18,
    color: colors.text.primary,
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background.secondary,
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
    color: colors.text.primary,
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
    backgroundColor: colors.background.secondary,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: colors.text.primary,
    borderWidth: 1,
    borderColor: colors.border.primary,
  },
  searchButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.primary,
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
    color: colors.text.secondary,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    color: colors.text.secondary,
  },
  errorContainer: {
    backgroundColor: colors.error + "20",
    borderRadius: 8,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 16,
    alignItems: "center",
  },
  errorText: {
    fontSize: 14,
    color: colors.error,
    marginBottom: 12,
    textAlign: "center",
  },
  retryButton: {
    backgroundColor: colors.error,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  retryButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: "600",
  },
});

export default HomeScreen;
