
import React from 'react';

interface Props {
  onBack: () => void;
  onConfirm: () => void;
}

const CommunityWrite: React.FC<Props> = ({ onBack, onConfirm }) => {
  return (
    <div className="flex flex-col min-h-full bg-background-dark p-6">
      <header className="flex items-center justify-between mb-8 pt-4">
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-surface flex items-center justify-center transition-all active:scale-90">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-xl font-black italic uppercase tracking-tighter">Write Post</h1>
        <button 
          onClick={onConfirm}
          className="text-primary font-black text-sm uppercase tracking-widest"
        >
          Post
        </button>
      </header>

      <main className="space-y-6 flex-1 flex flex-col">
        <div className="space-y-4 flex-1 flex flex-col">
          <div className="flex gap-4 overflow-x-auto no-scrollbar">
             {['SOCIAL', 'GEAR', 'TIP', 'RECRUIT'].map(cat => (
               <button key={cat} className="px-5 py-2 rounded-full border border-white/10 text-[10px] font-black text-zinc-500 uppercase tracking-widest hover:border-primary hover:text-primary transition-all">
                 {cat}
               </button>
             ))}
          </div>

          <input 
            type="text" 
            placeholder="제목을 입력하세요" 
            className="w-full bg-transparent border-b border-white/5 py-4 text-xl font-bold placeholder-zinc-700 focus:outline-none focus:border-primary transition-colors"
          />

          <textarea 
            placeholder="오늘의 소식을 들려주세요..." 
            className="w-full bg-transparent border-none p-0 py-2 text-base text-zinc-300 placeholder-zinc-700 focus:ring-0 resize-none flex-1 min-h-[300px]"
          />
        </div>

        <div className="grid grid-cols-4 gap-4 py-6 border-t border-white/5">
           <button className="aspect-square rounded-2xl bg-surface flex flex-col items-center justify-center gap-1 group active:scale-95 transition-all">
             <span className="material-symbols-outlined text-zinc-500 group-hover:text-primary">image</span>
             <span className="text-[9px] font-black text-zinc-600">PHOTO</span>
           </button>
           <button className="aspect-square rounded-2xl bg-surface flex flex-col items-center justify-center gap-1 group active:scale-95 transition-all">
             <span className="material-symbols-outlined text-zinc-500 group-hover:text-primary">videocam</span>
             <span className="text-[9px] font-black text-zinc-600">VIDEO</span>
           </button>
        </div>
      </main>
    </div>
  );
};

export default CommunityWrite;
