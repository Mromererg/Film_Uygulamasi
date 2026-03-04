import { Tabs } from "expo-router";
import react from "react";

export default function TabsLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="home" options={{ headerShown: false }} />
      <Tabs.Screen name="profile" options={{ headerShown: false }} />
      <Tabs.Screen name="saved" options={{ headerShown: false }} />
    </Tabs>
  );
}
