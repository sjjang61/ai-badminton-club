
import React from 'react';

interface Props {
  id: string;
  onBack: () => void;
}

const NewsDetail: React.FC<Props> = ({ id, onBack }) => {
  // In a real app, find the news by ID
  return (
    <div className="flex flex-col min-h-full bg-background-dark">
      <div className="relative h-[45vh] w-full">
        <img 
          src="https://images.unsplash.com/photo-1521537634581-0dced2fee2ef?q=80&w=800&auto=format&fit=crop" 
          className="w-full h-full object-cover" 
          alt="News Hero"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-background-dark"></div>
        <button 
          onClick={onBack}
          className="absolute top-10 left-6 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white border border-white/20"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
      </div>
      
      <div className="p-6 -mt-12 relative z-10 space-y-6">
        <div className="space-y-3">
          <span className="px-3 py-1 rounded-md bg-blue-600 text-white text-[10px] font-black uppercase shadow-lg">SOCIAL</span>
          <h1 className="text-2xl font-black leading-tight text-white">지난 주말 바베큐 파티 하이라이트 영상 공개 📸</h1>
          <div className="flex items-center gap-3 text-[11px] text-zinc-500 font-bold uppercase tracking-wider">
            <span>2024.10.22</span>
            <span>•</span>
            <span>작성자: 운영진 민지</span>
          </div>
        </div>
        
        <div className="h-px bg-white/5 w-full"></div>
        
        <div className="space-y-4 text-zinc-300 text-sm leading-relaxed font-medium">
          <p>안녕하세요 SmashPoint 회원 여러분!</p>
          <p>지난 일요일, 날씨 좋은 남산 야외 광장에서 진행된 우리 클럽의 가을 바베큐 파티가 성황리에 마무리되었습니다.</p>
          <p>총 45명의 회원이 참여해주셨으며, 배드민턴 코트를 떠나 맛있는 음식과 함께 서로의 일상을 나누는 따뜻한 시간이었습니다.</p>
          <img src="https://images.unsplash.com/photo-1533777324545-af006500da2b?q=80&w=800&auto=format&fit=crop" className="rounded-2xl w-full my-4 border border-white/5 shadow-xl" alt="Party" />
          <p>특히 이번 파티의 하이라이트였던 '깜짝 행운권 추첨'에서는 지성님께서 요넥스 가방을, 서연님께서 최고급 셔틀콕 세트를 받아가셨습니다. 축하드립니다!</p>
          <p>파티의 즐거웠던 순간들을 담은 하이라이트 영상은 아래 링크를 통해 확인하실 수 있습니다. (클럽 네이버 카페 전용)</p>
        </div>
        
        <button className="w-full py-4 bg-surface rounded-2xl border border-white/10 text-white font-bold flex items-center justify-center gap-2 hover:bg-zinc-800 transition-all">
          <span className="material-symbols-outlined text-primary">play_circle</span>
          하이라이트 영상 보러가기
        </button>
      </div>
    </div>
  );
};

export default NewsDetail;
