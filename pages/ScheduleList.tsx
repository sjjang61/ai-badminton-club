
import React from 'react';
import { EventItem } from '../types';

const MOCK_EVENTS: EventItem[] = [
  { id: '1', title: '금요 야간 슈퍼 랠리', date: '오늘', time: '19:00', location: '서울 국민체육센터', participants: 12, maxParticipants: 16, type: 'regular' },
  { id: '2', title: '토요 아침 기초 레슨', date: '내일', time: '09:00', location: '용산 실내체육관', participants: 6, maxParticipants: 8, type: 'regular' },
  { id: '3', title: '11월 윈터컵 토너먼트', date: '11월 05일', time: '10:00', location: '마포 아트센터', participants: 32, maxParticipants: 64, type: 'tournament' },
  { id: '4', title: '신입 회원 환영 정기전', date: '11월 12일', time: '18:00', location: '서울 국민체육센터', participants: 20, maxParticipants: 20, type: 'social' },
];

interface Props {
  onEventClick: (id: string) => void;
}

const ScheduleList: React.FC<Props> = ({ onEventClick }) => {
  return (
    <div className="flex flex-col min-h-full bg-background-dark p-6">
      <header className="mb-8 pt-4">
        <h1 className="text-2xl font-black italic uppercase tracking-tighter">Event Schedule</h1>
        <p className="text-xs text-zinc-500 font-bold mt-1">우리 클럽의 모든 일정을 확인하세요.</p>
      </header>
      
      <div className="space-y-4">
        {MOCK_EVENTS.map(event => (
          <div 
            key={event.id}
            onClick={() => onEventClick(event.id)}
            className="bg-surface rounded-3xl p-5 border border-white/5 hover:border-primary/30 transition-all cursor-pointer group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="space-y-1">
                <span className={`text-[9px] font-black px-2 py-0.5 rounded uppercase ${event.type === 'tournament' ? 'bg-orange-500 text-white' : event.type === 'social' ? 'bg-blue-600 text-white' : 'bg-primary text-black'}`}>
                  {event.type}
                </span>
                <h3 className="text-lg font-black text-white group-hover:text-primary transition-colors">{event.title}</h3>
              </div>
              <div className="text-right">
                <p className="text-sm font-black text-primary italic">{event.date}</p>
                <p className="text-[10px] text-zinc-500 font-bold">{event.time}</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-zinc-400">
                <span className="material-symbols-outlined text-[16px]">location_on</span>
                <span className="text-[10px] font-bold truncate max-w-[150px]">{event.location}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => <img key={i} src={`https://i.pravatar.cc/50?u=${i+event.id}`} className="w-5 h-5 rounded-full border-2 border-surface" alt="p" />)}
                </div>
                <span className="text-[10px] text-zinc-500 font-black">{event.participants}/{event.maxParticipants}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 bg-surface-highlight/30 rounded-2xl p-4 border border-dashed border-white/10 flex items-center justify-center text-zinc-600 gap-2">
        <span className="material-symbols-outlined">event_available</span>
        <span className="text-xs font-bold italic">더 많은 일정을 불러오는 중...</span>
      </div>
    </div>
  );
};

export default ScheduleList;
