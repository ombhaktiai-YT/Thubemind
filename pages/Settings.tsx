import React, { useState, useEffect } from 'react';
import { AppRoute, UserSettings } from '../types';
import { getSettings, saveSettings, clearAllData, logout } from '../services/storage';
import { t } from '../services/i18n';
import { useAuth } from '../contexts/AuthContext';
import { authenticateWithYouTube } from '../services/youtubeAuth';

interface SettingsProps {
  onNavigate: (route: AppRoute) => void;
}

export const Settings: React.FC<SettingsProps> = ({ onNavigate }) => {
  const { user, login } = useAuth();
  const [formData, setFormData] = useState<UserSettings>(getSettings());
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('Settings Saved');
  const [installPrompt, setInstallPrompt] = useState<any>(null);
  const [isLinking, setIsLinking] = useState(false);

  // Listen for external updates & Install Prompt
  useEffect(() => {
    setFormData(getSettings());

    const handleBeforeInstallPrompt = (e: Event) => {
      // Prevent the mini-infobar from appearing on mobile
      e.preventDefault();
      // Stash the event so it can be triggered later.
      setInstallPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleChange = (field: keyof UserSettings, value: any) => {
    const newSettings = { ...formData, [field]: value };
    setFormData(newSettings);
    saveSettings(newSettings);
    
    setToastMessage('Settings Saved');
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const handleLogout = () => {
    logout();
    window.location.reload();
  };

  const handleInstallClick = async () => {
    if (!installPrompt) return;
    // Show the install prompt
    installPrompt.prompt();
    // Wait for the user to respond to the prompt
    const { outcome } = await installPrompt.userChoice;
    if (outcome === 'accepted') {
      setInstallPrompt(null);
    }
  };

  const handleLinkChannel = async () => {
    setIsLinking(true);
    try {
        const { profile, token } = await authenticateWithYouTube();
        login(token, profile);
        setToastMessage('Channel Connected Successfully');
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
    } catch (error) {
        console.error("Linking failed", error);
        setToastMessage('Connection Failed');
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
    } finally {
        setIsLinking(false);
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-3xl mx-auto pb-24 md:pb-8">
      <header className="flex items-center gap-4 mb-6">
        <button 
           onClick={() => onNavigate(AppRoute.DASHBOARD)}
           className="p-2 rounded-full hover:bg-white/10 transition-colors md:hidden"
        >
          <span className="material-symbols-outlined text-white">arrow_back</span>
        </button>
        <h1 className="text-2xl font-bold text-white">{t('settings.title')}</h1>
      </header>
      
      {/* YouTube Connection */}
      <section className="bg-card-dark border border-primary/20 rounded-2xl p-6 relative overflow-hidden">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-red-600/10 rounded-xl shrink-0">
            <span className="material-symbols-outlined text-red-500 text-xl">play_circle</span>
          </div>
          <div className="flex-1 space-y-4">
            <div>
              <h2 className="text-lg font-bold text-white">YouTube Channel</h2>
              <p className="text-sm text-slate-400">Manage your connected channel and permissions.</p>
            </div>
            
            {user?.youtubeConnected ? (
                <div className="bg-white/5 rounded-xl p-4 flex items-center justify-between border border-white/10">
                    <div className="flex items-center gap-3">
                         {user.avatar && (
                             <img src={user.avatar} className="size-10 rounded-full" alt="Channel" />
                         )}
                         <div>
                             <p className="font-bold text-white text-sm">{user.name}</p>
                             <p className="text-xs text-slate-500 flex items-center gap-1">
                                 <span className="size-1.5 rounded-full bg-green-500"></span>
                                 Connected
                                 {user.stats && (
                                     <span className="ml-2">• {user.stats.subscribers} Subs</span>
                                 )}
                             </p>
                         </div>
                    </div>
                    <button disabled className="text-xs font-bold text-green-500 bg-green-500/10 px-3 py-1.5 rounded-lg border border-green-500/20 uppercase tracking-wide">
                        Linked
                    </button>
                </div>
            ) : (
                <div className="bg-white/5 rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-4 border border-dashed border-white/20">
                     <div className="flex items-center gap-3">
                         <div className="size-10 rounded-full bg-slate-800 flex items-center justify-center">
                             <span className="material-symbols-outlined text-slate-500">no_accounts</span>
                         </div>
                         <div>
                             <p className="font-bold text-slate-300 text-sm">No Channel Linked</p>
                             <p className="text-xs text-slate-500">Connect to enable deep analytics.</p>
                         </div>
                    </div>
                    <button 
                        onClick={handleLinkChannel}
                        disabled={isLinking}
                        className="w-full md:w-auto text-xs font-bold text-white bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition-colors shadow-lg shadow-red-900/20 flex items-center justify-center gap-2"
                    >
                        {isLinking ? 'Connecting...' : 'Connect Channel'}
                        {!isLinking && <span className="material-symbols-outlined text-sm">link</span>}
                    </button>
                </div>
            )}
          </div>
        </div>
      </section>

      {/* API Key Section */}
      <section className="bg-card-dark border border-white/5 rounded-2xl p-6 relative overflow-hidden">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-primary/10 rounded-xl shrink-0">
            <span className="material-symbols-outlined text-primary text-xl">key</span>
          </div>
          <div className="flex-1 space-y-4">
            <div>
              <h2 className="text-lg font-bold text-white">{t('settings.api_key')}</h2>
              <p className="text-sm text-slate-400">{t('settings.api_desc')}</p>
            </div>
            <div className="relative">
              <input 
                type="password"
                value={formData.apiKey}
                onChange={(e) => handleChange('apiKey', e.target.value)}
                placeholder="sk-..."
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent transition-all font-mono text-sm"
              />
              <div className="absolute right-3 top-3 text-xs text-green-500 font-bold flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">lock</span>
                Encrypted
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500 bg-white/5 p-3 rounded-lg">
                <span className="material-symbols-outlined text-sm">info</span>
                TubeMind connects directly to Google. We never see your keys.
            </div>
          </div>
        </div>
      </section>

      {/* Preferences */}
      <section className="bg-card-dark border border-white/5 rounded-2xl p-6">
        <h2 className="text-lg font-bold text-white mb-4">Preferences</h2>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
               <span className="material-symbols-outlined text-slate-400">translate</span>
               <div>
                 <p className="font-medium text-white">{t('settings.lang')}</p>
                 <p className="text-xs text-slate-500">Interface language</p>
               </div>
            </div>
            <select 
              value={formData.language}
              onChange={(e) => handleChange('language', e.target.value)}
              className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:ring-primary outline-none"
            >
              <option value="en">English (US)</option>
              <option value="es">Español</option>
              <option value="hi">हिन्दी (Hindi)</option>
            </select>
          </div>

          <div className="h-px bg-white/5 w-full"></div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
               <span className="material-symbols-outlined text-slate-400">dark_mode</span>
               <div>
                 <p className="font-medium text-white">Theme</p>
                 <p className="text-xs text-slate-500">App appearance</p>
               </div>
            </div>
            <div className="flex bg-white/5 rounded-lg p-1">
               <button className="px-3 py-1 rounded-md bg-white/10 text-white text-xs font-bold shadow-sm">Dark</button>
               <button className="px-3 py-1 rounded-md text-slate-500 text-xs font-medium hover:text-white">Light</button>
            </div>
          </div>
        </div>
      </section>
      
      {/* App Info / Install */}
      <section className="bg-gradient-to-r from-blue-900/10 to-transparent border border-blue-500/10 rounded-2xl p-6">
         <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
           <div>
             <div className="flex items-center gap-3 mb-2">
                <span className="material-symbols-outlined text-blue-400">devices</span>
                <h2 className="text-lg font-bold text-white">App Info</h2>
             </div>
             <p className="text-sm text-slate-400 mb-4 max-w-md">
                 TubeMind is optimized for <strong>Android</strong> and <strong>Windows</strong>. 
                 Install for a fullscreen, native experience.
             </p>
             <div className="flex gap-2">
                 <span className="px-2 py-1 bg-white/10 rounded text-[10px] font-mono text-slate-300">v1.2.0-pwa</span>
                 <span className="px-2 py-1 bg-white/10 rounded text-[10px] font-mono text-slate-300">Build 8821</span>
             </div>
           </div>

           {installPrompt && (
             <button 
               onClick={handleInstallClick}
               className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-6 rounded-xl flex items-center gap-2 shadow-lg shadow-blue-500/20 transition-all animate-pulse-fast whitespace-nowrap"
             >
               <span className="material-symbols-outlined">download</span>
               Install App
             </button>
           )}
           
           {!installPrompt && (
              <div className="hidden md:flex items-center gap-2 text-slate-500 text-sm bg-black/20 px-4 py-2 rounded-lg border border-white/5">
                <span className="material-symbols-outlined text-base">check_circle</span>
                App Installed / Not Available
              </div>
           )}
         </div>
      </section>

      {/* Danger Zone */}
      <section className="border border-red-900/30 bg-red-900/5 rounded-2xl p-6">
        <h2 className="text-lg font-bold text-red-400 mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined">warning</span>
            {t('settings.danger')}
        </h2>
        <div className="space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <p className="text-sm text-slate-400 max-w-md">
                    Sign out of your account. Your local settings will be preserved unless you clear data.
                </p>
                <button 
                  onClick={handleLogout}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-xl font-medium transition-colors text-sm whitespace-nowrap"
                >
                    Sign Out
                </button>
            </div>
            <div className="h-px bg-red-900/20 w-full"></div>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <p className="text-sm text-slate-400 max-w-md">
                    Permanently delete all local data, API keys, and cached history. This cannot be undone.
                </p>
                <button 
                  onClick={() => { if(confirm('Are you sure?')) clearAllData(); }}
                  className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-xl font-medium transition-colors text-sm whitespace-nowrap"
                >
                    {t('settings.clear_data')}
                </button>
            </div>
        </div>
      </section>

      {/* Toast Notification */}
      <div className={`fixed bottom-6 right-6 bg-white text-black px-4 py-3 rounded-xl shadow-2xl font-bold flex items-center gap-2 transform transition-all duration-300 ${showToast ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} z-50`}>
        <span className="material-symbols-outlined text-green-600">check_circle</span>
        {toastMessage}
      </div>
    </div>
  );
};