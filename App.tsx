
import React, { useState } from 'react';
import { AppTab, Notification } from './types';
import Landing from './pages/Landing';
import Home from './pages/Home';
import MemberList from './pages/MemberList';
import Profile from './pages/Profile';
import FeePayment from './pages/FeePayment';
import Ranking from './pages/Ranking';
import GearManagement from './pages/GearManagement';
import NewsList from './pages/NewsList';
import NewsDetail from './pages/NewsDetail';
import EventDetail from './pages/EventDetail';
import JoinMatch from './pages/JoinMatch';
import ScheduleList from './pages/ScheduleList';
import CreateAction from './pages/CreateAction';
import CreateMatch from './pages/CreateMatch';
import CommunityWrite from './pages/CommunityWrite';
import RecordResult from './pages/RecordResult';

const MOCK_NOTIFICATIONS: Notification[] = [
  { id: '1', title: '경기 확정', content: '오늘 19:00 금요 야간 랠리 참가가 확정되었습니다.', time: '10분 전', type: 'match', isRead: false },
  { id: '2', title: '회비 미납 안내', content: '10월분 회비가 아직 납부되지 않았습니다.', time: '2시간 전', type: 'alert', isRead: false },
  { id: '3', title: '공지사항', content: '11월 토너먼트 대진표가 공개되었습니다.', time: '1일 전', type: 'info', isRead: true },
];

