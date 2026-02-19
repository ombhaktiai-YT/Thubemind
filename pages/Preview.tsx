import React from 'react';
import { AppRoute } from '../types';

interface PreviewProps {
  onNavigate: (route: AppRoute) => void;
}

export const Preview: React.FC<PreviewProps> = ({ onNavigate }) => {
  return (
    <div className="font-display text-slate-100 pb-20 md:p-8">
      <header className="sticky top-0 md:static z-50 bg-background-light/80 dark:bg-background-dark/80 md:bg-transparent backdrop-blur-md md:backdrop-blur-none border-b md:border-b-0 border-primary/10">
        <div className="max-w-5xl mx-auto px-4 md:px-0 h-16 flex items-center justify-between md:mb-6">
          <div className="flex items-center gap-3">
             <button 
                onClick={() => onNavigate(AppRoute.PIPELINE)}
                className="p-2 hover:bg-primary/10 rounded-full transition-colors md:hidden"
             >
                <span className="material-icons-round align-middle text-primary">arrow_back</span>
             </button>
             <h1 className="text-lg md:text-3xl font-bold tracking-tight">Final Preview & Export</h1>
          </div>
          <button className="p-2 hover:bg-primary/10 rounded-full transition-colors bg-white/5">
            <span className="material-icons-round align-middle">more_vert</span>
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 md:px-0 space-y-8">
        {/* Status Indicator */}
        <div className="flex items-center justify-center">
          <div className="flex items-center gap-2 px-6 py-2 bg-primary/10 border border-primary/20 rounded-full">
            <span className="material-icons-round text-primary text-lg">check_circle</span>
            <span className="text-sm font-medium text-primary">All clips compiled with SFX and Music</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Video Player */}
            <div className="lg:col-span-2 relative group aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/5">
                <img 
                    alt="Cinematic abstract AI visualization" 
                    className="w-full h-full object-cover opacity-80" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWrEGD4pInx21N2DvplCJYYh0fIg8nIOOHYSkUH4SWFhq3mntQgOEk5GqZTD8lb68Ky4IC68RrHblWyNO_wlbeJfyBCz9KhDRKlIqTrkwaf33Y5I4BB77bOJx2X5KAwKbyabhOXmogibHXbUp9OuOQc3g0YoTEB1yYzVpbqWhMgvK-jYpk-lahogq2MP5iBe-LckdtW4KKNg1mbp5B0ZVEgvtQVesHXz31cSMV9oUfeIK6NkAdTR3puWej8lkUzAOFoIrSSx9awihU" 
                />
                <div className="absolute inset-0 flex items-center justify-center cursor-pointer group-hover:scale-105 transition-transform duration-300">
                    <button className="w-20 h-20 bg-primary text-white rounded-full shadow-xl flex items-center justify-center hover:bg-primary/90 transition-colors">
                    <span className="material-icons-round text-5xl ml-1">play_arrow</span>
                    </button>
                </div>
                
                <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-black/90 to-transparent">
                    <div className="flex flex-col gap-3">
                    <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden cursor-pointer hover:h-2 transition-all">
                        <div className="h-full bg-primary w-2/3 relative">
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 size-4 bg-white rounded-full shadow scale-0 group-hover:scale-100 transition-transform"></div>
                        </div>
                    </div>
                    <div className="flex items-center justify-between text-xs text-white/80 font-mono">
                        <span>01:42</span>
                        <span>02:30</span>
                    </div>
                    </div>
                </div>
            </div>

            {/* Video Details & Export */}
            <div className="space-y-6">
                 {/* Metadata */}
                 <div className="space-y-3">
                     <div className="p-4 bg-card-dark/50 border border-white/5 rounded-xl flex items-center gap-4">
                        <div className="p-2 bg-primary/10 rounded-lg"><span className="material-icons-round text-primary">title</span></div>
                        <div className="overflow-hidden">
                            <span className="text-xs uppercase tracking-wider font-semibold opacity-50 block">Title</span>
                            <p className="text-sm font-medium truncate">The Future of AI Architecture</p>
                        </div>
                     </div>
                     <div className="p-4 bg-card-dark/50 border border-white/5 rounded-xl flex items-center gap-4">
                        <div className="p-2 bg-primary/10 rounded-lg"><span className="material-icons-round text-primary">record_voice_over</span></div>
                        <div className="overflow-hidden">
                            <span className="text-xs uppercase tracking-wider font-semibold opacity-50 block">Voice</span>
                            <p className="text-sm font-medium truncate">Marcus - Deep Narrative</p>
                        </div>
                     </div>
                      <div className="p-4 bg-card-dark/50 border border-white/5 rounded-xl flex items-center gap-4">
                        <div className="p-2 bg-primary/10 rounded-lg"><span className="material-icons-round text-primary">music_note</span></div>
                        <div className="overflow-hidden">
                            <span className="text-xs uppercase tracking-wider font-semibold opacity-50 block">Audio</span>
                            <p className="text-sm font-medium truncate">Cyber-Ambient (Lo-fi)</p>
                        </div>
                     </div>
                 </div>

                 {/* Actions */}
                <div className="pt-4 space-y-3">
                    <div className="flex items-center justify-between mb-2">
                        <h2 className="text-base font-bold">Export Options</h2>
                        <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-1 rounded">4K READY</span>
                    </div>
                    <button className="w-full group relative overflow-hidden flex items-center justify-center gap-3 bg-primary hover:bg-primary/90 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg shadow-primary/20">
                        <span className="material-icons-round">publish</span>
                        <span>Upload to YouTube</span>
                    </button>
                    <div className="grid grid-cols-2 gap-3">
                         <button className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white font-semibold py-3 px-4 rounded-xl border border-white/10 transition-all text-sm">
                            <span className="material-icons-round text-lg">add_to_drive</span>
                            <span>Drive</span>
                        </button>
                         <button className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white font-semibold py-3 px-4 rounded-xl border border-white/10 transition-all text-sm">
                            <span className="material-icons-round text-lg">file_download</span>
                            <span>MP4</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>


        {/* Secondary Actions */}
        <footer className="flex flex-col sm:flex-row items-center justify-center gap-6 py-8 border-t border-white/5 mt-8">
            <button 
                onClick={() => onNavigate(AppRoute.STUDIO)}
                className="flex items-center gap-2 text-sm font-medium opacity-60 hover:opacity-100 hover:text-primary transition-all"
            >
                <span className="material-icons-round text-base">edit</span>
                Edit Project Again
            </button>
            <div className="hidden sm:block w-px h-4 bg-primary/20"></div>
            <button 
                onClick={() => onNavigate(AppRoute.DASHBOARD)}
                className="flex items-center gap-2 text-sm font-medium opacity-60 hover:opacity-100 hover:text-primary transition-all"
            >
                <span className="material-icons-round text-base">dashboard</span>
                Return to Dashboard
            </button>
        </footer>
      </main>

      {/* Global Background FX */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full pointer-events-none z-[-1]"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-primary/10 blur-[100px] rounded-full pointer-events-none z-[-1]"></div>
    </div>
  );
};