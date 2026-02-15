
import React, { useState } from 'react';
import { Trade } from '../types';
// Fix: Added missing icons BookOpen, TrendingUp, and TrendingDown
import { Plus, Trash2, Trophy, Skull, LineChart, Hash, BookOpen, TrendingUp, TrendingDown } from 'lucide-react';

interface Props {
  trades: Trade[];
  setTrades: React.Dispatch<React.SetStateAction<Trade[]>>;
}

const JournalView: React.FC<Props> = ({ trades, setTrades }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newTrade, setNewTrade] = useState<Partial<Trade>>({
    type: 'BUY',
    result: 'OPEN',
    date: new Date().toISOString()
  });

  const addTrade = () => {
    if (!newTrade.entry || !newTrade.sl || !newTrade.tp) return;
    
    const trade: Trade = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      type: newTrade.type as 'BUY' | 'SELL',
      entry: Number(newTrade.entry),
      sl: Number(newTrade.sl),
      tp: Number(newTrade.tp),
      result: newTrade.result as 'WIN' | 'LOSS' | 'OPEN',
      notes: newTrade.notes || ''
    };
    
    setTrades([trade, ...trades]);
    setIsAdding(false);
    setNewTrade({ type: 'BUY', result: 'OPEN' });
  };

  const deleteTrade = (id: string) => {
    setTrades(trades.filter(t => t.id !== id));
  };

  const stats = {
    total: trades.length,
    wins: trades.filter(t => t.result === 'WIN').length,
    losses: trades.filter(t => t.result === 'LOSS').length,
    winRate: trades.length ? Math.round((trades.filter(t => t.result === 'WIN').length / trades.filter(t => t.result !== 'OPEN').length) * 100) || 0 : 0
  };

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold">Trade Journal</h2>
          <p className="text-xs text-gray-400">Log your XAUUSD setups</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="bg-yellow-500 p-2.5 rounded-xl text-black"
        >
          <Plus size={20} strokeWidth={3} />
        </button>
      </header>

      {/* Stats Summary */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white/5 border border-white/5 p-3 rounded-2xl text-center">
          <p className="text-[10px] uppercase font-bold text-gray-500 mb-1">Trades</p>
          <div className="flex items-center justify-center gap-1">
            <Hash size={12} className="text-yellow-500" />
            <p className="text-lg font-black">{stats.total}</p>
          </div>
        </div>
        <div className="bg-white/5 border border-white/5 p-3 rounded-2xl text-center">
          <p className="text-[10px] uppercase font-bold text-gray-500 mb-1">Win Rate</p>
          <div className="flex items-center justify-center gap-1">
            <LineChart size={12} className="text-yellow-500" />
            <p className="text-lg font-black">{stats.winRate}%</p>
          </div>
        </div>
        <div className="bg-white/5 border border-white/5 p-3 rounded-2xl text-center">
          <p className="text-[10px] uppercase font-bold text-gray-500 mb-1">Result</p>
          <div className="flex items-center justify-center gap-2">
            <span className="text-green-500 font-bold">{stats.wins}W</span>
            <span className="text-red-500 font-bold">{stats.losses}L</span>
          </div>
        </div>
      </div>

      {/* Adding Modal */}
      {isAdding && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[110] p-4 flex items-center justify-center">
          <div className="bg-zinc-900 border border-white/10 w-full max-w-sm rounded-3xl p-6 space-y-4">
            <h3 className="text-lg font-bold">Log New Trade</h3>
            <div className="flex gap-2">
              <button 
                onClick={() => setNewTrade({...newTrade, type: 'BUY'})}
                className={`flex-1 py-2 rounded-xl text-xs font-bold ${newTrade.type === 'BUY' ? 'bg-green-500 text-black' : 'bg-white/5'}`}
              >BUY</button>
              <button 
                onClick={() => setNewTrade({...newTrade, type: 'SELL'})}
                className={`flex-1 py-2 rounded-xl text-xs font-bold ${newTrade.type === 'SELL' ? 'bg-red-500 text-black' : 'bg-white/5'}`}
              >SELL</button>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <input type="number" placeholder="Entry" className="bg-black border border-white/10 p-3 rounded-xl text-sm" onChange={e => setNewTrade({...newTrade, entry: Number(e.target.value)})}/>
              <input type="number" placeholder="Stop Loss" className="bg-black border border-white/10 p-3 rounded-xl text-sm" onChange={e => setNewTrade({...newTrade, sl: Number(e.target.value)})}/>
              <input type="number" placeholder="Take Profit" className="bg-black border border-white/10 p-3 rounded-xl text-sm" onChange={e => setNewTrade({...newTrade, tp: Number(e.target.value)})}/>
              <select className="bg-black border border-white/10 p-3 rounded-xl text-sm" onChange={e => setNewTrade({...newTrade, result: e.target.value as any})}>
                <option value="OPEN">Open</option>
                <option value="WIN">Win</option>
                <option value="LOSS">Loss</option>
              </select>
            </div>

            <textarea placeholder="Notes (optional)" className="w-full bg-black border border-white/10 p-3 rounded-xl text-sm h-20" onChange={e => setNewTrade({...newTrade, notes: e.target.value})}></textarea>
            
            <div className="flex gap-2 pt-2">
              <button onClick={() => setIsAdding(false)} className="flex-1 py-3 bg-white/5 rounded-xl text-sm font-bold">Cancel</button>
              <button onClick={addTrade} className="flex-1 py-3 bg-yellow-500 text-black rounded-xl text-sm font-bold">Save Trade</button>
            </div>
          </div>
        </div>
      )}

      {/* Trade List */}
      <div className="space-y-4">
        {trades.length === 0 ? (
          <div className="text-center py-20 opacity-30">
            <BookOpen className="mx-auto mb-2" size={40} />
            <p className="text-sm">Your journal is empty.</p>
          </div>
        ) : (
          trades.map((t) => (
            <div key={t.id} className="bg-white/5 border border-white/5 rounded-2xl overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b border-white/5">
                <div className="flex items-center gap-3">
                  <div className={`p-1.5 rounded-lg ${t.type === 'BUY' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                    {t.type === 'BUY' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold">XAUUSD {t.type}</h4>
                    <p className="text-[10px] text-gray-500">{new Date(t.date).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                   {t.result === 'WIN' && <span className="bg-green-500/20 text-green-500 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">WIN</span>}
                   {t.result === 'LOSS' && <span className="bg-red-500/20 text-red-500 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">LOSS</span>}
                   {t.result === 'OPEN' && <span className="bg-gray-500/20 text-gray-500 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">OPEN</span>}
                   <button onClick={() => deleteTrade(t.id)} className="text-gray-600 hover:text-red-500 transition-colors">
                     <Trash2 size={16} />
                   </button>
                </div>
              </div>
              <div className="p-4 grid grid-cols-3 gap-4 bg-white/[0.02]">
                <div>
                  <p className="text-[9px] uppercase text-gray-500 font-bold mb-0.5">Entry</p>
                  <p className="text-xs font-mono">{t.entry.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-[9px] uppercase text-gray-500 font-bold mb-0.5">SL</p>
                  <p className="text-xs font-mono text-red-400">{t.sl.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-[9px] uppercase text-gray-500 font-bold mb-0.5">TP</p>
                  <p className="text-xs font-mono text-green-400">{t.tp.toFixed(2)}</p>
                </div>
              </div>
              {t.notes && (
                <div className="px-4 py-3 bg-black/20 text-[11px] text-gray-400 italic">
                  "{t.notes}"
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default JournalView;
