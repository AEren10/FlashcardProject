/**
 * FlashcardDetailScreen Component
 * Shows individual flashcards from a selected list
 */

import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../../themes/colors";
import supabaseApiService from "../../services/supabaseApi";
import { useAuth } from "../../contexts/AuthContext";

const FlashcardDetailScreen = ({ route, navigation }) => {
  const { listId, listTitle } = route.params;

  const [words, setWords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated()) {
      fetchWords();
    }
  }, [isAuthenticated]);

  const fetchWords = async () => {
    try {
      setLoading(true);
      const result = await supabaseApiService.getListWords(listId);
      
      if (result.success) {
        const wordsData = result.data;

        // API boş array dönerse mock data kullan
        if (wordsData && wordsData.length > 0) {
          // Supabase data transformation
          const transformedWords = wordsData.map((item) => ({
            id: item.id,
            word: item.word,
            meaning: item.meaning,
            example: item.example || "",
          }));
          setWords(transformedWords);
        } else {
          // Use fallback mock data if API returns empty
          setWords([
            {
              id: 1,
              word: "Hello",
              meaning: "A greeting",
              example: "Hello, how are you?",
            },
            {
              id: 2,
              word: "Goodbye",
              meaning: "A farewell",
              example: "Goodbye, see you later!",
            },
            {
              id: 3,
              word: "Thank you",
              meaning: "Expression of gratitude",
              example: "Thank you for your help.",
            },
          ]);
        }
      } else {
        // Supabase error - use mock data
        console.error("Supabase error:", result.error);
        setWords([
          {
            id: 1,
            word: "Hello",
            meaning: "A greeting",
            example: "Hello, how are you?",
          },
          {
            id: 2,
            word: "Goodbye",
            meaning: "A farewell",
            example: "Goodbye, see you later!",
          },
          {
            id: 3,
            word: "Thank you",
            meaning: "Expression of gratitude",
            example: "Thank you for your help.",
          },
        ]);
      }
    } catch (error) {
      // Fallback to mock data on error
      setWords([
        {
          id: 1,
          word: "Hello",
          meaning: "A greeting",
          example: "Hello, how are you?",
        },
        {
          id: 2,
          word: "Goodbye",
          meaning: "A farewell",
          example: "Goodbye, see you later!",
        },
        {
          id: 3,
          word: "Thank you",
          meaning: "Expression of gratitude",
          example: "Thank you for your help.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    if (currentIndex < words.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowAnswer(false);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setShowAnswer(false);
    }
  };

  const toggleAnswer = () => {
    setShowAnswer(!showAnswer);
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.loadingText}>Loading flashcards...</Text>
        </View>
      </SafeAreaView>
    );
  }

  // Eğer words boşsa hata göster
  if (!words || words.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>No words found in this list</Text>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backText}>← Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const currentWord = words[currentIndex];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{listTitle}</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Progress */}
      <View style={styles.progressContainer}>
        <Text style={styles.progressText}>
          {currentIndex + 1} / {words.length}
        </Text>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              { width: `${((currentIndex + 1) / words.length) * 100}%` },
            ]}
          />
        </View>
      </View>

      {/* Flashcard */}
      <View style={styles.cardContainer}>
        <TouchableOpacity style={styles.flashcard} onPress={toggleAnswer}>
          <View style={styles.cardContent}>
            <Text style={styles.wordText}>{currentWord?.word}</Text>
            {showAnswer && (
              <>
                <View style={styles.divider} />
                <Text style={styles.meaningText}>{currentWord?.meaning}</Text>
                {currentWord?.example && (
                  <Text style={styles.exampleText}>
                    "{currentWord.example}"
                  </Text>
                )}
              </>
            )}
          </View>
          <Text style={styles.tapHint}>
            {showAnswer ? "Tap to hide answer" : "Tap to show answer"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Navigation Buttons */}
      <View style={styles.navigationContainer}>
        <TouchableOpacity
          style={[
            styles.navButton,
            currentIndex === 0 && styles.disabledButton,
          ]}
          onPress={handlePrevious}
          disabled={currentIndex === 0}
        >
          <Text
            style={[
              styles.navButtonText,
              currentIndex === 0 && styles.disabledText,
            ]}
          >
            Previous
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.navButton,
            currentIndex === words.length - 1 && styles.disabledButton,
          ]}
          onPress={handleNext}
          disabled={currentIndex === words.length - 1}
        >
          <Text
            style={[
              styles.navButtonText,
              currentIndex === words.length - 1 && styles.disabledText,
            ]}
          >
            Next
          </Text>
        </TouchableOpacity>
      </View>

      {/* Word List */}
      <View style={styles.wordListContainer}>
        <Text style={styles.wordListTitle}>All Words:</Text>
        <FlatList
          data={words}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              style={[
                styles.wordItem,
                index === currentIndex && styles.activeWordItem,
              ]}
              onPress={() => {
                setCurrentIndex(index);
                setShowAnswer(false);
              }}
            >
              <Text
                style={[
                  styles.wordItemText,
                  index === currentIndex && styles.activeWordItemText,
                ]}
              >
                {item.word}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: colors.text.secondary,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.primary,
  },
  backButton: {
    padding: 8,
  },
  backText: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: "500",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.text.primary,
    flex: 1,
    textAlign: "center",
  },
  placeholder: {
    width: 50,
  },
  progressContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  progressText: {
    fontSize: 14,
    color: colors.text.secondary,
    marginBottom: 8,
    textAlign: "center",
  },
  progressBar: {
    height: 4,
    backgroundColor: colors.background.secondary,
    borderRadius: 2,
  },
  progressFill: {
    height: 4,
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  cardContainer: {
    flex: 1,
    paddingHorizontal: 16,
    justifyContent: "center",
  },
  flashcard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 24,
    minHeight: 200,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: colors.shadow.medium,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardContent: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
  },
  wordText: {
    fontSize: 32,
    fontWeight: "bold",
    color: colors.text.primary,
    textAlign: "center",
    marginBottom: 16,
  },
  divider: {
    width: 60,
    height: 2,
    backgroundColor: colors.primary,
    marginVertical: 16,
  },
  meaningText: {
    fontSize: 18,
    color: colors.text.secondary,
    textAlign: "center",
    marginBottom: 12,
  },
  exampleText: {
    fontSize: 14,
    color: colors.text.tertiary,
    textAlign: "center",
    fontStyle: "italic",
  },
  tapHint: {
    fontSize: 12,
    color: colors.text.tertiary,
    marginTop: 16,
  },
  navigationContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  navButton: {
    flex: 1,
    backgroundColor: colors.primary,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  disabledButton: {
    backgroundColor: colors.background.secondary,
  },
  navButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.white,
  },
  disabledText: {
    color: colors.text.tertiary,
  },
  wordListContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  wordListTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text.primary,
    marginBottom: 8,
  },
  wordItem: {
    backgroundColor: colors.background.secondary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
  },
  activeWordItem: {
    backgroundColor: colors.primary,
  },
  wordItemText: {
    fontSize: 12,
    color: colors.text.secondary,
  },
  activeWordItemText: {
    color: colors.white,
  },
});

export default FlashcardDetailScreen;
