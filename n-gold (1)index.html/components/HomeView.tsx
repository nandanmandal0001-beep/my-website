
import React, { useMemo } from 'react';
import { DailyBias, Bias } from '../types';
import { TrendingUp, TrendingDown, HelpCircle, AlertTriangle, Crosshair } from 'lucide-react';

interface Props {
  bias: DailyBias;
  setBias: React.Dispatch<React.SetStateAction<DailyBias>>;
  disciplineMsg: string;
}

const HomeView: React.FC<Props> = ({ bias, setBias, disciplineMsg }) => {
  const updateBias = (field: keyof DailyBias, value: string) => {
    setBias(prev => ({ ...prev, [field]: value }));
  };

  const getMoodConfig = (mood: Bias) => {
    switch (mood) {
      case 'BULLISH': return { color: 'text-green-500', bg: 'bg-green-500/10', icon: <TrendingUp size={24} />, border: 'border-green-500/30' };
      case 'BEARISH': return { color: 'text-red-500', bg: 'bg-red-500/10', icon: <TrendingDown size={24} />, border: 'border-red-500/30' };
      default: return { color: 'text-gray-400', bg: 'bg-gray-500/10', icon: <HelpCircle size={24} />, border: 'border-gray-500/30' };
    }
  };

  const moodConfig = getMoodConfig(bias.mood);

  const priceMetrics = useMemo(() => {
    const h = parseFloat(bias.high);
    const l = parseFloat(bias.low);
    const cp = parseFloat(bias.currentPrice || '');
    
    if (isNaN(h) || isNaN(l) || isNaN(cp)) return null;
    
    const range = h - l;
    if (range <= 0) return null;
    
    const midPoint = l + (range / 2);
    const positionPercent = ((cp - l) / range) * 100;
    
    return {
      midPoint,
      position: Math.min(Math.max(positionPercent, 0), 100),
      isPremium: cp > midPoint,
      isDiscount: cp < midPoint,
      zone: cp > midPoint ? 'PREMIUM (Look for Sells)' : cp < midPoint ? 'DISCOUNT (Look for Buys)' : 'EQUILIBRIUM'
    };
  }, [bias.high, bias.low, bias.currentPrice]);

  return (
    <div className="space-y-6">
      {/* Daily Discipline */}
      <section className="bg-yellow-500/10 border border-yellow-500/30 p-4 rounded-2xl flex gap-3 items-center">
        <AlertTriangle className="text-yellow-500 shrink-0" size={20} />
        <p className="text-yellow-200 text-sm font-medium leading-snug">{disciplineMsg}</p>
      </section>

      {/* Mood Selector */}
      <section className="space-y-3">
        <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">Today's Gold Mood</label>
        <div className="grid grid-cols-3 gap-3">
          {(['BULLISH', 'BEARISH', 'NO_TRADE'] as Bias[]).map((m) => (
            <button
              key={m}
              onClick={() => updateBias('mood', m)}
              className={`py-3 rounded-xl border text-xs font-bold transition-all ${
                bias.mood === m 
                  ? 'border-yellow-500 bg-yellow-500/20 text-yellow-500' 
                  : 'border-white/10 bg-white/5 text-gray-400'
              }`}
            >
              {m.replace('_', ' ')}
            </button>
          ))}
        </div>
      </section>

      {/* Market Tracking Visualizer */}
      <section className="bg-white/5 border border-white/10 rounded-3xl p-5 space-y-4">
        <div className="flex items-center justify-between">
            <h3 className="text-xs font-black uppercase tracking-widest text-yellow-500 flex items-center gap-2">
                <Crosshair size={14} />
                Live Market Mark
            </h3>
            {priceMetrics && (
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${priceMetrics.isPremium ? 'bg-red-500/20 text-red-500' : 'bg-green-500/20 text-green-500'}`}>
                    {priceMetrics.zone}
                </span>
            )}
        </div>

        {/* The Vertical Scale */}
        <div className="flex gap-4 h-48">
            <div className="relative flex-1 bg-white/5 rounded-xl border border-white/5 overflow-hidden flex flex-col">
                <div className="h-1/2 bg-red-500/5 flex items-end justify-center pb-2">
                    <span className="text-[9px] font-black uppercase text-red-500/40 tracking-tighter">Premium</span>
                </div>
                <div className="h-[1px] w-full bg-white/20 relative z-10">
                   <div className="absolute right-0 -top-2 text-[8px] text-gray-500 font-bold uppercase pr-1">EQ</div>
                </div>
                <div className="h-1/2 bg-green-500/5 pt-2 flex justify-center">
                    <span className="text-[9px] font-black uppercase text-green-500/40 tracking-tighter">Discount</span>
                </div>

                {/* Current Price Marker */}
                {priceMetrics && (
                    <div 
                        className="absolute left-0 right-0 h-[2px] bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.5)] z-20 transition-all duration-500 ease-in-out"
                        style={{ bottom: `${priceMetrics.position}%` }}
                    >
                        <div className="absolute -left-1 -top-1.5 w-3 h-3 bg-yellow-400 rounded-full border-2 border-black"></div>
                        <div className="absolute left-4 -top-3.5 bg-yellow-400 text-black px-1.5 py-0.5 rounded text-[10px] font-black shadow-lg">
                            {bias.currentPrice}
                        </div>
                    </div>
                )}
            </div>
            
            <div className="w-24 space-y-2 flex flex-col justify-between">
                <div className="space-y-1">
                    <label className="text-[9px] uppercase font-bold text-gray-500">Daily High</label>
                    <input 
                      type="number" 
                      placeholder="High"
                      value={bias.high}
                      onChange={(e) => updateBias('high', e.target.value)}
                      className="w-full bg-black/40 border border-white/10 rounded-lg px-2 py-1.5 text-xs focus:border-red-500/50 outline-none"
                    />
                </div>
                <div className="space-y-1">
                    <label className="text-[9px] uppercase font-bold text-yellow-500">Live Price</label>
                    <input 
                      type="number" 
                      placeholder="Current"
                      value={bias.currentPrice}
                      onChange={(e) => updateBias('currentPrice', e.target.value)}
                      className="w-full bg-yellow-500/10 border border-yellow-500/30 rounded-lg px-2 py-1.5 text-xs font-bold text-yellow-200 outline-none"
                    />
                </div>
                <div className="space-y-1">
                    <label className="text-[9px] uppercase font-bold text-gray-500">Daily Low</label>
                    <input 
                      type="number" 
                      placeholder="Low"
                      value={bias.low}
                      onChange={(e) => updateBias('low', e.target.value)}
                      className="w-full bg-black/40 border border-white/10 rounded-lg px-2 py-1.5 text-xs focus:border-green-500/50 outline-none"
                    />
                </div>
            </div>
        </div>
      </section>

      {/* Main Status Display */}
      <div className={`p-6 rounded-3xl border ${moodConfig.border} ${moodConfig.bg} flex flex-col items-center justify-center gap-3 text-center`}>
         {moodConfig.icon}
         <div>
            <h2 className={`text-2xl font-black uppercase tracking-tighter ${moodConfig.color}`}>{bias.mood.replace('_', ' ')}</h2>
            <p className="text-xs text-gray-400 mt-1">{bias.date}</p>
         </div>
      </div>

      {/* Key Levels Inputs */}
      <section className="space-y-4">
        <h3 className="text-sm font-bold flex items-center gap-2">
          <span className="w-1 h-4 bg-yellow-500 rounded-full"></span>
          Trading Zones
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase font-bold text-gray-500">Premium Area</label>
            <input 
              type="text" 
              placeholder="Supply/HWB"
              value={bias.premium}
              onChange={(e) => updateBias('premium', e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-yellow-500/50"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase font-bold text-gray-500">Discount Area</label>
            <input 
              type="text" 
              placeholder="Demand/OB"
              value={bias.discount}
              onChange={(e) => updateBias('discount', e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-yellow-500/50"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomeView;
