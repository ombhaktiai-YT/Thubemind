import React from 'react';
import { AppRoute } from '../types';
import { getUserProfile } from '../services/storage';
import { t } from '../services/i18n';

interface LayoutProps {
  children: React.ReactNode;
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentRoute, onNavigate }) => {
  const user = getUserProfile();

  // Helper to safely get translation or fallback
  const safeT = (key: string) => t(key) || key;

  const navItems = [
    { id: AppRoute.DASHBOARD, icon: 'dashboard', label: safeT('nav.dashboard') },
    { id: AppRoute.DISCOVERY, icon: 'bar_chart', label: safeT('nav.discovery') },
    { id: AppRoute.STUDIO, icon: 'add_circle', label: safeT('nav.studio') },
    { id: AppRoute.PIPELINE, icon: 'smart_toy', label: safeT('nav.pipeline') },
    { id: AppRoute.PREVIEW, icon: 'movie', label: safeT('nav.preview') },
  ];

  return (
    <div className="flex h-screen w-full bg-background-dark text-slate-100 overflow-hidden">
      
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 flex-col border-r border-primary/20 bg-[#0f0813] z-20">
        <div className="p-6 flex items-center gap-3">
          <div className="size-8 bg-primary flex items-center justify-center rounded-lg glow-border">
            <span className="material-symbols-outlined text-white text-lg">psychology</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white">TubeMind</h1>
        </div>

        <nav className="flex-1 px-4 space-y-2 pt-4">
          {navItems.map((item) => {
            const isActive = currentRoute === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                  isActive 
                    ? 'bg-primary/10 text-primary border border-primary/20' 
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <span className={`material-symbols-outlined ${isActive ? 'fill-1' : ''}`}>{item.icon}</span>
                <span className="text-sm font-semibold">{item.label}</span>
                {isActive && (
                  <div className="ml-auto size-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(166,13,242,0.8)]" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 space-y-2">
            <button 
                onClick={() => onNavigate(AppRoute.SETTINGS)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-slate-400 hover:bg-white/5 hover:text-white ${currentRoute === AppRoute.SETTINGS ? 'text-primary' : ''}`}
            >
                <span className="material-symbols-outlined">settings</span>
                <span className="text-sm font-semibold">{safeT('nav.settings')}</span>
            </button>

            <div className="border-t border-white/5 pt-4">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                    <div className="size-8 rounded-full bg-cover bg-center" style={{ backgroundImage: `url('${user.avatar}')` }}></div>
                    <div className="flex-1 overflow-hidden">
                    <p className="text-sm font-bold text-white truncate">{user.name}</p>
                    <p className="text-xs text-primary truncate uppercase">{user.plan}</p>
                    </div>
                </div>
            </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col relative overflow-hidden bg-background-dark">
        <main className="flex-1 overflow-y-auto no-scrollbar p-0 md:p-0 relative z-0 pb-[80px] md:pb-0 safe-area-bottom">
            <div className="max-w-7xl mx-auto min-h-full">
              {children}
            </div>
        </main>

        {/* Mobile Bottom Navigation */}
        <nav className="md:hidden absolute bottom-0 w-full z-50 glass-panel border-t border-primary/20 px-6 py-2 pb-5 flex items-center justify-between safe-area-bottom">
          {navItems.map((item) => {
            const isActive = currentRoute === item.id;
            const isHighlight = item.id === AppRoute.STUDIO;
            
            if (isHighlight) {
                return (
                  <div key={item.id} className="relative -top-6">
                    <button 
                      onClick={() => onNavigate(item.id)}
                      className="size-14 bg-primary text-white rounded-full flex items-center justify-center shadow-lg shadow-primary/40 ring-4 ring-background-dark active:scale-95 transition-transform"
                    >
                      <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                    </button>
                  </div>
                )
            }

            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-primary' : 'text-slate-500 hover:text-primary/70'}`}
              >
                <span className={`material-symbols-outlined ${isActive ? 'fill-1' : ''}`}>{item.icon}</span>
                <span className="text-[10px] font-bold uppercase tracking-tighter">{item.label}</span>
              </button>
            );
          })}
          {/* Mobile Settings Button */}
          <button
            onClick={() => onNavigate(AppRoute.SETTINGS)}
            className={`flex flex-col items-center gap-1 transition-colors ${currentRoute === AppRoute.SETTINGS ? 'text-primary' : 'text-slate-500 hover:text-primary/70'}`}
          >
            <span className={`material-symbols-outlined ${currentRoute === AppRoute.SETTINGS ? 'fill-1' : ''}`}>settings</span>
            <span className="text-[10px] font-bold uppercase tracking-tighter">Set</span>
          </button>
        </nav>
      </div>
    </div>
  );
};