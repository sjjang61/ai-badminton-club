
export enum AppTab {
  HOME = 'home',
  LIST = 'list',
  SCHEDULE = 'schedule',
  PROFILE = 'profile',
  LANDING = 'landing',
  FEES = 'fees',
  RANKING = 'ranking',
  GEAR = 'gear',
  NEWS_LIST = 'news_list',
  NEWS_DETAIL = 'news_detail',
  EVENT_DETAIL = 'event_detail',
  JOIN_MATCH = 'join_match',
  CREATE_ACTION = 'create_action',
  CREATE_MATCH = 'create_match',
  WRITE_POST = 'write_post',
  RECORD_SCORE = 'record_score',
  SETTINGS_ACCOUNT = 'settings_account',
  SETTINGS_NOTI = 'settings_noti'
}

export interface Member {
  id: string;
  name: string;
  role: string;
  group: string;
  status: 'active' | 'playing' | 'absent' | 'offline';
  joinedDate: string;
  quote?: string;
  avatar: string;
  isExecutive: boolean;
  specialty?: string;
}

export interface MatchRecord {
  id: string;
  date: string;
  opponent: string;
  type: '단식' | '복식';
  score: string;
  result: '승리' | '패배';
}

export interface Notification {
  id: string;
  title: string;
  content: string;
  time: string;
  type: 'match' | 'info' | 'alert';
  isRead: boolean;
}

export interface NewsItem {
  id: string;
  title: string;
  category: string;
  date: string;
  image: string;
  content: string;
  author: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  participants: number;
  maxParticipants: number;
  type: 'regular' | 'tournament' | 'social';
}
