import { getAllTickets } from "@/services/adminTicketsApi";
import { useEffect, useState } from "react";
import { ActivityIndicator, Animated, Easing, FlatList, Platform, Pressable, StyleSheet, Text, View } from "react-native";

type Ticket = {
  id: number;
  message: string;
  intent: string;
  priority: "HIGH" | "MEDIUM" | "LOW";
  status: "OPEN" | "IN_PROGRESS" | "CLOSED";
  updatedAt: string;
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

export default function AllTickets() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = async () => {
    try {
      const data = await getAllTickets();
      setTickets(data);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#38bdf8" />
        <Text style={styles.loadingText}>Loading all tickets...</Text>
      </View>
    );
  }

  return (
    <View style={styles.page}>
      
      <View style={styles.header}>
        <View>
          <Text style={styles.heading}>All Tickets</Text>
          <Text style={styles.subHeading}>
            Overview of all tickets in the system
          </Text>
        </View>

        <View style={styles.countBadge}>
          <Text style={styles.countText}>Total {tickets.length}</Text>
        </View>
      </View>

      {tickets.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.emptyEmoji}>📭</Text>
          <Text style={styles.emptyTitle}>No tickets found</Text>
          <Text style={styles.emptySub}>
            There are no tickets in the system yet
          </Text>
        </View>
      ) : (
        <FlatList
          data={tickets}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{ paddingBottom: 32 }}
          renderItem={({ item }) => (
            <AnimatedCard>
              
              <View style={styles.topRow}>
                <Text style={styles.title}>{item.message}</Text>

                <View style={[styles.statusBadge, styles[item.status]]}>
                  <Text style={styles.statusText}>{item.status}</Text>
                </View>
              </View>

              
              <Text style={styles.meta}>
                {item.intent.replace("_", " ")} · {item.priority}
              </Text>

              
              <Text style={styles.dateText}>
                Updated · {formatDate(item.updatedAt)}
              </Text>
            </AnimatedCard>
          )}
        />
      )}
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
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

  countBadge: {
    backgroundColor: "#e0f2fe",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
  },

  countText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#0284c7",
  },

  card: {
    width: "100%",
    maxWidth: 1020, 
    alignSelf: "center",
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

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
  },

  title: {
    flex: 1,
    fontSize: 15,
    fontWeight: "600",
    color: "#020617",
  },

  meta: {
    fontSize: 12,
    color: "#64748b",
    marginTop: 6,
  },

  dateText: {
    fontSize: 12,
    color: "#475569",
    marginTop: 6,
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
