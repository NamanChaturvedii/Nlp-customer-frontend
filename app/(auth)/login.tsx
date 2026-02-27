import { saveRole, saveToken } from "@/services/authStorage";
import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { login } from "../../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async () => {
    try {
      setError("");
      const data = await login(email, password);
      await saveToken(data.token);
      await saveRole(data.role);

      if (data.role === "USER") {
        router.replace("/dashboard");
      } else {
        router.replace("/adminDashboard");
      }
    } catch {
      setError("Invalid email or password");
    }
  };

  return (
    <View style={styles.page}>
      <View style={styles.card}>
        
        <Text style={styles.title}>AI Support Platform</Text>
        <Text style={styles.subtitle}>
          Login to manage your support tickets and workflows
        </Text>

        
        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          style={styles.input}
        />

        <TextInput
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={styles.input}
        />

        
        {error ? <Text style={styles.error}>{error}</Text> : null}

        
        <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
          <Text style={styles.loginText}>Login</Text>
        </TouchableOpacity>

        
        <TouchableOpacity
          onPress={() => router.push("/signup")}
          style={styles.signupLink}
        >
          <Text style={styles.signupText}>
            Don’t have an account? <Text style={styles.signupBold}>Sign up</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#f4f6fb",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },

  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "white",
    padding: 24,
    borderRadius: 20,
    elevation: 5,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 14,
    color: "#6b7280",
    textAlign: "center",
    marginBottom: 24,
  },

  input: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 10,
    padding: 14,
    marginBottom: 14,
    fontSize: 14,
  },

  error: {
    color: "#dc2626",
    textAlign: "center",
    marginBottom: 12,
    fontSize: 13,
  },

  loginBtn: {
    backgroundColor: "#2563eb",
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: "center",
    marginTop: 6,
  },

  loginText: {
    color: "white",
    fontWeight: "600",
    fontSize: 15,
  },

  signupLink: {
    marginTop: 18,
    alignItems: "center",
  },

  signupText: {
    fontSize: 13,
    color: "#6b7280",
  },

  signupBold: {
    color: "#2563eb",
    fontWeight: "600",
  },
});
