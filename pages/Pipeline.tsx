import React from 'react';
import { AppRoute } from '../types';

interface PipelineProps {
  onNavigate: (route: AppRoute) => void;
}

export const Pipeline: React.FC<PipelineProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col h-full md:p-6 lg:p-8">
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 md:bg-transparent backdrop-blur-md md:backdrop-blur-none border-b md:border-b-0 border-primary/10 p-4 md:p-0 flex items-center justify-between md:mb-8">
        <div className="flex items-center gap-3">
            <button 
            onClick={() => onNavigate(AppRoute.STUDIO)}
            className="md:hidden flex items-center justify-center size-10 rounded-full hover:bg-primary/10 transition-colors"
            >
            <span className="material-symbols-outlined text-primary">arrow_back</span>
            </button>
            <h1 className="text-lg md:text-3xl font-bold tracking-tight">Content Pipeline</h1>
        </div>
        <div className="flex items-center gap-4">
             <div className="hidden md:flex flex-col text-right">
                <span className="text-xs text-slate-400">Status</span>
                <span className="text-sm font-bold text-primary">Processing 2 Items</span>
             </div>
             <button className="flex items-center justify-center size-10 rounded-full hover:bg-primary/10 transition-colors bg-white/5">
                <span className="material-symbols-outlined text-white">more_vert</span>
            </button>
        </div>
      </header>

      <div className="flex-1 pb-32 md:pb-0 overflow-y-auto no-scrollbar md:overflow-visible">
        {/* Feed Header */}
        <div className="flex items-center justify-between px-1 mb-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary/80">Storyboard Feed</h2>
          <span className="text-xs text-slate-500 bg-white/5 px-2 py-1 rounded">Project ID: #8821X</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 px-4 md:px-0">
            {/* Feed Item 1 */}
            <div className="group relative flex flex-col bg-white dark:bg-card-dark border border-white/5 rounded-2xl overflow-hidden shadow-sm hover:shadow-primary/5 transition-all">
                <div className="relative aspect-video w-full overflow-hidden bg-slate-800">
                    <img 
                    alt="Futuristic City" 
                    className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2v67TliEXs2yRzmyw-HxQfwlBCju_Iog5sSSRajBsu33Nn3rnYuaGo0JMrERnkapCPcShwbEeGKDFv4VSEQlznSN4eQZ4LO5OzzmFjo1ywxKwJLkSepyaAw15U94ZxHDI3PgS9HAqVr2djO8Dq4tdFp5wyxwLnWQRdF-hH5kBqVx3WA9QoJikTiETR2SagMtKjLV21wC7zPH7bZzT9URrnkjb_XOITqTfOSeVSp_6ATpcRzWcczgqSALZ09dQve4ukHn2f4IpPfwZ" 
                    />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                    <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white shadow-lg scale-90 group-hover:scale-100 transition-transform">
                        <span className="material-symbols-outlined text-3xl">play_arrow</span>
                    </div>
                    </div>
                    <div className="absolute top-3 left-3 bg-black/60 backdrop-blur px-2 py-1 rounded text-[10px] font-bold text-white uppercase tracking-widest border border-white/10">
                    00:01 • Scene 1
                    </div>
                </div>
                <div className="p-6 space-y-4">
                    <div className="flex gap-4">
                    <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-primary">videocam</span>
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center justify-between w-full mb-1">
                            <p className="text-xs font-bold text-primary uppercase">Visual Prompt</p>
                            <button className="text-slate-400 hover:text-white transition-colors"><span className="material-symbols-outlined text-sm">edit</span></button>
                        </div>
                        <p className="text-sm font-medium leading-relaxed text-slate-300">Cinematic wide shot of futuristic city with purple neon highlights and flying vehicles.</p>
                    </div>
                    </div>
                    <div className="flex gap-4 pt-4 border-t border-white/5">
                    <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-primary">mic</span>
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center justify-between w-full mb-1">
                            <p className="text-xs font-bold text-primary uppercase">Audio Script</p>
                            <button className="text-slate-400 hover:text-white transition-colors"><span className="material-symbols-outlined text-sm">edit</span></button>
                        </div>
                        <p className="text-sm italic text-slate-500">"The world of AI is changing faster than ever."</p>
                    </div>
                    </div>
                </div>
            </div>

            {/* Feed Item 2 */}
            <div className="group relative flex flex-col bg-white dark:bg-card-dark border border-white/5 rounded-2xl overflow-hidden shadow-sm hover:shadow-primary/5 transition-all">
                <div className="relative aspect-video w-full overflow-hidden bg-slate-800">
                    <img 
                    alt="Neural Network" 
                    className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBu71qW_ckoJc57tBwOXzVzN8IHlccyM-VrjuVT2ilIORABOaeqbPr0LA4PMkEgFqByZw0bSn3siU0fT379OMhHSiPscon3LI6ZDZCQPGU63qygAJhztRKhrJgKyk_F2i-JcJN7_9g6bzo0Iw06hohFiQVY4MpWvhoBfZMV6XqKKvtlaLNs5TfHYrSp9OdW19yvINsIygLv8IpsVuFixMU2JAT38lzhLfDvsAoTPsPmxUljXIY3_Bvq4DB2mThGyRX8bBq8789pp9MD" 
                    />
                    <div className="absolute top-3 left-3 bg-black/60 backdrop-blur px-2 py-1 rounded text-[10px] font-bold text-white uppercase tracking-widest border border-white/10">
                    00:10 • Scene 2
                    </div>
                </div>
                <div className="p-6 space-y-4">
                    <div className="flex gap-4">
                     <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-primary">videocam</span>
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center justify-between w-full mb-1">
                            <p className="text-xs font-bold text-primary uppercase">Visual Prompt</p>
                            <button className="text-slate-400 hover:text-white transition-colors"><span className="material-symbols-outlined text-sm">edit</span></button>
                        </div>
                        <p className="text-sm font-medium leading-relaxed text-slate-300">Close-up of a neural network glowing with pulses of purple light, highly detailed 3D render.</p>
                    </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Tech Stack */}
        <section className="space-y-4 px-4 md:px-0">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-primary/80">Tech Stack Pipeline</h3>
            <div className="flex flex-wrap gap-3">
                {['Gemini API', 'Imagen', 'Veo', 'FFmpeg'].map((tech) => (
                    <div key={tech} className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                        <span className="material-symbols-outlined text-xl text-primary">
                            {tech === 'Gemini API' ? 'psychology' : tech === 'Imagen' ? 'image' : tech === 'Veo' ? 'movie' : 'terminal'}
                        </span>
                        <span className="text-sm font-medium">{tech}</span>
                    </div>
                ))}
            </div>
        </section>
      </div>

      <div className="fixed md:static bottom-0 left-0 right-0 z-50 bg-background-light/90 dark:bg-background-dark/90 md:bg-transparent backdrop-blur-lg md:backdrop-blur-none border-t border-primary/20 md:border-t-0 p-4 md:p-0 md:mt-8">
        <div className="max-w-md md:max-w-none mx-auto md:mx-0 flex flex-col md:flex-row items-center gap-4 bg-primary/5 md:bg-card-dark md:border md:border-white/5 md:p-4 rounded-xl">
          <div className="flex items-center justify-between text-xs md:text-sm px-2 w-full md:w-auto md:gap-8">
            <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">timer</span>
                <span className="text-slate-500">Estimated Render: <span className="text-white font-mono">4m 12s</span></span>
            </div>
            <span className="text-[#0bda76] font-semibold flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">check_circle</span>
                Ready
            </span>
          </div>
          <div className="w-full md:ml-auto md:w-auto">
            <button 
                onClick={() => onNavigate(AppRoute.PREVIEW)}
                className="w-full md:w-auto px-8 bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
            >
                <span className="material-symbols-outlined">rocket_launch</span>
                Approve & Compile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};