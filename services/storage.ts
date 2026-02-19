import { UserSettings, UserProfile } from "../types";

const SETTINGS_KEY = 'tubemind_settings';
const AUTH_KEY = 'tubemind_auth_session';
const PROFILE_KEY = 'tubemind_user_profile';

const DEFAULT_SETTINGS: UserSettings = {
  apiKey: process.env.API_KEY || '',
  language: 'en',
  theme: 'dark',
  notifications: true,
};

const DEFAULT_USER: UserProfile = {
  id: 'guest',
  name: "Guest User",
  email: "",
  plan: "free",
  avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuATTBiL3gT7T00FADmJSu37ZiUfIZylIqtIrNGDXIU1oG_61ofh87ohhM158b5BzQw4BPRQanMMuGSd52tkGufa3mHY9wfzqX2kDxGy3Jm0fO85sAnpNBXVnbb4vHr85-E_FTZy1sdCJwYY6DNkPKmMy_-7SaIQ18xlbWhxVybaO6Qz2otw_UFJ-OL0fJ-m9sk7zh8Q7cqqGThj5uGYtRKB_8bGYML26gnlKYmNd-jtmi-x-qVYlJhmC6W94uvLXpvBGyLWiFhrDNZZ",
  youtubeConnected: false
};

export const getSettings = (): UserSettings => {
  const stored = localStorage.getItem(SETTINGS_KEY);
  return stored ? { ...DEFAULT_SETTINGS, ...JSON.parse(stored) } : DEFAULT_SETTINGS;
};

export const saveSettings = (settings: Partial<UserSettings>) => {
  const current = getSettings();
  const updated = { ...current, ...settings };
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(updated));
  window.dispatchEvent(new Event('settings-updated'));
};

export const isAuthenticated = (): boolean => {
  return !!localStorage.getItem(AUTH_KEY);
};

export const login = (token: string, profile: UserProfile) => {
  localStorage.setItem(AUTH_KEY, token);
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
};

export const logout = () => {
  localStorage.removeItem(AUTH_KEY);
  localStorage.removeItem(PROFILE_KEY);
};

export const getUserProfile = (): UserProfile => {
  const stored = localStorage.getItem(PROFILE_KEY);
  return stored ? JSON.parse(stored) : DEFAULT_USER;
};

export const clearAllData = () => {
  localStorage.removeItem(SETTINGS_KEY);
  localStorage.removeItem(AUTH_KEY);
  localStorage.removeItem(PROFILE_KEY);
  window.location.reload();
};