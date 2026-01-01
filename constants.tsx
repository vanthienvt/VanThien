
import { Signal, SignalType } from './types';

export const MOCK_SIGNALS: Signal[] = [
  {
    id: '1',
    pair: 'ETH/USDT',
    name: 'Ethereum',
    type: SignalType.LONG,
    timestamp: '2 phút trước',
    entryZone: '$2,250 - $2,265',
    invalidation: '$2,210',
    aiInsight: 'BTC holding support at 64k. ETH retesting EMA 200 with high volume indicating a potential breakout from consolidation.',
    isHighProb: true
  },
  {
    id: '2',
    pair: 'AVAX/USDT',
    name: 'Avalanche',
    type: SignalType.SHORT,
    timestamp: '15 phút trước',
    entryZone: '$34.50 - $34.80',
    invalidation: '$35.20',
    aiInsight: 'BTC dominance rising rapidly. AVAX failing to break resistance at $35 and showing bearish divergence on RSI.',
    isHighProb: false
  },
  {
    id: '3',
    pair: 'SOL/USDT',
    name: 'Solana',
    type: SignalType.WAITING,
    timestamp: '1 giờ trước',
    entryZone: 'Approaching $142.00',
    invalidation: '$138.50',
    aiInsight: 'Looking for a sweep of the recent lows before potentially entering a long position. Patience is key here.',
    isHighProb: true
  }
];

export const MOCK_MARKET: { BTC: any } = {
  BTC: {
    price: '$64,230',
    change: '+2.4%',
    trend: 'Bullish'
  }
};
