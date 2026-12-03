import React from 'react';
import { useAncoo } from '../context/AncooContext';
import { AppRoute } from '../types';

const TAB_ITEMS: { route: AppRoute; icon: string; zh: string; en: string }[] = [
  { route: 'home', icon: 'cottage', zh: '首页', en: 'Home' },
  { route: 'products', icon: 'category', zh: '产品', en: 'Explore' },
  { route: 'mood', icon: 'spa', zh: '心绪', en: 'Mood' },
  { route: 'story', icon: 'auto_stories', zh: '故事', en: 'Story' },
  { route: 'my', icon: 'person', zh: '空间', en: 'My' },
];

export const BottomNav: React.FC = () => {
  const { route, navigate } = useAncoo();

  return (
    <nav
      aria-label="Mobile Tab Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 pb-safe bg-surface/90 backdrop-blur-xl shadow-[0_-4px_24px_rgba(86,26,5,0.06)]"
    >
      <div className="flex justify-around items-center h-[72px] px-1">
        {TAB_ITEMS.map((item) => {
          const isActive =
            route === item.route || (item.route === 'products' && route === 'origin');
          return (
            <button
              key={item.route}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => navigate(item.route)}
              className={`flex flex-col items-center justify-center min-w-[58px] min-h-[44px] transition-all group cursor-pointer ${
                isActive
                  ? 'text-primary-container font-semibold'
                  : 'text-on-surface-variant hover:text-primary-container'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[23px] mb-0.5 transition-transform group-active:scale-95 ${
                  isActive ? 'material-symbols-filled' : ''
                }`}
              >
                {item.icon}
              </span>
              <span className="text-[10px] tracking-tight text-center leading-none whitespace-nowrap">
                {item.zh} / {item.en}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
