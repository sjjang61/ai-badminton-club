
import React, { useState } from 'react';
import { Member } from '../types';

const MOCK_MEMBERS: Member[] = [
  { id: '1', name: '김민지', role: '회장', group: '운영진', status: 'active', joinedDate: '2021', avatar: 'https://i.pravatar.cc/150?u=minji', isExecutive: true, quote: '수비가 승리를 만든다' },
  { id: '2', name: '박대원', role: '총무', group: 'A조', status: 'active', joinedDate: '2022', avatar: 'https://i.pravatar.cc/150?u=daewon', isExecutive: true },
  { id: '3', name: '이서연', role: '회원', group: 'A조', status: 'playing', joinedDate: '2023', avatar: 'https://i.pravatar.cc/150?u=seoyeon', isExecutive: false, specialty: '단식 전문' },
  { id: '4', name: '정재민', role: '회원', group: 'B조', status: 'active', joinedDate: '2023', avatar: 'https://i.pravatar.cc/150?u=jaemin', isExecutive: false, specialty: '신입 회원' },
  { id: '5', name: '엘레나', role: '회원', group: 'C조', status: 'absent', joinedDate: '2022', avatar: 'https://i.pravatar.cc/150?u=elena', isExecutive: false, specialty: '부재중' },
  { id: '6', name: '마커스', role: '코치', group: 'A조', status: 'active', joinedDate: '2020', avatar: 'https://i.pravatar.cc/150?u=mark', isExecutive: false, specialty: '코치' },
  { id: '7', name: '김유나', role: '회원', group: 'B조', status: 'active', joinedDate: '2023', avatar: 'https://i.pravatar.cc/150?u=yuna', isExecutive: false, specialty: '복식' },
];

