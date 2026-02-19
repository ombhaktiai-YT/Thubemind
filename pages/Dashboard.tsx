import React, { useEffect, useState } from 'react';
import { AppRoute } from '../types';
import { SparkLine } from '../components/SparkLine';
import { t } from '../services/i18n';
import { useAuth } from '../contexts/AuthContext';

interface DashboardProps {
  onNavigate: (route: AppRoute) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  // Use state to force re-render on language change
  const [, setTick] = useState(0);

  useEffect(() => {
    const handleUpdate = () => setTick(t => t + 1);
    window.addEventListener('settings-updated', handleUpdate);
    return () => window.removeEventListener('settings-updated', handleUpdate);
  }, []);

  // Mock data for sparklines
  const viewsData = [{ value: 10 }, { value: 25 }, { value: 15 }, { value: 35 }, { value: 20 }, { value: 45 }, { value: 60 }];
  const subsData = [{ value: 40 }, { value: 35 }, { value: 50 }, { value: 45 }, { value: 60 }, { value: 55 }, { value: 70 }];
  const ctrData = [{ value: 80 }, { value: 70 }, { value: 65 }, { value: 60 }, { value: 50 }, { value: 45 }, { value: 40 }];

  const stats = user?.stats || { subscribers: "0", views: "0", videos: 0 };
  const isConnected = user?.youtubeConnected;