const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<AppTab>(AppTab.LANDING);
  const [isNotiOpen, setIsNotiOpen] = useState(false);
  const [selectedNewsId, setSelectedNewsId] = useState<string | null>(null);
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);

  const handleStart = () => setCurrentTab(AppTab.HOME);
  const navigateTo = (tab: AppTab) => setCurrentTab(tab);

  const handleNewsDetail = (id: string) => {
    setSelectedNewsId(id);
    setCurrentTab(AppTab.NEWS_DETAIL);
  };

  const handleEventDetail = (id: string) => {
    setSelectedEventId(id);
    setCurrentTab(AppTab.EVENT_DETAIL);
  };

  if (currentTab === AppTab.LANDING) {
    return <Landing onStart={handleStart} />;
  }

  const isFullPage = [AppTab.CREATE_ACTION, AppTab.CREATE_MATCH, AppTab.WRITE_POST, AppTab.RECORD_SCORE].includes(currentTab);

  return (
    <div className="relative min-h-screen w-full bg-background-dark flex justify-center">
      <div className="relative w-full max-w-md md:max-w-2xl lg:max-w-4xl bg-background-dark shadow-2xl overflow-hidden flex flex-col min-h-screen border-x border-white/5">
        
        <div className={`flex-1 overflow-y-auto no-scrollbar ${isFullPage ? '' : 'pb-24 md:pb-32'}`}>
          {currentTab === AppTab.HOME && <Home onNavigate={navigateTo} onOpenNoti={() => setIsNotiOpen(true)} onNewsClick={handleNewsDetail} />}
          {currentTab === AppTab.LIST && <MemberList />}
          {currentTab === AppTab.PROFILE && <Profile onNavigate={navigateTo} />}
          {currentTab === AppTab.FEES && <FeePayment onBack={() => setCurrentTab(AppTab.HOME)} />}
          {currentTab === AppTab.RANKING && <Ranking onBack={() => setCurrentTab(AppTab.HOME)} />}
          {currentTab === AppTab.GEAR && <GearManagement onBack={() => setCurrentTab(AppTab.HOME)} />}
          
          {currentTab === AppTab.NEWS_LIST && <NewsList onBack={() => setCurrentTab(AppTab.HOME)} onNewsClick={handleNewsDetail} />}
          {currentTab === AppTab.NEWS_DETAIL && <NewsDetail id={selectedNewsId!} onBack={() => setCurrentTab(AppTab.NEWS_LIST)} />}
          
          {currentTab === AppTab.SCHEDULE && <ScheduleList onEventClick={handleEventDetail} />}
          {currentTab === AppTab.EVENT_DETAIL && <EventDetail id={selectedEventId!} onBack={() => setCurrentTab(AppTab.SCHEDULE)} />}
          
          {currentTab === AppTab.JOIN_MATCH && <JoinMatch onBack={() => setCurrentTab(AppTab.HOME)} onConfirm={() => setCurrentTab(AppTab.SCHEDULE)} />}
          
          {currentTab === AppTab.CREATE_ACTION && <CreateAction onBack={() => setCurrentTab(AppTab.HOME)} onSelect={(tab) => setCurrentTab(tab)} />}
          {currentTab === AppTab.CREATE_MATCH && <CreateMatch onBack={() => setCurrentTab(AppTab.CREATE_ACTION)} onConfirm={() => setCurrentTab(AppTab.SCHEDULE)} />}
          {currentTab === AppTab.WRITE_POST && <CommunityWrite onBack={() => setCurrentTab(AppTab.CREATE_ACTION)} onConfirm={() => setCurrentTab(AppTab.NEWS_LIST)} />}
          {currentTab === AppTab.RECORD_SCORE && <RecordResult onBack={() => setCurrentTab(AppTab.CREATE_ACTION)} onConfirm={() => setCurrentTab(AppTab.RANKING)} />}
        </div>

        {isNotiOpen && (
          <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-center px-4 pb-4 md:pb-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="w-full max-w-md bg-surface border border-white/10 rounded-[32px] overflow-hidden shadow-2xl animate-in slide-in-from-bottom-10 md:slide-in-from-top-10 duration-500">
              <div className="p-6 border-b border-white/5 flex items-center justify-between bg-surface-highlight/30">
                <h3 className="text-lg font-black flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">notifications_active</span>
                  알림 센터
                </h3>
                <button onClick={() => setIsNotiOpen(false)} className="w-10 h-10 rounded-full hover:bg-white/5 flex items-center justify-center transition-colors">
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>
              <div className="max-h-[60vh] overflow-y-auto p-4 space-y-3 no-scrollbar">
                {MOCK_NOTIFICATIONS.map(noti => (
                  <div key={noti.id} className={`p-4 rounded-2xl border flex gap-4 transition-all ${noti.isRead ? 'bg-transparent border-white/5 opacity-60' : 'bg-surface-highlight border-primary/20 shadow-lg'}`}>
                    <div className={`w-10 h-10 rounded-full shrink-0 flex items-center justify-center ${noti.type === 'match' ? 'bg-primary/20 text-primary' : noti.type === 'alert' ? 'bg-orange-500/20 text-orange-400' : 'bg-blue-500/20 text-blue-400'}`}>
                      <span className="material-symbols-outlined text-[20px]">{noti.type === 'match' ? 'sports_tennis' : noti.type === 'alert' ? 'error' : 'info'}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="text-sm font-bold">{noti.title}</h4>
                        <span className="text-[10px] text-zinc-500 font-medium">{noti.time}</span>
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed">{noti.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {!isFullPage && (
          <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md md:max-w-2xl lg:max-w-4xl glass-effect bg-black/70 z-50 pb-8 pt-3 border-t border-white/5 rounded-t-[32px] shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
            <div className="flex justify-around items-end h-14 px-4">
              <button onClick={() => setCurrentTab(AppTab.HOME)} className={`flex flex-col items-center justify-center w-full transition-all duration-300 ${[AppTab.HOME, AppTab.FEES, AppTab.RANKING, AppTab.GEAR, AppTab.NEWS_LIST, AppTab.NEWS_DETAIL, AppTab.JOIN_MATCH].includes(currentTab) ? 'text-primary scale-110' : 'text-zinc-500 hover:text-zinc-300'}`}>
                <span className={`material-symbols-outlined text-[26px] ${[AppTab.HOME, AppTab.FEES, AppTab.RANKING, AppTab.GEAR, AppTab.NEWS_LIST, AppTab.NEWS_DETAIL, AppTab.JOIN_MATCH].includes(currentTab) ? 'filled' : ''}`}>grid_view</span>
                <span className="text-[10px] font-black mt-1 uppercase tracking-tighter">HOME</span>
              </button>
              <button onClick={() => setCurrentTab(AppTab.SCHEDULE)} className={`flex flex-col items-center justify-center w-full transition-all duration-300 ${[AppTab.SCHEDULE, AppTab.EVENT_DETAIL].includes(currentTab) ? 'text-primary scale-110' : 'text-zinc-500 hover:text-zinc-300'}`}>
                <span className={`material-symbols-outlined text-[26px] ${[AppTab.SCHEDULE, AppTab.EVENT_DETAIL].includes(currentTab) ? 'filled' : ''}`}>event_note</span>
                <span className="text-[10px] font-black mt-1 uppercase tracking-tighter">EVENT</span>
              </button>
              <div className="relative w-full flex flex-col items-center justify-center">
                <button onClick={() => setCurrentTab(AppTab.CREATE_ACTION)} className={`absolute -top-12 h-16 w-16 rounded-[22px] bg-primary text-background-dark shadow-[0_10px_25px_rgba(31,234,133,0.4)] flex items-center justify-center border-[6px] border-background-dark active:scale-90 transition-all ${currentTab === AppTab.CREATE_ACTION ? 'rotate-45 bg-white' : 'hover:rotate-90'}`}>
                  <span className="material-symbols-outlined font-black text-3xl">add</span>
                </button>
              </div>
              <button onClick={() => setCurrentTab(AppTab.LIST)} className={`flex flex-col items-center justify-center w-full transition-all duration-300 ${currentTab === AppTab.LIST ? 'text-primary scale-110' : 'text-zinc-500 hover:text-zinc-300'}`}>
                <span className={`material-symbols-outlined text-[26px] ${currentTab === AppTab.LIST ? 'filled' : ''}`}>diversity_3</span>
                <span className="text-[10px] font-black mt-1 uppercase tracking-tighter">CLUB</span>
              </button>
              <button onClick={() => setCurrentTab(AppTab.PROFILE)} className={`flex flex-col items-center justify-center w-full transition-all duration-300 ${currentTab === AppTab.PROFILE ? 'text-primary scale-110' : 'text-zinc-500 hover:text-zinc-300'}`}>
                <span className={`material-symbols-outlined text-[26px] ${currentTab === AppTab.PROFILE ? 'filled' : ''}`}>account_circle</span>
                <span className="text-[10px] font-black mt-1 uppercase tracking-tighter">ME</span>
              </button>
            </div>
          </nav>
        )}
      </div>
    </div>
  );
};

export default App;
