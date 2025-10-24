import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function CreateQuizScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Create Quiz Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 20 },
});
