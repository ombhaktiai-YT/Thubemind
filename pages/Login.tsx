import React, { useState } from 'react';
import { authenticateWithYouTube } from '../services/youtubeAuth.ts';
import { useAuth } from '../contexts/AuthContext';

export const Login: React.FC = () => {
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const { profile, token } = await authenticateWithYouTube();
      login(token, profile);
      // Navigation is handled by App.tsx useEffect detecting auth change
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "Authentication failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#0a060c] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background FX */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-[#a60df2]/10 blur-[120px] rounded-full animate-pulse-fast"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full"></div>
      </div>

      <div className="max-w-md w-full bg-[#1c1022]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 relative z-10 shadow-2xl flex flex-col items-center">
        
        <div className="mb-8 relative">
           <div className="absolute inset-0 bg-primary blur-2xl opacity-20 rounded-full"></div>
           <div className="size-20 bg-gradient-to-br from-[#a60df2] to-[#7c0bb5] rounded-2xl flex items-center justify-center shadow-lg shadow-primary/30 relative z-10">
             <span className="material-symbols-outlined text-white text-5xl">psychology</span>
           </div>
           <div className="absolute -bottom-2 -right-2 bg-red-600 text-white p-1.5 rounded-lg shadow-lg border border-[#1c1022] z-20">
             <span className="material-symbols-outlined text-sm block">play_arrow</span>
           </div>
        </div>

        <div className="text-center mb-10 space-y-2">
          <h1 className="text-3xl font-bold text-white tracking-tight">TubeMind AI</h1>
          <p className="text-slate-400 text-sm max-w-xs mx-auto">
            Connect your channel to unlock the neural engine's full potential.
          </p>
        </div>

        <div className="w-full space-y-4">
          <button 
            onClick={handleGoogleLogin}
            disabled={isLoading}
            className="group w-full bg-white hover:bg-slate-100 text-[#1f1f1f] font-semibold py-4 px-6 rounded-xl flex items-center justify-center gap-3 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed shadow-xl shadow-black/20"
          >
            {isLoading ? (
               <div className="size-5 border-2 border-slate-300 border-t-slate-600 rounded-full animate-spin"></div>
            ) : (
               <img src="https://lh3.googleusercontent.com/COxitq8kL0JhITq82t6Z9q5J0M1G3hP5nZ4J5xJ9qW8d6aD1X8X8x8x8x8x8x8x8" className="w-5 h-5" alt="Google" />
            )}
            <span>{isLoading ? 'Connecting to YouTube...' : 'Continue with Google'}</span>
          </button>
          
          <div className="text-center">
            {error && (
              <p className="text-red-400 text-xs mt-2 flex items-center justify-center gap-1">
                <span className="material-symbols-outlined text-sm">error</span>
                {error}
              </p>
            )}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 w-full">
            <div className="grid grid-cols-3 gap-2 text-center">
                <div className="flex flex-col items-center gap-1">
                    <span className="material-symbols-outlined text-slate-500 text-lg">analytics</span>
                    <span className="text-[10px] text-slate-500 font-medium">Deep Analytics</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                    <span className="material-symbols-outlined text-slate-500 text-lg">auto_awesome</span>
                    <span className="text-[10px] text-slate-500 font-medium">AI Strategy</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                    <span className="material-symbols-outlined text-slate-500 text-lg">rocket_launch</span>
                    <span className="text-[10px] text-slate-500 font-medium">Auto-Scale</span>
                </div>
            </div>
        </div>

        <div className="mt-8 text-center px-4">
          <p className="text-[10px] text-slate-600 leading-relaxed">
            By connecting, TubeMind will access your YouTube analytics and channel data to provide AI insights. 
            <br />
            <a href="#" className="text-slate-500 underline hover:text-slate-400">Privacy Policy</a> &bull; <a href="#" className="text-slate-500 underline hover:text-slate-400">Terms of Service</a>
          </p>
        </div>
      </div>
    </div>
  );
};