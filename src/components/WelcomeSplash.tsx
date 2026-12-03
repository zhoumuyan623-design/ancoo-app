import React from 'react';
import { useAncoo } from '../context/AncooContext';
import { BRAND_LOGO_URL } from '../data/ancooData';
import { SafeImage } from './SafeImage';

export const WelcomeSplash: React.FC = () => {
  const { lang, setLang, navigate } = useAncoo();

  const content = {
    zh: {
      ritualTag: '可可静候仪式 · 第 01 卷',
      craftOrigin: '纯净原豆 · 情绪治愈工坊',
      sloganLine1: '每一种滋味，',
      sloganLine2: '都是自己。',
      philosophy: '一个让每种情绪都被温柔以待的世界。',
      cta: '进入 ANCOO',
      notes: [
        { icon: 'wb_sunny', title: '日光温润', sub: 'Sunlit Warmth' },
        { icon: 'psychology_alt', title: '心绪感应', sub: 'Mood Resonant' },
        { icon: 'filter_vintage', title: '慢调沉浸', sub: 'Quiet Ritual' },
      ],
      secondaryCue: '浏览可可日记 · Cocoa Journal',
      footer: '72% 单一产区克里奥罗原豆特调',
    },
    en: {
      ritualTag: 'Cacao Ritual No. 01',
      craftOrigin: 'Pure Bean to Soul · Artisanal Studio',
      sloganLine1: 'Every flavor,',
      sloganLine2: 'a part of you.',
      philosophy: 'A world where every emotion is met with a little kindness.',
      cta: 'Enter ANCOO',
      notes: [
        { icon: 'wb_sunny', title: 'Sunlit Warmth', sub: 'Pure Cocoa' },
        { icon: 'psychology_alt', title: 'Mood Notes', sub: 'Soul Pairing' },
        { icon: 'filter_vintage', title: 'Slow Indulgence', sub: 'Mindful Bite' },
      ],
      secondaryCue: 'Read Cocoa Journal & Story',
      footer: 'Crafted with 72% Single Origin Criollo',
    },
  }[lang];

  return (
    <main className="relative min-h-screen w-full bg-surface overflow-hidden flex flex-col justify-between px-5 md:px-8 pt-safe pb-10">
      {/* Ambient Sunlight & Cocoa Elliptical Background Motif */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-secondary-container/40 blur-3xl opacity-70" />
        <div className="absolute top-1/3 -right-20 w-80 h-80 rounded-full bg-primary-fixed/30 blur-2xl opacity-50" />
        <div className="absolute bottom-10 -left-20 w-80 h-80 rounded-full bg-secondary-fixed/25 blur-3xl opacity-60" />

        <svg
          className="absolute inset-0 w-full h-full text-secondary-container/45"
          preserveAspectRatio="none"
          viewBox="0 0 390 844"
          xmlns="http://www.w3.org/2000/svg"
        >
          <ellipse
            cx="195"
            cy="280"
            fill="none"
            opacity="0.65"
            rx="175"
            ry="240"
            stroke="currentColor"
            strokeDasharray="4 6"
            strokeWidth="1"
          />
          <circle
            cx="195"
            cy="280"
            fill="none"
            opacity="0.4"
            r="140"
            stroke="currentColor"
            strokeWidth="0.75"
          />
          <path
            d="M40,560 C110,640 280,630 350,560"
            fill="none"
            opacity="0.5"
            stroke="currentColor"
            strokeWidth="1"
          />
          <ellipse
            cx="320"
            cy="180"
            fill="none"
            opacity="0.12"
            rx="42"
            ry="18"
            stroke="#561a05"
            strokeWidth="0.75"
            transform="rotate(-25 320 180)"
          />
          <circle cx="65" cy="460" fill="#fed6af" opacity="0.7" r="6" />
          <circle cx="330" cy="410" fill="#561a05" opacity="0.18" r="4" />
        </svg>
      </div>

      {/* Top Header with Bilingual Language Toggle */}
      <header className="relative z-10 w-full max-w-5xl mx-auto flex items-center justify-between pt-5 pb-4">
        <div className="flex items-center gap-2 py-1.5 px-3.5 rounded-full bg-surface-container-low shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-primary-container" />
          <span className="text-[10px] font-semibold text-secondary tracking-widest uppercase">
            {content.ritualTag}
          </span>
        </div>

        <div
          aria-label="Language Switcher"
          className="flex items-center bg-surface-container-high/85 backdrop-blur-sm p-1 rounded-full shadow-sm"
          role="group"
        >
          <button
            type="button"
            onClick={() => setLang('zh')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
              lang === 'zh'
                ? 'bg-primary-container text-on-primary shadow-sm'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            中文
          </button>
          <button
            type="button"
            onClick={() => setLang('en')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
              lang === 'en'
                ? 'bg-primary-container text-on-primary shadow-sm'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            EN
          </button>
        </div>
      </header>

      {/* Central Editorial Narrative Space */}
      <div className="relative z-10 flex flex-col items-center text-center my-auto py-6 max-w-xl mx-auto">
        {/* Brand Emblem & Visual Frame */}
        <div className="relative mb-7 flex items-center justify-center">
          <div className="absolute -inset-4 rounded-full bg-surface-container-lowest/80 shadow-md -z-10 scale-95" />
          <div className="absolute -inset-7 rounded-full bg-secondary-container/25 blur-md -z-20" />
          <div className="w-52 h-28 px-4 py-3 flex items-center justify-center rounded-2xl bg-surface-container-lowest/95 shadow-sm">
            <SafeImage
              src={BRAND_LOGO_URL}
              alt="ANCOO Brand Logo"
              fallbackIcon="spa"
              fallbackLabel="ANCOO"
              className="w-full h-full object-contain transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>

        {/* Origin Subtitle */}
        <div className="inline-flex items-center gap-1.5 mb-4 text-secondary">
          <span className="material-symbols-outlined text-base">spa</span>
          <span className="text-[11px] font-semibold tracking-widest uppercase">
            {content.craftOrigin}
          </span>
        </div>

        {/* Large Editorial Slogan */}
        <h1 className="font-headline text-[32px] md:text-[42px] text-primary-container max-w-md mb-4 tracking-tight leading-[1.2] font-normal text-balance">
          {content.sloganLine1}
          <br />
          {content.sloganLine2}
        </h1>

        {/* Brand Philosophy Line */}
        <div className="relative px-4 max-w-sm mb-7">
          <p className="text-[15px] text-on-surface-variant leading-relaxed">
            {content.philosophy}
          </p>
          <svg
            className="w-28 h-2 mx-auto mt-2 text-secondary-container"
            fill="none"
            viewBox="0 0 100 8"
          >
            <path
              d="M2 6C30 1 70 1 98 6"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="1.75"
            />
          </svg>
        </div>

        {/* Tasting Notes Mini Triad */}
        <div className="grid grid-cols-3 gap-3 w-full max-w-sm mb-8">
          {content.notes.map((note) => (
            <button
              key={note.title}
              type="button"
              onClick={() => navigate('mood')}
              className="flex flex-col items-center p-3 rounded-2xl bg-surface-container-low shadow-sm hover:bg-surface-container transition-all active:scale-95 cursor-pointer"
            >
              <span className="material-symbols-outlined text-primary-container text-[22px] mb-1.5">
                {note.icon}
              </span>
              <span className="text-[11px] font-semibold text-secondary whitespace-nowrap">
                {note.title}
              </span>
              <span className="text-[10px] text-on-surface-variant/80 mt-0.5 whitespace-nowrap">
                {note.sub}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Action Deck */}
      <div className="relative z-10 w-full max-w-sm mx-auto flex flex-col items-center gap-3 pb-2">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="w-full h-14 rounded-full bg-primary-container text-on-primary flex items-center justify-center gap-2 shadow-md transition-all duration-200 hover:bg-tertiary-container active:scale-[0.98] group cursor-pointer"
        >
          <span className="text-sm font-semibold tracking-wider">{content.cta}</span>
          <span className="material-symbols-outlined text-xl transition-transform duration-200 group-hover:translate-x-1">
            arrow_forward
          </span>
        </button>

        <button
          type="button"
          onClick={() => navigate('story')}
          className="py-2 px-4 text-secondary hover:text-primary-container transition-colors cursor-pointer"
        >
          <span className="text-xs font-medium tracking-wider flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[15px]">auto_stories</span>
            <span>{content.secondaryCue}</span>
          </span>
        </button>

        <div className="flex items-center gap-2 mt-1 text-on-surface-variant/70 text-xs">
          <span className="w-1 h-1 rounded-full bg-secondary-container" />
          <span>{content.footer}</span>
          <span className="w-1 h-1 rounded-full bg-secondary-container" />
        </div>
      </div>
    </main>
  );
};
