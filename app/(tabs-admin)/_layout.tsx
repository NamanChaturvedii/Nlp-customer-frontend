import { Tabs } from "expo-router";

export default function AdminTabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="adminDashboard"
        options={{ title: "Dashboard" }}
      />
      <Tabs.Screen
        name="adminTickets"
        options={{ title: "Assigned" }}
      />
      <Tabs.Screen
        name="allTickets"
        options={{ title: "All Tickets" }}
      />
    </Tabs>
  );
}
