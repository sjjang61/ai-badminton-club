
import React from 'react';
import { MatchRecord } from '../types';

const MOCK_MATCHES: MatchRecord[] = [
  { id: '1', date: '어제, 18:30', opponent: '김민수', type: '단식', score: '21-18, 21-19', result: '승리' },
  { id: '2', date: '2일 전', opponent: '이준호', type: '복식', score: '19-21, 15-21', result: '패배' },
  { id: '3', date: '10월 24일', opponent: '최영수', type: '단식', score: '21-15, 21-12', result: '승리' },
];

const Profile: React.FC = () => {
  return (
    <div className="flex flex-col min-h-full pb-32">
      <header className="sticky top-0 z-30 flex items-center justify-between p-6 bg-background-dark/90 backdrop-blur-md">
        {/* Fix: changed 'class' to 'className' to resolve TypeScript error */}
        <h2 className="text-xl font-bold">내 프로필</h2>
        <div className="flex items-center gap-3">
          <button className="w-10 h-10 rounded-full bg-surface flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-[20px]">notifications</span>
          </button>
          <button className="w-10 h-10 rounded-full bg-surface flex items-center justify-center">
            <span className="material-symbols-outlined text-[20px]">settings</span>
          </button>
        </div>
      </header>

      <main className="px-6 space-y-8">
        <section className="flex flex-col items-center pt-2">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-emerald-600 rounded-full blur opacity-25"></div>
            <div className="relative w-32 h-32 rounded-full p-1 bg-background-dark ring-2 ring-primary/50 overflow-hidden">
               <img src="https://i.pravatar.cc/150?u=jisung" className="w-full h-full rounded-full object-cover" alt="Profile" />
            </div>
            <button className="absolute bottom-0 right-0 bg-primary text-black rounded-full p-1.5 border-4 border-background-dark shadow-lg">
              <span className="material-symbols-outlined text-[18px] font-bold">edit</span>
            </button>
          </div>
          <div className="mt-4 text-center">
            <h1 className="text-2xl font-bold mb-1">박지성</h1>
            <div className="flex items-center justify-center gap-2">
              <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase">B등급</span>
              <span className="text-gray-500 text-xs font-medium">서울 배드민턴 클럽</span>
            </div>
          </div>
        </section>

        <section>
          <div className="bg-surface/50 rounded-2xl p-5 border border-white/5 space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-[10px] font-medium text-gray-500 uppercase tracking-wider mb-1">다음 레벨</p>
                <p className="font-bold">A등급</p>
              </div>
              <p className="text-primary font-mono font-bold text-xs uppercase">650 / 1000 XP</p>
            </div>
            <div className="h-3 w-full bg-surface rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full shadow-[0_0_10px_rgba(31,234,133,0.5)]" style={{ width: '65%' }}></div>
            </div>
            <p className="text-center text-[10px] text-gray-500">
              다음 레벨까지 <span className="text-white font-bold">350 XP</span> 남았습니다.
            </p>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">bar_chart</span> 경기 분석
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: '총 경기', val: '142' },
              { label: '승률', val: '65%', highlight: true },
              { label: '현재 연승', val: '3', unit: '연승' }
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center justify-center p-4 rounded-xl bg-surface border border-white/5 shadow-sm">
                <span className="text-gray-500 text-[10px] font-medium mb-1 uppercase">{stat.label}</span>
                <span className={`text-xl font-bold ${stat.highlight ? 'text-primary' : 'text-white'}`}>
                  {stat.val} {stat.unit && <span className="text-[10px] font-normal text-gray-500 mt-1">{stat.unit}</span>}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-bold">내 장비</h3>
            <button className="text-xs text-primary font-medium">수정</button>
          </div>
          <div className="bg-surface rounded-2xl p-4 border border-white/5 flex items-center gap-4">
            <div className="h-14 w-14 rounded-xl bg-black/30 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-gray-500 text-2xl">sports_tennis</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate">요넥스 아스트록스 88D 프로</p>
              <p className="text-[10px] text-gray-500 uppercase">주력 라켓 • 26 lbs</p>
            </div>
            <div className="h-2 w-2 rounded-full bg-primary"></div>
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold">최근 경기 기록</h3>
            <button className="text-xs text-gray-500 hover:text-white transition-colors">전체보기</button>
          </div>
          <div className="flex flex-col gap-3">
            {MOCK_MATCHES.map(match => (
              <div key={match.id} className={`flex items-center justify-between bg-surface p-4 rounded-xl border-l-4 ${match.result === '승리' ? 'border-primary' : 'border-gray-600'} hover:bg-surface-highlight transition-all cursor-pointer`}>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">{match.date}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm">vs {match.opponent}</span>
                    <span className="px-1.5 py-0.5 rounded bg-black/20 text-[8px] text-gray-500 uppercase font-bold">{match.type}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <span className={`block text-xs font-bold ${match.result === '승리' ? 'text-primary' : 'text-gray-500'}`}>{match.result}</span>
                    <span className="block text-[10px] text-gray-500">{match.score}</span>
                  </div>
                  <span className="material-symbols-outlined text-gray-700 text-lg">chevron_right</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Profile;
