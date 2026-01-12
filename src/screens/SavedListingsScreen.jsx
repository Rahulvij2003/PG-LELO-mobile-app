import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

const SavedListingsScreen = () => {
  const navigation = useNavigation();

  // 🔴 TEMP DATA (later replace with API / context)
  const savedListings = [
    {
      id: "1",
      title: "Sunny Side PG",
      location: "Koramangala • 0.5km",
      price: "₹8,500",
      image:
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688",
    },
  ];

  const renderListing = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("ListingDetails", { id: item.id })}
      activeOpacity={0.9}
    >
      <Image source={{ uri: item.image }} style={styles.cardImage} />

      <TouchableOpacity style={styles.heartIcon}>
        <Text style={{ fontSize: 18 }}>❤️</Text>
      </TouchableOpacity>

      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{item.title}</Text>

        <View style={styles.row}>
          <Text style={styles.location}>{item.location}</Text>
          <Text style={styles.price}>{item.price}/mo</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Saved Listings</Text>
        <TouchableOpacity>
          <Text style={styles.clearAll}>Clear All</Text>
        </TouchableOpacity>
      </View>

      {/* EMPTY STATE */}
      {savedListings.length === 0 ? (
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIcon}>
            <Text style={{ fontSize: 28, color: "#C7CBD1" }}>♡</Text>
          </View>

          <Text style={styles.emptyTitle}>No Saved Listings Yet</Text>
          <Text style={styles.emptySub}>
            Start saving properties you like to view them here
          </Text>

          <TouchableOpacity
            style={styles.browseBtn}
            onPress={() => navigation.navigate("Home")}
          >
            <Text style={styles.browseText}>Browse Listings</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={savedListings}
          keyExtractor={(item) => item.id}
          renderItem={renderListing}
          contentContainerStyle={{ padding: 16 }}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  header: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#F1F1F1",
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#000",
  },

  clearAll: {
    fontSize: 14,
    color: "#2F6BFF",
    fontWeight: "500",
  },

  /* EMPTY STATE */
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
  },

  emptyIcon: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#F2F3F5",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#000",
    marginBottom: 6,
  },

  emptySub: {
    fontSize: 14,
    color: "#8E8E93",
    textAlign: "center",
    marginBottom: 20,
  },

  browseBtn: {
    backgroundColor: "#2F6BFF",
    paddingHorizontal: 26,
    paddingVertical: 12,
    borderRadius: 10,
  },

  browseText: {
    color: "#FFF",
    fontSize: 15,
    fontWeight: "600",
  },

  /* CARD */
  card: {
    backgroundColor: "#FFF",
    borderRadius: 14,
    overflow: "hidden",
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#F0F0F0",
  },

  cardImage: {
    width: "100%",
    height: 160,
  },

  heartIcon: {
    position: "absolute",
    top: 12,
    right: 12,
    backgroundColor: "#FFF",
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
  },

  cardContent: {
    padding: 12,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000",
    marginBottom: 6,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  location: {
    fontSize: 13,
    color: "#8E8E93",
  },

  price: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2F6BFF",
  },
});


export default SavedListingsScreen;
