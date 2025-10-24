import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎓 Classroom QuizMaker</Text>
      <Button
        title="Create a Quiz"
        onPress={() => navigation.navigate("CreateQuiz")}
      />
      <Button title="Start Quiz" onPress={() => navigation.navigate("Quiz")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
});
