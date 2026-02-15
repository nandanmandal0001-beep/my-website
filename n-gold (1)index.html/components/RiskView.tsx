
import React, { useState, useEffect } from 'react';
import { AlertCircle, Calculator } from 'lucide-react';

const RiskView: React.FC = () => {
  const [balance, setBalance] = useState<string>('1000');
  const [riskPercent, setRiskPercent] = useState<string>('1');
  const [stopLossPips, setStopLossPips] = useState<string>('50'); // points/pips
  const [lotSize, setLotSize] = useState<number>(0);

  useEffect(() => {
    const bal = parseFloat(balance);
    const risk = parseFloat(riskPercent);
    const sl = parseFloat(stopLossPips);

    if (bal > 0 && risk > 0 && sl > 0) {
      // For Gold (100oz standard lot):
      // 1 lot, $1 move = $100 profit/loss
      // If we use "Points" where 10 points = $1.00 move:
      // Risk Amount = Balance * (Risk / 100)
      // Pip Value for 0.01 lot per 10 "pips" ($1.00 move) is roughly $1.
      // Lot Size = Risk Amount / (SL in pips * pip value per lot)
      // Let's assume standard broker: 1.00 lot, 100 pip move (1.00 price) = $100.
      // So 1 pip = $1 on 1 lot.
      
      const riskAmount = bal * (risk / 100);
      const calculatedLots = riskAmount / sl;
      setLotSize(Number(calculatedLots.toFixed(2)));
    } else {
      setLotSize(0);
    }
  }, [balance, riskPercent, stopLossPips]);

  const isHighRisk = parseFloat(riskPercent) > 1;

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-xl font-bold">XAUUSD Risk Calculator</h2>
        <p className="text-xs text-gray-400">Calculate lot size based on points/pips</p>
      </header>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-6 space-y-6">
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-400 uppercase">Account Balance ($)</label>
            <input 
              type="number" 
              value={balance}
              onChange={(e) => setBalance(e.target.value)}
              className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-lg font-bold focus:outline-none focus:border-yellow-500/50"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-400 uppercase">Risk % per Trade</label>
            <div className="relative">
              <input 
                type="number" 
                value={riskPercent}
                onChange={(e) => setRiskPercent(e.target.value)}
                className={`w-full bg-black/50 border rounded-xl px-4 py-3 text-lg font-bold focus:outline-none ${
                  isHighRisk ? 'border-red-500/50 text-red-500' : 'border-white/10'
                }`}
              />
              <span className={`absolute right-4 top-1/2 -translate-y-1/2 font-bold ${isHighRisk ? 'text-red-500' : 'text-gray-500'}`}>%</span>
            </div>
            {isHighRisk && (
              <p className="text-[10px] text-red-500 flex items-center gap-1 mt-1">
                <AlertCircle size={10} />
                Warning: Trading more than 1% risk is aggressive.
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-400 uppercase">Stop Loss (Points/Pips)</label>
            <input 
              type="number" 
              value={stopLossPips}
              onChange={(e) => setStopLossPips(e.target.value)}
              className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-lg font-bold focus:outline-none focus:border-yellow-500/50"
            />
            <p className="text-[10px] text-gray-500 italic mt-1">Example: 2020.00 to 2015.00 = 50 points/pips</p>
          </div>
        </div>

        <div className="pt-4 border-t border-white/5">
          <div className="bg-yellow-500 p-5 rounded-2xl flex items-center justify-between text-black shadow-lg shadow-yellow-500/10">
            <div>
              <p className="text-[10px] font-black uppercase opacity-60">Recommended Lot Size</p>
              <h3 className="text-3xl font-black">{lotSize > 0 ? lotSize : '0.00'}</h3>
            </div>
            <Calculator size={32} className="opacity-40" />
          </div>
        </div>
      </div>

      <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
        <h4 className="text-xs font-bold mb-2 flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></span>
          Quick Stats
        </h4>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-[10px] text-gray-500 uppercase">Cash at Risk</p>
            <p className="text-sm font-bold text-red-400">${(parseFloat(balance) * parseFloat(riskPercent) / 100).toFixed(2)}</p>
          </div>
          <div>
            <p className="text-[10px] text-gray-500 uppercase">Instrument</p>
            <p className="text-sm font-bold">XAUUSD</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiskView;
