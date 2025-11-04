/**
 * ExploreCard Component
 * Larger card component for the "Explore more" section with avatars
 */

import React from "react";
import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";
import { Colors } from "../../../themes/colors";

const ExploreCard = ({ item, onPress }) => {
  console.log("🔍 ExploreCard rendering item:", item.id, item.title);

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(item)}
      activeOpacity={0.8}
    >
      <Image
        source={{ uri: item.image || "https://via.placeholder.com/400x250" }}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.overlay}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title} numberOfLines={2}>
              {item.title}
            </Text>
            {/* <View style={styles.ratingContainer}>
              <Text style={styles.ratingIcon}>⭐</Text>
              <Text syle={styles.rating}>{item.rating}</Text>
            </View>*/}
          </View>
          <Text style={styles.description} numberOfLines={1}>
            {item.description}
          </Text>
          {/*     <View style={styles.footer}>
            <View style={styles.avatarGroup}>
              {item.avatars?.slice(0, 3).map((avatar, index) => (
                <Image
                  key={index}
                  source={{
                    uri: avatar || "https://via.placeholder.com/50x50",
                  }}
                  style={[styles.avatar, { marginLeft: index > 0 ? -8 : 0 }]}
                />
              ))}
              {item.avatars?.length > 3 && (
                <View
                  style={[styles.avatar, styles.moreAvatar, { marginLeft: -8 }]}
                >
                  <Text style={styles.moreText}>
                    +{item.avatars.length - 3}
                  </Text>
                </View>
              )}
            </View>
            <Text style={styles.studyCount}>{item.studyCount} studying</Text>
          </View>*/}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 280,
    height: 160,
    marginRight: 16,
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: Colors.shadow.medium,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
    borderWidth: 1,
    borderColor: Colors.neutral.gray300,
  },
  image: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    justifyContent: "flex-end",
  },
  content: {
    padding: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.text.inverse,
    flex: 1,
    marginRight: 8,
  },
  description: {
    fontSize: 14,
    color: Colors.text.inverse,
    opacity: 0.9,
    marginBottom: 12,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  ratingIcon: {
    fontSize: 12,
    marginRight: 2,
  },
  rating: {
    fontSize: 12,
    fontWeight: "600",
    color: Colors.text.inverse,
  },
  avatarGroup: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.background.primary,
  },
  moreAvatar: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  moreText: {
    fontSize: 10,
    fontWeight: "600",
    color: Colors.text.inverse,
  },
  studyCount: {
    fontSize: 12,
    color: Colors.text.inverse,
    opacity: 0.8,
    fontWeight: "500",
  },
});

export default ExploreCard;
