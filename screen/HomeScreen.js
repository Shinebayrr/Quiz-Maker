import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Platform,
} from "react-native";
import { Ionicons, Feather } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>👋 Good Morning</Text>
            <Text style={styles.username}>Madelyn Dias</Text>
          </View>
          <TouchableOpacity style={styles.avatarContainer}>
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/219/219970.png",
              }}
              style={styles.avatar}
            />
          </TouchableOpacity>
        </View>

        {/* Recent Quiz */}
        <View style={styles.recentQuiz}>
          <View style={styles.recentLeft}>
            <Feather name="headphones" size={26} color="#ff6b6b" />
            <View style={{ marginLeft: 10 }}>
              <Text style={styles.recentTitle}>A Basic Music Quiz</Text>
              <Text style={styles.recentLabel}>Recent Quiz</Text>
            </View>
          </View>
          <View style={styles.progress}>
            <Text style={styles.progressText}>65%</Text>
          </View>
        </View>

        {/* Featured */}
        <View style={styles.featured}>
          <View style={styles.featuredLeft}>
            <Text style={styles.featuredTitle}>Take part in challenges</Text>
            <Text style={styles.featuredSubtitle}>
              with friends or other players
            </Text>
            <TouchableOpacity style={styles.findButton}>
              <Text style={styles.findButtonText}>Find Friends</Text>
            </TouchableOpacity>
          </View>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/921/921071.png",
            }}
            style={styles.featureImage}
            resizeMode="contain"
          />
        </View>

        {/* Live Quizzes */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Live Quizzes</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.quizCard}>
          <Ionicons name="stats-chart-outline" size={28} color="#6C63FF" />
          <View style={styles.quizInfo}>
            <Text style={styles.quizTitle}>Statistics Math Quiz</Text>
            <Text style={styles.quizSubtitle}>Math • 12 Quizzes</Text>
          </View>
        </View>

        <View style={styles.quizCard}>
          <Ionicons name="calculator-outline" size={28} color="#6C63FF" />
          <View style={styles.quizInfo}>
            <Text style={styles.quizTitle}>Integers Quiz</Text>
            <Text style={styles.quizSubtitle}>Math • 8 Quizzes</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#F8F8FF",
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },
  greeting: { fontSize: 14, color: "#666" },
  username: { fontSize: 22, fontWeight: "700", color: "#2c2c54" },
  avatarContainer: {
    backgroundColor: "#E6E6FA",
    borderRadius: 25,
    padding: 3,
  },
  avatar: { width: 45, height: 45, borderRadius: 22.5 },

  recentQuiz: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 16,
    justifyContent: "space-between",
    alignItems: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowOffset: { width: 0, height: 2 },
      },
      android: { elevation: 3 },
    }),
    marginBottom: 20,
  },
  recentLeft: { flexDirection: "row", alignItems: "center" },
  recentTitle: { fontSize: 16, fontWeight: "600", color: "#2c2c54" },
  recentLabel: { fontSize: 12, color: "#888" },
  progress: {
    backgroundColor: "#ffe5e5",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  progressText: { color: "#ff6b6b", fontWeight: "bold" },

  featured: {
    backgroundColor: "#E6E6FA",
    borderRadius: 20,
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowOffset: { width: 0, height: 2 },
      },
      android: { elevation: 2 },
    }),
    marginBottom: 25,
  },
  featuredLeft: { flex: 1, marginRight: 10 },
  featuredTitle: { fontSize: 16, fontWeight: "600", color: "#2c2c54" },
  featuredSubtitle: { fontSize: 13, color: "#555", marginBottom: 10 },
  findButton: {
    backgroundColor: "#6C63FF",
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 14,
    alignSelf: "flex-start",
  },
  findButtonText: { color: "#fff", fontWeight: "600" },
  featureImage: { width: 70, height: 70 },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  sectionTitle: { fontSize: 18, fontWeight: "700", color: "#2c2c54" },
  seeAll: { color: "#6C63FF", fontWeight: "600" },

  quizCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowOffset: { width: 0, height: 2 },
      },
      android: { elevation: 2 },
    }),
  },
  quizInfo: { marginLeft: 12 },
  quizTitle: { fontSize: 16, fontWeight: "600", color: "#2c2c54" },
  quizSubtitle: { fontSize: 13, color: "#888" },
});
