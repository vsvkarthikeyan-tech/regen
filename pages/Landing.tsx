
import React, { useEffect, useState } from 'react';
import { ArrowRight, TreePine, BarChart3, ShieldCheck, FileText, Landmark, Globe } from 'lucide-react';

interface LandingProps {
  onNavigate: (page: string) => void;
}

export const Landing: React.FC<LandingProps> = ({ onNavigate }) => {
  const [stats, setStats] = useState({ mortality: 0, target: 0, reduction: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        mortality: prev.mortality < 45 ? prev.mortality + 1 : 45,
        target: prev.target < 20 ? prev.target + 1 : 20,
        reduction: prev.reduction < 30 ? prev.reduction + 1 : 30
      }));
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Institutional Banner */}
      <div className="bg-slate-50 dark:bg-charcoal-dark border-b border-slate-200 dark:border-slate-800 py-2">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            <Landmark className="w-3 h-3" />
            Ministry of Environment, Forest and Climate Change
          </div>
          <div className="flex items-center gap-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            <span className="flex items-center gap-1"><Globe className="w-3 h-3" /> National Portal</span>
            <span className="flex items-center gap-1">V 2.4.0-Stable</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden bg-white dark:bg-charcoal-dark">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="animate-in fade-in slide-in-from-left-8 duration-1000">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800 text-[#1B5E20] dark:text-[#66BB6A] text-[10px] font-black uppercase tracking-widest mb-6">
              <ShieldCheck className="w-3 h-3" /> Official Approval Protocol
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white mb-6 leading-[1.1] serif">
              Target Mortality <span className="text-[#1B5E20] dark:text-[#66BB6A] italic">Below 20%</span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-xl leading-relaxed">
              Transitioning national forestry from volume-based planting to survival-driven restoration through predictive ecological intelligence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => onNavigate('eval')}
                className="px-8 py-4 bg-[#1B5E20] hover:bg-green-900 text-white font-bold rounded-lg shadow-gov-lg flex items-center justify-center gap-3 transition-all transform hover:-translate-y-1"
              >
                Launch Evaluation Engine <ArrowRight className="w-5 h-5" />
              </button>
              <button 
                onClick={() => onNavigate('dash')}
                className="px-8 py-4 bg-white dark:bg-charcoal border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-charcoal-light font-bold rounded-lg flex items-center justify-center gap-3 transition-all"
              >
                <BarChart3 className="w-5 h-5" /> Impact Dashboard
              </button>
            </div>
          </div>

          <div className="relative hidden lg:block animate-in fade-in slide-in-from-right-8 duration-1000">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#1B5E20]/20 to-transparent rounded-3xl blur-3xl opacity-50"></div>
            <div className="relative bg-white dark:bg-charcoal rounded-2xl shadow-gov-lg border border-slate-200 dark:border-slate-700 p-8 overflow-hidden">
               {/* Mock UI Element */}
               <div className="flex items-center justify-between mb-8 border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                       <TreePine className="w-5 h-5 text-[#1B5E20] dark:text-[#66BB6A]" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-800 dark:text-white">Sample Evaluation</div>
                      <div className="text-[10px] text-slate-500">ID: EVAL-2024-001</div>
                    </div>
                  </div>
                  <div className="px-3 py-1 bg-green-100 dark:bg-green-900/40 text-[#1B5E20] dark:text-[#66BB6A] text-[10px] font-bold rounded-full border border-green-200 dark:border-green-800 uppercase tracking-tighter">Approved</div>
               </div>
               
               <div className="space-y-6">
                 <div className="flex items-end justify-between">
                    <div>
                      <div className="text-[9px] uppercase font-bold text-slate-400 mb-1">Survival Prediction</div>
                      <div className="text-4xl font-black text-[#1B5E20] dark:text-[#66BB6A]">88.4%</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[9px] uppercase font-bold text-slate-400 mb-1">Confidence</div>
                      <div className="text-sm font-bold text-slate-800 dark:text-white">92.1% Alpha</div>
                    </div>
                 </div>
                 
                 <div className="w-full bg-slate-100 dark:bg-charcoal-dark h-3 rounded-full overflow-hidden">
                    <div className="bg-[#1B5E20] h-full w-[88.4%] animate-pulse"></div>
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-slate-50 dark:bg-charcoal-dark/50 rounded-lg border border-slate-100 dark:border-slate-800">
                       <div className="text-[9px] font-bold text-slate-400 uppercase mb-1">Species</div>
                       <div className="text-xs font-bold dark:text-slate-200">Teak (High Resilience)</div>
                    </div>
                    <div className="p-3 bg-slate-50 dark:bg-charcoal-dark/50 rounded-lg border border-slate-100 dark:border-slate-800">
                       <div className="text-[9px] font-bold text-slate-400 uppercase mb-1">Zone</div>
                       <div className="text-xs font-bold dark:text-slate-200">North Forestry Block</div>
                    </div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-slate-50 dark:bg-charcoal-dark py-16 border-y border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-charcoal p-8 rounded-xl shadow-gov border border-slate-200 dark:border-slate-700 flex flex-col items-center text-center">
              <div className="text-5xl font-black text-red-600 dark:text-red-500 mb-3">{stats.mortality}%</div>
              <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Baseline Mortality</div>
              <p className="text-[10px] text-slate-400 mt-2 italic">Global non-predictive average</p>
            </div>
            <div className="bg-white dark:bg-charcoal p-8 rounded-xl shadow-gov border border-[#1B5E20]/20 dark:border-green-800 flex flex-col items-center text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 p-2 opacity-5"><Landmark className="w-16 h-16" /></div>
              <div className="text-5xl font-black text-[#1B5E20] dark:text-[#66BB6A] mb-3">{stats.target}%</div>
              <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Mandatory Target</div>
              <p className="text-[10px] text-[#1B5E20] dark:text-[#66BB6A] mt-2 font-bold uppercase tracking-tighter">Circular No. 2024/EF/11</p>
            </div>
            <div className="bg-white dark:bg-charcoal p-8 rounded-xl shadow-gov border border-slate-200 dark:border-slate-700 flex flex-col items-center text-center">
              <div className="text-5xl font-black text-[#66BB6A] mb-3">{stats.reduction}%</div>
              <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Budget Efficiency</div>
              <p className="text-[10px] text-slate-400 mt-2 italic">Projected fiscal savings</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pillar Section */}
      <section className="py-24 bg-white dark:bg-charcoal-dark">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 border-b border-slate-100 dark:border-slate-800 pb-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-4 serif">Policy & Accountability Pillars</h2>
              <p className="text-slate-500 dark:text-slate-400">RegenScore enforces a scientific standard for every hectare of public land restored.</p>
            </div>
            <div className="mt-6 md:mt-0 flex gap-2">
               <span className="w-3 h-3 bg-green-100 dark:bg-green-900 rounded-full"></span>
               <span className="w-3 h-3 bg-green-200 dark:bg-green-800 rounded-full"></span>
               <span className="w-3 h-3 bg-green-500 dark:bg-green-600 rounded-full"></span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { icon: <Landmark className="text-[#1B5E20] dark:text-[#66BB6A]" />, title: 'Statutory Compliance', desc: 'Every evaluation is legally bound to regional forestry bylaws and survival thresholds.' },
              { icon: <FileText className="text-[#1B5E20] dark:text-[#66BB6A]" />, title: 'Digital Audit Trail', desc: 'Complete transparency from plot selection to 3-year survival verification with officer attribution.' },
              { icon: <ShieldCheck className="text-[#1B5E20] dark:text-[#66BB6A]" />, title: 'Risk Mitigation', desc: 'Predictive modeling prevents multi-million dollar investments in ecologically non-viable zones.' },
            ].map((item, i) => (
              <div key={i} className="group flex flex-col">
                <div className="w-14 h-14 bg-slate-50 dark:bg-charcoal rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#1B5E20] group-hover:text-white transition-all duration-300 shadow-sm border border-slate-100 dark:border-slate-800">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-800 dark:text-white">{item.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 dark:bg-[#0D1214] text-white py-16 border-t border-slate-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
             <div className="col-span-1 md:col-span-2">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-white p-1 rounded">
                    <Leaf className="w-6 h-6 text-slate-900" />
                  </div>
                  <span className="text-2xl font-black uppercase tracking-tighter italic">RegenScore</span>
                </div>
                <p className="text-slate-400 max-w-sm mb-6 text-sm leading-relaxed">
                  The primary digital infrastructure for the National Afforestation & Eco-Development Board. Supporting India's pledge to restore 26 million hectares of degraded land by 2030.
                </p>
                <div className="flex gap-4">
                   <div className="w-10 h-10 rounded bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all cursor-pointer"><Globe className="w-5 h-5" /></div>
                   <div className="w-10 h-10 rounded bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all cursor-pointer"><Landmark className="w-5 h-5" /></div>
                </div>
             </div>
             
             <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-6">Regional Nodes</h4>
                <ul className="space-y-3 text-xs text-slate-400 font-medium">
                   <li className="hover:text-green-400 transition-colors cursor-pointer">Dehradun Headquarters</li>
                   <li className="hover:text-green-400 transition-colors cursor-pointer">Bengaluru Tech Hub</li>
                   <li className="hover:text-green-400 transition-colors cursor-pointer">Bhopal Regional Office</li>
                   <li className="hover:text-green-400 transition-colors cursor-pointer">Shillong Support Center</li>
                </ul>
             </div>

             <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-6">Documentation</h4>
                <ul className="space-y-3 text-xs text-slate-400 font-medium">
                   <li className="hover:text-green-400 transition-colors cursor-pointer">API Integration Guide</li>
                   <li className="hover:text-green-400 transition-colors cursor-pointer">Security Whitepaper</li>
                   <li className="hover:text-green-400 transition-colors cursor-pointer">Soil Sampling Standards</li>
                   <li className="hover:text-green-400 transition-colors cursor-pointer">Species Resilience Map</li>
                </ul>
             </div>
          </div>
          
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">
              &copy; {new Date().getFullYear()} Forest Management Authority of India. No Rights Reserved.
            </div>
            <div className="flex gap-8 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
               <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
               <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
               <span className="hover:text-white cursor-pointer transition-colors">Help Desk</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

const Leaf = ({className}: {className: string}) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C10.9 14.36 12 14.12 14 12c-1 1.5-2 3.12-2 6 0 2.5 1.57 4.5 4 4.5"/><path d="M11 20s2-4 2-5"/></svg>
);
