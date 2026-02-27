import { getMyTickets } from "@/services/ticketApi";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
} from "react-native";

type Ticket = {
  status: "OPEN" | "IN_PROGRESS" | "CLOSED";
};

export default function Status() {
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(0);
  const [inProgress, setInProgress] = useState(0);
  const [closed, setClosed] = useState(0);

  useEffect(() => {
    loadStatus();
  }, []);

  const loadStatus = async () => {
    try {
      const tickets: Ticket[] = await getMyTickets();

      setOpen(tickets.filter(t => t.status === "OPEN").length);
      setInProgress(
        tickets.filter(t => t.status === "IN_PROGRESS").length
      );
      setClosed(tickets.filter(t => t.status === "CLOSED").length);
    }catch(e){
      console.log(e)
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text style={styles.loadingText}>Loading ticket status...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      
      <View style={styles.header}>
        <Text style={styles.title}>Ticket Status Overview</Text>
        <Text style={styles.subtitle}>
          Track the progress of all your support requests in one place
        </Text>
      </View>

      
      <Text style={styles.helperText}>
        This page gives you a quick summary of how many tickets are still open,
        currently being worked on, or already resolved.
      </Text>

      
      <View style={[styles.card, styles.open]}>
        <Text style={styles.cardTitle}>🟡 Open Tickets</Text>
        <Text style={styles.count}>{open}</Text>
      </View>

      <View style={[styles.card, styles.inProgress]}>
        <Text style={styles.cardTitle}>🔵 In Progress</Text>
        <Text style={styles.count}>{inProgress}</Text>
      </View>

      <View style={[styles.card, styles.closed]}>
        <Text style={styles.cardTitle}>🟢 Closed Tickets</Text>
        <Text style={styles.count}>{closed}</Text>
      </View>

      
      {open + inProgress + closed === 0 && (
        <Text style={styles.emptyText}>
          You haven’t created any tickets yet. Use the chatbot to get started.
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f4f6fb",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    marginTop: 10,
    color: "#6b7280",
  },

  header: {
    marginBottom: 12,
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    color: "#0f172a",
  },

  subtitle: {
    fontSize: 14,
    color: "#475569",
    textAlign: "center",
    marginTop: 4,
  },

  helperText: {
    fontSize: 13,
    color: "#64748b",
    textAlign: "center",
    marginBottom: 24,
    maxWidth: 500,
    alignSelf: "center",
  },

  card: {
    borderRadius: 18,
    padding: 20,
    marginBottom: 16,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 4,
  },

  cardDesc: {
    fontSize: 13,
    color: "#334155",
    marginBottom: 8,
  },

  count: {
    fontSize: 34,
    fontWeight: "800",
    color: "#020617",
  },

  open: {
    backgroundColor: "#fef3c7",
  },

  inProgress: {
    backgroundColor: "#dbeafe",
  },

  closed: {
    backgroundColor: "#dcfce7",
  },

  emptyText: {
    textAlign: "center",
    marginTop: 16,
    color: "#6b7280",
    fontSize: 13,
  },
});
