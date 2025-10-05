import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
// import PrayerTimes from "./app/(tabs)/PrayerTimes";
// import MyQuran from "./app/(tabs)/MyQuran";
import TabLayout from "./app/(tabs)/_layout";

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="MainTabs" component={TabLayout} />
        {/* <Stack.Screen name="PrayerTimes" component={PrayerTimes} />
        <Stack.Screen name="MyQuran" component={MyQuran} /> */}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
