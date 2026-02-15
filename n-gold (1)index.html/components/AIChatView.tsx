
import React, { useState, useRef, useEffect } from 'react';
import { DailyBias } from '../types';
import { getAICoachResponse } from '../services/gemini';
import { Send, Bot, User, Sparkles, Loader2 } from 'lucide-react';

interface Props {
  marketContext: DailyBias;
}

interface Message {
  role: 'user' | 'model';
  text: string;
}

const AIChatView: React.FC<Props> = ({ marketContext }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Hello! I'm your N GOLD coach. I've analyzed your current bias and levels. How can I help you confirm your next setup?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async (customText?: string) => {
    const textToSend = customText || input;
    if (!textToSend.trim() || isLoading) return;

    const newMessages: Message[] = [...messages, { role: 'user', text: textToSend }];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    const response = await getAICoachResponse(textToSend, marketContext, messages);
    
    setMessages([...newMessages, { role: 'model', text: response }]);
    setIsLoading(false);
  };

  const QuickAction = ({ label, prompt }: { label: string, prompt: string }) => (
    <button 
      onClick={() => handleSend(prompt)}
      className="text-[10px] bg-white/5 border border-white/10 px-3 py-1.5 rounded-full hover:bg-yellow-500/10 hover:border-yellow-500/30 transition-all whitespace-nowrap"
    >
      {label}
    </button>
  );

  return (
    <div className="flex flex-col h-full space-y-4">
      <header className="flex items-center gap-3 p-1">
        <div className="p-2 bg-yellow-500 rounded-xl">
          <Bot size={20} className="text-black" />
        </div>
        <div>
          <h2 className="text-sm font-bold flex items-center gap-1.5">
            AI Discipline Coach
            <Sparkles size={12} className="text-yellow-500" />
          </h2>
          <p className="text-[10px] text-gray-500">Context-Aware Analysis</p>
        </div>
      </header>

      {/* Chat Area */}
      <div 
        ref={scrollRef}
        className="flex-1 bg-white/5 border border-white/10 rounded-3xl p-4 overflow-y-auto space-y-4 min-h-[400px]"
      >
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex gap-2 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                msg.role === 'user' ? 'bg-yellow-500 text-black' : 'bg-white/10 text-yellow-500'
              }`}>
                {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
              </div>
              <div className={`p-3 rounded-2xl text-xs leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-yellow-500 text-black font-medium rounded-tr-none' 
                  : 'bg-white/5 border border-white/10 text-gray-200 rounded-tl-none'
              }`}>
                {msg.text}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
             <div className="flex gap-2 items-center bg-white/5 border border-white/10 p-3 rounded-2xl">
               <Loader2 size={14} className="animate-spin text-yellow-500" />
               <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Analyzing Market...</span>
             </div>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        <QuickAction label="Analyze my setup" prompt="Based on my current daily bias and price, should I be looking for a trade right now?" />
        <QuickAction label="Risk check" prompt="I'm feeling a bit FOMO. Give me a discipline reality check." />
        <QuickAction label="News impact" prompt="How should I handle the upcoming USD news relative to my current bias?" />
      </div>

      {/* Input Area */}
      <div className="relative">
        <input 
          type="text" 
          placeholder="Ask your coach..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          className="w-full bg-white/10 border border-white/10 rounded-2xl px-5 py-4 text-sm pr-12 focus:outline-none focus:border-yellow-500/50"
        />
        <button 
          onClick={() => handleSend()}
          disabled={!input.trim() || isLoading}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-yellow-500 rounded-xl text-black disabled:opacity-50"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
};

export default AIChatView;
