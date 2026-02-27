import { getToken } from "@/services/authStorage";
import { useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import { Animated, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";


export default function Index() {

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;
  const router = useRouter();

  useEffect(() => {
  const checkAuth = async () => {
    const token = await getToken();

    if (!token) {
      router.replace("/login");
    }
  };

  checkAuth();
}, []);


  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 700,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
<Animated.ScrollView
  contentContainerStyle={[
    styles.container,
    {
      alignItems: "center", 
      paddingBottom: Platform.OS === "web" ? 50 : 40
  
    },
  ]}
  style={{
    opacity: fadeAnim,
    transform: [{ translateY: slideAnim }],
  }}
>

      
      <Text style={styles.title}>AI-Assisted Support Platform</Text>
      <Text style={styles.subtitle}>
        A smart, rule-based customer support system built for speed, clarity,
        and automation.
      </Text>

      <Text style={styles.description}>
        This platform enables users to raise support requests through a
        conversational chatbot. A rule-based NLP engine interprets intent,
        assigns priority, and routes tickets to the appropriate admin — without
        complex machine learning or paid AI services.
      </Text>

      
      <View style={styles.cardPrimary}>
        <Text style={styles.cardTitle}>🤖 Conversational Ticket Creation</Text>
        <Text style={styles.cardText}>
          Users simply describe their problem in natural language. The chatbot
          guides them step-by-step and converts conversations into structured,
          actionable tickets.
        </Text>
      </View>

      <View style={styles.cardSecondary}>
        <Text style={styles.cardTitle}>⚡ Intelligent Rule-Based Routing</Text>
        <Text style={styles.cardText}>
          Priority and intent are detected using predefined NLP rules — no black
          box AI. Tickets are automatically routed to the correct admin level
          with full transparency.
        </Text>
      </View>

      <View style={styles.cardAccent}>
        <Text style={styles.cardTitle}>📊 Real-Time Status & Tracking</Text>
        <Text style={styles.cardText}>
          Users and admins can track ticket progress in real time — OPEN, IN
          PROGRESS, or CLOSED — through clean dashboards optimized for both web
          and mobile.
        </Text>
      </View>

      <View style={styles.ctaWrapper}>
  <Text style={styles.ctaText}>
    Ready to get started with your support requests?
  </Text>

  <TouchableOpacity
    style={styles.ctaButton}
    onPress={() => router.push("/dashboard")}
  >
    <Text style={styles.ctaButtonText}>Go to Dashboard →</Text>
  </TouchableOpacity>
</View>


      
      <View style={styles.footerBox}>
        <Text style={styles.footerTitle}>Technology Stack</Text>
        <Text style={styles.footerText}>
          Spring Boot · React Native (Expo) · PostgreSQL · JWT Authentication ·
          n8n Automation
        </Text>
      </View>
    </Animated.ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
  backgroundColor: "#f4f6fb",
  paddingHorizontal: 24,
  paddingTop: 40,
},


  
  title: {
    fontSize: 32,
    fontWeight: "800",
    textAlign: "center",
    color: "#0f172a",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 16,
    textAlign: "center",
    color: "#475569",
    marginBottom: 18,
    maxWidth: 720,
  },

  description: {
    fontSize: 15,
    lineHeight: 22,
    color: "#334155",
    textAlign: "center",
    marginBottom: 36,
    maxWidth: 820,
  },

  
  cardPrimary: {
    width: "100%",
    maxWidth: 900,
    backgroundColor: "#eef2ff",
    borderRadius: 22,
    padding: 22,
    marginBottom: 18,
    shadowColor: "#1e3a8a",
    shadowOpacity: 0.12,
    shadowRadius: 18,
    elevation: 4,
  },

  cardSecondary: {
    width: "100%",
    maxWidth: 900,
    backgroundColor: "#ecfeff",
    borderRadius: 22,
    padding: 22,
    marginBottom: 18,
    shadowColor: "#0f766e",
    shadowOpacity: 0.12,
    shadowRadius: 18,
    elevation: 4,
  },

  cardAccent: {
    width: "100%",
    maxWidth: 900,
    backgroundColor: "#f0fdf4",
    borderRadius: 22,
    padding: 22,
    marginBottom: 18,
    shadowColor: "#166534",
    shadowOpacity: 0.12,
    shadowRadius: 18,
    elevation: 4,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#020617",
    marginBottom: 8,
  },

  cardText: {
    fontSize: 14,
    color: "#334155",
    lineHeight: 20,
  },

  
  footerBox: {
    marginTop: 36,
    paddingTop: 16,
    borderTopWidth: 1,
    borderColor: "#e2e8f0",
    width: "100%",
    maxWidth: 900,
  },

  footerTitle: {
    fontSize: 13,
    fontWeight: "700",
    textAlign: "center",
    color: "#0f172a",
    marginBottom: 6,
  },

  footerText: {
    fontSize: 12,
    color: "#64748b",
    textAlign: "center",
    lineHeight: 18,
  },
  ctaWrapper: {
  marginTop: 32,
  marginBottom: 8,
  alignItems: "center",
},

ctaText: {
  fontSize: 14,
  color: "#475569",
  marginBottom: 12,
  textAlign: "center",
},

ctaButton: {
  backgroundColor: "#2563eb",
  paddingHorizontal: 26,
  paddingVertical: 12,
  borderRadius: 999,
  shadowColor: "#2563eb",
  shadowOpacity: 0.3,
  shadowRadius: 12,
  elevation: 4,
},

ctaButtonText: {
  color: "white",
  fontSize: 14,
  fontWeight: "700",
},

});
