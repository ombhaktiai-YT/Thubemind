import React, { useState } from 'react';
import { generateCreativeIdea } from '../services/geminiService';
import { AppRoute, GeminiStatus } from '../types';

interface StudioProps {
  onNavigate: (route: AppRoute) => void;
}

export const Studio: React.FC<StudioProps> = ({ onNavigate }) => {
  const [idea, setIdea] = useState("");
  const [status, setStatus] = useState<GeminiStatus>(GeminiStatus.IDLE);
  const [automationMode, setAutomationMode] = useState<'auto' | 'manual'>('auto');

  const handlePickForMe = async () => {
    setStatus(GeminiStatus.LOADING);
    const generatedIdea = await generateCreativeIdea("Future of AI");
    setIdea(generatedIdea);
    setStatus(GeminiStatus.SUCCESS);
  };

  return (
    <div className="flex flex-col h-full md:p-6 lg:p-8">
      {/* Header */}
      <header className="sticky top-0 md:static z-50 bg-background-light/80 dark:bg-background-dark/80 md:bg-transparent backdrop-blur-md md:backdrop-blur-none border-b md:border-b-0 border-primary/10 px-4 py-4 md:px-0 md:py-0 md:mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onNavigate(AppRoute.DASHBOARD)}
            className="md:hidden flex items-center justify-center p-2 rounded-full hover:bg-primary/10 transition-colors"
          >
            <span className="material-symbols-outlined text-white">arrow_back</span>
          </button>
          <h1 className="text-xl md:text-3xl font-bold tracking-tight">Content Studio</h1>
        </div>
        <div className="flex items-center gap-3">
            <span className="hidden md:inline text-sm text-slate-400">Next Step: Script Generation</span>
            <button className="p-2 rounded-full bg-primary/20 text-primary animate-pulse">
                <span className="material-symbols-outlined">auto_awesome</span>
            </button>
        </div>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 overflow-y-auto md:overflow-visible">
        
        {/* Left Column: Input & Config */}
        <div className="space-y-6 px-4 md:px-0">
            {/* Idea Input */}
            <section className="space-y-4">
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">lightbulb</span>
                Idea Input
                </h2>
                <button 
                onClick={handlePickForMe}
                disabled={status === GeminiStatus.LOADING}
                className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20 hover:bg-primary/20 transition-colors disabled:opacity-50"
                >
                {status === GeminiStatus.LOADING ? 'Generating...' : 'Pick for me'}
                </button>
            </div>
            <div className="relative group">
                <textarea 
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                className="w-full bg-primary/5 border border-primary/20 rounded-xl p-4 min-h-[200px] focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-slate-500 text-white resize-none text-base" 
                placeholder="e.g., The history of AI or a cosmic journey through time..."
                ></textarea>
                <div className="absolute bottom-3 right-3 flex gap-2">
                <span className="text-xs text-slate-500 bg-background-dark/50 px-2 py-1 rounded">{idea.length}/500</span>
                </div>
            </div>
            </section>

             {/* Automation Mode */}
            <section className="bg-primary/5 border border-primary/10 rounded-xl p-4 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                    <div>
                    <h3 className="font-semibold text-white">Automation Mode</h3>
                    <p className="text-xs text-slate-400">Let AI handle the heavy lifting</p>
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-2 p-1 bg-background-dark rounded-lg border border-primary/20">
                    <button 
                    onClick={() => setAutomationMode('auto')}
                    className={`py-2 rounded-md text-sm font-medium transition-all ${automationMode === 'auto' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-400 hover:text-white'}`}
                    >
                    Full Auto
                    </button>
                    <button 
                    onClick={() => setAutomationMode('manual')}
                    className={`py-2 rounded-md text-sm font-medium transition-all ${automationMode === 'manual' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-400 hover:text-white'}`}
                    >
                    Manual Script
                    </button>
                </div>
            </section>
        </div>

        {/* Right Column: Settings & Actions */}
        <div className="space-y-8 px-4 md:px-0">
            {/* Styles */}
            <section className="space-y-6 bg-card-dark/30 border border-white/5 p-6 rounded-2xl">
            <h2 className="text-lg font-semibold border-l-4 border-primary pl-3">Style & Settings</h2>
            
            <div className="space-y-3">
                <label className="text-sm font-medium text-slate-400">Art Style</label>
                <div className="grid grid-cols-3 gap-4">
                <button className="flex flex-col items-center gap-2 p-4 rounded-xl bg-primary/10 border-2 border-primary ring-2 ring-primary/20 hover:scale-[1.02] transition-transform">
                    <span className="material-symbols-outlined text-primary scale-125">view_in_ar</span>
                    <span className="text-sm font-medium text-white">3D Render</span>
                </button>
                <button className="flex flex-col items-center gap-2 p-4 rounded-xl bg-primary/5 border border-primary/10 hover:border-primary/40 transition-all opacity-60 hover:opacity-100 hover:scale-[1.02]">
                    <span className="material-symbols-outlined text-slate-400">movie</span>
                    <span className="text-sm font-medium text-slate-300">Cinematic</span>
                </button>
                <button className="flex flex-col items-center gap-2 p-4 rounded-xl bg-primary/5 border border-primary/10 hover:border-primary/40 transition-all opacity-60 hover:opacity-100 hover:scale-[1.02]">
                    <span className="material-symbols-outlined text-slate-400">palette</span>
                    <span className="text-sm font-medium text-slate-300">Anime</span>
                </button>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400">Language</label>
                <div className="relative">
                    <select className="w-full bg-primary/5 border border-primary/20 rounded-lg text-sm py-3 px-4 appearance-none focus:ring-primary focus:border-primary text-white outline-none">
                    <option>English</option>
                    <option>Hindi</option>
                    <option>Spanish</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none text-lg">expand_more</span>
                </div>
                </div>
                <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400">Aspect Ratio</label>
                <div className="relative">
                    <select className="w-full bg-primary/5 border border-primary/20 rounded-lg text-sm py-3 px-4 appearance-none focus:ring-primary focus:border-primary text-white outline-none">
                    <option>Portrait 9:16</option>
                    <option>Landscape 16:9</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none text-lg">aspect_ratio</span>
                </div>
                </div>
            </div>
            </section>

            <button 
            onClick={() => onNavigate(AppRoute.PIPELINE)}
            className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-5 rounded-xl flex items-center justify-center gap-2 shadow-xl shadow-primary/30 active:scale-[0.98] transition-all text-lg"
            >
            <span className="material-symbols-outlined">rocket_launch</span>
            Start Generation
            </button>
        </div>
      </div>
    </div>
  );
};