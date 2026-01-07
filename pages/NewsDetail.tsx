
import React, { useState } from 'react';

interface Props {
  id: string;
  onBack: () => void;
}

const NewsDetail: React.FC<Props> = ({ id, onBack }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="flex flex-col min-h-full bg-background-dark">
      <div className="relative h-[45vh] w-full bg-black group overflow-hidden">
        {/* Mock Video Player UI */}
        <img 
          src="https://images.unsplash.com/photo-1521537634581-0dced2fee2ef?q=80&w=800&auto=format&fit=crop" 
          className={`w-full h-full object-cover transition-all duration-700 ${isPlaying ? 'scale-105 blur-sm opacity-50' : 'opacity-100'}`} 
          alt="News Hero"
        />
        
        {/* Video Overlays */}
        {!isPlaying ? (
          <div className="absolute inset-0 flex items-center justify-center z-20">
            <button 
              onClick={() => setIsPlaying(true)}
              className="w-20 h-20 rounded-full bg-primary/90 text-black flex items-center justify-center shadow-[0_0_30px_rgba(31,234,133,0.5)] active:scale-90 transition-all group-hover:scale-110"
            >
              <span className="material-symbols-outlined text-4xl filled">play_arrow</span>
            </button>
          </div>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center z-20">
             <div className="flex flex-col items-center gap-4">
                <span className="material-symbols-outlined text-white text-5xl animate-spin">sync</span>
                <p className="text-white font-bold text-sm">영상을 불러오는 중...</p>
                <button 
                  onClick={() => setIsPlaying(false)}
                  className="mt-4 px-4 py-2 bg-white/10 rounded-full text-xs text-white"
                >
                  중지하기
                </button>
             </div>
          </div>
        )}
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-background-dark z-10"></div>
        
        <button 
          onClick={onBack}
          className="absolute top-10 left-6 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white border border-white/20 z-30"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>

        {/* Video Controls Bar (Placeholder) */}
        <div className="absolute bottom-4 left-6 right-6 z-20 flex flex-col gap-2">
          <div className="h-1 w-full bg-white/20 rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full" style={{ width: isPlaying ? '45%' : '0%' }}></div>
          </div>
          <div className="flex justify-between items-center">
             <span className="text-[10px] font-bold text-white/70">02:14 / 05:00</span>
             <span className="material-symbols-outlined text-white text-lg">fullscreen</span>
          </div>
        </div>
      </div>
      
      <div className="p-6 -mt-12 relative z-10 space-y-6">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-md bg-blue-600 text-white text-[10px] font-black uppercase shadow-lg">SOCIAL</span>
            <span className="px-3 py-1 rounded-md bg-primary/20 text-primary text-[10px] font-black uppercase border border-primary/20">Highlight Video</span>
          </div>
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
        </div>
        
        <button className="w-full py-4 bg-surface rounded-2xl border border-white/10 text-white font-bold flex items-center justify-center gap-2 hover:bg-zinc-800 transition-all">
          <span className="material-symbols-outlined text-primary">download</span>
          원본 영상 다운로드
        </button>
      </div>
    </div>
  );
};

export default NewsDetail;
