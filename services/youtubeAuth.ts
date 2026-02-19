import { UserProfile } from "../types";
import { getSettings } from "./storage";

// Scopes required for YouTube Data API
const SCOPES = 'https://www.googleapis.com/auth/youtube.readonly https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/userinfo.email';

declare global {
  interface Window {
    google: any;
  }
}

interface AuthResponse {
  profile: UserProfile;
  token: string;
}

const formatCount = (count: string): string => {
  const num = parseInt(count);
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return count;
};

export const authenticateWithYouTube = async (): Promise<AuthResponse> => {
  return new Promise((resolve, reject) => {
    const settings = getSettings();
    // Safety check for process.env in browser environments
    const envClientId = typeof process !== 'undefined' && process.env ? process.env.GOOGLE_CLIENT_ID : undefined;
    const clientId = settings.googleClientId || envClientId;

    if (!window.google) {
      reject(new Error("Google Identity Services script not loaded. Check internet connection."));
      return;
    }

    if (!clientId) {
      console.warn("No Google Client ID found. Using Mock Mode for demonstration.");
      // Simulate network delay
      setTimeout(() => resolve(getMockProfile()), 1500);
      return;
    }

    const client = window.google.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: SCOPES,
      callback: async (tokenResponse: any) => {
        if (tokenResponse.access_token) {
          try {
            const token = tokenResponse.access_token;
            
            // 1. Fetch User Info
            const profileResponse = await fetch('https://www.googleapis.com/oauth2/v1/userinfo?alt=json', {
              headers: { Authorization: `Bearer ${token}` }
            });
            const profileData = await profileResponse.json();

            // 2. Fetch Real YouTube Channel Data
            let channelStats = {
              subscribers: "0",
              views: "0",
              videos: 0
            };
            let channelId = undefined;

            try {
              const channelResponse = await fetch(
                'https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&mine=true', 
                { headers: { Authorization: `Bearer ${token}` } }
              );
              
              if (channelResponse.ok) {
                const channelData = await channelResponse.json();
                if (channelData.items && channelData.items.length > 0) {
                  const channel = channelData.items[0];
                  channelId = channel.id;
                  channelStats = {
                    subscribers: formatCount(channel.statistics.subscriberCount),
                    views: formatCount(channel.statistics.viewCount),
                    videos: parseInt(channel.statistics.videoCount)
                  };
                }
              }
            } catch (ytError) {
              console.warn("Could not fetch YouTube channel data", ytError);
            }

            const userProfile: UserProfile = {
              id: profileData.id,
              name: profileData.name,
              email: profileData.email,
              avatar: profileData.picture,
              plan: 'pro', // Default to Pro for demo
              youtubeConnected: !!channelId,
              channelId: channelId,
              stats: channelStats
            };

            resolve({
              profile: userProfile,
              token: token
            });

          } catch (err) {
            console.error("Failed to fetch profile", err);
            reject(err);
          }
        } else {
          reject(new Error("Google Auth failed or was cancelled."));
        }
      },
    });
    
    client.requestAccessToken();
  });
};

const getMockProfile = (): AuthResponse => {
  return {
    token: "mock_token_" + Date.now(),
    profile: {
      id: "mock_user_8821",
      name: "TubeMind Creator",
      email: "creator@tubemind.ai",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuATTBiL3gT7T00FADmJSu37ZiUfIZylIqtIrNGDXIU1oG_61ofh87ohhM158b5BzQw4BPRQanMMuGSd52tkGufa3mHY9wfzqX2kDxGy3Jm0fO85sAnpNBXVnbb4vHr85-E_FTZy1sdCJwYY6DNkPKmMy_-7SaIQ18xlbWhxVybaO6Qz2otw_UFJ-OL0fJ-m9sk7zh8Q7cqqGThj5uGYtRKB_8bGYML26gnlKYmNd-jtmi-x-qVYlJhmC6W94uvLXpvBGyLWiFhrDNZZ",
      plan: 'pro',
      youtubeConnected: true,
      stats: {
        subscribers: "45.8K",
        views: "1.2M",
        videos: 142
      }
    }
  };
};