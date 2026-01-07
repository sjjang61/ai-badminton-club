
import React, { useState } from 'react';

interface Props {
  onBack: () => void;
  onConfirm: () => void;
}

const RecordResult: React.FC<Props> = ({ onBack, onConfirm }) => {
  return (
    <div className="flex flex-col min-h-full bg-background-dark p-6">
      <header className="flex items-center justify-between mb-8 pt-4">
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-surface flex items-center justify-center transition-all active:scale-90">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-xl font-black italic uppercase tracking-tighter">Record Match</h1>
        <div className="w-10"></div>
      </header>

      <main className="space-y-10 flex-1">
        <section className="space-y-4">
          <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] text-center">Select Opponent</h3>
          <div className="flex justify-center gap-4 overflow-x-auto no-scrollbar py-2">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="flex flex-col items-center gap-2 group cursor-pointer active:scale-90 transition-all">
                <div className="w-16 h-16 rounded-full p-1 border-2 border-transparent group-hover:border-primary transition-all">
                  <img src={`https://i.pravatar.cc/100?u=${i}`} className="w-full h-full rounded-full object-cover" alt="p" />
                </div>
                <span className="text-[10px] font-bold text-zinc-500">Player {i}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-8 bg-surface rounded-[40px] p-8 border border-white/5 shadow-2xl">
          <div className="flex items-center justify-around gap-4">
            <div className="flex flex-col items-center gap-4">
               <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Me</span>
               <input type="number" defaultValue={0} className="w-20 h-20 text-4xl font-black text-center bg-background-dark rounded-3xl border-none focus:ring-2 focus:ring-primary text-primary shadow-inner" />
            </div>
            <span className="text-2xl font-black text-zinc-800 italic mt-8">:</span>
            <div className="flex flex-col items-center gap-4">
               <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Opponent</span>
               <input type="number" defaultValue={0} className="w-20 h-20 text-4xl font-black text-center bg-background-dark rounded-3xl border-none focus:ring-2 focus:ring-primary placeholder-zinc-800 shadow-inner" />
            </div>
          </div>
          
          <div className="flex gap-3">
             <button className="flex-1 py-4 rounded-2xl bg-primary text-black font-black text-sm active:scale-95 transition-all shadow-lg">Win</button>
             <button className="flex-1 py-4 rounded-2xl bg-surface-highlight text-zinc-500 border border-white/5 font-black text-sm active:scale-95 transition-all">Loss</button>
          </div>
        </section>

        <section className="bg-primary/5 border border-dashed border-primary/20 rounded-2xl p-4">
           <p className="text-[10px] text-zinc-500 font-medium text-center leading-relaxed">
             매치 결과는 상대방이 승인하면 즉시 랭킹 포인트(LP)에 반영됩니다.<br/>
             정직한 매치 문화를 함께 만들어가요!
           </p>
        </section>
      </main>

      <div className="pt-6 pb-10">
        <button onClick={onConfirm} className="w-full h-16 bg-white text-black font-black rounded-3xl shadow-xl active:scale-95 transition-all text-lg">기록 전송하기</button>
      </div>
    </div>
  );
};

export default RecordResult;
