
import React from 'react';
import { MarketData } from '../types';

interface MarketBarProps {
  data: MarketData;
}

const MarketBar: React.FC<MarketBarProps> = ({ data }) => {
  return (
    <div className="px-4 pb-2 pt-2">
      <div className="flex items-center justify-between bg-gradient-to-r from-[#1a2233] to-[#111827] rounded-xl p-3 border border-gray-800 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#f7931a] flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-[#f7931a]/20">
            BTC
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Market Context</span>
            <div className="flex items-center gap-1">
              <span className="text-sm font-bold text-white">Trend: {data.trend}</span>
              <span className="material-symbols-outlined text-success text-sm font-bold">
                {data.trend === 'Bullish' ? 'trending_up' : 'trending_down'}
              </span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <p className="text-white font-bold text-sm">{data.price}</p>
          <p className="text-success text-xs font-bold">{data.change}</p>
        </div>
      </div>
    </div>
  );
};

export default MarketBar;
