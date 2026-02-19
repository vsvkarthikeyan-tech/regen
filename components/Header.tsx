
import React from 'react';
import { Leaf, Menu, Bell, User, Sun, Moon, Search, LogOut } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface HeaderProps {
  onNavigate: (page: string) => void;
  activePage: string;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  userEmail?: string;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, activePage, isDarkMode, toggleDarkMode, userEmail }) => {
  const navItems = [
    { id: 'landing', label: 'Overview' },
    { id: 'eval', label: 'Evaluation Engine' },
    { id: 'dash', label: 'Impact Dashboard' },
    { id: 'logs', label: 'Master Records' },
    { id: 'guide', label: 'Protocols' },
  ];

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  const getOfficerName = (email: string) => {
    return email.split('@')[0].toUpperCase();
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white dark:bg-charcoal border-b border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-300">
      {/* Top Strip */}
      <div className="w-full h-1 bg-[#1B5E20]"></div>
      
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-4 cursor-pointer" onClick={() => onNavigate('landing')}>
          <div className="bg-[#1B5E20] p-2 rounded-lg shadow-gov">
            <Leaf className="w-6 h-6 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold tracking-tight text-[#1B5E20] dark:text-[#66BB6A] leading-none uppercase">RegenScore</span>
            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mt-1">Afforestation Approval System</span>
          </div>
        </div>

        {userEmail && (
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all rounded-md ${
                  activePage === item.id 
                    ? 'bg-green-50 dark:bg-green-900/20 text-[#1B5E20] dark:text-[#66BB6A]' 
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-charcoal-dark'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2">
          {userEmail && (
            <div className="hidden sm:flex items-center bg-slate-100 dark:bg-charcoal-dark px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 mr-2">
              <Search className="w-3.5 h-3.5 text-slate-400 mr-2" />
              <input type="text" placeholder="Search ID..." className="bg-transparent text-xs outline-none w-20 dark:text-white" />
            </div>
          )}

          <button 
            onClick={toggleDarkMode}
            className="p-2.5 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-charcoal-dark rounded-full transition-colors"
            title="Toggle Theme"
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          
          {userEmail && (
            <>
              <button className="p-2.5 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-charcoal-dark rounded-full transition-colors relative">
                <Bell className="w-4 h-4" />
                <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-red-600 rounded-full border border-white dark:border-charcoal"></span>
              </button>
              
              <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-700 mx-2 hidden md:block"></div>
              
              <div className="flex items-center gap-3">
                <div className="hidden xl:block text-right">
                  <div className="text-[9px] font-black text-[#1B5E20] dark:text-[#66BB6A] uppercase tracking-tighter leading-none">Registered Officer</div>
                  <div className="text-[11px] font-bold text-slate-800 dark:text-white mt-1 truncate max-w-[120px]">{getOfficerName(userEmail)}</div>
                </div>
                <button 
                  onClick={handleSignOut}
                  title="Sign Out"
                  className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-charcoal-dark flex items-center justify-center border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm hover:bg-red-50 dark:hover:bg-red-900/10 hover:border-red-200 dark:hover:border-red-900/30 text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-all"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </>
          )}
          
          <button className="lg:hidden p-2 text-slate-600 dark:text-slate-400">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
};
