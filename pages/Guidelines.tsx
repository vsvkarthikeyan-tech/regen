
import React, { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Database, ShieldCheck, HelpCircle, Download, Globe } from 'lucide-react';

interface AccordionItemProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

// Fixed: Using React.FC to properly type children and resolve compilation errors
const AccordionItem: React.FC<AccordionItemProps> = ({ title, icon, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-charcoal-light overflow-hidden mb-4 transition-all hover:shadow-sm">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-charcoal transition-colors"
      >
        <div className="flex items-center gap-4">
          <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded-lg text-[#1B5E20] dark:text-[#66BB6A]">
            {icon}
          </div>
          <span className="font-bold text-slate-800 dark:text-white">{title}</span>
        </div>
        {isOpen ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
      </button>
      {isOpen && (
        <div className="px-6 py-6 border-t border-slate-100 dark:border-slate-700 bg-white dark:bg-charcoal-light animate-in slide-in-from-top-2 duration-300">
          <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 leading-relaxed">
            {children}
          </div>
        </div>
      )}
    </div>
  );
};

export const Guidelines: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-bold text-[#263238] dark:text-white flex items-center gap-3">
            <BookOpen className="text-[#1B5E20] dark:text-[#66BB6A] w-8 h-8" />
            Training & Guidelines
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">Protocols and operating procedures for the RegenScore platform.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-[#1B5E20] dark:border-[#66BB6A] text-[#1B5E20] dark:text-[#66BB6A] rounded font-bold text-sm hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors">
          <Globe className="w-4 h-4" /> Toggle Language (Hindi/English)
        </button>
      </div>

      <div className="space-y-4">
        <AccordionItem title="How the Score Works" icon={<HelpCircle className="w-5 h-5" />}>
          <p className="mb-4">
            The RegenScore is calculated using a proprietary ensemble model that processes four major data streams:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li><strong>Historical Survival Data:</strong> 15 years of plantation records from the National Forestry Database.</li>
            <li><strong>Climate Projections:</strong> 3-year localized weather forecasting (Precipitation & Heat Stress).</li>
            <li><strong>Soil Capability:</strong> Real-time nutrient and moisture parameters compared to species requirements.</li>
            <li><strong>Anthropogenic Risk:</strong> Proximity to grazing zones, urban encroachment, and industrial activity.</li>
          </ul>
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 text-blue-800 dark:text-blue-200 text-sm">
            <strong>Formula Note:</strong> <code>Score = (Biological Suitability * 0.6) + (Climate Resilience * 0.3) + (Logistical Ease * 0.1)</code>
          </div>
        </AccordionItem>

        <AccordionItem title="Approval Rules & Mandates" icon={<ShieldCheck className="w-5 h-5" />}>
          <p className="mb-4">Per Circular No. 421/Forest/2024, the following protocols must be followed:</p>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="w-1 bg-[#1B5E20] h-auto"></div>
              <div>
                <h4 className="font-bold text-slate-800 dark:text-white text-sm">Category A: Approved (Score 80-100)</h4>
                <p className="text-xs">Direct approval. Budget for saplings and maintenance is automatically unlocked upon log submission.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-1 bg-yellow-500 h-auto"></div>
              <div>
                <h4 className="font-bold text-slate-800 dark:text-white text-sm">Category B: Moderate Risk (Score 60-79)</h4>
                <p className="text-xs">Requires District Forest Officer (DFO) secondary review. A manual override reason must be provided.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-1 bg-red-600 h-auto"></div>
              <div>
                <h4 className="font-bold text-slate-800 dark:text-white text-sm">Category C: Not Recommended (Score &lt;60)</h4>
                <p className="text-xs">Plantation prohibited. Mandatory requirement to evaluate one of the "Alternative Species" suggested by the system.</p>
              </div>
            </div>
          </div>
        </AccordionItem>

        <AccordionItem title="Data Sources & Integrity" icon={<Database className="w-5 h-5" />}>
          <p>
            RegenScore integrates data from the Indian Council of Forestry Research and Education (ICFRE), 
            NASA MODIS vegetation indices, and local AWS (Automatic Weather Station) nodes.
          </p>
          <p className="mt-4">
            Officials are strictly prohibited from entering fabricated soil test results. 
            Random auditing of 5% of all approved plots is conducted annually using satellite telemetry.
          </p>
        </AccordionItem>

        <AccordionItem title="Offline Usage Instructions" icon={<Download className="w-5 h-5" />}>
          <p>For field operations with low connectivity:</p>
          <ol className="list-decimal pl-6 space-y-2 mt-2">
            <li>Download the <strong>Local Cache Module</strong> while at the District Office.</li>
            <li>Perform evaluations using cached species-climate maps (valid for 14 days).</li>
            <li>Submit evaluations; they will be queued and synchronized automatically when 4G/5G signal is re-established.</li>
          </ol>
          <button className="mt-6 w-full py-3 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-lg text-slate-500 dark:text-slate-400 font-bold hover:bg-slate-50 dark:hover:bg-charcoal transition-colors flex items-center justify-center gap-2">
            <Download className="w-4 h-4" /> Download Field Manual (PDF)
          </button>
        </AccordionItem>
      </div>

      <div className="mt-12 p-8 bg-slate-50 dark:bg-charcoal rounded-xl text-center border border-slate-100 dark:border-slate-700">
        <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">Need Technical Support?</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Contact the Central Forestry Informatics Division for login or data issues.</p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <a href="mailto:support@regenscore.gov" className="text-[#1B5E20] dark:text-[#66BB6A] font-bold text-sm underline">support@regenscore.gov</a>
          <span className="hidden sm:inline text-slate-300 dark:text-slate-600">|</span>
          <span className="text-slate-600 dark:text-slate-300 font-bold text-sm">Toll-Free: 1800-RESTORE</span>
        </div>
      </div>
    </div>
  );
};
