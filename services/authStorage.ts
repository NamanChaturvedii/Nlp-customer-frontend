import AsyncStorage from "@react-native-async-storage/async-storage";

const TOKEN_KEY = "auth_token";
const ROLE_KEY = "role";

export async function saveToken(token: string) {
  await AsyncStorage.setItem(TOKEN_KEY, token);
}

export async function getToken() {
  return await AsyncStorage.getItem(TOKEN_KEY);
}

export async function saveRole(role: string) {
  await AsyncStorage.setItem(ROLE_KEY, role);
}

export async function getRole() {
  return await AsyncStorage.getItem(ROLE_KEY);
}

export async function logout() {
  await AsyncStorage.multiRemove([TOKEN_KEY, ROLE_KEY]);
}
