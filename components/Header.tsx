
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between p-4 bg-background-dark sticky top-0 z-30">
      <h2 className="text-xl font-bold leading-tight tracking-tight text-white">
        Tín hiệu Giao dịch
      </h2>
      <div className="flex items-center gap-3">
        <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-800 text-gray-300 transition-colors">
          <span className="material-symbols-outlined">notifications</span>
        </button>
        <button className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
          <span className="material-symbols-outlined">filter_list</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
