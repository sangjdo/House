import React, { useState, useMemo } from 'react';
import {
  Home, MapPin, Bell, FileText, Award, Calendar, Clock,
  CheckCircle2, AlertCircle, Mail, Phone, Search, Filter,
  TrendingUp, Users, DollarSign, Accessibility, Printer,
  Moon, Sun, Globe, ExternalLink, ChevronRight, Star,
  AlertTriangle, Inbox, Target, Building2
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

// ========== 샘플 데이터 ==========
const TOWNS_DATA = [
  { id: 1, nameKr: '포트리', nameEn: 'Fort Lee', county: 'Bergen', complex: 'Fort Lee Senior Residences', status: 'applied', waitNumber: 23, avgWaitMonths: 18, rentMin: 850, rentMax: 1450, incomeLimit: 52800, wheelchair: true, distance: 0, preferences: ['senior', 'local'] },
  { id: 2, nameKr: '팰리세이즈 파크', nameEn: 'Palisades Park', county: 'Bergen', complex: 'Palisades Senior Commons', status: 'applied', waitNumber: 45, avgWaitMonths: 24, rentMin: 900, rentMax: 1500, incomeLimit: 52800, wheelchair: true, distance: 2.3, preferences: ['senior'] },
  { id: 3, nameKr: '잉글우드', nameEn: 'Englewood', county: 'Bergen', complex: 'Englewood Senior Village', status: 'eligible', waitNumber: null, avgWaitMonths: 30, rentMin: 750, rentMax: 1350, incomeLimit: 52800, wheelchair: true, distance: 4.1, preferences: ['senior', 'veteran'] },
  { id: 4, nameKr: '해켄색', nameEn: 'Hackensack', county: 'Bergen', complex: 'Hackensack Senior Plaza', status: 'lottery', waitNumber: null, avgWaitMonths: 0, rentMin: 800, rentMax: 1400, incomeLimit: 52800, wheelchair: true, distance: 7.2, preferences: ['senior'], lotteryDeadline: '2026-05-15' },
  { id: 5, nameKr: '티넥', nameEn: 'Teaneck', county: 'Bergen', complex: 'Teaneck Gardens Senior', status: 'eligible', waitNumber: null, avgWaitMonths: 22, rentMin: 820, rentMax: 1420, incomeLimit: 52800, wheelchair: true, distance: 5.5, preferences: ['senior', 'local'] },
  { id: 6, nameKr: '클리프사이드 파크', nameEn: 'Cliffside Park', county: 'Bergen', complex: 'Cliffside Senior Tower', status: 'waiting', waitNumber: 12, avgWaitMonths: 15, rentMin: 880, rentMax: 1480, incomeLimit: 52800, wheelchair: true, distance: 1.8, preferences: ['senior'] },
  { id: 7, nameKr: '엣지워터', nameEn: 'Edgewater', county: 'Bergen', complex: 'Edgewater Senior Apartments', status: 'immediate', waitNumber: null, avgWaitMonths: 0, rentMin: 950, rentMax: 1600, incomeLimit: 52800, wheelchair: true, distance: 3.0, preferences: ['senior'] },
  { id: 8, nameKr: '페어뷰', nameEn: 'Fairview', county: 'Bergen', complex: 'Fairview Senior Homes', status: 'eligible', waitNumber: null, avgWaitMonths: 20, rentMin: 780, rentMax: 1380, incomeLimit: 52800, wheelchair: false, distance: 2.7, preferences: ['senior'] },
  { id: 9, nameKr: '릿지필드', nameEn: 'Ridgefield', county: 'Bergen', complex: 'Ridgefield Senior Court', status: 'lottery', waitNumber: null, avgWaitMonths: 0, rentMin: 870, rentMax: 1470, incomeLimit: 52800, wheelchair: true, distance: 4.8, preferences: ['senior', 'local'], lotteryDeadline: '2026-05-08' },
  { id: 10, nameKr: '레오니아', nameEn: 'Leonia', county: 'Bergen', complex: 'Leonia Senior Manor', status: 'eligible', waitNumber: null, avgWaitMonths: 28, rentMin: 810, rentMax: 1410, incomeLimit: 52800, wheelchair: true, distance: 2.5, preferences: ['senior'] },
  { id: 11, nameKr: '크레스킬', nameEn: 'Cresskill', county: 'Bergen', complex: 'Cresskill Senior Commons', status: 'eligible', waitNumber: null, avgWaitMonths: 26, rentMin: 830, rentMax: 1430, incomeLimit: 52800, wheelchair: true, distance: 6.8, preferences: ['senior'] },
  { id: 12, nameKr: '테너플라이', nameEn: 'Tenafly', county: 'Bergen', complex: 'Tenafly Senior Village', status: 'waiting', waitNumber: 67, avgWaitMonths: 32, rentMin: 900, rentMax: 1520, incomeLimit: 52800, wheelchair: true, distance: 8.3, preferences: ['senior', 'local'] },
  { id: 13, nameKr: '버겐필드', nameEn: 'Bergenfield', county: 'Bergen', complex: 'Bergenfield Senior Plaza', status: 'eligible', waitNumber: null, avgWaitMonths: 24, rentMin: 790, rentMax: 1390, incomeLimit: 52800, wheelchair: true, distance: 9.1, preferences: ['senior', 'veteran'] },
  { id: 14, nameKr: '파라무스', nameEn: 'Paramus', county: 'Bergen', complex: 'Paramus Senior Gardens', status: 'lottery', waitNumber: null, avgWaitMonths: 0, rentMin: 890, rentMax: 1490, incomeLimit: 52800, wheelchair: true, distance: 11.5, preferences: ['senior'], lotteryDeadline: '2026-06-01' },
  { id: 15, nameKr: '클로스터', nameEn: 'Closter', county: 'Bergen', complex: 'Closter Senior Residences', status: 'immediate', waitNumber: null, avgWaitMonths: 0, rentMin: 920, rentMax: 1550, incomeLimit: 52800, wheelchair: true, distance: 10.2, preferences: ['senior', 'local'] },
  { id: 16, nameKr: '뉴어크', nameEn: 'Newark', county: 'Essex', complex: 'Newark Senior Towers', status: 'eligible', waitNumber: null, avgWaitMonths: 36, rentMin: 700, rentMax: 1250, incomeLimit: 52800, wheelchair: true, distance: 14.8, preferences: ['senior'] },
  { id: 17, nameKr: '저지시티', nameEn: 'Jersey City', county: 'Hudson', complex: 'JC Senior Commons', status: 'waiting', waitNumber: 134, avgWaitMonths: 42, rentMin: 950, rentMax: 1620, incomeLimit: 52800, wheelchair: true, distance: 9.6, preferences: ['senior'] },
];

const DOCUMENTS_DATA = [
  { id: 1, nameKr: '세금보고서', nameEn: 'Tax Returns (2023-2025)', status: 'complete', updatedAt: '2026-04-15', required: true },
  { id: 2, nameKr: '소득 명세서', nameEn: 'Pay Stubs / SS Statements', status: 'complete', updatedAt: '2026-04-10', required: true },
  { id: 3, nameKr: '은행 거래내역', nameEn: 'Bank Statements (6 months)', status: 'pending', updatedAt: '2026-03-20', required: true },
  { id: 4, nameKr: '신분증 사본', nameEn: 'Photo ID Copy', status: 'complete', updatedAt: '2026-04-01', required: true },
  { id: 5, nameKr: '사회보장카드', nameEn: 'Social Security Card', status: 'complete', updatedAt: '2026-04-01', required: true },
  { id: 6, nameKr: '의료보험 증명', nameEn: 'Medicare/Health Insurance', status: 'missing', updatedAt: null, required: false },
];

const NOTIFICATIONS_DATA = [
  { id: 1, type: 'urgent', titleKr: 'Ridgefield 추첨 마감 임박!', titleEn: 'Ridgefield Lottery Closing Soon', message: '2026년 5월 8일까지 신청 완료 필요', daysLeft: 16, date: '2026-04-22' },
  { id: 2, type: 'info', titleKr: '프로필 업데이트 완료', titleEn: 'Profile Updated', message: 'CGP&H 시스템에 프로필 정보가 업데이트되었습니다', daysLeft: null, date: '2026-04-22' },
  { id: 3, type: 'warning', titleKr: 'Hackensack 신규 추첨', titleEn: 'New Hackensack Lottery', message: '신축 노인 아파트 추첨이 시작되었습니다', daysLeft: 23, date: '2026-04-20' },
  { id: 4, type: 'info', titleKr: 'Paramus 신규 프로젝트', titleEn: 'New Paramus Project', message: '2026년 6월 1일까지 신청 가능', daysLeft: 40, date: '2026-04-18' },
];

// ========== 번역 사전 ==========
const T = {
  ko: {
    appTitle: '뉴저지 노인 아파트 트래커',
    appSubtitle: 'NJ Senior Housing Tracker',
    welcome: '안녕하세요',
    userName: 'Sang Do 님',
    todayStatus: '오늘의 현황',
    quickStats: '요약 현황',
    applied: '신청 완료',
    eligible: '신청 가능',
    immediate: '즉시 입주',
    lottery: '추첨 진행중',
    waiting: '대기 중',
    dashboard: '대시보드',
    townList: '타운 목록',
    documents: '서류 준비',
    notifications: '알림',
    map: '지도 보기',
    monthsWait: '개월 예상',
    waitNumber: '대기 순번',
    monthlyRent: '월 임대료',
    incomeLimit: '소득 한도',
    distance: '거리',
    miles: '마일',
    wheelchair: '휠체어 접근',
    apply: '신청하기',
    viewDetails: '상세 보기',
    goToCGPH: 'CGP&H 시스템 바로가기',
    profileLink: '내 프로필 관리',
    myApplications: '내 신청 현황',
    newLotteries: '신규 추첨',
    deadlineIn: '마감',
    daysLeft: '일 남음',
    allDocs: '전체 서류',
    readyToSubmit: '제출 준비 완료',
    docsReady: '준비 완료',
    docsPending: '업데이트 필요',
    docsMissing: '미제출',
    preferences: '우대 조건',
    senior: '55세 이상 시니어',
    veteran: '참전용사',
    disability: '장애인',
    local: '지역 주민',
    updated: '업데이트',
    printChecklist: '체크리스트 인쇄',
    filter: '필터',
    all: '전체',
    within10: '10마일 이내',
    within20: '20마일 이내',
    within30: '30마일 이내',
    waitChart: '타운별 예상 대기 기간 (개월)',
    confirmApply: '이 타운에 신청하시겠습니까?',
    confirmBtn: '네, 신청합니다',
    cancelBtn: '취소',
    importantTip: '💡 중요 안내',
    tipMsg: '대기자 명단은 이메일로 연락되므로 스팸함을 자주 확인하세요. 서류는 며칠 내 제출해야 합니다.',
    emergency: '긴급',
    normal: '일반',
    darkMode: '다크모드',
    lightMode: '라이트모드',
  },
  en: {
    appTitle: 'NJ Senior Housing Tracker',
    appSubtitle: 'Affordable Homes New Jersey',
    welcome: 'Welcome',
    userName: 'Sang Do',
    todayStatus: "Today's Status",
    quickStats: 'Quick Stats',
    applied: 'Applied',
    eligible: 'Eligible',
    immediate: 'Immediate',
    lottery: 'Lottery Active',
    waiting: 'Waiting',
    dashboard: 'Dashboard',
    townList: 'Towns',
    documents: 'Documents',
    notifications: 'Alerts',
    map: 'Map View',
    monthsWait: 'months est.',
    waitNumber: 'Position',
    monthlyRent: 'Rent',
    incomeLimit: 'Income Limit',
    distance: 'Distance',
    miles: 'mi',
    wheelchair: 'Wheelchair',
    apply: 'Apply',
    viewDetails: 'Details',
    goToCGPH: 'Open CGP&H System',
    profileLink: 'My Profile',
    myApplications: 'My Applications',
    newLotteries: 'New Lotteries',
    deadlineIn: 'Closes in',
    daysLeft: 'days',
    allDocs: 'All Documents',
    readyToSubmit: 'Ready to Submit',
    docsReady: 'Complete',
    docsPending: 'Needs Update',
    docsMissing: 'Missing',
    preferences: 'Preferences',
    senior: 'Senior 55+',
    veteran: 'Veteran',
    disability: 'Disability',
    local: 'Local Resident',
    updated: 'Updated',
    printChecklist: 'Print Checklist',
    filter: 'Filter',
    all: 'All',
    within10: 'Within 10 mi',
    within20: 'Within 20 mi',
    within30: 'Within 30 mi',
    waitChart: 'Estimated Wait Time by Town (months)',
    confirmApply: 'Apply to this town?',
    confirmBtn: 'Yes, Apply',
    cancelBtn: 'Cancel',
    importantTip: '💡 Important',
    tipMsg: 'Check your spam folder often - waitlist notifications come by email. Documents must be submitted within days.',
    emergency: 'Urgent',
    normal: 'Normal',
    darkMode: 'Dark',
    lightMode: 'Light',
  }
};

export default function SeniorHousingTracker() {
  const [lang, setLang] = useState('ko');
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [distanceFilter, setDistanceFilter] = useState('all');
  const [selectedTown, setSelectedTown] = useState(null);
  const [confirmDialog, setConfirmDialog] = useState(null);
  const [appliedTowns, setAppliedTowns] = useState(
    TOWNS_DATA.filter(t => t.status === 'applied').map(t => t.id)
  );

  const t = T[lang];

  // 필터링된 타운
  const filteredTowns = useMemo(() => {
    let filtered = TOWNS_DATA;
    if (distanceFilter === '10') filtered = filtered.filter(t => t.distance <= 10);
    if (distanceFilter === '20') filtered = filtered.filter(t => t.distance <= 20);
    if (distanceFilter === '30') filtered = filtered.filter(t => t.distance <= 30);
    return filtered;
  }, [distanceFilter]);

  // 현황 카운트
  const stats = useMemo(() => ({
    applied: TOWNS_DATA.filter(t => t.status === 'applied' || appliedTowns.includes(t.id)).length,
    eligible: TOWNS_DATA.filter(t => t.status === 'eligible' && !appliedTowns.includes(t.id)).length,
    immediate: TOWNS_DATA.filter(t => t.status === 'immediate').length,
    lottery: TOWNS_DATA.filter(t => t.status === 'lottery').length,
    waiting: TOWNS_DATA.filter(t => t.status === 'waiting').length,
  }), [appliedTowns]);

  // 차트 데이터
  const chartData = TOWNS_DATA
    .filter(t => t.avgWaitMonths > 0)
    .sort((a, b) => b.avgWaitMonths - a.avgWaitMonths)
    .slice(0, 10)
    .map(t => ({
      name: lang === 'ko' ? t.nameKr : t.nameEn,
      months: t.avgWaitMonths,
      status: t.status
    }));

  const statusColors = {
    applied: '#15803d',
    eligible: '#2563eb',
    immediate: '#0891b2',
    lottery: '#dc2626',
    waiting: '#ea580c'
  };

  const statusLabels = {
    applied: { bg: 'bg-green-100 dark:bg-green-900/40', text: 'text-green-900 dark:text-green-200', border: 'border-green-600', label: t.applied },
    eligible: { bg: 'bg-blue-100 dark:bg-blue-900/40', text: 'text-blue-900 dark:text-blue-200', border: 'border-blue-600', label: t.eligible },
    immediate: { bg: 'bg-cyan-100 dark:bg-cyan-900/40', text: 'text-cyan-900 dark:text-cyan-200', border: 'border-cyan-600', label: t.immediate },
    lottery: { bg: 'bg-red-100 dark:bg-red-900/40', text: 'text-red-900 dark:text-red-200', border: 'border-red-600', label: t.lottery },
    waiting: { bg: 'bg-orange-100 dark:bg-orange-900/40', text: 'text-orange-900 dark:text-orange-200', border: 'border-orange-600', label: t.waiting }
  };

  const handleApplyClick = (town) => {
    setConfirmDialog(town);
  };

  const confirmApply = () => {
    if (confirmDialog) {
      setAppliedTowns([...appliedTowns, confirmDialog.id]);
      setConfirmDialog(null);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const theme = darkMode ? 'dark' : '';

  return (
    <div className={theme}>
      <div className="min-h-screen bg-amber-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors" style={{ fontSize: '18px', fontFamily: "'Nanum Gothic', 'Noto Sans KR', 'Georgia', serif" }}>
        
        {/* ========== 헤더 ========== */}
        <header className="bg-white dark:bg-slate-800 border-b-4 border-amber-600 dark:border-amber-500 shadow-md sticky top-0 z-40 print:hidden">
          <div className="max-w-7xl mx-auto px-6 py-5">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Home className="w-8 h-8 text-white" strokeWidth={2.5} />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white leading-tight">{t.appTitle}</h1>
                  <p className="text-base text-slate-600 dark:text-slate-400">{t.appSubtitle}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setLang(lang === 'ko' ? 'en' : 'ko')}
                  className="flex items-center gap-2 px-5 py-3 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-xl font-semibold text-lg transition-colors min-h-[48px]"
                  aria-label="Language toggle"
                >
                  <Globe className="w-5 h-5" />
                  {lang === 'ko' ? 'EN' : '한국어'}
                </button>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="flex items-center gap-2 px-5 py-3 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-xl font-semibold text-lg transition-colors min-h-[48px]"
                  aria-label="Theme toggle"
                >
                  {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                  {darkMode ? t.lightMode : t.darkMode}
                </button>
              </div>
            </div>
          </div>

          {/* 탭 네비게이션 */}
          <nav className="max-w-7xl mx-auto px-6 overflow-x-auto">
            <div className="flex gap-2 pb-0">
              {[
                { id: 'dashboard', icon: TrendingUp, label: t.dashboard },
                { id: 'towns', icon: Building2, label: t.townList },
                { id: 'documents', icon: FileText, label: t.documents },
                { id: 'notifications', icon: Bell, label: t.notifications },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-4 text-lg font-bold border-b-4 transition-all min-h-[56px] whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-amber-600 text-amber-700 dark:text-amber-400 dark:border-amber-400'
                      : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <tab.icon className="w-5 h-5" strokeWidth={2.5} />
                  {tab.label}
                </button>
              ))}
            </div>
          </nav>
        </header>

        <main className="max-w-7xl mx-auto px-6 py-8">
          
          {/* ========== 환영 메시지 ========== */}
          <div className="mb-8 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 rounded-2xl p-8 shadow-xl print:hidden">
            <div className="flex items-center gap-4 mb-2">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <Star className="w-7 h-7 text-white" fill="white" />
              </div>
              <div>
                <p className="text-white/90 text-lg">{t.welcome}</p>
                <p className="text-white text-2xl font-bold">{t.userName}</p>
              </div>
            </div>
            <p className="text-white/95 text-lg mt-3">
              {lang === 'ko' 
                ? `오늘은 2026년 4월 22일입니다. ${stats.applied}곳 신청 완료, ${stats.lottery}곳 추첨 진행중입니다.`
                : `Today is April 22, 2026. Applied to ${stats.applied} towns, ${stats.lottery} active lotteries.`
              }
            </p>
          </div>

          {/* ========== DASHBOARD 탭 ========== */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              
              {/* 빠른 현황 카드 */}
              <section>
                <h2 className="text-2xl font-bold mb-5 flex items-center gap-2">
                  <Target className="w-7 h-7 text-amber-600" strokeWidth={2.5} />
                  {t.quickStats}
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  {[
                    { label: t.applied, value: stats.applied, color: 'from-green-500 to-emerald-600', icon: CheckCircle2 },
                    { label: t.eligible, value: stats.eligible, color: 'from-blue-500 to-indigo-600', icon: Award },
                    { label: t.immediate, value: stats.immediate, color: 'from-cyan-500 to-teal-600', icon: Home },
                    { label: t.lottery, value: stats.lottery, color: 'from-red-500 to-rose-600', icon: AlertTriangle },
                    { label: t.waiting, value: stats.waiting, color: 'from-orange-500 to-amber-600', icon: Clock },
                  ].map((stat, i) => (
                    <div key={i} className={`bg-gradient-to-br ${stat.color} rounded-2xl p-5 shadow-lg text-white`}>
                      <div className="flex justify-between items-start mb-2">
                        <stat.icon className="w-7 h-7" strokeWidth={2.5} />
                        <span className="text-4xl font-black">{stat.value}</span>
                      </div>
                      <p className="text-base font-semibold mt-2 opacity-95">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 중요 안내 */}
              <div className="bg-amber-100 dark:bg-amber-950/40 border-l-8 border-amber-600 rounded-xl p-6 shadow">
                <h3 className="text-xl font-bold text-amber-900 dark:text-amber-200 mb-2">{t.importantTip}</h3>
                <p className="text-lg text-amber-900 dark:text-amber-100 leading-relaxed">{t.tipMsg}</p>
              </div>

              {/* 긴급 알림 */}
              <section>
                <h2 className="text-2xl font-bold mb-5 flex items-center gap-2">
                  <Bell className="w-7 h-7 text-red-600" strokeWidth={2.5} />
                  {t.newLotteries}
                </h2>
                <div className="grid md:grid-cols-2 gap-5">
                  {TOWNS_DATA.filter(t => t.status === 'lottery').map(town => {
                    const deadline = new Date(town.lotteryDeadline);
                    const today = new Date('2026-04-22');
                    const daysLeft = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));
                    const urgent = daysLeft <= 20;
                    
                    return (
                      <div key={town.id} className={`bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border-2 ${urgent ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'}`}>
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-xl font-bold">{lang === 'ko' ? town.nameKr : town.nameEn}</h3>
                            <p className="text-base text-slate-600 dark:text-slate-400">{town.complex}</p>
                          </div>
                          {urgent && (
                            <span className="bg-red-600 text-white text-sm font-bold px-3 py-1 rounded-full">
                              {t.emergency}
                            </span>
                          )}
                        </div>
                        <div className="bg-red-50 dark:bg-red-950/30 rounded-lg p-4 mt-3">
                          <div className="flex items-center gap-2 text-red-700 dark:text-red-300">
                            <Calendar className="w-5 h-5" strokeWidth={2.5} />
                            <span className="text-lg font-bold">{t.deadlineIn} {daysLeft} {t.daysLeft}</span>
                          </div>
                          <p className="text-base text-red-900 dark:text-red-200 mt-1">
                            {lang === 'ko' ? '마감일:' : 'Deadline:'} {town.lotteryDeadline}
                          </p>
                        </div>
                        <button
                          onClick={() => handleApplyClick(town)}
                          className="mt-4 w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl text-lg transition-colors min-h-[56px] flex items-center justify-center gap-2"
                        >
                          {t.apply}
                          <ChevronRight className="w-5 h-5" strokeWidth={3} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* 대기 기간 차트 */}
              <section className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg">
                <h2 className="text-2xl font-bold mb-5 flex items-center gap-2">
                  <TrendingUp className="w-7 h-7 text-indigo-600" strokeWidth={2.5} />
                  {t.waitChart}
                </h2>
                <div style={{ width: '100%', height: 400 }}>
                  <ResponsiveContainer>
                    <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 80 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#475569' : '#e2e8f0'} />
                      <XAxis 
                        dataKey="name" 
                        angle={-30} 
                        textAnchor="end" 
                        height={80}
                        tick={{ fontSize: 14, fill: darkMode ? '#cbd5e1' : '#334155' }}
                      />
                      <YAxis tick={{ fontSize: 14, fill: darkMode ? '#cbd5e1' : '#334155' }} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: darkMode ? '#1e293b' : '#ffffff',
                          border: '2px solid #d97706',
                          borderRadius: '12px',
                          fontSize: '16px'
                        }}
                      />
                      <Bar dataKey="months" radius={[8, 8, 0, 0]}>
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={statusColors[entry.status]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </section>

              {/* CGP&H 바로가기 */}
              <section className="bg-gradient-to-r from-indigo-600 to-blue-700 rounded-2xl p-8 shadow-xl text-white print:hidden">
                <h2 className="text-2xl font-bold mb-3">{t.goToCGPH}</h2>
                <p className="text-lg mb-5 opacity-95">
                  {lang === 'ko' 
                    ? 'CGP&H 공식 시스템에서 프로필 관리 및 신청을 진행하세요.'
                    : 'Manage your profile and applications on the official CGP&H system.'
                  }
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <a
                    href="https://cgph.my.salesforce-sites.com/CGPHProfile?appId=YTFDVXEwMDAwMDNXWXc1TUFHMDAwMQ=="
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white text-indigo-700 hover:bg-indigo-50 font-bold py-4 px-6 rounded-xl text-lg transition-colors flex items-center justify-between min-h-[56px]"
                  >
                    <span>{t.profileLink}</span>
                    <ExternalLink className="w-5 h-5" />
                  </a>
                  <a
                    href="https://cgph.my.salesforce-sites.com/RentalMunicipalityPreferences?appId=YTFDVXEwMDAwMDNXWXc1TUFHMDAwMQ%3D%3D"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-amber-500 text-white hover:bg-amber-600 font-bold py-4 px-6 rounded-xl text-lg transition-colors flex items-center justify-between min-h-[56px]"
                  >
                    <span>{lang === 'ko' ? '대기자 명단 관리' : 'Waiting List'}</span>
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </section>
            </div>
          )}

          {/* ========== TOWNS 탭 ========== */}
          {activeTab === 'towns' && (
            <div className="space-y-6">
              {/* 필터 */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-lg">
                <div className="flex items-center gap-3 flex-wrap">
                  <div className="flex items-center gap-2 text-lg font-bold">
                    <Filter className="w-5 h-5" strokeWidth={2.5} />
                    {t.filter}:
                  </div>
                  {[
                    { id: 'all', label: t.all },
                    { id: '10', label: t.within10 },
                    { id: '20', label: t.within20 },
                    { id: '30', label: t.within30 },
                  ].map(f => (
                    <button
                      key={f.id}
                      onClick={() => setDistanceFilter(f.id)}
                      className={`px-5 py-3 rounded-xl text-lg font-semibold transition-all min-h-[48px] ${
                        distanceFilter === f.id
                          ? 'bg-amber-600 text-white shadow-md'
                          : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 타운 카드 리스트 */}
              <div className="grid md:grid-cols-2 gap-5">
                {filteredTowns.map(town => {
                  const isApplied = appliedTowns.includes(town.id) || town.status === 'applied';
                  const displayStatus = isApplied ? 'applied' : town.status;
                  const statusStyle = statusLabels[displayStatus];
                  
                  return (
                    <div key={town.id} className={`bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border-l-8 ${statusStyle.border} hover:shadow-2xl transition-shadow`}>
                      {/* 헤더 */}
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold">{lang === 'ko' ? town.nameKr : town.nameEn}</h3>
                          <p className="text-base text-slate-600 dark:text-slate-400 mt-1">{town.complex}</p>
                          <p className="text-sm text-slate-500 dark:text-slate-500 mt-1">{town.county} County</p>
                        </div>
                        <span className={`${statusStyle.bg} ${statusStyle.text} text-sm font-bold px-3 py-1.5 rounded-full whitespace-nowrap`}>
                          {statusStyle.label}
                        </span>
                      </div>

                      {/* 정보 그리드 */}
                      <div className="grid grid-cols-2 gap-3 mb-4">
                        <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-3">
                          <div className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400">
                            <MapPin className="w-4 h-4" />
                            {t.distance}
                          </div>
                          <p className="text-lg font-bold mt-1">{town.distance} {t.miles}</p>
                        </div>
                        <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-3">
                          <div className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400">
                            <DollarSign className="w-4 h-4" />
                            {t.monthlyRent}
                          </div>
                          <p className="text-lg font-bold mt-1">${town.rentMin}~${town.rentMax}</p>
                        </div>
                        {town.waitNumber && (
                          <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-3">
                            <div className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400">
                              <Users className="w-4 h-4" />
                              {t.waitNumber}
                            </div>
                            <p className="text-lg font-bold mt-1">#{town.waitNumber}</p>
                          </div>
                        )}
                        {town.avgWaitMonths > 0 && (
                          <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-3">
                            <div className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400">
                              <Clock className="w-4 h-4" />
                              {lang === 'ko' ? '대기' : 'Wait'}
                            </div>
                            <p className="text-lg font-bold mt-1">{town.avgWaitMonths} {t.monthsWait}</p>
                          </div>
                        )}
                      </div>

                      {/* 배지 */}
                      <div className="flex gap-2 flex-wrap mb-4">
                        {town.wheelchair && (
                          <span className="bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-200 text-sm font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                            <Accessibility className="w-4 h-4" />
                            {t.wheelchair}
                          </span>
                        )}
                        {town.preferences.includes('senior') && (
                          <span className="bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200 text-sm font-semibold px-3 py-1 rounded-full">
                            {t.senior}
                          </span>
                        )}
                        {town.preferences.includes('veteran') && (
                          <span className="bg-purple-100 dark:bg-purple-900/40 text-purple-800 dark:text-purple-200 text-sm font-semibold px-3 py-1 rounded-full">
                            {t.veteran}
                          </span>
                        )}
                        {town.preferences.includes('local') && (
                          <span className="bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-200 text-sm font-semibold px-3 py-1 rounded-full">
                            {t.local}
                          </span>
                        )}
                      </div>

                      {/* 액션 버튼 */}
                      {!isApplied && displayStatus !== 'lottery' && (
                        <button
                          onClick={() => handleApplyClick(town)}
                          className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 rounded-xl text-lg transition-colors min-h-[56px] flex items-center justify-center gap-2"
                        >
                          {t.apply}
                          <ChevronRight className="w-5 h-5" strokeWidth={3} />
                        </button>
                      )}
                      {isApplied && (
                        <div className="w-full bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-200 font-bold py-4 rounded-xl text-lg flex items-center justify-center gap-2">
                          <CheckCircle2 className="w-5 h-5" strokeWidth={2.5} />
                          {lang === 'ko' ? '신청 완료' : 'Applied'}
                        </div>
                      )}
                      {displayStatus === 'lottery' && !isApplied && (
                        <button
                          onClick={() => handleApplyClick(town)}
                          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl text-lg transition-colors min-h-[56px] flex items-center justify-center gap-2"
                        >
                          {lang === 'ko' ? '추첨 신청' : 'Enter Lottery'}
                          <AlertTriangle className="w-5 h-5" strokeWidth={2.5} />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ========== DOCUMENTS 탭 ========== */}
          {activeTab === 'documents' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between flex-wrap gap-4 print:hidden">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <FileText className="w-7 h-7 text-amber-600" strokeWidth={2.5} />
                  {t.allDocs}
                </h2>
                <button
                  onClick={handlePrint}
                  className="flex items-center gap-2 bg-slate-800 dark:bg-slate-700 text-white font-bold px-6 py-3 rounded-xl text-lg hover:bg-slate-700 min-h-[48px]"
                >
                  <Printer className="w-5 h-5" />
                  {t.printChecklist}
                </button>
              </div>

              {/* 진행률 표시 */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold">{t.readyToSubmit}</h3>
                  <span className="text-2xl font-black text-green-600">
                    {DOCUMENTS_DATA.filter(d => d.status === 'complete').length} / {DOCUMENTS_DATA.filter(d => d.required).length}
                  </span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-6 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-green-500 to-emerald-600 h-full rounded-full transition-all duration-500"
                    style={{ width: `${(DOCUMENTS_DATA.filter(d => d.status === 'complete' && d.required).length / DOCUMENTS_DATA.filter(d => d.required).length) * 100}%` }}
                  />
                </div>
              </div>

              {/* 서류 리스트 */}
              <div className="space-y-3">
                {DOCUMENTS_DATA.map(doc => {
                  const statusConfig = {
                    complete: { bg: 'bg-green-50 dark:bg-green-950/20', border: 'border-green-500', icon: CheckCircle2, iconColor: 'text-green-600', label: t.docsReady, labelBg: 'bg-green-600' },
                    pending: { bg: 'bg-orange-50 dark:bg-orange-950/20', border: 'border-orange-500', icon: AlertCircle, iconColor: 'text-orange-600', label: t.docsPending, labelBg: 'bg-orange-600' },
                    missing: { bg: 'bg-red-50 dark:bg-red-950/20', border: 'border-red-500', icon: AlertTriangle, iconColor: 'text-red-600', label: t.docsMissing, labelBg: 'bg-red-600' },
                  };
                  const config = statusConfig[doc.status];
                  
                  return (
                    <div key={doc.id} className={`${config.bg} rounded-2xl p-5 border-l-8 ${config.border} shadow`}>
                      <div className="flex items-center justify-between flex-wrap gap-4">
                        <div className="flex items-center gap-4">
                          <config.icon className={`w-10 h-10 ${config.iconColor}`} strokeWidth={2.5} />
                          <div>
                            <h4 className="text-xl font-bold">
                              {lang === 'ko' ? doc.nameKr : doc.nameEn}
                              {doc.required && <span className="ml-2 text-red-600 text-base">*필수</span>}
                            </h4>
                            {doc.updatedAt && (
                              <p className="text-base text-slate-600 dark:text-slate-400 mt-1">
                                {t.updated}: {doc.updatedAt}
                              </p>
                            )}
                          </div>
                        </div>
                        <span className={`${config.labelBg} text-white font-bold px-4 py-2 rounded-xl text-base`}>
                          {config.label}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 인쇄용 정보 (화면에서는 숨김) */}
              <div className="hidden print:block mt-8 text-base">
                <h2 className="text-2xl font-bold mb-4">서류 준비 체크리스트 - {t.userName}</h2>
                <p>인쇄일: 2026년 4월 22일</p>
                <p className="mt-4">CGP&H Affordable Homes New Jersey</p>
              </div>
            </div>
          )}

          {/* ========== NOTIFICATIONS 탭 ========== */}
          {activeTab === 'notifications' && (
            <div className="space-y-5">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <Inbox className="w-7 h-7 text-amber-600" strokeWidth={2.5} />
                {t.notifications}
              </h2>
              
              {NOTIFICATIONS_DATA.map(notif => {
                const config = {
                  urgent: { bg: 'bg-red-50 dark:bg-red-950/20', border: 'border-red-500', iconBg: 'bg-red-600', icon: AlertTriangle },
                  warning: { bg: 'bg-orange-50 dark:bg-orange-950/20', border: 'border-orange-500', iconBg: 'bg-orange-600', icon: Bell },
                  info: { bg: 'bg-blue-50 dark:bg-blue-950/20', border: 'border-blue-500', iconBg: 'bg-blue-600', icon: Mail },
                }[notif.type];
                
                return (
                  <div key={notif.id} className={`${config.bg} rounded-2xl p-6 border-l-8 ${config.border} shadow-lg`}>
                    <div className="flex items-start gap-4">
                      <div className={`${config.iconBg} w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0`}>
                        <config.icon className="w-7 h-7 text-white" strokeWidth={2.5} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between flex-wrap gap-2 mb-2">
                          <h3 className="text-xl font-bold">
                            {lang === 'ko' ? notif.titleKr : notif.titleEn}
                          </h3>
                          <span className="text-base text-slate-600 dark:text-slate-400">{notif.date}</span>
                        </div>
                        <p className="text-lg text-slate-700 dark:text-slate-300">{notif.message}</p>
                        {notif.daysLeft !== null && (
                          <div className="mt-3 inline-flex items-center gap-2 bg-white dark:bg-slate-800 px-4 py-2 rounded-xl">
                            <Clock className="w-5 h-5 text-red-600" strokeWidth={2.5} />
                            <span className="text-lg font-bold">D-{notif.daysLeft}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Gmail 스팸 확인 리마인더 */}
              <div className="bg-yellow-100 dark:bg-yellow-950/40 border-l-8 border-yellow-600 rounded-2xl p-6 shadow">
                <div className="flex items-start gap-4">
                  <Mail className="w-10 h-10 text-yellow-700 dark:text-yellow-400 flex-shrink-0" strokeWidth={2.5} />
                  <div>
                    <h3 className="text-xl font-bold text-yellow-900 dark:text-yellow-200 mb-2">
                      {lang === 'ko' ? '⚠️ Gmail 스팸함 확인 필수' : '⚠️ Check Gmail Spam Folder'}
                    </h3>
                    <p className="text-lg text-yellow-900 dark:text-yellow-100 leading-relaxed">
                      {lang === 'ko' 
                        ? 'CGP&H 이메일(homes@cgph.net)은 스팸으로 분류되는 경우가 많습니다. 하루에 2번 이상 스팸함을 확인하세요. 순번이 도달하면 며칠 내 서류 제출이 필요합니다.'
                        : 'CGP&H emails (homes@cgph.net) often go to spam. Check your spam folder at least twice daily. You only have a few days to submit documents when your number comes up.'
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>

        {/* ========== 확인 다이얼로그 ========== */}
        {confirmDialog && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 max-w-md w-full shadow-2xl">
              <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/40 rounded-full flex items-center justify-center mb-4 mx-auto">
                <AlertCircle className="w-10 h-10 text-amber-600" strokeWidth={2.5} />
              </div>
              <h3 className="text-2xl font-bold text-center mb-3">{t.confirmApply}</h3>
              <p className="text-lg text-center text-slate-700 dark:text-slate-300 mb-6">
                <strong>{lang === 'ko' ? confirmDialog.nameKr : confirmDialog.nameEn}</strong>
                <br />
                {confirmDialog.complex}
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setConfirmDialog(null)}
                  className="flex-1 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 font-bold py-4 rounded-xl text-lg min-h-[56px]"
                >
                  {t.cancelBtn}
                </button>
                <button
                  onClick={confirmApply}
                  className="flex-1 bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 rounded-xl text-lg min-h-[56px]"
                >
                  {t.confirmBtn}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ========== 푸터 ========== */}
        <footer className="bg-slate-900 text-white py-8 mt-12 print:hidden">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <p className="text-lg mb-2">CGP&H - Community Grants, Planning & Housing</p>
            <p className="text-base text-slate-400">1249 South River Road, Suite 301, Cranbury, NJ 08512-3633</p>
            <p className="text-base text-slate-400 mt-1">homes@cgph.net · www.affordablehomesnewjersey.com</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
