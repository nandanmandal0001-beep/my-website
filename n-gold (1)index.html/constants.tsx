
import React from 'react';
import { 
  Home, 
  Newspaper, 
  Calculator, 
  BookOpen, 
  CheckCircle2, 
  Settings as SettingsIcon,
  MessageSquareQuote
} from 'lucide-react';

export const NAVIGATION_TABS = [
  { id: 'home', label: 'Mood', icon: <Home size={20} /> },
  { id: 'news', label: 'News', icon: <Newspaper size={20} /> },
  { id: 'calc', label: 'Risk', icon: <Calculator size={20} /> },
  { id: 'ai', label: 'AI Coach', icon: <MessageSquareQuote size={20} /> },
  { id: 'journal', label: 'Journal', icon: <BookOpen size={20} /> },
  { id: 'rules', label: 'Rules', icon: <CheckCircle2 size={20} /> },
  { id: 'settings', label: 'Settings', icon: <SettingsIcon size={20} /> },
];

export const MOCK_NEWS_EVENTS = [
  { id: '1', event: 'CPI m/m', time: '08:30', impact: 'High', currency: 'USD', forecast: '0.2%', actual: '0.4%' },
  { id: '2', event: 'NFP Employment Change', time: '08:30', impact: 'High', currency: 'USD', forecast: '180K' },
  { id: '3', event: 'FOMC Statement', time: '14:00', impact: 'High', currency: 'USD' },
  { id: '4', event: 'Fed Chair Powell Speaks', time: '14:30', impact: 'High', currency: 'USD' },
  { id: '5', event: 'Core PCE Price Index', time: '08:30', impact: 'High', currency: 'USD' },
  { id: '6', event: 'Advance GDP q/q', time: '08:30', impact: 'High', currency: 'USD' },
] as const;

export const INITIAL_RULES = [
  { id: '1', text: 'Trend Aligned with Daily Bias?', checked: false },
  { id: '2', text: 'Trading in London or NY Session?', checked: false },
  { id: '3', text: 'Risk ≤ 1% of Balance?', checked: false },
  { id: '4', text: 'Stop Loss set for all entries?', checked: false },
  { id: '5', text: 'Max 2 trades today?', checked: false },
];

export const DISCIPLINE_MESSAGES = [
  "Trade only in London/NY session. Max 2 trades today.",
  "Be a patient hunter, not a desperate gambler.",
  "Protect your capital first. Profits come second.",
  "If the setup isn't there, the best trade is NO trade.",
  "Don't chase candles. Wait for your zone.",
  "Losses are part of the game. Revenge trading is the end of the game.",
];
