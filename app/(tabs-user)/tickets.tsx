import { getMyTickets } from "@/services/ticketApi";
import { useFocusEffect } from "expo-router";
import { useCallback, useRef, useState } from "react";
import { ActivityIndicator, Animated, FlatList, RefreshControl, StyleSheet, Text, View } from "react-native";

type Ticket = {
  id: number;
  message: string;
  intent: string;
  updatedAt: string;
  status: "OPEN" | "IN_PROGRESS" | "CLOSED";
  priority?: "HIGH" | "MEDIUM" | "LOW";
};

export default function Tickets() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const scaleAnim = useRef(new Animated.Value(0.95)).current;

  const capitalize = (text: string) =>
    text.charAt(0).toUpperCase() + text.slice(1);

  const formatDate = (isoDate: string) => {
    const date = new Date(isoDate);
    return date.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const loadTickets = async () => {
    try {
      const data = await getMyTickets();
      setTickets(data);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

useFocusEffect(
  useCallback(() => {
    setLoading(true);
    loadTickets();

    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  }, [])
);


  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text style={styles.loadingText}>Loading your tickets...</Text>
      </View>
    );
  }

  if (tickets.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyEmoji}>📭</Text>
        <Text style={styles.emptyTitle}>No tickets yet</Text>
        <Text style={styles.emptySub}>
          Create a ticket using the chatbot to get started
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.page}>
      
      <View style={styles.header}>
        <Text style={styles.heading}>My Tickets</Text>
        <Text style={styles.subHeading}>
          Track all your support requests and their current status
        </Text>
      </View>

      <FlatList
        data={tickets}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              loadTickets();
            }}
          />
        }
        contentContainerStyle={{ paddingBottom: 24 }}
        renderItem={({ item }) => (
          <View style={styles.ticketWrapper}>
            
            <View
              style={[
                styles.priorityStrip,
                styles[item.priority ?? "LOW"],
              ]}
            />

            <View style={styles.ticketCard}>
              <View style={styles.headerRow}>
                <Text style={styles.ticketTitle} numberOfLines={2}>
                  {capitalize(item.message)}
                </Text>

                <Animated.View
                  style={[
                    styles.statusBadge,
                    styles[item.status],
                    { transform: [{ scale: scaleAnim }] },
                  ]}
                >
                  <Text style={styles.statusText}>{item.status}</Text>
                </Animated.View>
              </View>

              <View style={styles.intentBadge}>
                <Text style={styles.intentText}>
                  {item.intent.replace("_", " ")}
                </Text>
              </View>

              <Text style={styles.ticketDate}>
                Last updated · {formatDate(item.updatedAt)}
              </Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#f1f5f9",
    paddingHorizontal: 16,
    paddingTop: 16,
  },

  header: {
    marginBottom: 16,
  },

  heading: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0f172a",
  },

  subHeading: {
    fontSize: 14,
    color: "#475569",
    marginTop: 4,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    marginTop: 12,
    color: "#6b7280",
  },

  emptyEmoji: {
    fontSize: 48,
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 8,
  },

  emptySub: {
    fontSize: 14,
    color: "#6b7280",
    marginTop: 4,
    textAlign: "center",
    maxWidth: 300,
  },

  ticketWrapper: {
    flexDirection: "row",
    marginBottom: 14,
    maxWidth: 1500,
    alignSelf: "center",
    width: "100%",
  },

  priorityStrip: {
    width: 5,
    borderRadius: 999,
    marginRight: 10,
  },

  HIGH: { backgroundColor: "#ef4444" },
  MEDIUM: { backgroundColor: "#f59e0b" },
  LOW: { backgroundColor: "#10b981" },

  ticketCard: {
    flex: 1,
    backgroundColor: "#f8fafc",
    padding: 15,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    shadowColor: "#0f172a",
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 3,
  },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },

  ticketTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: "600",
    color: "#020617",
    marginRight: 8,
  },

  intentBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#e2e8f0",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 6,
  },

  intentText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#334155",
    textTransform: "capitalize",
  },

  ticketDate: {
    fontSize: 12,
    color: "#64748b",
  },

  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },

  statusText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#020617",
  },

  OPEN: { backgroundColor: "#fde68a" },
  IN_PROGRESS: { backgroundColor: "#bae6fd" },
  CLOSED: { backgroundColor: "#bbf7d0" },
});
