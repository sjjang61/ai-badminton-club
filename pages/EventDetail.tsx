
import React from 'react';

interface Props {
  id: string;
  onBack: () => void;
}

const EventDetail: React.FC<Props> = ({ id, onBack }) => {
  return (
    <div className="flex flex-col min-h-full bg-background-dark">
      <header className="p-6 pt-10 sticky top-0 z-20 bg-background-dark/80 backdrop-blur-md border-b border-white/5 flex items-center gap-4">
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-surface flex items-center justify-center">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-xl font-black italic uppercase">Event Details</h1>
      </header>
      
      <main className="p-6 space-y-8 pb-32">
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-primary text-black text-[9px] font-black uppercase">Regular</span>
            <span className="text-primary font-black italic text-sm">오늘 19:00</span>
          </div>
          <h2 className="text-3xl font-black leading-tight">금요 야간 슈퍼 랠리</h2>
          <div className="bg-surface rounded-2xl p-4 space-y-3 border border-white/5">
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                 <span className="material-symbols-outlined text-primary">location_on</span>
               </div>
               <div>
                 <p className="text-[10px] text-zinc-500 font-black uppercase">Location</p>
                 <p className="text-sm font-bold text-white">서울 국민체육센터 지하 1층 A코트</p>
               </div>
             </div>
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                 <span className="material-symbols-outlined text-primary">groups</span>
               </div>
               <div>
                 <p className="text-[10px] text-zinc-500 font-black uppercase">Participants</p>
                 <p className="text-sm font-bold text-white">12 / 16명 확정 (4자리 남음)</p>
               </div>
             </div>
          </div>
        </section>
        
        <section>
          <h3 className="text-sm font-black text-zinc-500 uppercase tracking-widest mb-4">참가자 명단</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { name: '김민지', level: 'A' },
              { name: '박지성 (나)', level: 'B', me: true },
              { name: '이서연', level: 'A' },
              { name: '마커스', level: 'Coach' },
              { name: '박대원', level: 'B' },
              { name: '정재민', level: 'C' }
            ].map((p, i) => (
              <div key={i} className={`p-3 rounded-xl border flex items-center gap-3 ${p.me ? 'bg-primary/10 border-primary/30' : 'bg-surface border-white/5'}`}>
                <img src={`https://i.pravatar.cc/50?u=${p.name}`} className="w-8 h-8 rounded-lg" alt="av" />
                <div className="min-w-0">
                  <p className={`text-xs font-bold truncate ${p.me ? 'text-primary' : 'text-white'}`}>{p.name}</p>
                  <p className="text-[9px] text-zinc-500 font-black italic">{p.level} Grade</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        
        <section className="bg-surface-highlight/20 p-5 rounded-2xl border border-white/5 space-y-3">
          <h4 className="text-xs font-black text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">info</span>
            유의사항
          </h4>
          <ul className="text-[11px] text-zinc-400 space-y-2 leading-relaxed">
            <li>• 실내 전용 배드민턴화를 반드시 지참해주세요.</li>
            <li>• 셔틀콕은 1인당 2개씩 지참(또는 현장 구매) 필수입니다.</li>
            <li>• 경기 10분 전까지 도착하여 준비 운동을 마쳐주세요.</li>
          </ul>
        </section>
      </main>
      
      <div className="fixed bottom-24 left-6 right-6 z-30">
        <button className="w-full h-14 bg-zinc-800 text-zinc-500 font-black rounded-2xl border border-white/10 cursor-not-allowed flex items-center justify-center gap-2">
          <span className="material-symbols-outlined">check</span>
          참가 완료됨
        </button>
      </div>
    </div>
  );
};

export default EventDetail;
