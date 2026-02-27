import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Animated, FlatList, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { sendChatMessage } from "../../services/chatbotApi";

type Message = {
  id: string;
  text: string;
  sender: "user" | "bot";
};

type ChatSessionState = {
  step: number;
  issue: string | null;
  urgent: boolean | null;
};

export default function Chatbot() {
  const router = useRouter();


  const [messages, setMessages] = useState<Message[]>([
    {
      id: "intro",
      text: "Hi 👋 To begin, please type start.",
      sender: "bot",
    },
  ]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  const [session, setSession] = useState<ChatSessionState>({
    step: 0,
    issue: null,
    urgent: null,
  });


  const inputRef = useRef<TextInput>(null);

  
  const introScale = useRef(new Animated.Value(1)).current;
  const introOpacity = useRef(new Animated.Value(1)).current;
  const introLoop = useRef<Animated.CompositeAnimation | null>(null);

  useEffect(() => {
    introLoop.current = Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(introScale, {
            toValue: 1.04,
            duration: 700,
            useNativeDriver: true,
          }),
          Animated.timing(introOpacity, {
            toValue: 0.85,
            duration: 700,
            useNativeDriver: true,
          }),
        ]),
        Animated.parallel([
          Animated.timing(introScale, {
            toValue: 1,
            duration: 700,
            useNativeDriver: true,
          }),
          Animated.timing(introOpacity, {
            toValue: 1,
            duration: 700,
            useNativeDriver: true,
          }),
        ]),
      ])
    );

    introLoop.current.start();

    return () => introLoop.current?.stop();
  }, []);


  const resetChat = () => {
    setMessages([
      {
        id: "intro",
        text: "Hi 👋 To begin, please type start.",
        sender: "bot",
      },
    ]);

    setSession({
      step: 0,
      issue: null,
      urgent: null,
    });

    setInput("");
    introLoop.current?.start();

    setTimeout(() => {
      inputRef.current?.focus();
    }, 300);
  };

  const sendMessage = async () => {
    if (!input.trim() || sending) return;

    introLoop.current?.stop();
    setSending(true);

    const userText = input;
    setInput("");

    setMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), text: userText, sender: "user" },
    ]);

    try {
      const response = await sendChatMessage(session, userText);

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          text: response.message,
          sender: "bot",
        },
      ]);

      if (response.step === 3) {
        setTimeout(() => {
          resetChat();
          router.replace("/tickets");
        }, 1500);
        return;
      }

      setSession((prev) => {
        const updated = { ...prev, step: response.step };
        if (prev.step === 1) updated.issue = userText;
        if (prev.step === 2)
          updated.urgent = userText.toLowerCase().startsWith("y");
        return updated;
      });
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 2).toString(),
          text:
            "⚠️ Something went wrong. Please check your connection and try again.",
          sender: "bot",
        },
      ]);
    } finally {
      setSending(false);

      
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  };


  return (
    <KeyboardAvoidingView
      style={styles.page}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      
      <View style={styles.header}>
        <Text style={styles.heading}>Ask Your Query</Text>
        <Text style={styles.subHeading}>
          AI-assisted support to guide you before creating a ticket
        </Text>
      </View>

      
      <View style={styles.chatContainer}>
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 16 }}
          renderItem={({ item, index }) => {
            if (index === 0 && item.sender === "bot") {
              return (
                <Animated.View
                  style={[
                    styles.message,
                    styles.botMessage,
                    {
                      transform: [{ scale: introScale }],
                      opacity: introOpacity,
                    },
                  ]}
                >
                  <Text style={styles.botText}>{item.text}</Text>
                </Animated.View>
              );
            }

            return (
              <View
                style={[
                  styles.message,
                  item.sender === "user"
                    ? styles.userMessage
                    : styles.botMessage,
                ]}
              >
                <Text
                  style={{
                    color: item.sender === "user" ? "white" : "#111827",
                  }}
                >
                  {item.text}
                </Text>
              </View>
            );
          }}
        />
      </View>

      
      <View style={styles.inputContainer}>
        <TextInput
          ref={inputRef}
          value={input}
          onChangeText={setInput}
          placeholder="Type your message..."
          style={styles.input}
          editable={!sending}
          onSubmitEditing={sendMessage}
          returnKeyType="send"
        />
        <TouchableOpacity
          onPress={sendMessage}
          style={[styles.sendButton, sending && { opacity: 0.6 }]}
          disabled={sending}
        >
          <Text style={{ color: "white", fontWeight: "600" }}>
            {sending ? "..." : "Send"}
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}


const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#f4f6fb",
  },

  header: {
    paddingTop: 24,
    paddingBottom: 12,
    alignItems: "center",
  },

  heading: {
    fontSize: 22,
    fontWeight: "700",
  },

  subHeading: {
    fontSize: 13,
    color: "#6b7280",
    marginTop: 4,
    textAlign: "center",
    maxWidth: 500,
  },

  chatContainer: {
    flex: 1,
    backgroundColor: "white",
    margin: 12,
    borderRadius: 18,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 4,
  },

  message: {
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    maxWidth: "80%",
  },

  userMessage: {
    backgroundColor: "#2563eb",
    alignSelf: "flex-end",
  },

  botMessage: {
    backgroundColor: "#eef2ff",
    alignSelf: "flex-start",
    borderTopLeftRadius: 4,
  },

  botText: {
    color: "#111827",
    fontWeight: "500",
  },

  inputContainer: {
    flexDirection: "row",
    padding: 10,
    borderTopWidth: 1,
    borderColor: "#e5e7eb",
    backgroundColor: "white",
  },

  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginRight: 8,
  },

  sendButton: {
    backgroundColor: "#2563eb",
    paddingHorizontal: 18,
    justifyContent: "center",
    borderRadius: 10,
  },
});
