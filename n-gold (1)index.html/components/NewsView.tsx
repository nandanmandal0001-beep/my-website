import React, { useState } from 'react';
import { MOCK_NEWS_EVENTS } from '../constants';
import { Settings } from '../types';
import { Bell, BellOff, Info, ArrowRight, TrendingDown, TrendingUp } from 'lucide-react';

interface Props {
  settings: Settings;
}

const NewsView: React.FC<Props> = ({ settings }) => {
  const [selectedEvent, setSelectedEvent] = useState<typeof MOCK_NEWS_EVENTS[number] | null>(null);

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold">News Calendar</h2>
          <p className="text-xs text-gray-400">High Impact USD Events</p>
        </div>
        <div className="p-2 bg-yellow-500/10 rounded-full">
          <Bell size={20} className="text-yellow-500" />
        </div>
      </header>

      {/* Events List */}
      <div className="space-y-3">
        {MOCK_NEWS_EVENTS.map((item) => {
          const isAlertActive = settings.newsAlerts && settings.selectedNewsIds.includes(item.id);
          
          return (
            <button
              key={item.id}
              onClick={() => setSelectedEvent(item)}
              className={`w-full p-4 rounded-2xl border flex items-center justify-between transition-all ${
                selectedEvent?.id === item.id 
                  ? 'border-yellow-500 bg-yellow-500/5' 
                  : 'border-white/5 bg-white/5 hover:bg-white/10'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="text-center w-12 shrink-0">
                  <p className="text-sm font-bold">{item.time}</p>
                  <p className="text-[9px] uppercase text-gray-500">EST</p>
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold">{item.event}</p>
                    {isAlertActive ? (
                      <Bell size={10} className="text-yellow-500 fill-yellow-500" />
                    ) : (
                      <BellOff size={10} className="text-gray-700" />
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-2.5 h-2.5 bg-red-500 rounded-sm"></span>
                    <span className="text-[10px] uppercase font-medium text-gray-400">High Impact</span>
                  </div>
                </div>
              </div>
              <ArrowRight size={16} className="text-gray-600" />
            </button>
          );
        })}
      </div>

      {/* Probability Guidance */}
      {selectedEvent && (
        <div className="mt-8 p-5 bg-yellow-500/10 border border-yellow-500/20 rounded-2xl space-y-4 animate-in slide-in-from-bottom-4 duration-300">
          <div className="flex items-center gap-2 text-yellow-500">
            <Info size={18} />
            <h3 className="font-bold text-sm">Impact Analysis: {selectedEvent.event}</h3>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            <div className="p-3 bg-black/40 rounded-xl border border-white/5">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp size={16} className="text-green-500" />
                <span className="text-xs font-bold uppercase text-green-500">Hawkish Outcome</span>
              </div>
              <p className="text-[11px] text-gray-300 leading-relaxed">
                If USD data is <span className="text-green-400">Positive/Hawkish</span> (Actual &gt; Forecast):
              </p>
              <p className="text-xs font-bold mt-1 text-white">
                USD Strength → Gold (XAUUSD) has higher probability to move DOWN.
              </p>
            </div>

            <div className="p-3 bg-black/40 rounded-xl border border-white/5">
              <div className="flex items-center gap-2 mb-2">
                <TrendingDown size={16} className="text-red-500" />
                <span className="text-xs font-bold uppercase text-red-500">Dovish Outcome</span>
              </div>
              <p className="text-[11px] text-gray-300 leading-relaxed">
                If USD data is <span className="text-red-400">Negative/Dovish</span> (Actual &lt; Forecast):
              </p>
              <p className="text-xs font-bold mt-1 text-white">
                USD Weakness → Gold (XAUUSD) has higher probability to move UP.
              </p>
            </div>
          </div>

          <p className="text-[10px] text-gray-500 italic text-center">
            * Probability-based guidance, not a trading signal. Always wait for price confirmation.
          </p>
        </div>
      )}
    </div>
  );
};

export default NewsView;