const MemberList: React.FC = () => {
  const [filter, setFilter] = useState('전체');
  const [search, setSearch] = useState('');
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [isInviteOpen, setIsInviteOpen] = useState(false);

  const filteredMembers = MOCK_MEMBERS.filter(m => {
    const matchesFilter = filter === '전체' || m.group === filter || (filter === '운영진' && m.isExecutive);
    const matchesSearch = m.name.includes(search) || (m.specialty?.includes(search) ?? false);
    return matchesFilter && matchesSearch;
  });

  const executives = filteredMembers.filter(m => m.isExecutive);
  const regulars = filteredMembers.filter(m => !m.isExecutive);

  return (
    <div className="flex flex-col h-full bg-background-dark">
      <header className="sticky top-0 z-50 w-full bg-background-dark/90 glass-effect border-b border-white/5 pb-2">
        <div className="flex items-center justify-between px-4 pt-10 pb-2">
          <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined text-2xl">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold">회원 목록</h1>
          <button 
            onClick={() => setIsInviteOpen(true)}
            className="text-primary font-bold text-sm hover:opacity-80 px-2 py-1"
          >
            초대
          </button>
        </div>
        <div className="px-4 py-2">
          <div className="relative group">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-[20px]">search</span>
            <input 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="block w-full pl-10 pr-3 py-3 rounded-xl border-none bg-surface-highlight text-sm placeholder-gray-500 focus:ring-2 focus:ring-primary transition-all" 
              placeholder="이름, 등급 또는 직책 검색..." 
            />
          </div>
        </div>
        <div className="flex gap-2 px-4 py-2 overflow-x-auto no-scrollbar">
          {['전체', '운영진', 'A조', 'B조', '신규'].map((cat) => (
            <button 
              key={cat}
              onClick={() => setFilter(cat)}
              className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold border transition-all ${filter === cat ? 'bg-primary text-black border-primary' : 'bg-surface-highlight border-white/5 text-gray-400'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      <main className="flex-1 px-4 py-6 space-y-8 pb-32">
        {executives.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-[10px] font-bold uppercase tracking-wider text-gray-500">동호회 운영진</h3>
              <span className="bg-primary/20 text-primary text-[8px] px-2 py-0.5 rounded font-bold uppercase">관리자</span>
            </div>
            {executives.map(member => (
              <div key={member.id} onClick={() => setSelectedMember(member)}>
                <MemberCard member={member} />
              </div>
            ))}
          </div>
        )}

        {regulars.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-[10px] font-bold uppercase tracking-wider text-gray-500">회원</h3>
              <div className="flex items-center gap-1 text-[8px] text-gray-500">
                <span className="material-symbols-outlined text-[10px]">sort</span>
                <span>등급순 정렬</span>
              </div>
            </div>
            {regulars.map(member => (
              <div key={member.id} onClick={() => setSelectedMember(member)}>
                <MemberCard member={member} />
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Member Detail Modal */}
      {selectedMember && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center px-4 pb-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="w-full max-w-md bg-surface border border-white/10 rounded-[32px] overflow-hidden shadow-2xl animate-in slide-in-from-bottom-10 duration-500">
            <div className="p-8 text-center relative">
              <button 
                onClick={() => setSelectedMember(null)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
              
              <div className="w-24 h-24 rounded-full border-4 border-primary/30 p-1 mx-auto mb-4">
                <img src={selectedMember.avatar} className="w-full h-full rounded-full object-cover" alt="av" />
              </div>
              <h2 className="text-2xl font-black text-white">{selectedMember.name}</h2>
              <p className="text-primary text-xs font-bold uppercase tracking-widest mt-1">{selectedMember.role} • {selectedMember.group}</p>
              
              <div className="mt-8 grid grid-cols-2 gap-3">
                <div className="bg-background-dark/50 p-4 rounded-2xl border border-white/5">
                  <p className="text-[10px] text-zinc-500 font-bold uppercase mb-1">가입일</p>
                  <p className="text-sm font-bold text-white">{selectedMember.joinedDate}년</p>
                </div>
                <div className="bg-background-dark/50 p-4 rounded-2xl border border-white/5">
                  <p className="text-[10px] text-zinc-500 font-bold uppercase mb-1">특기</p>
                  <p className="text-sm font-bold text-white truncate">{selectedMember.specialty || '올라운더'}</p>
                </div>
              </div>

              <div className="mt-6 p-4 bg-primary/5 rounded-2xl border border-primary/10 italic text-zinc-400 text-sm">
                "{selectedMember.quote || '최선을 다해 경기에 임하겠습니다!'}"
              </div>

              <button className="w-full mt-8 py-4 bg-primary text-black font-black rounded-2xl shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2">
                <span className="material-symbols-outlined">chat_bubble</span>
                1:1 메시지 보내기
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Invite Modal */}
      {isInviteOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="w-full max-w-md bg-surface border border-white/10 rounded-[40px] p-8 text-center space-y-6 shadow-2xl">
            <div className="w-20 h-20 bg-primary/20 rounded-3xl flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-primary text-4xl filled">person_add</span>
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-white">클럽에 초대하기</h3>
              <p className="text-sm text-zinc-400">함께 스매시를 즐길 친구를 초대하세요!</p>
            </div>
            
            <div className="bg-background-dark rounded-3xl p-6 space-y-4 border border-white/5">
              <div className="w-32 h-32 bg-white rounded-2xl mx-auto p-2">
                <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=SmashPointInvite" className="w-full h-full" alt="QR" />
              </div>
              <div>
                <p className="text-[10px] text-zinc-600 font-bold uppercase mb-1">Invite Code</p>
                <p className="text-xl font-black text-primary tracking-widest">SMASH-77-POINT</p>
              </div>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 py-4 bg-zinc-800 rounded-2xl font-bold text-sm">링크 복사</button>
              <button className="flex-1 py-4 bg-primary text-black font-black rounded-2xl text-sm">공유하기</button>
            </div>
            
            <button 
              onClick={() => setIsInviteOpen(false)}
              className="text-zinc-500 font-bold text-sm pt-2 hover:text-white"
            >
              닫기
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const MemberCard: React.FC<{ member: Member }> = ({ member }) => {
  return (
    <div className="flex items-center p-3 gap-4 rounded-xl bg-surface border border-white/5 hover:border-primary/30 transition-all group cursor-pointer active:scale-[0.98]">
      <div className="relative shrink-0">
        <div 
          className="w-14 h-14 rounded-full bg-cover bg-center ring-2 ring-transparent group-hover:ring-primary/50 transition-all" 
          style={{ backgroundImage: `url('${member.avatar}')` }}
        />
        {member.status === 'playing' && (
          <div className="absolute -top-1 -right-1 px-1.5 py-0.5 bg-green-500 rounded text-[8px] font-bold text-black border border-surface shadow-sm">
            경기 중
          </div>
        )}
        {(member.status === 'active' || member.status === 'playing') && (
           <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-surface rounded-full flex items-center justify-center">
             <span className="w-3 h-3 rounded-full bg-primary animate-pulse"></span>
           </div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h4 className="text-sm font-bold truncate">{member.name}</h4>
          {member.role === '회장' && <span className="material-symbols-outlined text-yellow-500 text-[16px] filled">verified</span>}
        </div>
        <div className="flex items-center gap-2 mt-0.5">
           <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${member.isExecutive ? 'text-primary bg-primary/10' : 'text-gray-400 bg-white/5'}`}>{member.isExecutive ? member.role : member.group}</span>
           <span className="text-[10px] text-gray-500 truncate">• {member.quote ?? member.specialty}</span>
        </div>
      </div>
      <div className="flex gap-2">
        {member.status === 'playing' ? (
          <button className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center pointer-events-none">
            <span className="material-symbols-outlined text-[20px] filled">call</span>
          </button>
        ) : (
          <button className="w-10 h-10 rounded-full bg-white/5 text-gray-400 flex items-center justify-center pointer-events-none">
            <span className="material-symbols-outlined text-[20px]">chat_bubble</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default MemberList;
