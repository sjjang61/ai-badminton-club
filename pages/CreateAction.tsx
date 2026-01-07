
import React from 'react';
import { AppTab } from '../types';

interface Props {
  onBack: () => void;
  onSelect: (tab: AppTab) => void;
}

const CreateAction: React.FC<Props> = ({ onBack, onSelect }) => {
  return (
    <div className="flex flex-col min-h-full bg-background-dark p-6 animate-in fade-in slide-in-from-bottom-5 duration-500">
      <header className="flex items-center justify-between mb-10 pt-4">
        <h1 className="text-2xl font-black italic tracking-tighter">CREATE NEW</h1>
        <button onClick={onBack} className="w-12 h-12 rounded-full bg-surface-highlight flex items-center justify-center hover:bg-zinc-700 transition-all">
          <span className="material-symbols-outlined">close</span>
        </button>
      </header>

      <div className="space-y-5">
        {[
          { 
            title: '경기 개설하기', 
            desc: '함께 랠리를 즐길 멤버들을 모집합니다.', 
            icon: 'sports_tennis', 
            color: 'bg-primary text-black',
            detail: '코트 예약 정보와 시간을 설정하세요.',
            tab: AppTab.CREATE_MATCH
          },
          { 
            title: '커뮤니티 글쓰기', 
            desc: '클럽 멤버들과 소소한 일상을 공유하세요.', 
            icon: 'edit_note', 
            color: 'bg-blue-500 text-white',
            detail: '사진과 함께 소식을 전해보세요.',
            tab: AppTab.WRITE_POST
          },
          { 
            title: '매치 결과 기록', 
            desc: '오늘 치른 경기의 스코어를 기록합니다.', 
            icon: 'leaderboard', 
            color: 'bg-orange-500 text-white',
            detail: '상대방과 합의된 점수를 입력하세요.',
            tab: AppTab.RECORD_SCORE
          },
        ].map((action, idx) => (
          <button 
            key={idx}
            onClick={() => onSelect(action.tab)}
            className="w-full bg-surface border border-white/5 p-6 rounded-[32px] flex items-start gap-5 hover:border-primary/40 hover:bg-surface-highlight transition-all group text-left"
          >
            <div className={`w-14 h-14 rounded-2xl ${action.color} flex items-center justify-center shadow-lg shrink-0 group-hover:scale-110 transition-transform`}>
              <span className="material-symbols-outlined text-3xl filled">{action.icon}</span>
            </div>
            <div className="flex-1 space-y-1">
              <h3 className="text-lg font-black text-white">{action.title}</h3>
              <p className="text-xs text-zinc-400 font-medium leading-relaxed">{action.desc}</p>
              <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-wider pt-2">{action.detail}</p>
            </div>
            <span className="material-symbols-outlined text-zinc-700 self-center group-hover:text-primary group-hover:translate-x-1 transition-all">arrow_forward_ios</span>
          </button>
        ))}
      </div>

      <div className="mt-12 bg-primary/5 border border-dashed border-primary/20 rounded-3xl p-6 text-center">
        <p className="text-xs text-zinc-500 font-medium leading-relaxed">
          팁: 경기를 개설하면 등록된 멤버들에게<br/>
          실시간으로 <span className="text-primary font-bold underline underline-offset-4">참가 요청 알림</span>이 전송됩니다!
        </p>
      </div>

      <div className="mt-auto py-10 flex justify-center">
        <div className="flex items-center gap-2 px-4 py-2 bg-surface rounded-full border border-white/5">
           <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
           <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">SmashPoint Quick Hub</span>
        </div>
      </div>
    </div>
  );
};

export default CreateAction;
