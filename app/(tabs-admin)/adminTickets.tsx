import { getMyAdminTickets, updateTicketStatus } from "@/services/adminTicketsApi";
import { useEffect, useState } from "react";
import { ActivityIndicator, Animated, Easing, FlatList, Platform, Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Ticket = {
  id: number;
  message: string;
  intent: string;
  priority: "HIGH" | "MEDIUM" | "LOW";
  status: "OPEN" | "IN_PROGRESS" | "CLOSED";
};

function AnimatedCard({ children }: { children: React.ReactNode }) {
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

export default function AdminTickets() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = async () => {
    const data = await getMyAdminTickets();
    setTickets(data);
    setLoading(false);
  };

  const nextStatus = (status: Ticket["status"]) => {
    if (status === "OPEN") return "IN_PROGRESS";
    if (status === "IN_PROGRESS") return "CLOSED";
    return "CLOSED";
  };

  const handleUpdateStatus = async (
    id: number,
    currentStatus: Ticket["status"]
  ) => {
    await updateTicketStatus(id, nextStatus(currentStatus));
    loadTickets();
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#38bdf8" />
        <Text style={styles.loadingText}>Loading assigned tickets...</Text>
      </View>
    );
  }

  if (tickets.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyEmoji}>📭</Text>
        <Text style={styles.emptyTitle}>No tickets assigned</Text>
        <Text style={styles.emptySub}>
          You currently have no assigned tickets
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.heading}>My Assigned Tickets</Text>
        <Text style={styles.subHeading}>
          Tickets that require your attention
        </Text>
      </View>

      <FlatList
        data={tickets}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 32 }}
        renderItem={({ item }) => (
          <AnimatedCard>
            <Text style={styles.title}>{item.message}</Text>

            <Text style={styles.meta}>
              {item.intent.replace("_", " ")} · {item.priority}
            </Text>

            <View style={styles.row}>
              <View style={[styles.statusBadge, styles[item.status]]}>
                <Text style={styles.statusText}>{item.status}</Text>
              </View>

              {item.status !== "CLOSED" && (
                <TouchableOpacity
                  style={styles.updateBtn}
                  onPress={() =>
                    handleUpdateStatus(item.id, item.status)
                  }
                >
                  <Text style={styles.updateText}>
                    Move to {nextStatus(item.status)}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </AnimatedCard>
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
    paddingBottom: 16,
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

  card: {
    backgroundColor: "#f8fafc",
    padding: 18,
    borderRadius: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    shadowColor: "#0f172a",
    shadowOpacity: 0.1,
    shadowRadius: 18,
    elevation: 4,
  },

  title: {
    fontSize: 15,
    fontWeight: "600",
    color: "#020617",
    marginBottom: 6,
  },

  meta: {
    fontSize: 12,
    color: "#64748b",
    marginBottom: 12,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },

  statusText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#020617",
  },

  updateBtn: {
    backgroundColor: "#47c4f9",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },

  updateText: {
    color: "#020617",
    fontSize: 12,
    fontWeight: "700",
  },

  OPEN: { backgroundColor: "#fde68a" },
  IN_PROGRESS: { backgroundColor: "#bae6fd" },
  CLOSED: { backgroundColor: "#bbf7d0" },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    marginTop: 10,
    color: "#64748b",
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
  },
});
