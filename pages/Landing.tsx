
import React from 'react';

interface LandingProps {
  onStart: () => void;
}

const Landing: React.FC<LandingProps> = ({ onStart }) => {
  return (
    <div className="relative min-h-screen flex justify-center w-full bg-background-dark overflow-hidden">
      <div className="relative w-full max-w-md md:max-w-2xl lg:max-w-4xl flex flex-col">
        {/* Hero Image Section - Responsive height */}
        <div className="absolute inset-0 top-0 h-[60vh] md:h-[70vh] w-full z-0">
          <div 
            className="w-full h-full bg-cover bg-center bg-no-repeat transform scale-105" 
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1599588518455-470a75ce002d?q=80&w=1200&auto=format&fit=crop')" }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-background-dark"></div>
        </div>

        <div className="h-20 w-full z-20 relative flex justify-between items-center px-6 md:px-12 pt-6">
          <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center backdrop-blur-xl border border-primary/30 shadow-lg">
            <span className="material-symbols-outlined text-primary text-3xl filled">sports_tennis</span>
          </div>
          <button onClick={onStart} className="px-5 py-2.5 bg-white/5 hover:bg-white/10 rounded-full text-white/90 text-sm font-bold backdrop-blur-md transition-all border border-white/10">건너뛰기</button>
        </div>

        <div className="relative z-10 flex flex-col justify-end flex-grow px-7 md:px-12 pb-12">
          <div className="mb-10 space-y-4">
            <div className="flex items-center space-x-2 mb-4">
              <span className="px-3 py-1 rounded-full border border-primary/40 bg-primary/20 text-primary text-[10px] md:text-xs font-black tracking-widest uppercase shadow-[0_0_15px_rgba(31,234,133,0.2)]">BETA 1.0</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white leading-[0.9] drop-shadow-2xl">
              Smash<br/><span className="text-primary">Point.</span>
            </h1>
            <p className="text-gray-400 text-lg md:text-2xl font-medium leading-tight max-w-[85%] md:max-w-[70%] pt-2">
              강력한 스매시, 즐거운 랠리.<br/>
              대한민국 최고의 배드민턴 커뮤니티.
            </p>
          </div>

          <div className="space-y-4 w-full md:max-w-lg">
            <button 
              onClick={onStart}
              className="group relative w-full flex items-center justify-center h-16 bg-primary hover:bg-[#1cd679] active:scale-[0.97] transition-all duration-200 rounded-[24px] shadow-[0_15px_30px_rgba(31,234,133,0.3)] overflow-hidden"
            >
              <div className="flex items-center gap-3 text-[#0a1a12] text-lg font-black tracking-tight">
                <span className="material-symbols-outlined font-black">mail</span>
                이메일로 1초만에 시작
              </div>
            </button>

            <div className="relative py-4 flex items-center justify-center">
              <div className="h-px bg-white/10 w-full"></div>
              <span className="absolute bg-background-dark px-4 text-[10px] text-gray-500 font-black tracking-widest uppercase">EASY CONNECT</span>
            </div>

            {/* Social Logins - Adjusted icon sizes to match Kakao */}
            <div className="grid grid-cols-4 gap-4">
              <button className="flex items-center justify-center h-15 rounded-[22px] bg-[#FEE500] hover:opacity-90 active:scale-95 transition-all shadow-lg">
                <img src="https://cdn-icons-png.flaticon.com/512/3669/3669973.png" className="w-6 h-6 object-contain" alt="Kakao" />
              </button>
              <button className="flex items-center justify-center h-15 rounded-[22px] bg-[#03C75A] hover:opacity-90 active:scale-95 transition-all shadow-lg">
                {/* Naver icon resized to match Kakao */}
                <img src="https://cdn-icons-png.flaticon.com/512/3046/3046124.png" className="w-6 h-6 object-contain invert" alt="Naver" />
              </button>
              <button className="flex items-center justify-center h-15 rounded-[22px] bg-white hover:opacity-90 active:scale-95 transition-all shadow-lg">
                {/* Google icon resized to match Kakao */}
                <img src="https://cdn-icons-png.flaticon.com/512/2991/2991148.png" className="w-6 h-6 object-contain" alt="Google" />
              </button>
              <button className="flex items-center justify-center h-15 rounded-[22px] bg-zinc-800 border border-white/10 hover:opacity-90 active:scale-95 transition-all shadow-lg">
                {/* Apple icon resized to match Kakao */}
                <img src="https://cdn-icons-png.flaticon.com/512/0/747.png" className="w-6 h-6 object-contain invert opacity-90" alt="Apple" />
              </button>
            </div>
          </div>

          <div className="mt-12 text-center md:text-left">
            <p className="text-[11px] text-gray-500 leading-relaxed max-w-sm">
              계속 진행 시 SmashPoint의 <a className="text-white underline underline-offset-2" href="#">이용약관</a> 및 
              <a className="text-white underline underline-offset-2 ml-1" href="#">개인정보 처리방침</a>에 동의하게 됩니다.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
