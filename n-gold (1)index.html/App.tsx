import React, { useState, useEffect } from 'react';
import { 
  DailyBias, 
  Trade, 
  Settings, 
  RuleCheck 
} from './types';
import { 
  NAVIGATION_TABS, 
  INITIAL_RULES, 
  DISCIPLINE_MESSAGES,
  MOCK_NEWS_EVENTS
} from './constants';
import { getDailyDisciplineMessage } from './services/gemini';
import HomeView from './components/HomeView';
import NewsView from './components/NewsView';
import RiskView from './components/RiskView';
import JournalView from './components/JournalView';
import RulesView from './components/RulesView';
import SettingsView from './components/SettingsView';
import AIChatView from './components/AIChatView';
import { AlertCircle, X } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [bias, setBias] = useState<DailyBias>(() => {
    const saved = localStorage.getItem('gold_bias');
    return saved ? JSON.parse(saved) : {
      mood: 'NO_TRADE',
      high: '',
      low: '',
      currentPrice: '',
      premium: '',
      discount: '',
      date: new Date().toLocaleDateString()
    };
  });

  const [trades, setTrades] = useState<Trade[]>(() => {
    const saved = localStorage.getItem('gold_trades');
    return saved ? JSON.parse(saved) : [];
  });

  const [settings, setSettings] = useState<Settings>(() => {
    const saved = localStorage.getItem('gold_settings');
    return saved ? JSON.parse(saved) : {
      newsAlerts: true,
      reminderTime: 15,
      selectedNewsIds: MOCK_NEWS_EVENTS.map(n => n.id)
    };
  });

  const [rules, setRules] = useState<RuleCheck[]>(() => {
    const saved = localStorage.getItem('gold_rules');
    return saved ? JSON.parse(saved) : INITIAL_RULES;
  });

  const [disciplineMsg, setDisciplineMsg] = useState(DISCIPLINE_MESSAGES[0]);
  const [showNotification, setShowNotification] = useState<string | null>(null);

  // Sync state to LocalStorage
  useEffect(() => {
    localStorage.setItem('gold_bias', JSON.stringify(bias));
  }, [bias]);

  useEffect(() => {
    localStorage.setItem('gold_trades', JSON.stringify(trades));
    
    // Drawdown protection: check last 2 trades
    const lastTwo = trades.filter(t => t.result !== 'OPEN').slice(-2);
    if (lastTwo.length === 2 && lastTwo.every(t => t.result === 'LOSS')) {
      const today = new Date().toLocaleDateString();
      const lastTwoToday = lastTwo.every(t => new Date(t.date).toLocaleDateString() === today);
      if (lastTwoToday) {
        setShowNotification("⚠️ DRAWDOWN PROTECTION: You hit 2 losses today. Stop trading and protect capital.");
      }
    }
  }, [trades]);

  useEffect(() => {
    localStorage.setItem('gold_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('gold_rules', JSON.stringify(rules));
  }, [rules]);

  // Load dynamic discipline message
  useEffect(() => {
    const fetchMsg = async () => {
      const msg = await getDailyDisciplineMessage();
      setDisciplineMsg(msg);
    };
    fetchMsg();
  }, []);

  const renderView = () => {
    switch (activeTab) {
      case 'home': return <HomeView bias={bias} setBias={setBias} disciplineMsg={disciplineMsg} />;
      case 'news': return <NewsView settings={settings} />;
      case 'calc': return <RiskView />;
      case 'ai': return <AIChatView marketContext={bias} />;
      case 'journal': return <JournalView trades={trades} setTrades={setTrades} />;
      case 'rules': return <RulesView rules={rules} setRules={setRules} />;
      case 'settings': return <SettingsView settings={settings} setSettings={setSettings} />;
      default: return <HomeView bias={bias} setBias={setBias} disciplineMsg={disciplineMsg} />;
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-black text-gray-100 overflow-hidden relative">
      {/* Header */}
      <header className="p-4 border-b border-white/10 flex justify-between items-center bg-black/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gold-gradient flex items-center justify-center text-black font-black italic tracking-tighter">N</div>
          <h1 className="text-xl font-black tracking-tighter text-yellow-500">N GOLD</h1>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-24 p-4 scroll-smooth">
        {renderView()}
        
        <div className="mt-8 text-[10px] text-gray-500 italic p-4 bg-white/5 rounded-lg border border-white/5">
          DISCLAIMER: Trading during high-impact news is risky due to volatility, slippage, and spread widening. This app provides educational and probability-based guidance only, not financial advice.
        </div>
      </main>

      {/* Notification Toast */}
      {showNotification && (
        <div className="absolute top-20 left-4 right-4 bg-red-900 border border-red-500 text-white p-4 rounded-xl shadow-2xl z-[100] flex items-start gap-3 animate-bounce">
          <AlertCircle className="shrink-0 mt-0.5" size={20} />
          <div className="flex-1 text-sm font-medium">{showNotification}</div>
          <button onClick={() => setShowNotification(null)}><X size={18} /></button>
        </div>
      )}

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-black/90 backdrop-blur-xl border-t border-white/10 safe-bottom">
        <div className="flex justify-around items-center py-3">
          {NAVIGATION_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center gap-1 transition-all ${
                activeTab === tab.id ? 'text-yellow-500 scale-110' : 'text-gray-500 opacity-70'
              }`}
            >
              {tab.icon}
              <span className="text-[10px] font-medium">{tab.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
};

export default App;