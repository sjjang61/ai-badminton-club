
import React from 'react';
import { NewsItem } from '../types';

const MOCK_NEWS: NewsItem[] = [
  { id: '1', title: '지난 주말 바베큐 파티 하이라이트 영상 공개 📸', category: 'SOCIAL', date: '어제', author: '운영진', image: 'https://images.unsplash.com/photo-1521537634581-0dced2fee2ef?q=80&w=800&auto=format&fit=crop', content: '' },
  { id: '2', title: '새로운 요넥스 셔틀콕 클럽 전용가 입고 완료', category: 'GEAR', date: '2일 전', author: '총무', image: 'https://images.unsplash.com/photo-1613918431703-07e53f4900a8?q=80&w=800&auto=format&fit=crop', content: '' },
  { id: '3', title: '11월 윈터컵 토너먼트 대진표 확정 안내', category: 'EVENT', date: '3일 전', author: '회장', image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=800&auto=format&fit=crop', content: '' },
  { id: '4', title: '신입 회원 환영회 안내 (마감임박)', category: 'SOCIAL', date: '1주 전', author: '운영진', image: 'https://images.unsplash.com/photo-1531050171669-e0c4f46914ed?q=80&w=800&auto=format&fit=crop', content: '' },
];

interface Props {
  onBack: () => void;
  onNewsClick: (id: string) => void;
}

const NewsList: React.FC<Props> = ({ onBack, onNewsClick }) => {
  return (
    <div className="flex flex-col min-h-full bg-background-dark">
      <header className="p-6 pt-10 sticky top-0 z-20 bg-background-dark/80 backdrop-blur-md border-b border-white/5 flex items-center gap-4">
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-surface flex items-center justify-center transition-all active:scale-90">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-xl font-black italic uppercase tracking-tighter">Club News</h1>
      </header>
      <div className="p-6 space-y-6">
        {MOCK_NEWS.map(news => (
          <div 
            key={news.id} 
            onClick={() => onNewsClick(news.id)}
            className="flex gap-4 group cursor-pointer active:scale-[0.98] transition-all"
          >
            <div className="w-28 h-28 rounded-[24px] overflow-hidden shrink-0 border border-white/5 bg-surface-highlight shadow-lg">
              <img 
                src={news.image} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                alt={news.title}
                loading="lazy"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=400";
                }}
              />
            </div>
            <div className="flex flex-col justify-center gap-1.5 min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-md ${news.category === 'SOCIAL' ? 'bg-blue-600/20 text-blue-400' : news.category === 'GEAR' ? 'bg-primary/20 text-primary' : 'bg-orange-500/20 text-orange-400'}`}>
                  {news.category}
                </span>
                <span className="text-[9px] text-zinc-600 font-bold uppercase tracking-[0.1em]">{news.date}</span>
              </div>
              <h3 className="text-base font-bold text-white leading-tight line-clamp-2 group-hover:text-primary transition-colors tracking-tight">{news.title}</h3>
              <div className="flex items-center gap-1 mt-0.5">
                 <div className="w-4 h-4 rounded-full bg-white/5 border border-white/10 overflow-hidden">
                    <img src={`https://i.pravatar.cc/50?u=${news.author}`} className="w-full h-full object-cover" alt="a" />
                 </div>
                 <p className="text-[10px] text-zinc-500 font-medium tracking-tight">By {news.author}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsList;
