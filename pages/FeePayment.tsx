
import React from 'react';

interface Props {
  onBack: () => void;
}

const FeePayment: React.FC<Props> = ({ onBack }) => {
  return (
    <div className="flex flex-col min-h-full bg-background-dark p-6">
      <header className="flex items-center gap-4 mb-8 pt-4">
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-surface flex items-center justify-center">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-xl font-black">회비 납부 현황</h1>
      </header>

      <section className="bg-gradient-to-br from-surface to-surface-highlight p-6 rounded-[32px] border border-white/5 mb-8 shadow-2xl">
        <div className="flex justify-between items-start mb-6">
          <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest">미납 회비</p>
          <span className="px-2 py-1 rounded bg-orange-500/20 text-orange-400 text-[10px] font-black uppercase border border-orange-500/20">Payment Due</span>
        </div>
        <h2 className="text-4xl font-black mb-1">20,000원</h2>
        <p className="text-sm text-zinc-500 mb-6">10월분 정기 회비 미납</p>
        
        <div className="grid grid-cols-2 gap-3">
          <button className="bg-primary text-black font-black py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all">
            <span className="material-symbols-outlined text-[20px]">account_balance_wallet</span>
            송금하기
          </button>
          <button className="bg-[#FEE500] text-[#391B1B] font-black py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all">
            <img src="https://cdn-icons-png.flaticon.com/512/3669/3669973.png" className="w-5 h-5" alt="K" />
            카카오페이
          </button>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-sm font-black text-zinc-500 uppercase tracking-widest px-2">납부 내역</h3>
        {[
          { month: '9월분 정기 회비', date: '2024.09.02', amount: '20,000원', status: 'PAID' },
          { month: '8월분 정기 회비', date: '2024.08.05', amount: '20,000원', status: 'PAID' },
          { month: '야유회 특별 회비', date: '2024.07.20', amount: '50,000원', status: 'PAID' },
        ].map((item, idx) => (
          <div key={idx} className="bg-surface p-4 rounded-2xl border border-white/5 flex items-center justify-between">
            <div className="flex gap-4 items-center">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-[20px] filled">check_circle</span>
              </div>
              <div>
                <h4 className="text-sm font-bold">{item.month}</h4>
                <p className="text-[10px] text-zinc-500">{item.date}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-black">{item.amount}</p>
              <p className="text-[9px] font-bold text-primary uppercase">{item.status}</p>
            </div>
          </div>
        ))}
      </section>

      <div className="mt-auto py-10 text-center">
        <p className="text-[10px] text-zinc-600 leading-relaxed">
          회비 관련 문의는 클럽 총무(박대원)에게<br/>직접 메시지를 보내주세요.
        </p>
      </div>
    </div>
  );
};

export default FeePayment;
