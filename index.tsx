
import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { Header } from './components/Header';
import { Landing } from './pages/Landing';
import { Evaluation } from './pages/Evaluation';
import { Dashboard } from './pages/Dashboard';
import { Logs } from './pages/Logs';
import { Guidelines } from './pages/Guidelines';
import { Auth } from './pages/Auth';
import { MOCK_LOGS } from './constants';
import { PlantationLog } from './types';
import { supabase } from './lib/supabase';

const App = () => {
  const [activePage, setActivePage] = useState('landing');
  const [logs, setLogs] = useState<PlantationLog[]>(MOCK_LOGS as PlantationLog[]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [session, setSession] = useState<any>(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setAuthLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setAuthLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (isDarkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [isDarkMode]);

  useEffect(() => {
    if (!session) return;
    const fetchLogs = async () => {
      const { data, error } = await supabase
        .from('plantation_logs')
        .select('*')
        .order('date', { ascending: false });

      if (error) setLogs(MOCK_LOGS as PlantationLog[]);
      else if (data && data.length > 0) setLogs(data as PlantationLog[]);
    };
    fetchLogs();
  }, [session]);

  const addLog = (newLog: PlantationLog) => setLogs((prev) => [newLog, ...prev]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-charcoal-dark">
        <div className="w-12 h-12 border-4 border-[#1B5E20]/20 border-t-[#1B5E20] rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!session) return <Auth />;

  const renderPage = () => {
    switch (activePage) {
      case 'landing': return <Landing onNavigate={setActivePage} />;
      case 'eval': return <Evaluation onAddLog={addLog} userEmail={session.user.email} />;
      case 'dash': return <Dashboard />;
      case 'logs': return <Logs logs={logs} />;
      case 'guide': return <Guidelines />;
      default: return <Landing onNavigate={setActivePage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-charcoal-dark transition-colors duration-300">
      <Header 
        onNavigate={setActivePage} 
        activePage={activePage} 
        isDarkMode={isDarkMode} 
        toggleDarkMode={() => setIsDarkMode(!isDarkMode)} 
        userEmail={session?.user?.email}
      />
      <main className="flex-grow">{renderPage()}</main>
    </div>
  );
};

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}
