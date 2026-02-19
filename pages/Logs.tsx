
import React from 'react';
import { Download, Search, Filter, History, ExternalLink } from 'lucide-react';
import { ApprovalStatus, PlantationLog } from '../types';

interface LogsProps {
  logs: PlantationLog[];
}

export const Logs: React.FC<LogsProps> = ({ logs }) => {
  const getBadgeClass = (status: string) => {
    switch (status) {
      case ApprovalStatus.APPROVED:
        return 'bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300 border-green-200 dark:border-green-800';
      case ApprovalStatus.MODERATE:
        return 'bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-300 border-yellow-200 dark:border-yellow-800';
      case ApprovalStatus.REJECTED:
        return 'bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300 border-red-200 dark:border-red-800';
      default:
        return 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700';
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
        <div>
          <h1 className="text-3xl font-bold text-[#263238] dark:text-white flex items-center gap-3">
            <History className="text-[#1B5E20] dark:text-[#66BB6A] w-8 h-8" />
            Approval Log
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">Historical record of all evaluated plots and decisions.</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none px-4 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-charcoal text-slate-700 dark:text-slate-300 font-bold text-sm rounded flex items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-charcoal-light transition-colors">
            <Filter className="w-4 h-4" /> Filter
          </button>
          <button className="flex-1 md:flex-none px-4 py-2 bg-[#1B5E20] text-white font-bold text-sm rounded shadow flex items-center justify-center gap-2 hover:bg-green-900 transition-colors">
            <Download className="w-4 h-4" /> Export CSV
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-charcoal-light rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
        <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-charcoal flex items-center gap-4">
           <div className="relative flex-1">
             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
             <input 
                type="text" 
                placeholder="Search location, species, or officer ID..." 
                className="w-full pl-10 pr-4 py-2 border border-slate-200 dark:border-slate-700 dark:bg-charcoal rounded text-sm focus:ring-2 focus:ring-[#1B5E20] dark:focus:ring-green-500 outline-none dark:text-white" 
              />
           </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 dark:bg-charcoal text-slate-500 dark:text-slate-400 font-bold border-b border-slate-200 dark:border-slate-700 uppercase tracking-widest text-[10px]">
              <tr>
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Location</th>
                <th className="px-6 py-4">District</th>
                <th className="px-6 py-4">Species</th>
                <th className="px-6 py-4 text-center">Score</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Officer</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {logs.map((log) => (
                <tr key={`${log.id}-${log.date}`} className="hover:bg-slate-50 dark:hover:bg-charcoal transition-colors group">
                  <td className="px-6 py-4 font-mono text-slate-400 dark:text-slate-500">#{log.id}</td>
                  <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-200">{log.location}</td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{log.district}</td>
                  <td className="px-6 py-4 italic text-slate-600 dark:text-slate-400">{log.species}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`font-bold ${log.score >= 80 ? 'text-green-700 dark:text-green-400' : log.score >= 60 ? 'text-yellow-700 dark:text-yellow-400' : 'text-red-700 dark:text-red-400'}`}>
                      {log.score}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold border uppercase tracking-wider ${getBadgeClass(log.status)}`}>
                      {log.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{log.officer}</td>
                  <td className="px-6 py-4 text-slate-500 dark:text-slate-500">{log.date}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 hover:bg-slate-200 dark:hover:bg-charcoal-dark rounded transition-colors text-slate-400 group-hover:text-[#1B5E20] dark:group-hover:text-green-400">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 bg-slate-50 dark:bg-charcoal border-t border-slate-100 dark:border-slate-700 flex items-center justify-between transition-colors">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium italic">Showing 1 to {logs.length} of {logs.length} entries</span>
          <div className="flex gap-1">
            <button className="px-3 py-1 bg-white dark:bg-charcoal border border-slate-200 dark:border-slate-700 rounded text-xs font-bold text-slate-400 cursor-not-allowed">Prev</button>
            <button className="px-3 py-1 bg-[#1B5E20] text-white rounded text-xs font-bold">1</button>
            <button className="px-3 py-1 bg-white dark:bg-charcoal border border-slate-200 dark:border-slate-700 rounded text-xs font-bold text-slate-400 cursor-not-allowed">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};
