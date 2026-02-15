export type Bias = 'BULLISH' | 'BEARISH' | 'NO_TRADE';

export interface DailyBias {
  mood: Bias;
  high: string;
  low: string;
  currentPrice?: string;
  premium: string;
  discount: string;
  date: string;
}

export interface NewsEvent {
  id: string;
  event: string;
  time: string;
  impact: 'High';
  currency: 'USD';
  forecast?: string;
  actual?: string;
  previous?: string;
}

export interface Trade {
  id: string;
  date: string;
  type: 'BUY' | 'SELL';
  entry: number;
  sl: number;
  tp: number;
  result: 'WIN' | 'LOSS' | 'OPEN';
  notes: string;
}

export interface Settings {
  newsAlerts: boolean;
  reminderTime: 5 | 10 | 15;
  selectedNewsIds: string[];
}

export interface RuleCheck {
  id: string;
  text: string;
  checked: boolean;
}