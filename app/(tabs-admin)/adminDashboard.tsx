import { logout } from "@/services/authStorage";
import { useRouter } from "expo-router";
import { Animated, Easing, Platform, Pressable, StyleSheet, Text, TouchableOpacity, View, } from "react-native";

function AnimatedCard({
  children,
  onPress,
}: {
  children: React.ReactNode;
  onPress: () => void;
}) {
  const lift = new Animated.Value(0);

  const onHoverIn = () => {
    Animated.timing(lift, {
      toValue: -6,
      duration: 220,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  };

  const onHoverOut = () => {
    Animated.timing(lift, {
      toValue: 0,
      duration: 220,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  };

  return (
    <Pressable
      onPress={onPress}
      onHoverIn={Platform.OS === "web" ? onHoverIn : undefined}
      onHoverOut={Platform.OS === "web" ? onHoverOut : undefined}
    >
      <Animated.View
        style={[
          styles.card,
          {
            transform: [{ translateY: lift }],
          },
        ]}
      >
        {children}
      </Animated.View>
    </Pressable>
  );
}

export default function AdminDashboard() {
  const router = useRouter();

  return (
    <View style={styles.page}>
      
      <View style={styles.header}>
        <Text style={styles.title}>Admin Dashboard</Text>
        <Text style={styles.subtitle}>
          AI-assisted customer support & request handling platform
        </Text>
        <Text style={styles.description}>
          This platform uses rule-based NLP to automatically classify,
          prioritize, and route customer support tickets to the right
          administrators — helping teams respond faster and more efficiently.
        </Text>
      </View>

      
      <View style={styles.cardContainer}>
        <AnimatedCard onPress={() => router.push("/adminTickets")}>
          <Text style={styles.cardEmoji}>📥</Text>
          <Text style={styles.cardTitle}>Assigned Tickets</Text>
          <Text style={styles.cardSub}>
            View and manage tickets automatically assigned to you based on
            priority and role.
          </Text>
        </AnimatedCard>

        <AnimatedCard onPress={() => router.push("/allTickets")}>
          <Text style={styles.cardEmoji}>📋</Text>
          <Text style={styles.cardTitle}>All Tickets</Text>
          <Text style={styles.cardSub}>
            Monitor every ticket across the system with real-time status,
            priority, and resolution updates.
          </Text>
        </AnimatedCard>
      </View>

      
      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={async () => {
          await logout();
          router.replace("/login");
        }}
      >
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#f1f5f9",
    alignItems: "center",
    paddingTop: 32,
    paddingHorizontal: 16,
  },

  header: {
    maxWidth: 900,
    width: "100%",
    alignItems: "center",
    marginBottom: 28,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#0f172a",
  },

  subtitle: {
    fontSize: 14,
    color: "#475569",
    marginTop: 6,
    textAlign: "center",
  },

  description: {
    fontSize: 13,
    color: "#64748b",
    marginTop: 10,
    textAlign: "center",
    lineHeight: 18,
  },

  cardContainer: {
    width: "100%",
    maxWidth: 900, 
    gap: 18,
  },

  card: {
    backgroundColor: "#f8fafc",
    padding: 24,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    shadowColor: "#0f172a",
    shadowOpacity: 0.1,
    shadowRadius: 18,
    elevation: 4,
  },

  cardEmoji: {
    fontSize: 30,
    marginBottom: 8,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#020617",
    marginBottom: 6,
  },

  cardSub: {
    fontSize: 13,
    color: "#64748b",
    lineHeight: 18,
  },

  logoutBtn: {
    marginTop: 36,
    backgroundColor: "#ef4444",
    paddingVertical: 12,
    paddingHorizontal: 44,
    borderRadius: 999,
  },

  logoutText: {
    color: "white",
    fontWeight: "600",
    fontSize: 14,
  },
});
