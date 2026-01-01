
import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import MarketBar from './components/MarketBar';
import FilterChips from './components/FilterChips';
import SignalCard from './components/SignalCard';
import BottomNav from './components/BottomNav';
import { MOCK_SIGNALS, MOCK_MARKET } from './constants';
import { FilterType, SignalType } from './types';

const App: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>(FilterType.ALL);

  const filteredSignals = useMemo(() => {
    return MOCK_SIGNALS.filter(signal => {
      if (activeFilter === FilterType.ALL) return true;
      if (activeFilter === FilterType.LONG) return signal.type === SignalType.LONG;
      if (activeFilter === FilterType.SHORT) return signal.type === SignalType.SHORT;
      if (activeFilter === FilterType.HIGH_PROB) return signal.isHighProb;
      return true;
    });
  }, [activeFilter]);

  return (
    <div className="min-h-screen bg-background-dark text-white flex justify-center">
      {/* Mobile Wrapper */}
      <div className="w-full max-w-md bg-background-dark flex flex-col min-h-screen relative shadow-2xl border-x border-gray-900">
        
        <Header />
        
        <main className="flex-1 pb-32">
          <MarketBar data={MOCK_MARKET.BTC} />
          
          <FilterChips 
            activeFilter={activeFilter} 
            onFilterChange={setActiveFilter} 
          />

          <div className="flex flex-col gap-5 p-4">
            {filteredSignals.length > 0 ? (
              filteredSignals.map(signal => (
                <SignalCard key={signal.id} signal={signal} />
              ))
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-gray-600 gap-4">
                <span className="material-symbols-outlined text-6xl opacity-20">cloud_off</span>
                <p className="text-sm font-bold">Không có tín hiệu nào phù hợp</p>
              </div>
            )}
            
            {/* End of list indicator */}
            <div className="flex items-center justify-center py-8 opacity-20">
              <div className="h-px w-10 bg-gray-500"></div>
              <span className="material-symbols-outlined mx-4 text-sm">auto_awesome</span>
              <div className="h-px w-10 bg-gray-500"></div>
            </div>
          </div>
        </main>

        <BottomNav />
      </div>
    </div>
  );
};

export default App;
