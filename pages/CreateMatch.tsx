
import React, { useState } from 'react';

interface Props {
  onBack: () => void;
  onConfirm: () => void;
}

const CreateMatch: React.FC<Props> = ({ onBack, onConfirm }) => {
  return (
    <div className="flex flex-col min-h-full bg-background-dark p-6">
      <header className="flex items-center justify-between mb-8 pt-4">
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-surface flex items-center justify-center transition-all active:scale-90">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-xl font-black italic uppercase tracking-tighter">Create Match</h1>
        <div className="w-10"></div>
      </header>

      <main className="space-y-8 flex-1">
        <div className="space-y-4">
          <label className="block">
            <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Title</span>
            <input 
              type="text" 
              placeholder="예: 금요 정기 야간 랠리" 
              className="mt-1 w-full bg-surface-highlight border-none rounded-2xl p-4 text-white focus:ring-2 focus:ring-primary placeholder-zinc-600"
            />
          </label>
          
          <div className="grid grid-cols-2 gap-4">
            <label className="block">
              <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Date</span>
              <input 
                type="date" 
                className="mt-1 w-full bg-surface-highlight border-none rounded-2xl p-4 text-white focus:ring-2 focus:ring-primary"
              />
            </label>
            <label className="block">
              <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Time</span>
              <input 
                type="time" 
                className="mt-1 w-full bg-surface-highlight border-none rounded-2xl p-4 text-white focus:ring-2 focus:ring-primary"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Location</span>
            <div className="relative mt-1">
              <input 
                type="text" 
                placeholder="장소 검색..." 
                className="w-full bg-surface-highlight border-none rounded-2xl p-4 pl-12 text-white focus:ring-2 focus:ring-primary placeholder-zinc-600"
              />
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500">location_on</span>
            </div>
          </label>

          <label className="block">
            <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Max Participants</span>
            <div className="flex gap-3 mt-1 overflow-x-auto no-scrollbar py-2">
              {[4, 8, 12, 16, 20].map(num => (
                <button key={num} className="px-6 py-3 bg-surface-highlight rounded-xl font-bold text-sm border border-transparent hover:border-primary/50 focus:border-primary focus:bg-primary/10 focus:text-primary transition-all">
                  {num}명
                </button>
              ))}
            </div>
          </label>
        </div>
      </main>

      <div className="pt-6 pb-10">
        <button 
          onClick={onConfirm}
          className="w-full h-16 bg-primary text-black font-black rounded-3xl shadow-[0_15px_30px_rgba(31,234,133,0.3)] flex items-center justify-center gap-3 active:scale-95 transition-all text-lg"
        >
          매치 생성 완료
          <span className="material-symbols-outlined font-black">check_circle</span>
        </button>
      </div>
    </div>
  );
};

export default CreateMatch;
