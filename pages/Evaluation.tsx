
import React, { useState } from 'react';
import { DISTRICTS, TREE_SPECIES } from '../constants';
import { SurvivalResult, ApprovalStatus, SoilData, PlantationLog } from '../types';
import { evaluateSurvival } from '../services/geminiService';
import { ScoreDial } from '../components/ScoreDial';
import { supabase } from '../lib/supabase';
import { MapPin, TreePine, FlaskConical, AlertTriangle, CheckCircle, XCircle, Info, Loader2, Save, FileText, ChevronRight, CornerDownRight, Globe } from 'lucide-react';

interface EvaluationProps {
  onAddLog: (log: PlantationLog) => void;
  userEmail: string;
}

export const Evaluation: React.FC<EvaluationProps> = ({ onAddLog, userEmail }) => {
  const [formData, setFormData] = useState({
    location: '',
    district: DISTRICTS[0],
    species: TREE_SPECIES[0],
  });
  const [soil, setSoil] = useState<SoilData>({ ph: '', nitrogen: '', moisture: '' });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SurvivalResult | null>(null);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  // Fix: Moved officerName calculation to component scope so it's accessible globally in the component, including JSX (line 308)
  const officerName = userEmail.split('@')[0].toUpperCase();

  const handleEvaluate = async () => {
    if (!formData.location) {
      alert("Please enter a plot location.");
      return;
    }
    setLoading(true);
    setSaved(false);
    const evaluation = await evaluateSurvival(
      formData.location,
      formData.district,
      formData.species,
      soil
    );
    setResult(evaluation);
    setLoading(false);
  };

  const handleSave = async () => {
    if (!result || saved || saving) return;
    
    setSaving(true);
    const newLog: PlantationLog = {
      id: Math.floor(Math.random() * 1000 + 500).toString(),
      location: formData.location,
      district: formData.district,
      species: formData.species.split(' (')[0],
      score: result.score,
      probability: result.probability,
      status: result.status,
      officer: officerName,
      date: new Date().toISOString().split('T')[0]
    };

    try {
      const { error } = await supabase
        .from('plantation_logs')
        .insert([newLog]);

      if (error) {
        console.error('Error saving to Supabase:', error);
        if (error.code === '42P01') {
          alert('Database table "plantation_logs" not found. Check Supabase schema.');
        }
      } else {
        console.log('Successfully saved to Supabase');
      }
      
      onAddLog(newLog);
      setSaved(true);
    } catch (err) {
      console.error('Unexpected error saving log:', err);
    } finally {
      setSaving(false);
    }
  };

  const getStatusColor = (status: ApprovalStatus) => {
    switch (status) {
      case ApprovalStatus.APPROVED: return 'bg-[#1B5E20] text-white';
      case ApprovalStatus.MODERATE: return 'bg-yellow-600 text-white';
      case ApprovalStatus.REJECTED: return 'bg-red-700 text-white';
    }
  };

  const getStatusIcon = (status: ApprovalStatus) => {
    switch (status) {
      case ApprovalStatus.APPROVED: return <CheckCircle className="w-5 h-5" />;
      case ApprovalStatus.MODERATE: return <AlertTriangle className="w-5 h-5" />;
      case ApprovalStatus.REJECTED: return <XCircle className="w-5 h-5" />;
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      <div className="flex flex-col lg:flex-row gap-12">
        
        <div className="lg:w-2/5 space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[#1B5E20] dark:text-[#66BB6A] mb-4">
              <FileText className="w-3.5 h-3.5" /> Engine Terminal
            </div>
            <h1 className="text-4xl font-black text-slate-900 dark:text-white serif mb-4">Survival Assessment</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
              Compile environmental parameters to generate a three-year survival probability score. All entries are archived for regional audit.
            </p>
          </div>

          <div className="bg-white dark:bg-charcoal rounded-2xl shadow-gov border border-slate-200 dark:border-slate-800 p-8 space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <MapPin className="w-3 h-3" /> Geographical Identifier
                </label>
                <input 
                  type="text" 
                  placeholder="e.g. Sector-14 Block B, Highland" 
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-charcoal-dark border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-[#1B5E20] dark:focus:ring-[#66BB6A] outline-none transition-all dark:text-white text-sm"
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Forestry District</label>
                  <select 
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-charcoal-dark border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-[#1B5E20] dark:focus:ring-[#66BB6A] outline-none dark:text-white text-sm"
                    value={formData.district}
                    onChange={(e) => setFormData({...formData, district: e.target.value})}
                  >
                    {DISTRICTS.map(d => <option key={d}>{d}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Biological Class</label>
                  <select 
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-charcoal-dark border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-[#1B5E20] dark:focus:ring-[#66BB6A] outline-none dark:text-white text-sm"
                    value={formData.species}
                    onChange={(e) => setFormData({...formData, species: e.target.value})}
                  >
                    {TREE_SPECIES.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between mb-4">
                   <h3 className="text-[10px] font-black text-slate-800 dark:text-white uppercase tracking-widest flex items-center gap-2">
                    <FlaskConical className="w-3.5 h-3.5 text-[#1B5E20] dark:text-[#66BB6A]" /> Edaphic Factors
                  </h3>
                  <span className="text-[9px] font-bold text-slate-400 uppercase">Optional Lab Data</span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <div className="text-[9px] font-bold text-slate-400 uppercase mb-1">pH</div>
                    <input type="text" placeholder="7.0" className="w-full px-3 py-2 bg-slate-50 dark:bg-charcoal-dark border border-slate-200 dark:border-slate-700 rounded text-xs dark:text-white" value={soil.ph} onChange={e => setSoil({...soil, ph: e.target.value})}/>
                  </div>
                  <div className="space-y-1">
                    <div className="text-[9px] font-bold text-slate-400 uppercase mb-1">N%</div>
                    <input type="text" placeholder="Low" className="w-full px-3 py-2 bg-slate-50 dark:bg-charcoal-dark border border-slate-200 dark:border-slate-700 rounded text-xs dark:text-white" value={soil.nitrogen} onChange={e => setSoil({...soil, nitrogen: e.target.value})}/>
                  </div>
                  <div className="space-y-1">
                    <div className="text-[9px] font-bold text-slate-400 uppercase mb-1">Hum%</div>
                    <input type="text" placeholder="45" className="w-full px-3 py-2 bg-slate-50 dark:bg-charcoal-dark border border-slate-200 dark:border-slate-700 rounded text-xs dark:text-white" value={soil.moisture} onChange={e => setSoil({...soil, moisture: e.target.value})}/>
                  </div>
                </div>
              </div>
            </div>

            <button 
              onClick={handleEvaluate}
              disabled={loading}
              className="w-full py-4 bg-[#1B5E20] hover:bg-green-900 dark:bg-forest dark:hover:bg-forest-light text-white font-bold rounded-xl shadow-gov-lg flex items-center justify-center gap-3 transition-all active:scale-[0.98] disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Globe className="w-4 h-4" /> Generate Survival Report</>}
            </button>
          </div>
          
          <div className="p-4 bg-green-50 dark:bg-green-900/10 rounded-xl border border-green-100 dark:border-green-900/30 flex gap-4">
              <div className="mt-1"><Info className="w-4 h-4 text-[#1B5E20] dark:text-[#66BB6A]" /></div>
              <p className="text-[11px] text-[#1B5E20] dark:text-[#66BB6A] leading-relaxed font-medium">
                <strong>Alpha-Model Warning:</strong> Predictions rely on historical climate patterns. Unusual extreme weather events may affect actual survival outcomes.
              </p>
          </div>
        </div>

        <div className="lg:w-3/5">
          {!result && !loading ? (
            <div className="h-full min-h-[500px] border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl flex flex-col items-center justify-center text-slate-300 dark:text-slate-700 p-12 text-center bg-white/30 dark:bg-charcoal-dark/30">
              <div className="w-20 h-20 bg-slate-50 dark:bg-charcoal rounded-full flex items-center justify-center mb-6">
                <FileText className="w-10 h-10 opacity-30" />
              </div>
              <h3 className="text-xl font-bold text-slate-400 mb-2 italic">Awaiting Parameters</h3>
              <p className="max-w-xs text-sm">Please input the plot identification and biological class to initiate the survival simulation.</p>
            </div>
          ) : loading ? (
            <div className="h-full min-h-[500px] bg-white dark:bg-charcoal rounded-3xl shadow-gov border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center p-12 text-center">
              <div className="relative mb-8">
                 <div className="w-24 h-24 border-4 border-slate-100 dark:border-charcoal-dark border-t-[#1B5E20] rounded-full animate-spin"></div>
                 <div className="absolute inset-0 flex items-center justify-center">
                    <Globe className="w-8 h-8 text-[#1B5E20] animate-pulse" />
                 </div>
              </div>
              <h3 className="text-2xl font-black text-slate-800 dark:text-white serif mb-3 tracking-tight">Accessing Ecological Node</h3>
              <div className="space-y-2 max-w-sm">
                 <p className="text-slate-400 dark:text-slate-500 text-sm animate-pulse">Scanning micro-climate history...</p>
                 <div className="w-full bg-slate-100 dark:bg-charcoal-dark h-1 rounded-full overflow-hidden">
                    <div className="bg-[#1B5E20] h-full w-1/3 animate-[loading_2s_ease-in-out_infinite]"></div>
                 </div>
              </div>
              <style>{`@keyframes loading { 0% { width: 0%; margin-left: 0% } 50% { width: 50%; margin-left: 25% } 100% { width: 0%; margin-left: 100% } }`}</style>
            </div>
          ) : (
            <div className="bg-white dark:bg-charcoal rounded-3xl shadow-gov-lg border border-slate-200 dark:border-slate-800 overflow-hidden animate-in zoom-in-95 duration-500">
               <div className={`px-8 py-4 flex items-center justify-between font-bold uppercase tracking-[0.2em] text-xs ${getStatusColor(result!.status)}`}>
                  <div className="flex items-center gap-2">
                    {getStatusIcon(result!.status)}
                    Official Result: {result!.status}
                  </div>
                  <div className="opacity-70">S/N: 2024-RES-{(result!.score * 123).toString().substring(0, 4)}</div>
               </div>

               <div className="p-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-12">
                     <div className="flex flex-col items-center justify-center bg-slate-50 dark:bg-charcoal-dark p-8 rounded-2xl border border-slate-100 dark:border-slate-800 relative">
                        <div className="absolute top-4 left-4 text-[9px] font-bold text-slate-300 dark:text-slate-600 uppercase">Biological Dial</div>
                        <ScoreDial score={result!.score} size={220} />
                     </div>
                     <div className="space-y-6">
                        <div className="space-y-1">
                           <div className="flex items-center justify-between text-[10px] font-black uppercase text-slate-400 tracking-widest">
                              Survival Probability
                              <span className="text-[#1B5E20] dark:text-[#66BB6A]">{result!.probability}%</span>
                           </div>
                           <div className="w-full bg-slate-100 dark:bg-charcoal-dark h-3 rounded-full overflow-hidden">
                              <div className={`h-full transition-all duration-1000 ${result!.score >= 80 ? 'bg-forest' : result!.score >= 60 ? 'bg-yellow-600' : 'bg-red-700'}`} style={{width: `${result!.probability}%`}}></div>
                           </div>
                        </div>
                        <div className="space-y-1">
                           <div className="flex items-center justify-between text-[10px] font-black uppercase text-slate-400 tracking-widest">
                              Model Confidence Level
                              <span className="text-slate-800 dark:text-white">{result!.confidence}%</span>
                           </div>
                           <div className="w-full bg-slate-100 dark:bg-charcoal-dark h-3 rounded-full overflow-hidden">
                              <div className="h-full bg-slate-400 transition-all duration-1000" style={{width: `${result!.confidence}%`}}></div>
                           </div>
                        </div>
                        
                        <div className="p-5 bg-red-50 dark:bg-red-900/10 rounded-xl border border-red-100 dark:border-red-900/30">
                           <div className="flex justify-between items-start mb-1">
                              <div className="text-[10px] font-black text-red-900 dark:text-red-400 uppercase tracking-widest">Financial Risk Variance</div>
                              <CornerDownRight className="w-4 h-4 text-red-400" />
                           </div>
                           <div className="text-2xl font-black text-red-700 dark:text-red-300 serif">₹{result!.costImpact.toLocaleString()}</div>
                           <p className="text-[9px] text-red-800 dark:text-red-400 mt-1 uppercase font-bold tracking-tight">Projected ecological loss per 1000 saplings</p>
                        </div>
                     </div>
                  </div>

                  <div className="space-y-8">
                     <div className="relative">
                        <h3 className="text-[11px] font-black text-slate-800 dark:text-white mb-3 uppercase tracking-[0.2em] flex items-center gap-2">
                           <FileText className="w-4 h-4 text-[#1B5E20] dark:text-[#66BB6A]" /> Ecological Rationale & Findings
                        </h3>
                        <div className="p-6 bg-slate-50 dark:bg-charcoal-dark rounded-2xl text-slate-700 dark:text-slate-300 text-sm leading-relaxed border-l-4 border-[#1B5E20] dark:border-[#66BB6A] italic serif">
                           "{result!.reasoning}"
                        </div>
                     </div>

                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                           <h3 className="text-[10px] font-black text-slate-800 dark:text-white mb-3 uppercase tracking-widest">Scientific Alternatives</h3>
                           <div className="flex flex-wrap gap-2">
                              {result!.alternativeSpecies.length > 0 ? result!.alternativeSpecies.map(s => (
                                <div key={s} className="group flex items-center gap-2 pl-2 pr-3 py-1.5 bg-green-50 dark:bg-green-900/20 text-[#1B5E20] dark:text-[#66BB6A] text-[11px] font-bold rounded-lg border border-green-100 dark:border-green-800 transition-all hover:bg-[#1B5E20] hover:text-white cursor-help">
                                  <TreePine className="w-3 h-3" /> {s}
                                </div>
                              )) : (
                                <span className="text-xs text-slate-400">Current species is optimal for this zone.</span>
                              )}
                           </div>
                        </div>
                        <div className="flex flex-col justify-end items-end gap-3 pt-4">
                           <div className="flex gap-3">
                              <button className="px-5 py-2.5 text-[11px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white transition-all flex items-center gap-2 border border-slate-200 dark:border-slate-800 rounded-lg">
                                <FileText className="w-3.5 h-3.5" /> Export PDF
                              </button>
                              <button 
                                onClick={handleSave}
                                disabled={saved || saving}
                                className={`px-8 py-2.5 rounded-lg text-[11px] font-black uppercase tracking-[0.2em] shadow-gov flex items-center gap-3 transition-all ${
                                  saved 
                                    ? 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed' 
                                    : 'bg-[#1B5E20] text-white hover:bg-green-900 transform hover:-translate-y-0.5'
                                }`}
                              >
                                {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : (saved ? <CheckCircle className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />)}
                                {saving ? 'Saving...' : (saved ? 'Entry Archived' : 'Commit Decision')}
                              </button>
                           </div>
                           {saved && <p className="text-[9px] text-[#1B5E20] dark:text-[#66BB6A] font-bold italic animate-in slide-in-from-right-2 uppercase tracking-tighter">Confirmation: Master Record {officerName}-{(result!.score * 7).toString().substring(0,3)} generated.</p>}
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
