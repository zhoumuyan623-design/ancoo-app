import React from 'react';
import { useAncoo } from '../context/AncooContext';
import { AppRoute } from '../types';

const DESKTOP_NAV_ITEMS: { route: AppRoute; zh: string; en: string }[] = [
  { route: 'home', zh: '首页', en: 'Home' },
  { route: 'products', zh: '风味集', en: 'Explore' },
  { route: 'mood', zh: '心绪空间', en: 'Mood' },
  { route: 'story', zh: '品牌慢语', en: 'Story' },
  { route: 'origin', zh: '溯源工坊', en: 'Craft' },
];

export const Header: React.FC = () => {
  const {
    lang,
    setLang,
    route,
    navigate,
    boxTotalCount,
    setBoxOpen,
    setSearchOpen,
    setNotificationsOpen,
    unreadCount,
  } = useAncoo();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/85 backdrop-blur-xl pt-safe shadow-[0_1px_8px_rgba(86,26,5,0.05)]">
      <div className="max-w-6xl mx-auto h-16 px-5 md:px-8 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => navigate('home')}
          className="font-display text-2xl tracking-wider text-primary font-bold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-container cursor-pointer"
        >
          ANCOO
        </button>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium"
        >
          {DESKTOP_NAV_ITEMS.map((item) => {
            const isActive = route === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => navigate(item.route)}
                className={`whitespace-nowrap shrink-0 py-2 border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'border-primary-container text-primary font-semibold'
                    : 'border-transparent text-on-surface-variant hover:text-primary'
                }`}
              >
                {lang === 'zh' ? item.zh : item.en}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher + Functional Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div
            aria-label="Language Switcher"
            className="flex items-center bg-surface-container-high rounded-full p-0.5"
            role="group"
          >
            <button
              type="button"
              onClick={() => setLang('zh')}
              className={`min-h-[38px] px-3 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap transition-all cursor-pointer ${
                lang === 'zh'
                  ? 'bg-primary-container text-on-primary shadow-[0_2px_8px_rgba(86,26,5,0.12)]'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              中文
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`min-h-[38px] px-3 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap transition-all cursor-pointer ${
                lang === 'en'
                  ? 'bg-primary-container text-on-primary shadow-[0_2px_8px_rgba(86,26,5,0.12)]'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            aria-label={lang === 'zh' ? '搜索风味' : 'Search'}
            onClick={() => setSearchOpen(true)}
            className="w-10 h-10 flex items-center justify-center rounded-full text-on-surface hover:text-primary hover:bg-surface-container-low transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[21px]">search</span>
          </button>

          <button
            type="button"
            aria-label={lang === 'zh' ? '消息通知' : 'Notifications'}
            onClick={() => setNotificationsOpen(true)}
            className="relative w-10 h-10 flex items-center justify-center rounded-full text-on-surface hover:text-primary hover:bg-surface-container-low transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[21px]">notifications</span>
            {unreadCount > 0 && (
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-on-primary-container" />
            )}
          </button>

          <button
            type="button"
            aria-label={lang === 'zh' ? '心绪礼盒' : 'Tasting Box'}
            onClick={() => setBoxOpen(true)}
            className="relative w-10 h-10 flex items-center justify-center rounded-full text-on-surface hover:text-primary hover:bg-surface-container-low transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[21px]">shopping_bag</span>
            {boxTotalCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-primary-container text-on-primary text-[10px] font-semibold tabular-nums flex items-center justify-center">
                {boxTotalCount}
              </span>
            )}
          </button>

          <button
            type="button"
            aria-label={lang === 'zh' ? '个人空间' : 'My Space'}
            onClick={() => navigate('my')}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer ${
              route === 'my'
                ? 'bg-primary-container text-on-primary ring-2 ring-secondary-container'
                : 'bg-primary text-on-primary hover:bg-primary-container'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">person</span>
          </button>
        </div>
      </div>
    </header>
  );
};
