
export enum SignalType {
  LONG = 'LONG',
  SHORT = 'SHORT',
  WAITING = 'WAITING'
}

export enum FilterType {
  ALL = 'Tất cả',
  LONG = 'Long',
  SHORT = 'Short',
  HIGH_PROB = 'High Prob'
}

export interface Signal {
  id: string;
  pair: string;
  name: string;
  type: SignalType;
  timestamp: string;
  entryZone: string;
  invalidation: string;
  aiInsight: string;
  isHighProb?: boolean;
}

export interface MarketData {
  price: string;
  change: string;
  trend: 'Bullish' | 'Bearish' | 'Neutral';
}
