import React, { useState, useMemo, useEffect } from 'react';
import {
  Home,
  ListTodo,
  BarChart3,
  User,
  Plus,
  Check,
  Eye,
  EyeOff,
  ArrowUpDown,
  Search,
  Trash2,
  X,
  Bell,
  Palette,
  Globe,
  Shield,
  HelpCircle,
  LogOut,
  ChevronRight,
  RefreshCw,
  Wifi,
  BatteryCharging,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

// --- Фирменный логотип лотоса DayBy ---
const LotusLogo = ({ className = "w-10 h-10", monochrome = false }) => (
  <svg viewBox="0 0 200 140" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="lotusGrad" x1="100" y1="10" x2="100" y2="135" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor={monochrome ? "#FBF3EE" : "#D67E78"} />
        <stop offset="55%" stopColor={monochrome ? "#FBF3EE" : "#ECA9A3"} />
        <stop offset="100%" stopColor={monochrome ? "#FBF3EE" : "#FBE7DC"} />
      </linearGradient>
    </defs>
    {/* Center petal */}
    <path d="M100 12C82 40 76 75 100 120C124 75 118 40 100 12Z" fill="url(#lotusGrad)" opacity="0.98" />
    {/* Mid petals */}
    <path d="M98 118C74 96 58 62 56 32C78 44 92 74 98 118Z" fill="url(#lotusGrad)" opacity="0.9" />
    <path d="M102 118C126 96 142 62 144 32C122 44 108 74 102 118Z" fill="url(#lotusGrad)" opacity="0.9" />
    {/* Outer petals */}
    <path d="M94 118C60 112 34 88 22 60C48 60 76 80 94 118Z" fill="url(#lotusGrad)" opacity="0.82" />
    <path d="M106 118C140 112 166 88 178 60C152 60 124 80 106 118Z" fill="url(#lotusGrad)" opacity="0.82" />
    {/* Base petals */}
    <path d="M92 122C66 130 42 122 30 104C54 98 76 104 92 122Z" fill="url(#lotusGrad)" opacity="0.72" />
    <path d="M108 122C134 130 158 122 170 104C146 98 124 104 108 122Z" fill="url(#lotusGrad)" opacity="0.72" />
  </svg>
);

// --- Иллюстрация пустого состояния ---
const EmptyBalloonIllustration = () => (
  <svg viewBox="0 0 240 190" className="w-52 h-44 mx-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="120" cy="172" rx="88" ry="6" fill="#5D604D" opacity="0.85" />
    <ellipse cx="86" cy="58" rx="44" ry="48" fill="#8B8073" />
    <path d="M68 102L74 132M104 102L98 132" stroke="#5D604D" strokeWidth="1.5" />
    <rect x="70" y="132" width="32" height="36" rx="6" fill="#9AA0A3" />
    <rect x="132" y="64" width="66" height="106" rx="10" fill="#FBF3EE" stroke="#5D604D" strokeWidth="4" />
    <path d="M144 92L150 98L162 86" stroke="#5D604D" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="168" y="90" width="20" height="5" rx="2.5" fill="#9B9388" />
    <path d="M144 118L150 124L162 112" stroke="#5D604D" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="168" y="116" width="20" height="5" rx="2.5" fill="#9B9388" />
    <path d="M144 144L150 150L162 138" stroke="#5D604D" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="168" y="142" width="20" height="5" rx="2.5" fill="#9B9388" />
  </svg>
);

const INITIAL_LISTS = [
  {
    id: 'work',
    title: 'Работа',
    tasks: [
      { id: 'w1', text: 'Отправить отчёт', done: true },
      { id: 'w2', text: 'Созвон с командой', done: true },
      { id: 'w3', text: 'Разобрать почту', done: false },
    ],
  },
  {
    id: 'home',
    title: 'Дом',
    tasks: [
      { id: 'h1', text: 'Купить продукты', done: true },
      { id: 'h2', text: 'Генеральная уборка', done: true },
      { id: 'h3', text: 'Разобрать вещи', done: true },
    ],
  },
  {
    id: 'study',
    title: 'Учёба',
    tasks: [
      { id: 's1', text: 'Прочитать главу', done: false },
      { id: 's2', text: 'Написать конспект', done: true },
    ],
  },
];

const INITIAL_HABITS = [
  { id: 'hb1', title: 'Стакан воды утром', streak: 12, done: true },
  { id: 'hb2', title: 'Чтение 20 минут', streak: 5, done: false },
  { id: 'hb3', title: 'Прогулка на свежем воздухе', streak: 8, done: true },
];

const WEEKLY_DATA = [
  { day: 'Пн', value: 42 },
  { day: 'Вт', value: 78 },
  { day: 'Ср', value: 65 },
  { day: 'Чт', value: 86 },
  { day: 'Пт', value: 75, active: true },
  { day: 'Сб', value: 88 },
  { day: 'Вс', value: 30 },
];

const SOCIAL_ACCOUNTS = {
  google: { label: 'Google', name: 'Алексей Смирнов', email: 'alex.smirnov@gmail.com' },
  x: { label: 'X (Twitter)', name: 'DayBy User', email: '@dayby_user' },
  facebook: { label: 'Facebook', name: 'Мария Иванова', email: 'maria.ivanova@fb.com' },
};

export default function App() {
  // iPhone frame mode
  const [device, setDevice] = useState('16promax'); // '16promax' | '16pro' | 'se' | 'full'

  // Navigation & Auth
  const [screen, setScreen] = useState('landing'); // 'landing' | 'login' | 'register' | 'app'
  const [tab, setTab] = useState('home'); // 'home' | 'lists' | 'progress' | 'profile'
  const [isLoading, setIsLoading] = useState(false);

  // User data
  const [user, setUser] = useState({ name: 'Dayby user', email: 'daybyuser@example.com' });
  const [loginEmail, setLoginEmail] = useState('dayby_user@example.com');
  const [loginPass, setLoginPass] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPass, setRegPass] = useState('');

  // App state
  const [lists, setLists] = useState(() => {
    try {
      const saved = localStorage.getItem('dayby_lists_v1');
      return saved ? JSON.parse(saved) : INITIAL_LISTS;
    } catch {
      return INITIAL_LISTS;
    }
  });
  const [habits, setHabits] = useState(INITIAL_HABITS);
  const [sortAsc, setSortAsc] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  // Modals / Sheets
  const [showAddList, setShowAddList] = useState(false);
  const [newListTitle, setNewListTitle] = useState('');
  const [newListTask, setNewListTask] = useState('');

  const [showAddTask, setShowAddTask] = useState(false);
  const [targetListId, setTargetListId] = useState('work');
  const [newTaskText, setNewTaskText] = useState('');

  const [socialModal, setSocialModal] = useState(null); // 'google' | 'x' | 'facebook' | null
  const [activeSetting, setActiveSetting] = useState(null);
  const [toast, setToast] = useState(null);
  const [selectedDay, setSelectedDay] = useState('Пт');
  const [notificationsOn, setNotificationsOn] = useState(true);
  const [language, setLanguage] = useState('Русский');

  useEffect(() => {
    try {
      localStorage.setItem('dayby_lists_v1', JSON.stringify(lists));
    } catch {
      // ignore storage errors
    }
  }, [lists]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  const triggerShimmer = (nextScreen, nextTab) => {
    setIsLoading(true);
    if (nextScreen) setScreen(nextScreen);
    if (nextTab) setTab(nextTab);
    setTimeout(() => setIsLoading(false), 650);
  };

  // Calculations
  const { totalTasks, doneTasks, percent } = useMemo(() => {
    const all = lists.flatMap((l) => l.tasks);
    const done = all.filter((t) => t.done).length;
    const pct = all.length === 0 ? 0 : Math.round((done / all.length) * 100);
    return { totalTasks: all.length, doneTasks: done, percent: pct };
  }, [lists]);

  const sortedAndFilteredLists = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = lists
      .map((l) => ({
        ...l,
        tasks: q
          ? l.tasks.filter(
              (t) => t.text.toLowerCase().includes(q) || l.title.toLowerCase().includes(q)
            )
          : l.tasks,
      }))
      .filter((l) => (q ? l.title.toLowerCase().includes(q) || l.tasks.length > 0 : true));

    return [...filtered].sort((a, b) =>
      sortAsc ? a.title.localeCompare(b.title, 'ru') : b.title.localeCompare(a.title, 'ru')
    );
  }, [lists, sortAsc, searchQuery]);

  // Actions
  const handleToggleTask = (listId, taskId) => {
    setLists((prev) =>
      prev.map((l) =>
        l.id === listId
          ? { ...l, tasks: l.tasks.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t)) }
          : l
      )
    );
  };

  const handleDeleteTask = (listId, taskId) => {
    setLists((prev) =>
      prev.map((l) =>
        l.id === listId ? { ...l, tasks: l.tasks.filter((t) => t.id !== taskId) } : l
      )
    );
  };

  const handleDeleteList = (listId) => {
    setLists((prev) => prev.filter((l) => l.id !== listId));
    showToast('Список удалён');
  };

  const handleCreateList = (e) => {
    e.preventDefault();
    if (!newListTitle.trim()) return;
    const id = 'list_' + Date.now();
    const tasks = newListTask.trim()
      ? [{ id: 't_' + Date.now(), text: newListTask.trim(), done: false }]
      : [];
    setLists((prev) => [...prev, { id, title: newListTitle.trim(), tasks }]);
    setTargetListId(id);
    setNewListTitle('');
    setNewListTask('');
    setShowAddList(false);
    showToast('Список создан');
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    if (lists.length === 0) {
      const id = 'list_' + Date.now();
      setLists([
        {
          id,
          title: 'Общие дела',
          tasks: [{ id: 't_' + Date.now(), text: newTaskText.trim(), done: false }],
        },
      ]);
      setTargetListId(id);
    } else {
      const chosenId = lists.some((l) => l.id === targetListId) ? targetListId : lists[0].id;
      setLists((prev) =>
        prev.map((l) =>
          l.id === chosenId
            ? { ...l, tasks: [...l.tasks, { id: 't_' + Date.now(), text: newTaskText.trim(), done: false }] }
            : l
        )
      );
    }
    setNewTaskText('');
    setShowAddTask(false);
    showToast('Задача добавлена');
  };

  const handleEmailLogin = (e) => {
    e.preventDefault();
    const email = loginEmail.trim() || 'dayby_user@example.com';
    setUser({ name: email.split('@')[0], email });
    triggerShimmer('app', 'home');
    showToast('Добро пожаловать!');
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setUser({
      name: regName.trim() || 'Новый пользователь',
      email: regEmail.trim() || 'user@dayby.app',
    });
    triggerShimmer('app', 'home');
    showToast('Аккаунт создан!');
  };

  const handleSocialLogin = (providerKey) => {
    const acc = SOCIAL_ACCOUNTS[providerKey];
    setUser({ name: acc.name, email: acc.email });
    setSocialModal(null);
    triggerShimmer('app', 'home');
    showToast(`Вход через ${acc.label}`);
  };

  // Circle ring math
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (percent / 100) * circumference;

  // Frame styles
  const frameClass =
    device === 'full'
      ? 'w-full h-screen rounded-none border-0 shadow-none'
      : device === 'se'
      ? 'w-[375px] h-[680px] rounded-[42px] border-[12px] border-[#1f1f1f] shadow-2xl'
      : device === '16pro'
      ? 'w-[393px] h-[820px] rounded-[50px] border-[11px] border-[#1f1f1f] shadow-2xl'
      : 'w-[412px] h-[860px] rounded-[54px] border-[11px] border-[#1f1f1f] shadow-2xl';

  const bgGradient = darkMode
    ? 'bg-gradient-to-b from-[#2A2B24] via-[#35372E] to-[#262721] text-[#FBF3EE]'
    : 'bg-gradient-to-b from-[#F1B9B6] via-[#F6D3CD] to-[#FBE7DC] text-[#5D604D]';

  const cardBg = darkMode
    ? 'bg-[#3D3F35] border border-white/10 text-[#FBF3EE]'
    : 'bg-[#FBF3EE] shadow-sm text-[#5D604D]';

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-0 sm:p-4 bg-[#E9DCD3]">
      {/* Панель выбора корпуса iPhone */}
      <div className="hidden sm:flex items-center gap-2 mb-3 bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-full shadow-sm border border-[#5D604D]/10 text-xs font-medium text-[#5D604D]">
        {[
          { id: '16promax', label: '16 Pro Max' },
          { id: '16pro', label: '16 Pro' },
          { id: 'se', label: 'SE' },
          { id: 'full', label: 'Во весь экран' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setDevice(item.id)}
            className={`px-3 py-1 rounded-full ios-spring ${
              device === item.id ? 'bg-[#5D604D] text-[#FBF3EE]' : 'hover:bg-[#5D604D]/10'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Корпус iPhone */}
      <div className={`relative overflow-hidden flex flex-col ios-spring ${frameClass} ${bgGradient}`}>
        {/* Status Bar + Dynamic Island */}
        {device !== 'full' && (
          <div className="shrink-0 px-6 pt-3 pb-1 flex items-center justify-between text-[12px] font-semibold z-20">
            <span>18:03</span>
            {device !== 'se' && (
              <div className="bg-black text-white px-3 py-1 rounded-full flex items-center gap-1.5 text-[10px] shadow">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D67E78]" />
                <span>
                  {screen === 'app' ? `${doneTasks}/${totalTasks} задач` : 'DayBy'}
                </span>
              </div>
            )}
            <div className="flex items-center gap-1.5">
              <Wifi className="w-3.5 h-3.5" />
              <BatteryCharging className="w-4 h-4" />
            </div>
          </div>
        )}

        {/* Toast уведомление */}
        {toast && (
          <div className="absolute top-12 left-1/2 -translate-x-1/2 z-50 bg-[#5D604D] text-[#FBF3EE] text-xs font-medium px-4 py-2 rounded-full shadow-lg flex items-center gap-1.5 whitespace-nowrap">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#F1B9B6]" />
            {toast}
          </div>
        )}

        {/* Основной контент */}
        <div className="flex-1 overflow-y-auto no-scrollbar relative">
          {/* --- LANDING PAGE --- */}
          {screen === 'landing' && (
            <div className="min-h-full flex flex-col">
              <div className="px-5 pt-4 pb-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <LotusLogo className="w-8 h-8" />
                  <span className="font-bold text-lg tracking-tight">DayBy</span>
                </div>
                <button
                  onClick={() => setScreen('login')}
                  className="bg-[#5D604D] text-[#FBF3EE] text-xs font-semibold px-4 py-1.5 rounded-full shadow-sm active:scale-95 ios-spring"
                >
                  Войти
                </button>
              </div>

              <div className="px-6 pt-8 pb-6 relative text-center">
                <div className="flex justify-center mb-3">
                  <LotusLogo className="w-28 h-24 drop-shadow-sm" />
                </div>
                <h1 className="text-4xl font-bold tracking-tight">DayBy</h1>
                <p className="text-sm opacity-80 mt-1">Планировщик дел</p>
                <p className="text-xs opacity-75 mt-4 max-w-[260px] mx-auto leading-relaxed">
                  Организуй задачи, формируй привычки и отслеживай свой прогресс — в удобном и минималистичном формате.
                </p>

                <div className="flex items-center justify-center gap-3 mt-6">
                  <button
                    onClick={() => setScreen('register')}
                    className="bg-[#5D604D] text-[#FBF3EE] text-xs font-semibold px-5 py-2.5 rounded-xl shadow active:scale-95 ios-spring"
                  >
                    Начать сейчас
                  </button>
                  <button
                    onClick={() => setScreen('login')}
                    className="bg-white/60 border border-[#5D604D]/25 text-xs font-semibold px-5 py-2.5 rounded-xl active:scale-95 ios-spring"
                  >
                    Уже есть аккаунт
                  </button>
                </div>
              </div>

              <div className="flex-1 bg-[#FBF3EE] text-[#5D604D] rounded-t-[32px] px-5 pt-7 pb-8 mt-4 shadow-inner">
                <h2 className="text-xl font-bold text-center">Возможности DayBy</h2>
                <p className="text-[11px] opacity-70 text-center mt-1 mb-5">
                  Всё, что нужно для продуктивного дня — в одном месте.
                </p>
                <div className="grid grid-cols-1 gap-3">
                  {[
                    { title: 'Задачи', desc: 'Планируй и группируй задачи по сферам жизни.' },
                    { title: 'Привычки', desc: 'Формируй полезные привычки и сохраняй стабильность.' },
                    { title: 'Прогресс', desc: 'Следи за выполнением дня с помощью кольцевого индикатора.' },
                  ].map((f) => (
                    <div
                      key={f.title}
                      className="bg-[#5D604D] text-[#FBF3EE] rounded-2xl p-4 shadow-sm"
                    >
                      <h3 className="font-bold text-sm">{f.title}</h3>
                      <p className="text-[11px] opacity-85 mt-1">{f.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* --- LOGIN --- */}
          {screen === 'login' && (
            <div className="min-h-full px-6 py-8 flex flex-col justify-center">
              <div className="text-center mb-6">
                <LotusLogo className="w-28 h-24 mx-auto mb-2" />
                <h1 className="text-3xl font-bold">DayBy</h1>
                <p className="text-xs opacity-75">Планировщик дел</p>
              </div>

              <form onSubmit={handleEmailLogin} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold mb-1">Почта</label>
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="dayby_user@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#FBF3EE]/90 border border-[#5D604D]/15 text-sm text-[#5D604D] focus:outline-none focus:ring-2 focus:ring-[#D67E78]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Пароль</label>
                  <div className="relative">
                    <input
                      type={showPass ? 'text' : 'password'}
                      value={loginPass}
                      onChange={(e) => setLoginPass(e.target.value)}
                      placeholder="Введите пароль"
                      className="w-full px-4 py-3 rounded-xl bg-[#FBF3EE]/90 border border-[#5D604D]/15 text-sm text-[#5D604D] focus:outline-none focus:ring-2 focus:ring-[#D67E78]"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5D604D]/60"
                    >
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <button
                    type="button"
                    onClick={() => showToast('Ссылка для сброса отправлена на почту')}
                    className="text-[11px] text-[#D67E78] font-medium"
                  >
                    Забыли пароль?
                  </button>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#5D604D] text-[#FBF3EE] font-semibold text-sm shadow active:scale-[0.98] ios-spring"
                >
                  Войти в аккаунт
                </button>
              </form>

              <div className="flex items-center gap-3 my-5">
                <div className="flex-1 h-px bg-[#D67E78]/40" />
                <span className="text-[11px] text-[#D67E78] font-medium">Способы входа</span>
                <div className="flex-1 h-px bg-[#D67E78]/40" />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => setSocialModal('google')}
                  className="py-2.5 rounded-xl bg-[#FBF3EE] shadow-sm border border-[#5D604D]/10 font-bold text-base text-[#5D604D] active:scale-95 ios-spring"
                >
                  G
                </button>
                <button
                  onClick={() => setSocialModal('x')}
                  className="py-2.5 rounded-xl bg-[#FBF3EE] shadow-sm border border-[#5D604D]/10 font-bold text-base text-[#5D604D] active:scale-95 ios-spring"
                >
                  𝕏
                </button>
                <button
                  onClick={() => setSocialModal('facebook')}
                  className="py-2.5 rounded-xl bg-[#FBF3EE] shadow-sm border border-[#5D604D]/10 font-bold text-base text-[#5D604D] active:scale-95 ios-spring"
                >
                  f
                </button>
              </div>

              <p className="text-center text-xs mt-6 opacity-80">
                Нету аккаунта?{' '}
                <button
                  onClick={() => setScreen('register')}
                  className="font-bold underline"
                >
                  Зарегистрироваться
                </button>
              </p>
            </div>
          )}

          {/* --- REGISTER --- */}
          {screen === 'register' && (
            <div className="min-h-full bg-[#5D604D] text-[#FBF3EE] px-6 py-8 flex flex-col justify-center">
              <div className="text-center mb-6">
                <LotusLogo className="w-16 h-12 mx-auto mb-2" monochrome />
                <h1 className="text-3xl font-bold">DayBy</h1>
                <p className="text-xs opacity-80 mt-1">Давайте создадим вам аккаунт :)</p>
              </div>

              <form onSubmit={handleRegister} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-medium mb-1 opacity-90">Имя</label>
                  <input
                    type="text"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="Ваше имя"
                    className="w-full px-4 py-3 rounded-xl bg-[#727560] border border-white/25 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-[#FBE7DC]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1 opacity-90">Электронная почта</label>
                  <input
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#727560] border border-white/25 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-[#FBE7DC]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1 opacity-90">Пароль</label>
                  <input
                    type="password"
                    value={regPass}
                    onChange={(e) => setRegPass(e.target.value)}
                    placeholder="Минимум 6 символов"
                    className="w-full px-4 py-3 rounded-xl bg-[#727560] border border-white/25 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-[#FBE7DC]"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#FBE7DC] text-[#5D604D] font-bold text-sm shadow mt-2 active:scale-[0.98] ios-spring"
                >
                  Зарегистрироваться
                </button>
              </form>

              <p className="text-center text-xs mt-6 opacity-85">
                Уже есть аккаунт?{' '}
                <button
                  onClick={() => setScreen('login')}
                  className="font-bold underline"
                >
                  Войти
                </button>
              </p>
            </div>
          )}

          {/* --- APP WORKSPACE --- */}
          {screen === 'app' && (
            <div className="px-4 pt-3 pb-24">
              {/* Shimmer Skeleton */}
              {isLoading ? (
                <div className="space-y-4">
                  <div className="h-8 w-36 rounded-xl shimmer" />
                  <div className="h-28 w-full rounded-3xl shimmer" />
                  <div className="grid grid-cols-2 gap-3">
                    <div className="h-10 rounded-xl shimmer" />
                    <div className="h-10 rounded-xl shimmer" />
                  </div>
                  <div className="h-36 rounded-2xl shimmer" />
                  <div className="h-36 rounded-2xl shimmer" />
                </div>
              ) : (
                <>
                  {/* TAB: HOME */}
                  {tab === 'home' && (
                    <div className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h1 className="text-2xl font-bold">Привет!</h1>
                          <p className="text-xs opacity-70">С чего начнём?</p>
                        </div>
                        <button
                          onClick={() => triggerShimmer()}
                          title="Обновить"
                          className="p-2 rounded-full bg-white/50 hover:bg-white/80 ios-spring"
                        >
                          <RefreshCw className="w-4 h-4 text-[#5D604D]" />
                        </button>
                      </div>

                      {/* Кольцевой прогресс */}
                      <div className={`${cardBg} rounded-3xl p-4 flex items-center gap-4`}>
                        <div className="relative w-24 h-24 shrink-0">
                          <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
                            <circle
                              cx="50"
                              cy="50"
                              r={radius}
                              fill="none"
                              stroke={percent === 0 ? '#D67E78' : '#E5D8D0'}
                              strokeWidth="9"
                            />
                            <circle
                              cx="50"
                              cy="50"
                              r={radius}
                              fill="none"
                              stroke="#5D604D"
                              strokeWidth="9"
                              strokeLinecap="round"
                              strokeDasharray={circumference}
                              strokeDashoffset={dashOffset}
                              className="transition-all duration-500"
                            />
                          </svg>
                          <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-xl font-bold leading-none">{percent}%</span>
                            <span className="text-[9px] opacity-70 mt-0.5">Выполнено</span>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs opacity-70">Пятница</p>
                          <p className="text-2xl font-bold leading-tight">18 Дек</p>
                          <p className="text-[11px] opacity-75 mt-1">
                            Выполнено {doneTasks} из {totalTasks} задач
                          </p>
                        </div>
                      </div>

                      {/* Кнопки действий */}
                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          onClick={() => setShowAddList(true)}
                          className="bg-[#5D604D] text-[#FBF3EE] py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 shadow active:scale-95 ios-spring"
                        >
                          <Plus className="w-4 h-4" />
                          Создать список
                        </button>
                        <button
                          onClick={() => setShowAddTask(true)}
                          className={`${cardBg} py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 active:scale-95 ios-spring`}
                        >
                          <ListTodo className="w-4 h-4" />
                          Добавить задачу
                        </button>
                      </div>

                      {/* Заголовок + сортировка */}
                      <div className="flex items-center justify-between pt-1">
                        <h2 className="text-sm font-bold flex items-center gap-1.5">
                          Все списки
                        </h2>
                        <button
                          onClick={() => setSortAsc((v) => !v)}
                          className="text-[11px] font-medium opacity-75 flex items-center gap-1"
                        >
                          Сортировка <ArrowUpDown className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Списки или пустое состояние */}
                      {sortedAndFilteredLists.length === 0 ? (
                        <div className="py-6 text-center">
                          <EmptyBalloonIllustration />
                          <p className="text-sm font-semibold mt-2">У вас пока нет списков.</p>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {sortedAndFilteredLists.map((list) => {
                            const done = list.tasks.filter((t) => t.done).length;
                            return (
                              <div key={list.id} className={`${cardBg} rounded-2xl p-3.5`}>
                                <div className="flex items-center justify-between mb-2.5">
                                  <h3 className="font-bold text-sm">{list.title}</h3>
                                  <div className="flex items-center gap-2">
                                    <span className="text-[11px] opacity-65">
                                      {done} из {list.tasks.length}
                                    </span>
                                    <button
                                      onClick={() => handleDeleteList(list.id)}
                                      className="opacity-40 hover:opacity-100 hover:text-[#D67E78]"
                                      title="Удалить список"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>
                                <div className="space-y-2">
                                  {list.tasks.map((task) => (
                                    <div
                                      key={task.id}
                                      className={`flex items-center justify-between px-3 py-2.5 rounded-xl ios-spring ${
                                        darkMode ? 'bg-white/5' : 'bg-[#EFE6DF]/80'
                                      }`}
                                    >
                                      <span
                                        className={`text-xs font-medium ${
                                          task.done ? 'line-through opacity-55' : ''
                                        }`}
                                      >
                                        {task.text}
                                      </span>
                                      <button
                                        onClick={() => handleToggleTask(list.id, task.id)}
                                        className={`w-5 h-5 rounded-md border flex items-center justify-center ios-spring ${
                                          task.done
                                            ? 'bg-[#5D604D] border-[#5D604D] text-[#FBF3EE]'
                                            : 'border-[#5D604D]/50 bg-transparent'
                                        }`}
                                      >
                                        {task.done && <Check className="w-3.5 h-3.5" />}
                                      </button>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}

                  {/* TAB: LISTS */}
                  {tab === 'lists' && (
                    <div className="space-y-4">
                      <h1 className="text-2xl font-bold">Мои списки</h1>
                      <div className="relative">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 opacity-50" />
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Поиск задач или списков..."
                          className={`w-full pl-9 pr-4 py-2.5 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#D67E78] ${cardBg}`}
                        />
                      </div>

                      {sortedAndFilteredLists.length === 0 ? (
                        <div className="py-10 text-center">
                          <EmptyBalloonIllustration />
                          <p className="text-sm font-semibold mt-2">Ничего не найдено</p>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {sortedAndFilteredLists.map((list) => (
                            <div key={list.id} className={`${cardBg} rounded-2xl p-3.5`}>
                              <div className="flex items-center justify-between mb-2">
                                <h3 className="font-bold text-sm">{list.title}</h3>
                                <span className="text-[11px] opacity-65">{list.tasks.length} шт.</span>
                              </div>
                              <div className="space-y-2">
                                {list.tasks.map((task) => (
                                  <div
                                    key={task.id}
                                    className={`flex items-center justify-between px-3 py-2 rounded-xl ${
                                      darkMode ? 'bg-white/5' : 'bg-[#EFE6DF]/80'
                                    }`}
                                  >
                                    <button
                                      onClick={() => handleToggleTask(list.id, task.id)}
                                      className="flex items-center gap-2 text-left flex-1"
                                    >
                                      <span
                                        className={`w-4 h-4 rounded border flex items-center justify-center ${
                                          task.done
                                            ? 'bg-[#5D604D] border-[#5D604D] text-white'
                                            : 'border-[#5D604D]/50'
                                        }`}
                                      >
                                        {task.done && <Check className="w-3 h-3" />}
                                      </span>
                                      <span className={`text-xs ${task.done ? 'line-through opacity-50' : ''}`}>
                                        {task.text}
                                      </span>
                                    </button>
                                    <button
                                      onClick={() => handleDeleteTask(list.id, task.id)}
                                      className="opacity-40 hover:opacity-100 hover:text-[#D67E78]"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* TAB: PROGRESS */}
                  {tab === 'progress' && (
                    <div className="space-y-4">
                      <h1 className="text-2xl font-bold">Прогресс</h1>

                      <div className={`${cardBg} rounded-3xl p-4`}>
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-xs font-semibold">Активность за неделю</span>
                          <span className="text-[11px] text-[#D67E78] font-semibold">День: {selectedDay}</span>
                        </div>
                        <div className="flex items-end justify-between h-36 px-1 gap-2">
                          {WEEKLY_DATA.map((d) => {
                            const isSelected = selectedDay === d.day;
                            return (
                              <button
                                key={d.day}
                                onClick={() => setSelectedDay(d.day)}
                                className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end"
                              >
                                <div
                                  className={`w-full rounded-t-lg ios-spring ${
                                    isSelected ? 'bg-[#D67E78]' : 'bg-[#5D604D]'
                                  }`}
                                  style={{ height: `${d.value}%` }}
                                />
                                <span className="text-[10px] font-semibold opacity-80">{d.day}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className={`${cardBg} rounded-3xl p-4`}>
                        <div className="flex items-center gap-1.5 mb-3">
                          <Sparkles className="w-4 h-4 text-[#D67E78]" />
                          <h2 className="text-sm font-bold">Привычки</h2>
                        </div>
                        <div className="space-y-2">
                          {habits.map((h) => (
                            <button
                              key={h.id}
                              onClick={() =>
                                setHabits((prev) =>
                                  prev.map((x) =>
                                    x.id === h.id
                                      ? { ...x, done: !x.done, streak: !x.done ? x.streak + 1 : x.streak - 1 }
                                      : x
                                  )
                                )
                              }
                              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl ios-spring ${
                                darkMode ? 'bg-white/5' : 'bg-[#EFE6DF]/80'
                              }`}
                            >
                              <div className="text-left">
                                <p className={`text-xs font-semibold ${h.done ? 'line-through opacity-55' : ''}`}>
                                  {h.title}
                                </p>
                                <p className="text-[10px] opacity-60">Серия: {h.streak} дн.</p>
                              </div>
                              <div
                                className={`w-5 h-5 rounded-md border flex items-center justify-center ${
                                  h.done
                                    ? 'bg-[#5D604D] border-[#5D604D] text-white'
                                    : 'border-[#5D604D]/50'
                                }`}
                              >
                                {h.done && <Check className="w-3.5 h-3.5" />}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB: PROFILE */}
                  {tab === 'profile' && (
                    <div className="space-y-4">
                      <h1 className="text-2xl font-bold">Профиль</h1>

                      <div className={`${cardBg} rounded-3xl p-4 flex items-center gap-3.5`}>
                        <div className="w-14 h-14 rounded-full bg-[#5D604D] text-[#FBF3EE] flex items-center justify-center shrink-0">
                          <User className="w-7 h-7" />
                        </div>
                        <div className="min-w-0">
                          <h2 className="font-bold text-base truncate">{user.name}</h2>
                          <p className="text-xs opacity-65 truncate">{user.email}</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h3 className="text-sm font-bold px-1">Настройки</h3>
                        {[
                          {
                            id: 'notifications',
                            icon: Bell,
                            title: 'Уведомления',
                            sub: notificationsOn ? 'Включены' : 'Выключены',
                            onClick: () => {
                              setNotificationsOn((v) => !v);
                              showToast(!notificationsOn ? 'Уведомления включены' : 'Уведомления выключены');
                            },
                          },
                          {
                            id: 'theme',
                            icon: Palette,
                            title: 'Внешний вид',
                            sub: darkMode ? 'Тёмная тема' : 'Светлая тема',
                            onClick: () => {
                              setDarkMode((v) => !v);
                              showToast(!darkMode ? 'Тёмная тема' : 'Светлая тема');
                            },
                          },
                          {
                            id: 'lang',
                            icon: Globe,
                            title: 'Язык',
                            sub: language,
                            onClick: () => {
                              const next = language === 'Русский' ? 'English' : 'Русский';
                              setLanguage(next);
                              showToast(`Язык: ${next}`);
                            },
                          },
                          {
                            id: 'privacy',
                            icon: Shield,
                            title: 'Конфиденциальность',
                            sub: 'Локальное хранение',
                            onClick: () => setActiveSetting('privacy'),
                          },
                          {
                            id: 'help',
                            icon: HelpCircle,
                            title: 'Помощь',
                            sub: 'FAQ и поддержка',
                            onClick: () => setActiveSetting('help'),
                          },
                        ].map((item) => {
                          const Icon = item.icon;
                          return (
                            <button
                              key={item.id}
                              onClick={item.onClick}
                              className={`w-full ${cardBg} rounded-2xl p-3.5 flex items-center justify-between active:scale-[0.99] ios-spring`}
                            >
                              <div className="flex items-center gap-3 text-left">
                                <Icon className="w-4 h-4 opacity-75" />
                                <div>
                                  <p className="text-xs font-semibold">{item.title}</p>
                                  <p className="text-[10px] opacity-60">{item.sub}</p>
                                </div>
                              </div>
                              <ChevronRight className="w-4 h-4 opacity-40" />
                            </button>
                          );
                        })}
                      </div>

                      <button
                        onClick={() => {
                          setScreen('login');
                          showToast('Вы вышли из аккаунта');
                        }}
                        className="w-full py-3 rounded-2xl border border-[#5D604D] text-xs font-semibold flex items-center justify-center gap-2 hover:bg-[#5D604D]/10 ios-spring"
                      >
                        <LogOut className="w-4 h-4" />
                        Выйти из аккаунта
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>

        {/* Нижняя панель навигации iOS (только внутри приложения) */}
        {screen === 'app' && (
          <div className={`shrink-0 px-3 pt-2 pb-4 border-t ${darkMode ? 'bg-[#2A2B24]/95 border-white/10' : 'bg-[#FBF3EE]/95 border-[#5D604D]/10'} backdrop-blur-md z-20`}>
            <div className="grid grid-cols-4 gap-1">
              {[
                { id: 'home', label: 'Главная', icon: Home },
                { id: 'lists', label: 'Списки', icon: ListTodo },
                { id: 'progress', label: 'Прогресс', icon: BarChart3 },
                { id: 'profile', label: 'Профиль', icon: User },
              ].map((nav) => {
                const Icon = nav.icon;
                const active = tab === nav.id;
                return (
                  <button
                    key={nav.id}
                    onClick={() => setTab(nav.id)}
                    className={`flex flex-col items-center gap-1 py-1.5 rounded-xl ios-spring ${
                      active ? 'bg-[#5D604D] text-[#FBF3EE]' : 'opacity-65'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-[10px] font-semibold">{nav.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Home Indicator */}
        {device !== 'full' && device !== 'se' && (
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-28 h-1 rounded-full bg-black/25 pointer-events-none z-30" />
        )}

        {/* --- МОДАЛКА: СОЗДАТЬ СПИСОК --- */}
        {showAddList && (
          <div className="absolute inset-0 bg-black/40 backdrop-blur-xs z-40 flex items-end">
            <form
              onSubmit={handleCreateList}
              className="w-full bg-[#FBF3EE] text-[#5D604D] rounded-t-[28px] p-5 space-y-3 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-base">Новый список</h3>
                <button type="button" onClick={() => setShowAddList(false)}>
                  <X className="w-5 h-5" />
                </button>
              </div>
              <input
                type="text"
                value={newListTitle}
                onChange={(e) => setNewListTitle(e.target.value)}
                placeholder="Введите тему (например, Здоровье)"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#5D604D]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#D67E78]"
                autoFocus
                required
              />
              <input
                type="text"
                value={newListTask}
                onChange={(e) => setNewListTask(e.target.value)}
                placeholder="Первая задача (необязательно)"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#5D604D]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#D67E78]"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#5D604D] text-[#FBF3EE] text-sm font-semibold"
              >
                Создать
              </button>
            </form>
          </div>
        )}

        {/* --- МОДАЛКА: ДОБАВИТЬ ЗАДАЧУ --- */}
        {showAddTask && (
          <div className="absolute inset-0 bg-black/40 backdrop-blur-xs z-40 flex items-end">
            <form
              onSubmit={handleAddTask}
              className="w-full bg-[#FBF3EE] text-[#5D604D] rounded-t-[28px] p-5 space-y-3 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-base">Добавить задачу</h3>
                <button type="button" onClick={() => setShowAddTask(false)}>
                  <X className="w-5 h-5" />
                </button>
              </div>
              {lists.length > 0 && (
                <select
                  value={targetListId}
                  onChange={(e) => setTargetListId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#5D604D]/15 text-sm"
                >
                  {lists.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.title}
                    </option>
                  ))}
                </select>
              )}
              <input
                type="text"
                value={newTaskText}
                onChange={(e) => setNewTaskText(e.target.value)}
                placeholder="Введите задачу"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#5D604D]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#D67E78]"
                autoFocus
                required
              />
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#5D604D] text-[#FBF3EE] text-sm font-semibold"
              >
                Добавить
              </button>
            </form>
          </div>
        )}

        {/* --- МОДАЛКА: ВХОД ЧЕРЕЗ СОЦСЕТИ --- */}
        {socialModal && (
          <div className="absolute inset-0 bg-black/40 z-40 flex items-end">
            <div className="w-full bg-[#FBF3EE] text-[#5D604D] rounded-t-[28px] p-5 space-y-3 shadow-2xl">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-base">
                  Вход через {SOCIAL_ACCOUNTS[socialModal].label}
                </h3>
                <button onClick={() => setSocialModal(null)}>
                  <X className="w-5 h-5" />
                </button>
              </div>
              <button
                onClick={() => handleSocialLogin(socialModal)}
                className="w-full p-3 rounded-2xl bg-white border border-[#5D604D]/15 flex items-center gap-3 text-left"
              >
                <div className="w-10 h-10 rounded-full bg-[#5D604D] text-[#FBF3EE] flex items-center justify-center font-bold">
                  {SOCIAL_ACCOUNTS[socialModal].name[0]}
                </div>
                <div>
                  <p className="text-sm font-bold">{SOCIAL_ACCOUNTS[socialModal].name}</p>
                  <p className="text-xs opacity-65">{SOCIAL_ACCOUNTS[socialModal].email}</p>
                </div>
              </button>
            </div>
          </div>
        )}

        {/* --- МОДАЛКА: ИНФО В НАСТРОЙКАХ --- */}
        {activeSetting && (
          <div className="absolute inset-0 bg-black/40 z-40 flex items-end">
            <div className="w-full bg-[#FBF3EE] text-[#5D604D] rounded-t-[28px] p-5 space-y-3 shadow-2xl">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-base">
                  {activeSetting === 'privacy' ? 'Конфиденциальность' : 'Помощь'}
                </h3>
                <button onClick={() => setActiveSetting(null)}>
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-xs opacity-80 leading-relaxed">
                {activeSetting === 'privacy'
                  ? 'Все ваши списки и задачи сохраняются локально в браузере (localStorage) и не передаются третьим лицам.'
                  : 'Создавайте списки на вкладке «Главная», отмечайте задачи галочкой, ищите через «Списки» и следите за привычками в разделе «Прогресс».'}
              </p>
              <button
                onClick={() => setActiveSetting(null)}
                className="w-full py-2.5 rounded-xl bg-[#5D604D] text-[#FBF3EE] text-xs font-semibold"
              >
                Понятно
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
