export enum AppRoute {
  LOGIN = 'login',
  DASHBOARD = 'dashboard',
  DISCOVERY = 'discovery',
  STUDIO = 'studio',
  PIPELINE = 'pipeline',
  PREVIEW = 'preview',
  SETTINGS = 'settings'
}

export interface MetricData {
  value: number;
  label: string;
}

export interface UserSettings {
  apiKey: string;
  language: 'en' | 'es' | 'hi';
  theme: 'dark' | 'light';
  notifications: boolean;
  googleClientId?: string; // Optional: Allow user to bring their own Client ID
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  plan: 'free' | 'pro' | 'enterprise';
  avatar: string;
  youtubeConnected: boolean;
  channelId?: string;
  stats?: {
    subscribers: string;
    views: string;
    videos: number;
  };
}

export enum GeminiStatus {
  IDLE = 'idle',
  LOADING = 'loading',
  SUCCESS = 'success',
  ERROR = 'error'
}