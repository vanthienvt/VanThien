
import React from 'react';
import { Signal, SignalType } from '../types';

interface SignalCardProps {
  signal: Signal;
}

const SignalCard: React.FC<SignalCardProps> = ({ signal }) => {
  const isWaiting = signal.type === SignalType.WAITING;
  const isLong = signal.type === SignalType.LONG;
  const isShort = signal.type === SignalType.SHORT;

  const getTypeStyle = () => {
    if (isLong) return 'bg-success/10 text-success';
    if (isShort) return 'bg-danger/10 text-danger';
    return 'bg-gray-500/10 text-gray-400';
  };

  const getIcon = () => {
    if (isLong) return 'arrow_upward';
    if (isShort) return 'arrow_downward';
    return 'hourglass_top';
  };

  return (
    <div className={`flex flex-col gap-4 rounded-2xl bg-card-dark p-5 shadow-sm border border-gray-800 transition-all duration-200 hover:border-gray-700 ${isWaiting ? 'opacity-70' : ''}`}>
      {/* Header */}
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center">
            <span className="text-gray-300 font-bold text-xs">{signal.pair.split('/')[0]}</span>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white leading-none mb-1">{signal.pair}</h3>
            <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">{signal.name}</p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <div className={`flex items-center gap-1 px-2.5 py-1 rounded-md ${getTypeStyle()}`}>
            <span className="material-symbols-outlined text-[16px] font-bold">{getIcon()}</span>
            <span className="text-[10px] font-black uppercase tracking-widest">{signal.type}</span>
          </div>
          <span className="text-[10px] text-gray-500 font-medium">{signal.timestamp}</span>
        </div>
      </div>

      <div className="h-px bg-gray-800 w-full opacity-50"></div>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-6">
        <div className="flex flex-col gap-1.5">
          <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Sniper Entry Zone</span>
          <span className="text-sm font-bold text-success">{signal.entryZone}</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Invalidation</span>
          <span className="text-sm font-bold text-danger">{signal.invalidation}</span>
        </div>
      </div>

      {/* Insight */}
      <div className="bg-[#1a2233]/40 rounded-xl p-4 border border-gray-800/50">
        <div className="flex items-center gap-2 mb-2">
          <span className="material-symbols-outlined text-primary text-lg fill-current">psychology</span>
          <span className="text-xs font-bold text-primary tracking-tight">AI Analysis Insight</span>
        </div>
        <p className="text-xs text-gray-400 leading-relaxed font-medium">
          {signal.aiInsight}
        </p>
      </div>

      {/* Actions */}
      <div className="mt-1 flex gap-2">
        {isWaiting ? (
          <button className="w-full bg-gray-800 hover:bg-gray-700 text-gray-300 font-bold text-xs py-3 rounded-xl transition-all flex items-center justify-center gap-2">
            <span>Set Notification</span>
            <span className="material-symbols-outlined text-sm">notifications</span>
          </button>
        ) : (
          <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold text-xs py-3 rounded-xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
            <span>Place Order</span>
            <span className="material-symbols-outlined text-sm">open_in_new</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default SignalCard;
