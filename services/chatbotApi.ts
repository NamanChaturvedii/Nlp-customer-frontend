import { authFetch } from "./api";

export async function sendChatMessage(
  session: any,
  userInput?: string
) {
  const endpoint =
    `/chatbot/next` +
    (userInput ? `?userInput=${encodeURIComponent(userInput)}` : "");

  const res = await authFetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(session),
  });

  return res.json();
}
