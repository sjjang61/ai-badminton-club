
import React from 'react';
import { AppTab } from '../types';

interface HomeProps {
  onNavigate: (tab: AppTab) => void;
  onOpenNoti: () => void;
  onNewsClick: (id: string) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate, onOpenNoti, onNewsClick }) => {
  return (
    <div className="p-6 md:p-10 pb-24 md:pb-32 space-y-8 md:space-y-12">
      <header className="flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-zinc-400 text-sm font-light mb-0.5">반갑습니다!</span>
          <div className="flex items-center gap-2">
            <h2 className="text-white text-2xl md:text-3xl font-bold tracking-tight">안녕하세요, 민수님!</h2>
            <span className="text-xl md:text-2xl">👋</span>
          </div>
        </div>
        <div className="relative">
          <button 
            onClick={onOpenNoti}
            className="flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-full bg-surface-highlight text-white hover:bg-zinc-700 transition-all active:scale-90"
          >
            <span className="material-symbols-outlined text-[28px]">notifications</span>
          </button>
          <span className="absolute top-1.5 right-1.5 h-3.5 w-3.5 rounded-full bg-secondary border-2 border-background-dark animate-pulse"></span>
        </div>
      </header>

      {/* Badges - Tablets might show more */}
      <div className="flex gap-3 overflow-x-auto no-scrollbar py-1">
        <div className="flex items-center gap-2 bg-primary/10 rounded-full px-5 py-2.5 border border-primary/20 whitespace-nowrap">
          <span className="material-symbols-outlined text-primary text-[18px] filled">verified</span>
          <span className="text-xs font-bold text-primary uppercase tracking-wider">Elite Member</span>
        </div>
        <div className="flex items-center gap-2 bg-surface/50 rounded-full px-5 py-2.5 border border-white/5 whitespace-nowrap">
          <span className="material-symbols-outlined text-yellow-400 text-[18px] filled">emoji_events</span>
          <span className="text-xs font-medium text-zinc-200 uppercase tracking-wider">Rank 4th</span>
        </div>
        <div className="flex items-center gap-2 bg-surface/50 rounded-full px-5 py-2.5 border border-white/5 whitespace-nowrap md:flex">
          <span className="material-symbols-outlined text-blue-400 text-[18px] filled">local_fire_department</span>
          <span className="text-xs font-medium text-zinc-200 uppercase tracking-wider">7 Day Streak</span>
        </div>
      </div>

      {/* Main Feature - Next Match (Responsive Padding) */}
      <section className="relative w-full overflow-hidden rounded-[40px] bg-surface shadow-2xl border border-primary/10 p-8 md:p-12 flex flex-col min-h-[280px] md:min-h-[350px]">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-background-dark/95 via-background-dark/50 to-transparent z-10"></div>
          <img 
            alt="Badminton court" 
            className="h-full w-full object-cover opacity-60 mix-blend-overlay scale-110" 
            src="https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=1200&auto=format&fit=crop" 
          />
        </div>
        <div className="relative z-20 flex flex-col flex-1">
          <div className="flex justify-between items-start mb-6 md:mb-10">
            <div className="px-4 py-2 rounded-xl bg-primary text-background-dark text-[10px] md:text-xs font-black uppercase tracking-[0.2em]">
              NEXT MATCH
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[10px] md:text-xs text-zinc-400 font-bold uppercase tracking-wider mb-1">COUNTDOWN</span>
              <span className="text-secondary font-mono font-bold text-2xl md:text-3xl drop-shadow-[0_0_15px_rgba(0,204,255,0.4)]">04:22:15</span>
            </div>
          </div>
          <h3 className="text-4xl md:text-6xl font-black text-white leading-[1] mb-6 md:mb-10 tracking-tighter">금요 야간<br/><span className="text-primary italic">슈퍼 랠리</span></h3>
          <div className="space-y-4 mb-8 md:mb-12">
            <div className="flex items-center gap-4 text-zinc-300">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                <span className="material-symbols-outlined text-primary text-2xl">calendar_month</span>
              </div>
              <span className="text-base md:text-lg font-medium">10월 24일 (금) 19:00</span>
            </div>
            <div className="flex items-center gap-4 text-zinc-300">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                <span className="material-symbols-outlined text-primary text-2xl">location_on</span>
              </div>
              <span className="text-base md:text-lg font-medium">서울 국민체육센터 A코트</span>
            </div>
          </div>
          <div className="mt-auto flex gap-3">
            <button 
              onClick={() => onNavigate(AppTab.JOIN_MATCH)}
              className="flex-1 bg-primary hover:bg-[#1cd679] text-background-dark font-black py-5 md:py-6 rounded-3xl transition-all active:scale-95 flex items-center justify-center gap-3 shadow-[0_15px_30px_rgba(31,234,133,0.3)] text-lg"
            >
              <span>지금 참가하기</span>
              <span className="material-symbols-outlined text-[24px] font-bold">bolt</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Menu - 4 Columns */}
      <div className="grid grid-cols-4 gap-4 md:gap-8">
        {[
          { img: 'https://cdn-icons-png.flaticon.com/512/2489/2489756.png', label: '회비 납부', color: 'bg-orange-500/10', tab: AppTab.FEES },
          { img: 'https://cdn-icons-png.flaticon.com/512/3112/3112946.png', label: '랭킹 확인', color: 'bg-yellow-500/10', tab: AppTab.RANKING },
          { img: 'https://cdn-icons-png.flaticon.com/512/3067/3067160.png', label: '장비 관리', color: 'bg-blue-500/10', tab: AppTab.GEAR },
          { img: 'https://cdn-icons-png.flaticon.com/512/681/681494.png', label: '회원 목록', color: 'bg-green-500/10', tab: AppTab.LIST }
        ].map((item, idx) => (
          <button 
            key={idx} 
            onClick={() => onNavigate(item.tab)}
            className="flex flex-col items-center gap-3 group"
          >
            <div className={`w-16 h-16 md:w-20 md:h-20 rounded-[24px] md:rounded-[30px] ${item.color} border border-white/5 flex items-center justify-center group-active:scale-90 transition-all group-hover:border-primary/40 shadow-xl`}>
              <img src={item.img} alt={item.label} className="w-9 h-9 md:w-11 md:h-11 object-contain group-hover:rotate-12 transition-transform" />
            </div>
            <span className="text-[11px] md:text-sm text-zinc-400 font-bold tracking-tight">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Community News - Responsive Grid for Tablets */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-black text-white tracking-tight italic">COMMUNITY NEWS</h3>
          <button 
            onClick={() => onNavigate(AppTab.NEWS_LIST)}
            className="text-primary text-xs md:text-sm font-bold px-4 py-2 bg-primary/5 hover:bg-primary/10 rounded-xl border border-primary/20 transition-all"
          >
            전체보기
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 overflow-x-hidden">
          <div 
            onClick={() => onNewsClick('1')}
            className="relative rounded-[32px] overflow-hidden aspect-[16/10] group cursor-pointer shadow-2xl border border-white/5"
          >
            <img 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              src="https://images.unsplash.com/photo-1521537634581-0dced2fee2ef?q=80&w=800&auto=format&fit=crop" 
              alt="Club News" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <span className="inline-block px-3 py-1 rounded-lg bg-blue-600 text-white text-[10px] font-black uppercase mb-4 shadow-xl">SOCIAL</span>
              <p className="text-white font-bold leading-tight text-lg md:text-xl">지난 주말 바베큐 파티 하이라이트 영상 공개 📸</p>
            </div>
          </div>
          <div 
            onClick={() => onNewsClick('2')}
            className="relative rounded-[32px] overflow-hidden aspect-[16/10] group cursor-pointer shadow-2xl border border-white/5"
          >
            <img 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              src="https://images.unsplash.com/photo-1613918431703-07e53f4900a8?q=80&w=800&auto=format&fit=crop" 
              alt="Shuttlecock" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <span className="inline-block px-3 py-1 rounded-lg bg-primary text-black text-[10px] font-black uppercase mb-4 shadow-xl tracking-wider">GEAR INFO</span>
              <p className="text-white font-bold leading-tight text-lg md:text-xl">새로운 요넥스 셔틀콕 클럽 전용가 입고 완료</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
