
import React, { useState } from 'react';
import { MatchRecord, AppTab } from '../types';

const MOCK_MATCHES: MatchRecord[] = [
  { id: '1', date: '어제, 18:30', opponent: '김민수', type: '단식', score: '21-18, 21-19', result: '승리' },
  { id: '2', date: '2일 전', opponent: '이준호', type: '복식', score: '19-21, 15-21', result: '패배' },
  { id: '3', date: '10월 24일', opponent: '최영수', type: '단식', score: '21-15, 21-12', result: '승리' },
];

interface Props {
  onNavigate: (tab: AppTab) => void;
}

const Profile: React.FC<Props> = ({ onNavigate }) => {
  const [isNotiOpen, setIsNotiOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [currentSettingView, setCurrentSettingView] = useState<'main' | 'account' | 'notification'>('main');

  const renderSettingsView = () => {
    switch (currentSettingView) {
      case 'account':
        return (
          <div className="p-6 space-y-6 animate-in slide-in-from-right-10 duration-300">
             <button onClick={() => setCurrentSettingView('main')} className="flex items-center gap-2 text-zinc-500 mb-4 font-bold text-sm">
               <span className="material-symbols-outlined text-[18px]">arrow_back</span> 뒤로가기
             </button>
             <div className="space-y-4">
               <div className="bg-background-dark p-5 rounded-2xl border border-white/5 space-y-4">
                 <div className="flex justify-between items-center">
                    <span className="text-xs text-zinc-400 font-bold">로그인 계정</span>
                    <span className="text-sm font-bold text-white">kakao_user_1234</span>
                 </div>
                 <div className="flex justify-between items-center">
                    <span className="text-xs text-zinc-400 font-bold">닉네임 변경</span>
                    <span className="text-sm font-bold text-primary">박지성 <span className="material-symbols-outlined text-[14px]">edit</span></span>
                 </div>
               </div>
               <button className="w-full p-4 text-center text-red-400 text-xs font-bold bg-red-500/5 rounded-xl border border-red-500/10">회원 탈퇴</button>
             </div>
          </div>
        );
      case 'notification':
        return (
          <div className="p-6 space-y-6 animate-in slide-in-from-right-10 duration-300">
             <button onClick={() => setCurrentSettingView('main')} className="flex items-center gap-2 text-zinc-500 mb-4 font-bold text-sm">
               <span className="material-symbols-outlined text-[18px]">arrow_back</span> 뒤로가기
             </button>
             <div className="space-y-4">
                {[
                  { label: '전체 알림', desc: '모든 알림을 일괄 켜거나 끕니다.' },
                  { label: '매치 참가 알림', desc: '새로운 경기가 개설되면 알림을 받습니다.' },
                  { label: '공지사항 알림', desc: '중요 공지 발생 시 알림을 받습니다.' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-background-dark rounded-2xl border border-white/5">
                    <div className="flex-1">
                      <p className="text-sm font-bold text-white">{item.label}</p>
                      <p className="text-[10px] text-zinc-500">{item.desc}</p>
                    </div>
                    <div className="w-12 h-6 bg-primary rounded-full relative">
                       <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        );
      default:
        return (
          <div className="p-6 space-y-1">
            {[
              { label: '계정 관리', icon: 'account_circle', view: 'account' },
              { label: '알림 설정', icon: 'notifications_active', view: 'notification' },
              { label: '경기 자동 기록 매칭', icon: 'bolt', sub: 'Beta' },
              { label: '개인정보 정책', icon: 'policy' },
              { label: '로그아웃', icon: 'logout', danger: true },
            ].map((item, i) => (
              <button 
                key={i} 
                onClick={() => {
                  if (item.view) setCurrentSettingView(item.view as any);
                }}
                className={`w-full flex items-center justify-between p-4 rounded-2xl hover:bg-white/5 transition-all ${item.danger ? 'text-red-400' : 'text-zinc-300'}`}
              >
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-[20px] opacity-70">{item.icon}</span>
                  <span className="text-sm font-bold">{item.label}</span>
                  {item.sub && <span className="text-[8px] font-black uppercase bg-primary/20 text-primary px-1.5 rounded">{item.sub}</span>}
                </div>
                <span className="material-symbols-outlined text-[18px] opacity-20">chevron_right</span>
              </button>
            ))}
            <div className="pt-6 text-center">
              <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">SmashPoint v1.0.4-build</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col min-h-full pb-32">
      <header className="sticky top-0 z-30 flex items-center justify-between p-6 bg-background-dark/90 backdrop-blur-md">
        <h2 className="text-xl font-bold italic tracking-tighter uppercase">Player Profile</h2>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsNotiOpen(true)}
            className="w-11 h-11 rounded-full bg-surface-highlight flex items-center justify-center text-primary relative shadow-lg active:scale-90 transition-all"
          >
            <span className="material-symbols-outlined text-[22px]">notifications</span>
            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-secondary rounded-full border-2 border-surface-highlight"></span>
          </button>
          <button 
            onClick={() => {
              setIsSettingsOpen(true);
              setCurrentSettingView('main');
            }}
            className="w-11 h-11 rounded-full bg-surface-highlight flex items-center justify-center shadow-lg active:scale-90 transition-all"
          >
            <span className="material-symbols-outlined text-[22px]">settings</span>
          </button>
        </div>
      </header>

      <main className="px-6 space-y-8">
        <section className="flex flex-col items-center pt-2">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-emerald-600 rounded-full blur opacity-25"></div>
            <div className="relative w-32 h-32 rounded-full p-1 bg-background-dark ring-2 ring-primary/50 overflow-hidden">
               <img 
                 src="https://i.pravatar.cc/150?u=jisung" 
                 className="w-full h-full rounded-full object-cover" 
                 alt="Profile"
                 onError={(e) => (e.currentTarget.src = 'https://images.unsplash.com/photo-1599588518455-470a75ce002d?q=80&w=150')} 
               />
            </div>
            <button className="absolute bottom-0 right-0 bg-primary text-black rounded-full p-1.5 border-4 border-background-dark shadow-lg active:scale-90 transition-all">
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
          <div className="bg-surface/50 rounded-2xl p-5 border border-white/5 space-y-4 shadow-xl">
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
                  {stat.val}
                </span>
                {stat.unit && <span className="text-[8px] text-zinc-500 uppercase mt-1 font-bold">{stat.unit}</span>}
              </div>
            ))}
          </div>
        </section>
        
        <section className="space-y-4">
           <h3 className="text-lg font-bold">최근 경기 기록</h3>
           {MOCK_MATCHES.map(match => (
              <div key={match.id} className="bg-surface p-4 rounded-2xl border border-white/5 flex items-center justify-between group cursor-pointer hover:bg-surface-highlight transition-all">
                <div className="space-y-1">
                  <p className="text-[10px] text-zinc-500 font-bold uppercase">{match.date}</p>
                  <p className="text-sm font-bold text-white">vs {match.opponent} ({match.type})</p>
                </div>
                <div className="text-right">
                  <p className={`text-xs font-black italic ${match.result === '승리' ? 'text-primary' : 'text-zinc-500'}`}>{match.result}</p>
                  <p className="text-[10px] text-zinc-600 font-mono">{match.score}</p>
                </div>
              </div>
           ))}
        </section>
      </main>

      {/* Notification Modal (Activities) */}
      {isNotiOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="w-full max-w-md bg-surface border border-white/10 rounded-[40px] shadow-2xl overflow-hidden flex flex-col">
            <div className="p-6 border-b border-white/5 flex items-center justify-between bg-surface-highlight/30">
              <h3 className="text-lg font-bold italic uppercase tracking-widest">Activities</h3>
              <button onClick={() => setIsNotiOpen(false)} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="p-4 space-y-4 max-h-[60vh] overflow-y-auto no-scrollbar">
              {[
                { title: '랭킹 상승!', desc: '마지막 승리로 클럽 랭킹이 4위로 올라갔습니다.', time: '방금 전', icon: 'trending_up', color: 'text-primary' },
                { title: '배지 획득', desc: '7일 연속 출석 배지를 획득했습니다.', time: '2시간 전', icon: 'workspace_premium', color: 'text-yellow-500' },
                { title: '매너 점수 업데이트', desc: '최근 경기에서 클린 플레이어 점수를 받았습니다.', time: '어제', icon: 'volunteer_activism', color: 'text-blue-400' },
              ].map((noti, i) => (
                <div key={i} className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                  <span className={`material-symbols-outlined ${noti.color} shrink-0`}>{noti.icon}</span>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <p className="text-sm font-bold">{noti.title}</p>
                      <span className="text-[9px] text-zinc-600">{noti.time}</span>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">{noti.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Settings Modal (Modular Content) */}
      {isSettingsOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="w-full max-w-md bg-surface border border-white/10 rounded-[40px] shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-white/5 flex items-center justify-between bg-surface-highlight/30">
              <h3 className="text-lg font-bold italic tracking-widest uppercase">Settings</h3>
              <button onClick={() => setIsSettingsOpen(false)} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            {renderSettingsView()}
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
