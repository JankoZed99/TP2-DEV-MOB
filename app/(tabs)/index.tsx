import React from "react";
import { View, Text, StyleSheet, Image, ScrollView, FlatList } from "react-native";

const DATA = [
  {
    id: "1",
    title: "Marrakech",
    country: "Morocco",
    image: "https://miro.medium.com/v2/resize:fit:1400/1*Ej0rkHqGfYoJGTMEHFqTqw.jpeg"
  },
  {
    id: "2",
    title: "Petra",
    country: "Jordan",
    image: "https://www.historyhit.com/app/uploads/bis-images/5160776/Petra-788x537.jpg?x15201"
  },
  {
    id: "3",
    title: "takayama",
    country: "Japan",
    image: "https://japanstartshere.com/wp-content/uploads/2024/04/Takayama-Matsuri-2.jpg"
  },
  {
    id: "4",
    title: "Tuscany",
    country: "Italy",
    image: "https://cdn.contexttravel.com/image/upload/w_1500,q_60/v1637596147/blog/Tuscany%20Itinerary:%206%20Fully%20Planned%20Days%20with%20Context/tuscany_itinerary_hero.jpg"
  }
];

const Item = ({ title, country, image }: any) => (
  <View style={styles.card}>
    <Image source={{ uri: image }} style={styles.cardImage} />
    <View style={styles.cardText}>
      <Text style={styles.destination}>{title}</Text>
      <Text style={styles.country}>{country}</Text>
    </View>
  </View>
);

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>

      {/* Header Image */}
      <Image
        source={{ uri: "https://newell.pro/wp-content/webpc-passthru.php?src=https://newell.pro/wp-content/uploads/2023/06/background-newell-mountains-supracell-1400x700.jpg&nocache=1"
        }}
        style={styles.banner}
      />

      <Text style={styles.title}>Explore the World ✈️</Text>

      <Text style={styles.subtitle}>
        Discover the most beautiful destinations around the globe.
      </Text>

      <FlatList
        data={DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Item
            title={item.title}
            country={item.country}
            image={item.image}
          />
        )}
      />

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FADADD",
    padding: 16
  },

  banner: {
    width: "100%",
    height: 220,
    borderRadius: 20,
    marginBottom: 20
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    color: "#333"
  },

  subtitle: {
    textAlign: "center",
    marginBottom: 20,
    color: "#555"
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    marginBottom: 18,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
    overflow: "hidden"
  },

  cardImage: {
    width: "100%",
    height: 170
  },

  cardText: {
    padding: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },

  destination: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333"
  },

  country: {
    fontSize: 16,
    color: "#FFDAB9",
    fontWeight: "600"
  }
});