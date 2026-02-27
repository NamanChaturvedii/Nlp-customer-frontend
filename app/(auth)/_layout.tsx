import { getRole, getToken } from "@/services/authStorage";
import { Stack, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";

export default function AuthLayout() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const token = await getToken();
      const role = await getRole();

      
      if (token && role) {
        if (role === "USER") {
          router.replace("/dashboard");
        } else {
          router.replace("/adminDashboard");
        }
      }

      setChecking(false);
    };

    checkAuth();
  }, []);

  
  if (checking) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return <Stack screenOptions={{ headerShown: false }} />; // this line for when user not logged in
}
