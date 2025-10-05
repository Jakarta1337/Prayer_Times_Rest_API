import { Ionicons } from "@expo/vector-icons";
// import Colors from "./../constants/Colors";
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import PrayerTimes from "../(tabs)/PrayerTimes";
import MyQuran from "./MyQuran";

const Tab = createBottomTabNavigator();

export default function TabLayout() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: "#067873",
      }}
    >
      <Tab.Screen
        name="Prayer times"
        children={() => <PrayerTimes />}
        options={{
          tabBarLabel: "Prayer Times",
          tabBarIcon: ({ size, color }) => (
            <Ionicons name="scan" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="My Quran"
        component={MyQuran}
        options={{
          tabBarLabel: "My Quran",
          tabBarIcon: ({ size, color }) => (
            <Ionicons name="locate-outline" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
