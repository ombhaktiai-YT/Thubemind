import React, { useState } from 'react';
import { generateStrategy } from '../services/geminiService';
import { GeminiStatus } from '../types';

export const Discovery: React.FC = () => {
  const [strategy, setStrategy] = useState<string | null>(null);
  const [status, setStatus] = useState<GeminiStatus>(GeminiStatus.IDLE);

  const handleGenerateStrategy = async () => {
    setStatus(GeminiStatus.LOADING);
    const result = await generateStrategy("Generative Art Tools");
    setStrategy(result);
    setStatus(GeminiStatus.SUCCESS);
  };

  return (
    <div className="space-y-6 md:p-8">
      {/* Header */}
      <header className="sticky md:static top-0 z-20 bg-background-light/5 dark:bg-background-dark/95 backdrop-blur-md border-b md:border-b-0 border-primary/10">
        <div className="flex items-center p-4 md:p-0 justify-between gap-6">
          <div className="hidden md:block">
             <h1 className="text-2xl font-bold tracking-tight text-white">Market Discovery</h1>
             <p className="text-slate-400 text-sm">Analyze trends and spy on competitors</p>
          </div>
          
          <div className="flex-1 max-w-2xl">
            <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <span className="material-symbols-outlined text-primary text-xl">search</span>
                </div>
                <input 
                className="block w-full pl-11 pr-4 py-3 bg-[#2b1834] border border-[#3c2249] rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-[#b790cb] text-white" 
                placeholder="Search Niches, Topics or Competitors..." 
                type="text"
                />
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <button className="p-2 rounded-full hover:bg-primary/10 transition-colors bg-white/5 border border-white/5">
                <span className="material-symbols-outlined text-slate-300">filter_list</span>
            </button>
            <button className="p-2 rounded-full hover:bg-primary/10 transition-colors bg-white/5 border border-white/5">
                <span className="material-symbols-outlined text-slate-300">notifications</span>
            </button>
          </div>
        </div>
      </header>

      <div className="px-4 md:px-0 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Niche Health - Left Col */}
        <section className="lg:col-span-4 relative overflow-hidden rounded-2xl bg-[#2b1834] p-6 border border-[#3c2249] flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-lg font-bold">Niche Health</h2>
            <span className="text-xs font-semibold bg-primary/10 text-primary px-2 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
                <span className="size-2 bg-primary rounded-full animate-pulse"></span>
                Live Analysis
            </span>
          </div>
          
          {/* Gauge */}
          <div className="flex flex-col items-center py-4 flex-1 justify-center">
            <div className="relative flex items-center justify-center w-56 h-56">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle className="text-[#3c2249]" cx="50" cy="50" fill="transparent" r="45" stroke="currentColor" strokeWidth="8"></circle>
                <circle className="text-primary" cx="50" cy="50" fill="transparent" r="45" stroke="currentColor" strokeDasharray="282.7" strokeDashoffset="42.4" strokeLinecap="round" strokeWidth="8"></circle>
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-5xl font-black text-white">85<span className="text-xl text-slate-400 font-normal">/100</span></span>
                <span className="text-sm font-bold text-primary mt-1">High Potential</span>
              </div>
            </div>
            
            <div className="mt-8 flex gap-6 text-center w-full justify-between px-2">
              <div>
                <p className="text-[10px] text-[#b790cb] uppercase font-bold">Competition</p>
                <p className="text-sm font-semibold">Low</p>
              </div>
              <div className="h-8 w-px bg-[#3c2249]"></div>
              <div>
                <p className="text-[10px] text-[#b790cb] uppercase font-bold">Volume</p>
                <p className="text-sm font-semibold">Very High</p>
              </div>
              <div className="h-8 w-px bg-[#3c2249]"></div>
              <div>
                <p className="text-[10px] text-[#b790cb] uppercase font-bold">Trend</p>
                <p className="text-sm font-semibold text-green-500">+12%</p>
              </div>
            </div>
          </div>
        </section>

        <div className="lg:col-span-8 space-y-6">
            {/* AI Gap Analysis */}
            <section className="relative rounded-2xl bg-gradient-to-br from-[#2b1834] to-[#1c1022] p-8 text-white overflow-hidden border border-primary/40 glow-border">
                <div className="absolute -top-10 -right-10 w-48 h-48 bg-primary/20 rounded-full blur-3xl"></div>
                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 rounded-lg bg-primary/20">
                            <span className="material-symbols-outlined text-primary text-xl">auto_awesome</span>
                        </div>
                        <h2 className="text-xl font-bold">Gemini AI Gap Analysis</h2>
                    </div>
                    <p className="text-[#b790cb] text-base leading-relaxed mb-6 max-w-2xl">
                        Our neural engine has analyzed <span className="text-white font-bold">50 top performing videos</span> in this niche. We found a significant content vacuum that represents a viral opportunity.
                    </p>
                    
                    {(status === GeminiStatus.SUCCESS || !status || status === GeminiStatus.IDLE) && (
                    <div className="bg-primary/10 border border-primary/20 rounded-xl p-6 mb-6">
                        <div className="flex gap-3">
                            <span className="material-symbols-outlined text-primary mt-1">lightbulb</span>
                            <div>
                                <p className="text-primary font-bold text-xs mb-1 uppercase tracking-tight">Strategic Gap Identified:</p>
                                <p className="text-white font-medium italic text-lg leading-relaxed">
                                "{strategy || "Your rivals are missing 'Real-world automation workflows'. Build content here to capture untapped search volume."}"
                                </p>
                            </div>
                        </div>
                    </div>
                    )}

                    <div className="flex flex-col sm:flex-row gap-4">
                        <button 
                            onClick={handleGenerateStrategy}
                            disabled={status === GeminiStatus.LOADING}
                            className="bg-primary hover:bg-primary/90 py-3 px-6 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 disabled:opacity-50 min-w-[200px]"
                        >
                            {status === GeminiStatus.LOADING ? (
                                <>
                                    <span className="material-symbols-outlined animate-spin text-sm">sync</span>
                                    Analyzing Niche...
                                </>
                            ) : (
                                <>
                                    Generate New Strategy <span className="material-symbols-outlined text-sm">arrow_forward</span>
                                </>
                            )}
                        </button>
                        <button className="bg-white/5 hover:bg-white/10 py-3 px-6 rounded-xl font-bold text-sm transition-all border border-white/10">
                            View Data Sources
                        </button>
                    </div>
                </div>
            </section>

            {/* Competitor List */}
            <section className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary">group</span>
                        Rival Intelligence
                    </h2>
                    <a className="text-xs font-bold text-primary hover:underline" href="#">View All Competitors</a>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                        { name: "TechMaster Pro", subs: "1.2M", views: "4.2K", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBcyczh545Szw4UlKAfjv-AnnmcbTwNIpLV_1EH9l5bVZ7K4jrndDTM8OpkE7AtPwqYjWlHrO94ofK3zkX9GwWQ8dnfrgJJlXgkYZT4JWgLsMqF4y82SGPztWvPc0nxjOBXZXB1ZRGw44Ivj-6zFKx1Bz5r4FCIbfFz0jvSYCiRthAShosVhzwQ3NBy82Jur_yj7aSA3pm6qPaTi6A6zNmIQQC2gHKgzWbZoXPWBVef1fMbAMCieYrgjXt_IgYELg7HI0_L3sdQtxBr" },
                        { name: "Automation Daily", subs: "450K", views: "1.8K", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCG67iLNOieR2jQMKGYfWjZ-OliaKoqe_M-OHWgoD2XoACzk-uYpKy2QH__qrA_gHZq3jN8GVXK4bsOxZWr02Bi5qbSBol84KNaex1ysgydFuJ3vwpSNxA4IDROK-K3gNLoR610kSmnEVY7Ic2G9QRSod8fStlOzZ3ml1EW9Wpp9pwK-gtsbs3cY8YBYjf_411Hw0jd1-zdAQTIA43PgLqr-wLRaKGsP-SeuoPxIwq88oc_sYOx474kzhZUpQ5SXPWuZmopq7SOMyU-" },
                        { name: "Future Synthesis", subs: "89K", views: "12K", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuATTBiL3gT7T00FADmJSu37ZiUfIZylIqtIrNGDXIU1oG_61ofh87ohhM158b5BzQw4BPRQanMMuGSd52tkGufa3mHY9wfzqX2kDxGy3Jm0fO85sAnpNBXVnbb4vHr85-E_FTZy1sdCJwYY6DNkPKmMy_-7SaIQ18xlbWhxVybaO6Qz2otw_UFJ-OL0fJ-m9sk7zh8Q7cqqGThj5uGYtRKB_8bGYML26gnlKYmNd-jtmi-x-qVYlJhmC6W94uvLXpvBGyLWiFhrDNZZ" },
                        { name: "Deep Dive AI", subs: "210K", views: "5.5K", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDWrEGD4pInx21N2DvplCJYYh0fIg8nIOOHYSkUH4SWFhq3mntQgOEk5GqZTD8lb68Ky4IC68RrHblWyNO_wlbeJfyBCz9KhDRKlIqTrkwaf33Y5I4BB77bOJx2X5KAwKbyabhOXmogibHXbUp9OuOQc3g0YoTEB1yYzVpbqWhMgvK-jYpk-lahogq2MP5iBe-LckdtW4KKNg1mbp5B0ZVEgvtQVesHXz31cSMV9oUfeIK6NkAdTR3puWej8lkUzAOFoIrSSx9awihU" }
                    ].map((comp, i) => (
                        <div key={i} className="bg-[#2b1834] hover:bg-[#341d40] border border-[#3c2249] p-4 rounded-xl flex items-center gap-4 transition-colors cursor-pointer group">
                            <div className="size-12 rounded-full overflow-hidden bg-slate-800 shrink-0 border border-white/10 group-hover:scale-105 transition-transform">
                                <img className="w-full h-full object-cover" src={comp.img} alt={comp.name} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <h3 className="font-bold text-sm truncate text-white">{comp.name}</h3>
                                <p className="text-xs text-[#b790cb]">{comp.subs} Subscribers</p>
                            </div>
                            <div className="text-right">
                                <p className="text-sm font-black text-primary">{comp.views}</p>
                                <p className="text-[10px] text-[#b790cb] uppercase">Views/Hr</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
      </div>
    </div>
  );
};