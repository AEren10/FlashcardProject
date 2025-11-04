/**
 * GridCard Component
 * Compact card component for grid layout in ExploreScreen
 */

import React, { useState } from "react";
import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";
import { Colors } from "../../../themes/colors";

const GridCard = ({ item, onPress }) => {
  const [isPressed, setIsPressed] = useState(false);

  return (
    <TouchableOpacity
      style={[styles.card, isPressed && styles.cardPressed]}
      onPress={() => onPress(item)}
      onPressIn={() => setIsPressed(true)}
      onPressOut={() => setIsPressed(false)}
      activeOpacity={0.9}
    >
      <Image
        source={{ uri: item.image || "https://via.placeholder.com/200x120" }}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>

        <View style={styles.footer}>
          <View style={styles.statsContainer}>
            <Text style={styles.cardCount}>{item.cardCount} cards</Text>
            <Text style={styles.level}>{item.level}</Text>
          </View>

          <View style={styles.avatarGroup}>
            {item.avatars?.slice(0, 2).map((avatar, index) => (
              <Image
                key={index}
                source={{
                  uri: avatar || "https://via.placeholder.com/24x24",
                }}
                style={[styles.avatar, { marginLeft: index > 0 ? -6 : 0 }]}
              />
            ))}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.neutral.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.neutral.gray300,
    shadowColor: Colors.neutral.black,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
    marginBottom: 8,
    width: "48%", // For 2-column grid
    transform: [{ scale: 1 }],
  },
  cardPressed: {
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
    transform: [{ scale: 0.98 }],
    borderColor: Colors.primary.main,
  },
  image: {
    width: "100%",
    height: 120,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  content: {
    padding: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.text.primary,
    marginBottom: 4,
    lineHeight: 20,
  },
  description: {
    fontSize: 12,
    color: Colors.text.secondary,
    marginBottom: 12,
    lineHeight: 16,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statsContainer: {
    flex: 1,
  },
  cardCount: {
    fontSize: 12,
    color: Colors.text.primary,
    fontWeight: "600",
    marginBottom: 2,
  },
  level: {
    fontSize: 10,
    color: Colors.primary.main,
    fontWeight: "600",
    backgroundColor: Colors.primary.light,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    alignSelf: "flex-start",
  },
  avatarGroup: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.neutral.white,
  },
  studyCount: {
    fontSize: 10,
    color: Colors.text.secondary,
    marginLeft: 4,
    fontWeight: "500",
  },
});

export default GridCard;
