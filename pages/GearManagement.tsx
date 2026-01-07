
import React from 'react';

interface Props {
  onBack: () => void;
}

const GearManagement: React.FC<Props> = ({ onBack }) => {
  return (
    <div className="flex flex-col min-h-full bg-background-dark p-6">
      <header className="flex items-center gap-4 mb-8 pt-4">
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-surface flex items-center justify-center">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-xl font-black">내 장비 관리</h1>
      </header>

      <section className="space-y-6">
        <div className="bg-surface rounded-[32px] p-6 border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform">
             <span className="material-symbols-outlined text-[80px]">sports_tennis</span>
          </div>
          <div className="relative z-10">
            <span className="px-2 py-1 rounded bg-blue-500/20 text-blue-400 text-[9px] font-black uppercase mb-3 inline-block">Main Racket</span>
            <h3 className="text-xl font-black mb-1">요넥스 아스트록스 88D 프로</h3>
            <p className="text-xs text-zinc-500 mb-6">최근 작업일: 2024.10.12</p>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-end mb-2">
                  <span className="text-[10px] font-black text-zinc-400 uppercase">String Tension (26 lbs)</span>
                  <span className="text-xs font-bold text-primary italic">Good</span>
                </div>
                <div className="h-2 w-full bg-background-dark rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-end mb-2">
                  <span className="text-[10px] font-black text-zinc-400 uppercase">Grip Life</span>
                  <span className="text-xs font-bold text-orange-400 italic">Needs Replace</span>
                </div>
                <div className="h-2 w-full bg-background-dark rounded-full overflow-hidden">
                  <div className="h-full bg-orange-500 rounded-full" style={{ width: '25%' }}></div>
                </div>
              </div>
            </div>
            
            <button className="w-full mt-6 py-4 bg-surface-highlight hover:bg-zinc-700 rounded-2xl text-xs font-black uppercase tracking-widest transition-all">
              작업 기록 수정
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-surface rounded-3xl p-5 border border-white/5">
            <span className="material-symbols-outlined text-zinc-500 mb-4">footprint</span>
            <h4 className="text-sm font-bold mb-1">배드민턴화</h4>
            <p className="text-[10px] text-zinc-500 mb-3">미즈노 웨이브 클로 2</p>
            <div className="flex gap-1">
              {[1,2,3,4,5].map(s => <div key={s} className={`h-1 flex-1 rounded-full ${s <= 4 ? 'bg-primary' : 'bg-zinc-800'}`}></div>)}
            </div>
          </div>
          <div className="bg-surface rounded-3xl p-5 border border-white/5 flex flex-col items-center justify-center border-dashed border-white/20">
            <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mb-2">
              <span className="material-symbols-outlined text-zinc-500">add</span>
            </button>
            <span className="text-[10px] font-bold text-zinc-500">새 장비 등록</span>
          </div>
        </div>
      </section>

      <div className="mt-8 p-6 bg-primary/10 rounded-2xl border border-primary/20">
        <h4 className="text-sm font-bold text-primary mb-2 flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px]">lightbulb</span>
          AI 관리 팁
        </h4>
        <p className="text-xs text-zinc-400 leading-relaxed">
          지성님의 스윙 속도를 고려할 때, 겨울철에는 스트링 텐션을 1~2 lbs 낮추어 엘보우 부상을 예방하는 것이 좋습니다.
        </p>
      </div>
    </div>
  );
};

export default GearManagement;
