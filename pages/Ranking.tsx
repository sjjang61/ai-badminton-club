
import React from 'react';

interface Props {
  onBack: () => void;
}

const Ranking: React.FC<Props> = ({ onBack }) => {
  return (
    <div className="flex flex-col min-h-full bg-background-dark">
      <header className="p-6 pt-10 sticky top-0 z-10 bg-background-dark/80 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="w-10 h-10 rounded-full bg-surface flex items-center justify-center">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="text-xl font-black italic">CLAN RANKING</h1>
        </div>
      </header>

      <main className="p-6 space-y-8">
        <section className="flex justify-between items-end gap-2 pt-4">
          <div className="flex-1 flex flex-col items-center">
            <div className="w-16 h-16 rounded-full border-2 border-zinc-500 p-1 mb-2 relative">
              <img src="https://i.pravatar.cc/150?u=2" className="w-full h-full rounded-full grayscale" alt="2nd" />
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-zinc-400 text-black px-2 py-0.5 rounded text-[8px] font-black italic">2ND</div>
            </div>
            <p className="text-[10px] font-bold">이서연</p>
            <p className="text-xs font-black text-zinc-400">1,420 LP</p>
          </div>

          <div className="flex-1 flex flex-col items-center -translate-y-4">
            <div className="w-24 h-24 rounded-full border-4 border-yellow-500 p-1.5 mb-2 relative shadow-[0_0_30px_rgba(234,179,8,0.3)]">
              <img src="https://i.pravatar.cc/150?u=1" className="w-full h-full rounded-full object-cover" alt="1st" />
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-yellow-500 text-black px-3 py-1 rounded text-[10px] font-black italic">CHAMPION</div>
              <span className="material-symbols-outlined absolute -top-8 left-1/2 -translate-x-1/2 text-yellow-500 text-4xl filled animate-bounce">emoji_events</span>
            </div>
            <p className="text-sm font-black">김민지</p>
            <p className="text-lg font-black text-yellow-500 tracking-tighter">2,850 LP</p>
          </div>

          <div className="flex-1 flex flex-col items-center">
            <div className="w-16 h-16 rounded-full border-2 border-orange-700 p-1 mb-2 relative">
              <img src="https://i.pravatar.cc/150?u=mark" className="w-full h-full rounded-full grayscale" alt="3rd" />
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-orange-700 text-white px-2 py-0.5 rounded text-[8px] font-black italic">3RD</div>
            </div>
            <p className="text-[10px] font-bold">마커스</p>
            <p className="text-xs font-black text-zinc-400">1,280 LP</p>
          </div>
        </section>

        <section className="space-y-3">
          {[
            { rank: 4, name: '민수 (나)', lp: '980 LP', trend: 'up', avatar: 'https://i.pravatar.cc/150?u=jisung' },
            { rank: 5, name: '박대원', lp: '850 LP', trend: 'down', avatar: 'https://i.pravatar.cc/150?u=daewon' },
            { rank: 6, name: '정재민', lp: '720 LP', trend: 'none', avatar: 'https://i.pravatar.cc/150?u=jaemin' },
            { rank: 7, name: '김유나', lp: '650 LP', trend: 'up', avatar: 'https://i.pravatar.cc/150?u=yuna' },
          ].map((user) => (
            <div key={user.rank} className={`flex items-center p-4 rounded-2xl border transition-all ${user.name.includes('(나)') ? 'bg-primary/5 border-primary/20 shadow-lg' : 'bg-surface border-white/5'}`}>
              <span className="w-6 text-sm font-black italic text-zinc-500">{user.rank}</span>
              <img src={user.avatar} className="w-10 h-10 rounded-xl mr-4 object-cover border border-white/10" alt={user.name} />
              <div className="flex-1">
                <h4 className="text-sm font-bold">{user.name}</h4>
                <div className="flex items-center gap-1">
                  <span className={`material-symbols-outlined text-[12px] ${user.trend === 'up' ? 'text-green-400' : user.trend === 'down' ? 'text-red-400' : 'text-zinc-500'}`}>
                    {user.trend === 'up' ? 'trending_up' : user.trend === 'down' ? 'trending_down' : 'remove'}
                  </span>
                  <p className="text-[10px] text-zinc-500 uppercase font-medium">Monthly Active</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-black italic">{user.lp}</p>
              </div>
            </div>
          ))}
        </section>
      </main>

      {/* Floating My Ranking Info */}
      <div className="fixed bottom-24 left-6 right-6 p-4 bg-primary rounded-2xl flex items-center justify-between shadow-[0_10px_30px_rgba(31,234,133,0.3)] border-2 border-background-dark">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-background-dark text-primary flex items-center justify-center font-black text-xs">4</div>
          <span className="text-background-dark font-black text-sm">현재 랭킹 상승 중!</span>
        </div>
        <span className="material-symbols-outlined text-background-dark font-black">keyboard_double_arrow_up</span>
      </div>
    </div>
  );
};

export default Ranking;
