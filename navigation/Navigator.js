import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screen/HomeScreen";
import CreateQuizScreen from "../screen/CreateQuizScreen";
import QuizScreen from "../screen/QuizScreen";
import ResultScreen from "../screen/ResultScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Classroom QuizMaker" }}
        />
        <Stack.Screen
          name="CreateQuiz"
          component={CreateQuizScreen}
          options={{ title: "Create Quiz" }}
        />
        <Stack.Screen
          name="Quiz"
          component={QuizScreen}
          options={{ title: "Take Quiz" }}
        />
        <Stack.Screen
          name="Result"
          component={ResultScreen}
          options={{ title: "Result" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
