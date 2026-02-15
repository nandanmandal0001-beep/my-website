
import React, { useState } from 'react';
import { RuleCheck } from '../types';
import { Check, ShieldCheck, Info } from 'lucide-react';

interface Props {
  rules: RuleCheck[];
  setRules: React.Dispatch<React.SetStateAction<RuleCheck[]>>;
}

const RulesView: React.FC<Props> = ({ rules, setRules }) => {
  const [agreed, setAgreed] = useState(false);

  const toggleRule = (id: string) => {
    setRules(prev => prev.map(r => r.id === id ? { ...r, checked: !r.checked } : r));
  };

  const allChecked = rules.every(r => r.checked);

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-xl font-bold">Discipline Checklist</h2>
        <p className="text-xs text-gray-400">Confirm your setup before hitting Buy/Sell</p>
      </header>

      <div className="space-y-4">
        {rules.map((rule) => (
          <button
            key={rule.id}
            onClick={() => toggleRule(rule.id)}
            className={`w-full p-4 rounded-2xl border flex items-center gap-4 transition-all ${
              rule.checked 
                ? 'border-yellow-500/50 bg-yellow-500/5' 
                : 'border-white/5 bg-white/5'
            }`}
          >
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
              rule.checked ? 'border-yellow-500 bg-yellow-500 text-black' : 'border-white/20'
            }`}>
              {rule.checked && <Check size={16} strokeWidth={4} />}
            </div>
            <span className={`text-sm text-left font-medium ${rule.checked ? 'text-white' : 'text-gray-400'}`}>
              {rule.text}
            </span>
          </button>
        ))}
      </div>

      <div className={`p-6 rounded-3xl border transition-all duration-500 flex flex-col items-center gap-4 text-center ${
        allChecked ? 'border-yellow-500 bg-yellow-500/10' : 'border-white/5 bg-white/5'
      }`}>
        <ShieldCheck size={32} className={allChecked ? 'text-yellow-500' : 'text-gray-600'} />
        <div>
          <h3 className={`text-lg font-bold ${allChecked ? 'text-yellow-500' : 'text-gray-500'}`}>
            {allChecked ? "Ready to Trade!" : "Pending Checklist"}
          </h3>
          <p className="text-xs text-gray-500 mt-1 max-w-[200px]">
            {allChecked 
              ? "All rules followed. Maintain your patience." 
              : "Review your rules. Don't let FOMO control you."}
          </p>
        </div>

        <div className="w-full pt-4 border-t border-white/5">
          <label className="flex items-center justify-center gap-3 cursor-pointer">
            <input 
              type="checkbox" 
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="w-5 h-5 rounded accent-yellow-500 bg-black border-white/20"
            />
            <span className="text-xs font-bold text-gray-300">I agree to follow my rules today.</span>
          </label>
        </div>
      </div>

      <div className="flex gap-3 p-4 bg-blue-500/10 border border-blue-500/20 rounded-2xl">
         <Info size={20} className="text-blue-500 shrink-0" />
         <p className="text-[10px] text-blue-200 leading-relaxed italic">
           “The best traders have no ego. They stick to their rules. If the rules say no trade, they walk away.”
         </p>
      </div>
    </div>
  );
};

export default RulesView;