  return (
    <div className="p-4 md:p-8 space-y-6">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="md:hidden size-10 bg-primary flex items-center justify-center rounded-lg glow-border">
            <span className="material-symbols-outlined text-white">psychology</span>
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">{t('dash.title')}</h1>
            <div className="flex items-center gap-2 mt-1">
              <span className={`flex size-2 rounded-full ${isConnected ? 'bg-primary neural-pulse' : 'bg-slate-600'}`}></span>
              <p className="text-xs uppercase tracking-widest text-primary font-bold">{isConnected ? t('dash.neural_active') : 'Neural Engine Standby'}</p>
            </div>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-3">
             <button disabled={!isConnected} className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm font-medium hover:bg-white/10 transition-colors disabled:opacity-50">Last 24 Hours</button>
             <button disabled={!isConnected} className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-bold shadow-lg shadow-primary/30 hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">Generate Report</button>
        </div>
      </header>

      {!isConnected && (
         <div className="bg-red-600/10 border border-red-600/30 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 mb-6">
            <div className="flex items-center gap-4">
                <div className="size-12 rounded-full bg-red-600/20 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-red-500 text-2xl">link_off</span>
                </div>
                <div>
                    <h3 className="text-lg font-bold text-white">Channel Not Linked</h3>
                    <p className="text-sm text-slate-400">Connect your YouTube channel in Settings to enable real-time tracking and neural insights.</p>
                </div>
            </div>
            <button 
                onClick={() => onNavigate(AppRoute.SETTINGS)}
                className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition-all"
            >
                Connect Now
            </button>
         </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        
        {/* Neural Engine Status */}
        <div className="md:col-span-2 lg:col-span-2 xl:col-span-2 bg-gradient-to-br from-[#1a0e21] to-[#0a060c] border border-primary/30 rounded-2xl p-6 relative overflow-hidden flex flex-col md:flex-row items-center gap-8">
            <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
            <span className="material-symbols-outlined text-9xl text-primary">analytics</span>
            </div>
            
            <div className="relative flex items-center justify-center shrink-0">
                <svg className="size-32 -rotate-90">
                <circle className="text-primary/10 stroke-current" cx="64" cy="64" fill="transparent" r="56" strokeWidth="8"></circle>
                <circle 
                    className="text-primary stroke-current transition-all duration-1000" 
                    cx="64" cy="64" 
                    fill="transparent" 
                    r="56" 
                    strokeDasharray={isConnected ? "351.8" : "0"} 
                    strokeDashoffset={isConnected ? "105" : "351.8"}
                    strokeLinecap="round" 
                    strokeWidth="8"
                ></circle>
                </svg>
                <div className="absolute flex flex-col items-center">
                <span className="text-3xl font-bold text-white">{isConnected ? '72%' : '0%'}</span>
                <span className="text-[10px] uppercase font-bold text-primary tracking-tighter">{t('dash.processing')}</span>
                </div>
            </div>

            <div className="space-y-4 text-center md:text-left flex-1 relative z-10">
                <div>
                    <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                        <h2 className="text-xl font-bold text-white">{t('dash.neural_status')}</h2>
                        <span className={`material-symbols-outlined text-primary text-sm ${isConnected ? 'animate-pulse' : ''}`}>settings_input_component</span>
                    </div>
                    <p className="text-slate-400 text-sm">
                        {isConnected 
                            ? "Processing 4,200 search vectors for real-time gap analysis." 
                            : "Waiting for data stream. Please connect channel."}
                    </p>
                </div>
                <div className="bg-black/40 border border-white/5 rounded-lg px-4 py-3 w-full">
                <p className="text-slate-500 text-[10px] uppercase mb-1 font-bold">Current Task</p>
                <p className="text-primary font-mono text-sm font-bold flex items-center justify-center md:justify-start gap-2">
                    <span className="material-symbols-outlined text-sm">search_spark</span> 
                    {isConnected ? 'Analyzing: "AI Future"' : 'System Idle'}
                </p>
                </div>
            </div>
        </div>

        {/* Real-time Views */}
        <div className="bg-card-dark/50 border border-primary/10 rounded-2xl p-6 flex flex-col justify-between hover:border-primary/40 transition-colors group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                 <span className="material-symbols-outlined text-primary">visibility</span>
            </div>
            {isConnected && <span className="text-[#0bda76] text-xs font-bold flex items-center gap-1 bg-[#0bda76]/10 px-2 py-1 rounded-full">+15.2%</span>}
          </div>
          <div>
            <p className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-1">{t('dash.views')}</p>
            <div className="flex items-end justify-between">
                <h3 className="text-3xl font-bold text-white tracking-tight">{stats.views}</h3>
                {isConnected && <SparkLine data={viewsData} color="#a60df2" height={40} />}
            </div>
          </div>
        </div>

        {/* Subscribers */}
        <div className="bg-card-dark/50 border border-primary/10 rounded-2xl p-6 flex flex-col justify-between hover:border-primary/40 transition-colors group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                 <span className="material-symbols-outlined text-primary">group_add</span>
            </div>
            {isConnected && <span className="text-[#0bda76] text-xs font-bold flex items-center gap-1 bg-[#0bda76]/10 px-2 py-1 rounded-full">+5.4%</span>}
          </div>
          <div>
            <p className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-1">{t('dash.subs')}</p>
            <div className="flex items-end justify-between">
                <h3 className="text-3xl font-bold text-white tracking-tight">{stats.subscribers}</h3>
                {isConnected && <SparkLine data={subsData} color="#a60df2" height={40} />}
            </div>
          </div>
        </div>
        
         {/* CTR */}
         <div className="bg-card-dark/50 border border-primary/10 rounded-2xl p-6 flex flex-col justify-between hover:border-primary/40 transition-colors group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                 <span className="material-symbols-outlined text-primary">ads_click</span>
            </div>
            {isConnected && <span className="text-red-400 text-xs font-bold flex items-center gap-1 bg-red-400/10 px-2 py-1 rounded-full">-0.8%</span>}
          </div>
          <div>
            <p className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-1">{t('dash.ctr')}</p>
            <div className="flex items-end justify-between">
                <h3 className="text-3xl font-bold text-white tracking-tight">{isConnected ? '12.4%' : '--'}</h3>
                {isConnected && <SparkLine data={ctrData} color="#f87171" height={40} />}
            </div>
          </div>
        </div>

        {/* Pivot Suggestion */}
        <div className="md:col-span-2 lg:col-span-3 xl:col-span-3 bg-primary/5 border border-primary/20 rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center gap-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-full bg-gradient-to-l from-primary/10 to-transparent"></div>
            <div className="shrink-0 size-14 rounded-2xl bg-primary/20 flex items-center justify-center border border-primary/30">
                <span className="material-symbols-outlined text-primary text-3xl">auto_awesome</span>
            </div>
            <div className="space-y-2 flex-1 relative z-10">
                <h3 className="text-base font-bold text-white uppercase tracking-widest flex items-center gap-3">
                    {t('dash.pivot')}
                    {isConnected && <span className="bg-primary text-[10px] px-2 py-0.5 rounded text-white font-black tracking-normal">HIGH CONFIDENCE</span>}
                </h3>
                <p className="text-base leading-relaxed text-slate-300 max-w-2xl">
                    {isConnected 
                        ? <>CTR on <span className="text-white font-semibold">"AI Future"</span> is currently <span className="text-red-400">below 5%</span>. Neural Engine recommends an immediate <span className="text-primary font-bold">niche pivot</span>.</>
                        : "Connect your channel to unlock AI-driven pivot suggestions and gap analysis strategies."}
                </p>
                {isConnected && (
                    <div className="flex items-center gap-6 pt-2">
                        <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-sm">bolt</span>
                        <span className="text-xs text-slate-400 uppercase font-bold">Confidence: 94.2%</span>
                        </div>
                    </div>
                )}
            </div>
            <div className="w-full md:w-auto flex flex-col gap-2 relative z-10">
                <button 
                  onClick={() => onNavigate(AppRoute.STUDIO)}
                  disabled={!isConnected}
                  className="bg-primary hover:bg-primary/90 text-white font-bold px-6 py-3 rounded-xl flex items-center justify-center gap-2 glow-border transition-all active:scale-95 whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <span className="material-symbols-outlined">rocket_launch</span>
                    {t('dash.pivot_btn')}
                </button>
            </div>
        </div>

      </div>

      {/* Actions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button 
          onClick={() => onNavigate(AppRoute.PIPELINE)}
          className="bg-card-dark hover:bg-white/5 border border-white/5 p-6 rounded-2xl flex items-center gap-4 transition-all group"
        >
          <div className="size-12 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined">smart_toy</span>
          </div>
          <div className="text-left">
              <h4 className="font-bold text-white">Bot Configuration</h4>
              <p className="text-sm text-slate-500">Manage automated content pipelines</p>
          </div>
          <span className="material-symbols-outlined ml-auto text-slate-500 group-hover:text-white">arrow_forward</span>
        </button>
        
        <button 
          onClick={() => onNavigate(AppRoute.PREVIEW)}
          className="bg-card-dark hover:bg-white/5 border border-white/5 p-6 rounded-2xl flex items-center gap-4 transition-all group"
        >
          <div className="size-12 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined">movie_edit</span>
          </div>
          <div className="text-left">
              <h4 className="font-bold text-white">Review Storyboard</h4>
              <p className="text-sm text-slate-500">2 items pending approval</p>
          </div>
          <span className="material-symbols-outlined ml-auto text-slate-500 group-hover:text-white">arrow_forward</span>
        </button>
      </div>
    </div>
  );
};