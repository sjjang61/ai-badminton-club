
import React, { useState } from 'react';

interface Props {
  onBack: () => void;
  onConfirm: () => void;
}

const JoinMatch: React.FC<Props> = ({ onBack, onConfirm }) => {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <div className="flex flex-col min-h-full bg-background-dark">
      <header className="p-6 pt-10 flex items-center gap-4">
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-surface flex items-center justify-center">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-xl font-black italic">JOIN MATCH</h1>
      </header>
      
      <main className="p-6 space-y-10">
        <section className="text-center space-y-4 py-6">
          <div className="w-24 h-24 rounded-[32px] bg-primary/20 flex items-center justify-center mx-auto shadow-[0_0_40px_rgba(31,234,133,0.2)]">
            <span className="material-symbols-outlined text-primary text-5xl filled animate-bounce">sports_tennis</span>
          </div>
          <div>
            <h2 className="text-2xl font-black">금요 야간 슈퍼 랠리</h2>
            <p className="text-sm text-zinc-500 font-bold mt-1 italic">오늘 밤, 당신의 실력을 보여주세요!</p>
          </div>
        </section>
        
        <section className="space-y-4">
          <div className="bg-surface rounded-2xl p-5 border border-white/5 space-y-6">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-zinc-500">schedule</span>
                <span className="text-sm font-bold text-white">경기 시간</span>
              </div>
              <span className="text-sm font-black text-primary">19:00 - 22:00</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-zinc-500">payments</span>
                <span className="text-sm font-bold text-white">참가 비용</span>
              </div>
              <span className="text-sm font-black text-white">5,000원</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-zinc-500">inventory_2</span>
                <span className="text-sm font-bold text-white">준비물 체크</span>
              </div>
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">라켓, 실내화, 셔틀콕</span>
            </div>
          </div>
          
          <div 
            onClick={() => setIsChecked(!isChecked)}
            className={`p-5 rounded-2xl border-2 transition-all cursor-pointer flex items-center gap-4 ${isChecked ? 'bg-primary/10 border-primary' : 'bg-surface border-white/5'}`}
          >
            <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all ${isChecked ? 'bg-primary border-primary' : 'border-white/20'}`}>
              {isChecked && <span className="material-symbols-outlined text-black text-sm font-black">check</span>}
            </div>
            <p className="text-[11px] font-bold text-zinc-300 leading-tight">
              모든 준비물 지참을 확인하였으며,<br/>클럽 경기 규칙 준수에 동의합니다.
            </p>
          </div>
        </section>
        
        <div className="pt-4">
          <button 
            disabled={!isChecked}
            onClick={onConfirm}
            className={`w-full h-16 rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-3 shadow-xl active:scale-95 ${isChecked ? 'bg-primary text-black shadow-primary/30' : 'bg-zinc-800 text-zinc-600'}`}
          >
            신청 완료하기
            <span className="material-symbols-outlined font-black">arrow_forward</span>
          </button>
        </div>
      </main>
    </div>
  );
};

export default JoinMatch;
