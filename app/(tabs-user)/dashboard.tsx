import { getRole, logout } from "@/services/authStorage";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

export default function Dashboard() {
  const router = useRouter();
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadRole = async () => {
      const r = await getRole();
      setRole(r);
      setLoading(false);
    };
    loadRole();
  }, []);

  if (loading) {
    return <ActivityIndicator style={{ flex: 1 }} size="large" />;
  }

  if (role !== "USER") {
    return null;
  }

  return (
    <View style={styles.page}>
      
      <View style={styles.header}>
        <Text style={styles.title}>Welcome to AI Support Platform</Text>
        <Text style={styles.subtitle}>
          Raise support requests, track progress, and get instant guidance using
          our AI-assisted customer support system.
        </Text>
      </View>

      
      <View style={styles.cardContainer}>
        <Pressable
          onPress={() => router.push("/tickets")}
          style={({ hovered }) => [
            styles.card,
            hovered && styles.cardHover,
          ]}
        >
          <Text style={styles.cardEmoji}>🎫</Text>
          <Text style={styles.cardTitle}>My Tickets</Text>
          <Text style={styles.cardSub}>
            View, monitor, and follow up on all your submitted support tickets
          </Text>
        </Pressable>

        <Pressable
          onPress={() => router.push("/chatbot")}
          style={({ hovered }) => [
            styles.card,
            hovered && styles.cardHover,
          ]}
        >
          <Text style={styles.cardEmoji}>🤖</Text>
          <Text style={styles.cardTitle}>AI Assistant</Text>
          <Text style={styles.cardSub}>
            Get instant guidance before creating a ticket using NLP-based flows
          </Text>
        </Pressable>

        <Pressable
          onPress={() => router.push("/status")}
          style={({ hovered }) => [
            styles.card,
            hovered && styles.cardHover,
          ]}
        >
          <Text style={styles.cardEmoji}>📊</Text>
          <Text style={styles.cardTitle}>Ticket Status</Text>
          <Text style={styles.cardSub}>
            Track ticket priority, current status, and resolution progress
          </Text>
        </Pressable>
      </View>

      
      <Pressable
        onPress={async () => {
          await logout();
          router.replace("/login");
        }}
        style={({ hovered }) => [
          styles.logoutBtn,
          hovered && styles.logoutHover,
        ]}
      >
        <Text style={styles.logoutText}>Logout</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#f1f5f9",
    alignItems: "center",
    paddingTop: 40,
  },

  header: {
    alignItems: "center",
    marginBottom: 28,
    paddingHorizontal: 16,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#0f172a",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 14,
    color: "#475569",
    marginTop: 8,
    textAlign: "center",
    maxWidth: 520,
  },

  cardContainer: {
    width: "100%",
    maxWidth: 680,
    paddingHorizontal: 16,
  },

  card: {
    backgroundColor: "#f8fafc",
    padding: 26,
    borderRadius: 22,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    shadowColor: "#0f172a",
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 3,
    transform: [{ translateY: 0 }],
  },

  cardHover: {
    transform: [{ translateY: -4 }],
    shadowOpacity: 0.14,
    shadowRadius: 26,
    borderColor: "#38bdf8",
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
    marginTop: 28,
    backgroundColor: "#ef4444",
    paddingVertical: 12,
    paddingHorizontal: 42,
    borderRadius: 999,
    shadowColor: "#ef4444",
    shadowOpacity: 0.25,
    shadowRadius: 12,
  },

  logoutHover: {
    transform: [{ translateY: -2 }],
    shadowOpacity: 0.35,
  },

  logoutText: {
    color: "white",
    fontWeight: "700",
    fontSize: 14,
  },
});
