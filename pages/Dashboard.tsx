
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { IMPACT_DATA, COLORS } from '../constants';
import { TrendingDown, TrendingUp, Wallet, TreePine, BarChart3, PieChart as PieIcon } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const PIE_DATA = [
    { name: 'Approved', value: 72 },
    { name: 'Rejected', value: 18 },
    { name: 'Moderate', value: 10 },
  ];
  const PIE_COLORS = [COLORS.primary, COLORS.danger, COLORS.warning];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-[#263238] dark:text-white flex items-center gap-3">
          <BarChart3 className="text-[#1B5E20] dark:text-[#66BB6A] w-8 h-8" />
          Impact Dashboard
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">Aggregated survival metrics and administrative efficiency.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[
          { icon: <TrendingDown className="text-green-600 dark:text-green-400" />, label: 'Mortality Reduction', value: '25.4%', sub: '+4% vs Q3' },
          { icon: <Wallet className="text-blue-600 dark:text-blue-400" />, label: 'Capital Saved', value: '₹14.2M', sub: 'Prevented failures' },
          { icon: <TreePine className="text-emerald-600 dark:text-emerald-400" />, label: 'Viable Canopy', value: '1,240 Ha', sub: 'Survival-guaranteed' },
          { icon: <TrendingUp className="text-purple-600 dark:text-purple-400" />, label: 'Bio-Efficiency', value: '92%', sub: 'Avg Prediction Accuracy' },
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-charcoal-light p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 flex items-center gap-4 transition-colors">
            <div className="w-12 h-12 bg-slate-50 dark:bg-charcoal rounded-full flex items-center justify-center">
              {stat.icon}
            </div>
            <div>
              <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">{stat.label}</div>
              <div className="text-2xl font-bold text-slate-800 dark:text-white">{stat.value}</div>
              <div className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">{stat.sub}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-white dark:bg-charcoal-light p-8 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#1B5E20] dark:text-green-400" />
            Monthly Approval Performance
          </h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={IMPACT_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip cursor={{fill: 'rgba(0,0,0,0.05)'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                <Legend />
                <Bar dataKey="approved" fill={COLORS.primary} radius={[4, 4, 0, 0]} name="Approved Plots" />
                <Bar dataKey="rejected" fill={COLORS.danger} radius={[4, 4, 0, 0]} name="Rejected Plots" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-charcoal-light p-8 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2">
            <PieIcon className="w-5 h-5 text-[#1B5E20] dark:text-green-400" />
            Regional Decision Ratio
          </h3>
          <div className="h-[300px] flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={PIE_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {PIE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{borderRadius: '8px', border: 'none'}} />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl font-bold text-slate-800 dark:text-white">72%</span>
                <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">Yield</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#263238] dark:bg-charcoal text-white p-10 rounded-lg shadow-xl relative overflow-hidden transition-colors">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#1B5E20]/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-xl">
                <h3 className="text-2xl font-bold mb-4">Carbon Impact Estimate</h3>
                <p className="text-slate-400 leading-relaxed mb-6">
                    Based on current approval rates and species longevity, the system predicts an additional <span className="text-green-400 font-bold">14,200 metric tons</span> of carbon sequestration over the next 10 years compared to non-evaluated methods.
                </p>
                <div className="flex gap-4">
                    <button className="px-6 py-2 bg-[#66BB6A] text-[#1B5E20] font-bold rounded hover:bg-green-400 transition-colors shadow-lg">Download Report</button>
                    <button className="px-6 py-2 border border-white/20 text-white rounded hover:bg-white/5 transition-colors">Details</button>
                </div>
            </div>
            <div className="bg-white/5 p-6 rounded-xl backdrop-blur-sm border border-white/10 w-full md:w-auto min-w-[240px] text-center md:text-left">
                <div className="text-slate-400 text-xs font-bold uppercase mb-4 tracking-widest">Current sequestration</div>
                <div className="text-4xl font-bold text-white mb-2">18.4K</div>
                <div className="text-xs text-green-400 font-bold">Tons / Year</div>
                <div className="mt-4 w-full bg-white/10 h-2 rounded overflow-hidden">
                    <div className="bg-green-400 h-full w-3/4"></div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};
