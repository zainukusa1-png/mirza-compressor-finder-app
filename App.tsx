
import React, { useState, useMemo, useEffect } from 'react';
import { Compressor, BrandType, GasFilterType } from './types';
import { DATABASE, GAS_CONFIGS, WHATSAPP_NUMBER } from './constants';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [brandFilter, setBrandFilter] = useState<BrandType>('All');
  const [gasFilter, setGasFilter] = useState<GasFilterType>('All');
  const [selectedCompressor, setSelectedCompressor] = useState<Compressor | null>(null);

  // Filtered list based on search and filters
  const filteredData = useMemo(() => {
    if (!searchTerm && brandFilter === 'All' && gasFilter === 'All') return [];
    return DATABASE.filter(item => {
      const matchSearch = searchTerm === '' || 
        item.model.toLowerCase().includes(searchTerm.toLowerCase()) || 
        item.code.toLowerCase().includes(searchTerm.toLowerCase());
      const matchBrand = brandFilter === 'All' || item.brand === brandFilter;
      const matchGas = gasFilter === 'All' || item.gas.includes(gasFilter);
      return matchSearch && matchBrand && matchGas;
    });
  }, [searchTerm, brandFilter, gasFilter]);

  const getGasStyles = (gas: string) => {
    for (const key in GAS_CONFIGS) {
      if (gas.includes(key)) return GAS_CONFIGS[key];
    }
    return GAS_CONFIGS.default;
  };

  const openWhatsApp = (msg: string = '') => {
    // Standardizing on wa.me which is the most reliable short-link for deep-linking on mobile and desktop
    const cleanNumber = WHATSAPP_NUMBER.replace(/\D/g, '');
    const url = `https://wa.me/${cleanNumber}${msg ? `?text=${encodeURIComponent(msg)}` : ''}`;
    
    // Attempting window.open first to keep the app open in the background
    const newWindow = window.open(url, '_blank', 'noopener,noreferrer');
    
    // Robust fallback: if a popup blocker prevents window.open, redirect the current location instead
    if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
      window.location.href = url;
    }
  };

  return (
    <div className="min-h-screen pb-24 relative">
      {/* Background Effect */}
      <div className="fixed inset-0 pointer-events-none opacity-20 bg-[radial-gradient(circle_at_50%_0%,#1a2a40_0%,#050b14_70%)]" />

      {/* Header Section */}
      <header className="pt-12 pb-8 text-center px-4 relative z-10">
        <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-2">
          MIRZA FINDER<span className="text-[#f6c11a]">.</span>
        </h1>
        <p className="text-xs uppercase tracking-[0.4em] text-slate-500 font-semibold">
          Next-Gen Compressor Intelligence Database
        </p>
      </header>

      {/* Search & Filter Controls */}
      <main className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="glass p-2 rounded-3xl mb-8 flex items-center shadow-2xl transition-all focus-within:ring-2 focus-within:ring-[#f6c11a]/50">
          <div className="pl-6 pr-3">
            <svg className="w-6 h-6 text-[#f6c11a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Type Model, HP, or Code..."
            className="w-full bg-transparent border-none py-4 text-xl outline-none placeholder:text-slate-600"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          <select
            className="glass rounded-full px-6 py-2.5 outline-none cursor-pointer hover:bg-white/10 transition-colors border-[#f6c11a]/40 appearance-none bg-[#050b14]"
            value={brandFilter}
            onChange={(e) => setBrandFilter(e.target.value as BrandType)}
          >
            <option value="All">All Brands</option>
            <option value="Danfoss">Danfoss</option>
            <option value="Embraco">Embraco</option>
            <option value="GMCC">GMCC</option>
            <option value="Jiaxipera">Jiaxipera</option>
            <option value="ACC (Cubigel)">ACC (Cubigel)</option>
            <option value="Copeland">Copeland</option>
          </select>

          {(['All', 'R600A', 'R134A', 'R290', 'R404A/R507', 'R452A', 'R32'] as GasFilterType[]).map(gas => (
            <button
              key={gas}
              onClick={() => setGasFilter(gas)}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all ${
                gasFilter === gas 
                ? 'bg-[#f6c11a] text-black shadow-[0_0_15px_rgba(246,193,26,0.5)]' 
                : 'glass hover:bg-white/10 text-white'
              }`}
            >
              {gas}
            </button>
          ))}
        </div>

        {/* Results Info */}
        {filteredData.length > 0 && (
          <div className="text-center mb-8">
            <span className="text-[#f6c11a] text-sm font-black tracking-widest uppercase">
              {filteredData.length} COMPRESSORS FOUND
            </span>
          </div>
        )}

        {/* Results Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredData.map((item, idx) => {
            const styles = getGasStyles(item.gas);
            return (
              <div 
                key={`${item.code}-${idx}`}
                onClick={() => setSelectedCompressor(item)}
                className="group relative cursor-pointer glass rounded-[2rem] p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl overflow-hidden"
                style={{ borderColor: `${styles.color}33` }}
              >
                {/* Visual Accent */}
                <div 
                  className="absolute -top-10 -right-10 w-32 h-32 blur-[60px] opacity-20 rounded-full"
                  style={{ backgroundColor: styles.color }}
                />

                <div className="relative z-10">
                  <p className="text-[10px] font-black tracking-[0.3em] uppercase mb-1" style={{ color: styles.color }}>
                    {item.brand}
                  </p>
                  <h3 className="text-2xl font-black mb-1 group-hover:text-white transition-colors">{item.model}</h3>
                  <p className="text-xs font-mono text-slate-500 mb-6">{item.code}</p>
                  
                  <div className="flex items-baseline gap-1 mb-8">
                    <span className="text-4xl font-black gold-glow" style={{ color: styles.color }}>{item.hp}</span>
                    <span className="text-sm font-bold text-slate-400">HP</span>
                  </div>

                  <div 
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-[10px] font-black uppercase"
                    style={{ borderColor: styles.color, color: styles.color, backgroundColor: `${styles.color}11` }}
                  >
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                      <path d={styles.icon} />
                    </svg>
                    {item.gas}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredData.length === 0 && (
          <div className="flex flex-col items-center justify-center py-32 text-slate-700 opacity-30">
            <svg className="w-24 h-24 mb-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M15.5,14H14.71L14.44,13.73C15.41,12.59 16,11.11 16,9.5A6.5,6.5 0 0,0 9.5,3A6.5,6.5 0 0,0 9.5,16C11.11,16 12.59,15.41 13.73,14.44L14,14.71V15.5L19,20.5L20.5,19L15.5,14M9.5,14C7,14 5,12 5,9.5C5,7 7,5 9.5,5C12,5 14,7 14,9.5C14,12 12,14 9.5,14Z" />
            </svg>
            <p className="text-xl font-bold uppercase tracking-widest">Awaiting Your Search Command...</p>
          </div>
        )}
      </main>

      {/* Floating WhatsApp Button */}
      <button 
        onClick={() => openWhatsApp('Hello Mirza! I found your app and have a question.')}
        className="fixed bottom-8 right-8 w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(37,211,102,0.4)] z-50 hover:scale-110 hover:rotate-12 transition-all group active:scale-90"
        aria-label="Contact on WhatsApp"
      >
        <svg className="w-9 h-9 text-white drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42 1.56 1.56 2.41 3.63 2.41 5.83 0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.19-.3a8.132 8.132 0 0 1-1.26-4.38c.01-4.54 3.7-8.24 8.24-8.24m-3.53 4.75c-.19 0-.52.07-.79.37-.27.3-1.03 1.01-1.03 2.47 0 1.46 1.06 2.87 1.21 3.07.15.2 2.09 3.19 5.05 4.47.7.3 1.25.48 1.68.62.71.22 1.36.19 1.87.12.57-.08 1.75-.71 2-1.4.25-.69.25-1.28.17-1.4-.07-.12-.27-.19-.57-.34-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77 1.01-.94 1.19-.17.18-.34.2-.64.05-.3-.15-1.26-.47-2.39-1.48-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.34.45-.51.15-.17.2-.29.3-.49.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.6-.5-.52-.67-.53-.17-.01-.37-.01-.57-.01Z" />
        </svg>
      </button>

      {/* Detail Modal */}
      {selectedCompressor && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/90 backdrop-blur-xl" 
            onClick={() => setSelectedCompressor(null)} 
          />
          <div className="relative glass w-full max-w-xl rounded-[3rem] p-10 shadow-2xl border-2 animate-in fade-in zoom-in duration-300"
               style={{ borderColor: getGasStyles(selectedCompressor.gas).color }}>
            <button 
              className="absolute top-6 right-8 text-3xl font-light hover:rotate-90 transition-all text-slate-400"
              onClick={() => setSelectedCompressor(null)}
            >
              &times;
            </button>
            
            <p className="text-xs font-black tracking-[0.5em] text-slate-500 uppercase mb-4">
              {selectedCompressor.brand} PROFESSIONAL
            </p>
            <h2 className="text-5xl font-black mb-2">{selectedCompressor.model}</h2>
            <p className="text-xl font-mono mb-10" style={{ color: getGasStyles(selectedCompressor.gas).color }}>
              {selectedCompressor.code}
            </p>

            <div className="grid grid-cols-2 gap-10 mb-10">
              <div>
                <span className="block text-[10px] font-black uppercase text-slate-600 mb-1">CAPACITY</span>
                <span className="text-3xl font-black">{selectedCompressor.hp} HP</span>
              </div>
              <div>
                <span className="block text-[10px] font-black uppercase text-slate-600 mb-1">REFRIGERANT</span>
                <span className="text-3xl font-black" style={{ color: getGasStyles(selectedCompressor.gas).color }}>
                  {selectedCompressor.gas}
                </span>
              </div>
              <div className="col-span-2">
                <span className="block text-[10px] font-black uppercase text-slate-600 mb-1">APPLICATION</span>
                <span className="text-2xl font-bold">{selectedCompressor.application}</span>
              </div>
            </div>

            <button
              onClick={() => openWhatsApp(`Hi Mirza Finder! I need more info about the compressor: ${selectedCompressor.model} (${selectedCompressor.code}).`)}
              className="w-full py-5 rounded-2xl font-black text-lg transition-all hover:scale-[1.02] active:scale-95 shadow-xl"
              style={{ backgroundColor: getGasStyles(selectedCompressor.gas).color, color: '#000' }}
            >
              INQUIRE ON WHATSAPP
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
