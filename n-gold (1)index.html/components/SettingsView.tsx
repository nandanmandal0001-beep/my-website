import React from 'react';
import { Settings } from '../types';
import { Shield, Bell, Clock, RefreshCcw, Check, ListFilter } from 'lucide-react';
import { MOCK_NEWS_EVENTS } from '../constants';

interface Props {
  settings: Settings;
  setSettings: React.Dispatch<React.SetStateAction<Settings>>;
}

const SettingsView: React.FC<Props> = ({ settings, setSettings }) => {
  const updateSetting = <K extends keyof Settings>(key: K, value: Settings[K]) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const toggleNewsId = (id: string) => {
    const current = settings.selectedNewsIds || [];
    const updated = current.includes(id) 
      ? current.filter(item => item !== id)
      : [...current, id];
    updateSetting('selectedNewsIds', updated);
  };

  const resetData = () => {
    if (window.confirm("Are you sure you want to clear all trade journal data?")) {
      localStorage.removeItem('gold_trades');
      window.location.reload();
    }
  };

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-xl font-bold">App Settings</h2>
        <p className="text-xs text-gray-400">Personalize your trading experience</p>
      </header>

      {/* Global Alerts & Timing */}
      <section className="bg-white/5 border border-white/5 rounded-3xl overflow-hidden">
        <div className="p-4 flex items-center justify-between border-b border-white/5">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-yellow-500/10 text-yellow-500 rounded-lg">
              <Bell size={18} />
            </div>
            <div>
              <p className="text-sm font-bold">Global News Alerts</p>
              <p className="text-[10px] text-gray-500">Master switch for all notifications</p>
            </div>
          </div>
          <button 
            onClick={() => updateSetting('newsAlerts', !settings.newsAlerts)}
            className={`w-12 h-6 rounded-full relative transition-all ${settings.newsAlerts ? 'bg-yellow-500' : 'bg-gray-700'}`}
          >
            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${settings.newsAlerts ? 'left-7' : 'left-1'}`}></div>
          </button>
        </div>

        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-yellow-500/10 text-yellow-500 rounded-lg">
              <Clock size={18} />
            </div>
            <div>
              <p className="text-sm font-bold">Reminder Offset</p>
              <p className="text-[10px] text-gray-500">Minutes before news event</p>
            </div>
          </div>
          <select 
            value={settings.reminderTime}
            onChange={(e) => updateSetting('reminderTime', parseInt(e.target.value) as any)}
            className="bg-black border border-white/10 rounded-lg text-xs font-bold p-1 px-2 focus:outline-none"
          >
            <option value={5}>5m</option>
            <option value={10}>10m</option>
            <option value={15}>15m</option>
          </select>
        </div>
      </section>

      {/* Granular News Selection */}
      {settings.newsAlerts && (
        <section className="bg-white/5 border border-white/5 rounded-3xl overflow-hidden animate-in slide-in-from-top-2 duration-300">
          <div className="p-4 border-b border-white/5 flex items-center gap-2">
            <ListFilter size={14} className="text-yellow-500" />
            <h3 className="text-xs font-bold uppercase text-gray-500 tracking-wider">Active Alerts</h3>
          </div>
          <div className="p-2 grid grid-cols-1 divide-y divide-white/5">
            {MOCK_NEWS_EVENTS.map((event) => {
              const isActive = settings.selectedNewsIds.includes(event.id);
              return (
                <button
                  key={event.id}
                  onClick={() => toggleNewsId(event.id)}
                  className="flex items-center justify-between p-3 hover:bg-white/5 transition-colors rounded-xl group"
                >
                  <div className="text-left">
                    <p className={`text-sm font-semibold transition-colors ${isActive ? 'text-white' : 'text-gray-500'}`}>
                      {event.event}
                    </p>
                    <p className="text-[9px] text-gray-600 uppercase font-bold">{event.currency} • HIGH IMPACT</p>
                  </div>
                  <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                    isActive ? 'bg-yellow-500 border-yellow-500 text-black' : 'border-white/20'
                  }`}>
                    {isActive && <Check size={12} strokeWidth={4} />}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      <section className="bg-white/5 border border-white/5 rounded-3xl overflow-hidden">
        <div className="p-4 border-b border-white/5">
          <h3 className="text-xs font-bold uppercase text-gray-500 tracking-wider">Account Security</h3>
        </div>
        <div className="p-4 flex items-center gap-4 opacity-50 grayscale cursor-not-allowed">
          <div className="p-2 bg-blue-500/10 text-blue-500 rounded-lg">
            <Shield size={18} />
          </div>
          <div>
            <p className="text-sm font-bold">Biometric Lock</p>
            <p className="text-[10px] text-gray-500">Coming soon in Pro version</p>
          </div>
        </div>
      </section>

      <button 
        onClick={resetData}
        className="w-full flex items-center justify-center gap-2 p-4 text-red-500 bg-red-500/10 border border-red-500/20 rounded-2xl font-bold text-sm"
      >
        <RefreshCcw size={18} />
        Clear All Local Data
      </button>

      <div className="text-center space-y-2 py-6">
        <p className="text-[10px] text-gray-600 font-medium">N GOLD v1.1.0 (Live Mark Edition)</p>
        <p className="text-[9px] text-gray-700 max-w-[200px] mx-auto leading-relaxed">
          Crafted for disciplined traders who treat the market as a business.
        </p>
      </div>
    </div>
  );
};

export default SettingsView;