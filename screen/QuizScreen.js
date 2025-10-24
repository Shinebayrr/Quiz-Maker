import React from "react";
import { View, Text, StyleSheet, Button } from "react-native";

export default function QuizScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Quiz Screen</Text>
      <Button
        title="Show Result"
        onPress={() => navigation.navigate("Result")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 20 },
});
