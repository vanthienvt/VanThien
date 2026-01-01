
import React from 'react';

const BottomNav: React.FC = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 mx-auto max-w-md bg-[#0b101b] border-t border-gray-800 px-2 pb-safe z-50">
      <div className="flex justify-around items-center h-18 py-2">
        <button className="flex flex-col items-center justify-center w-full h-full text-gray-500 hover:text-primary transition-colors gap-1">
          <span className="material-symbols-outlined text-2xl">dashboard</span>
          <span className="text-[10px] font-bold">Home</span>
        </button>
        <button className="flex flex-col items-center justify-center w-full h-full text-primary gap-1 relative">
          <span className="absolute top-2 right-1/3 w-2 h-2 bg-danger rounded-full animate-pulse border-2 border-background-dark"></span>
          <span className="material-symbols-outlined text-2xl fill-current">bolt</span>
          <span className="text-[10px] font-bold">Signals</span>
        </button>
        <button className="flex flex-col items-center justify-center w-full h-full text-gray-500 hover:text-primary transition-colors gap-1">
          <span className="material-symbols-outlined text-2xl text-[28px]">account_balance_wallet</span>
          <span className="text-[10px] font-bold">Wallet</span>
        </button>
        <button className="flex flex-col items-center justify-center w-full h-full text-gray-500 hover:text-primary transition-colors gap-1">
          <span className="material-symbols-outlined text-2xl">settings</span>
          <span className="text-[10px] font-bold">Settings</span>
        </button>
      </div>
    </nav>
  );
};

export default BottomNav;
