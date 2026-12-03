import React, { useEffect, useRef, useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { useAncoo } from '../context/AncooContext';
import {
  HOME_FEATURED_IMAGE,
  HOME_HERO_IMAGE,
  MOOD_PROFILES,
  PRODUCTS,
} from '../data/ancooData';
import { MoodKey } from '../types';

const MOOD_ORDER: MoodKey[] = ['tired', 'anxious', 'happy', 'calm'];

export const HomePage: React.FC = () => {
  const {
    lang,
    t,
    navigate,
    activeMood,
    setActiveMood,
    isFavorite,
    toggleFavorite,
    addToBox,
    openProductDetail,
    soundPlaying,
    toggleSound,
    incrementMindfulPauses,
    showToast,
  } = useAncoo();

  const featuredProduct = PRODUCTS.find((p) => p.id === 'no-03') || PRODUCTS[0];
  const favorited = isFavorite(featuredProduct.id);
  const currentMoodProfile = MOOD_PROFILES[activeMood];

  // 60s Cocoa Meditation timer
  const [meditating, setMeditating] = useState(false);
  const [medSeconds, setMedSeconds] = useState(60);
  const medIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (medIntervalRef.current) window.clearInterval(medIntervalRef.current);
    };
  }, []);

  const handleToggleMeditation = () => {
    if (meditating) {
      if (medIntervalRef.current) window.clearInterval(medIntervalRef.current);
      setMeditating(false);
      setMedSeconds(60);
      return;
    }

    setMeditating(true);
    setMedSeconds(60);
    medIntervalRef.current = window.setInterval(() => {
      setMedSeconds((prev) => {
        if (prev <= 1) {
          if (medIntervalRef.current) window.clearInterval(medIntervalRef.current);
          setMeditating(false);
          incrementMindfulPauses();
          showToast({
            zh: '60秒融心冥想完成，已记录至个人空间',
            en: '60s Cocoa Meditation complete — logged to My Space',
          });
          return 60;
        }
        return prev - 1;
      });
    }, 1000);
  };

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-8 pb-10">
      {/* Top Greeting & Editorial Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch pt-4 mb-8">
        {/* Greeting Column */}
        <section className="lg:col-span-5 flex flex-col justify-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container/50 text-on-secondary-container w-fit mb-3 shadow-sm">
            <span className="material-symbols-outlined material-symbols-filled text-[15px]">
              wb_twilight
            </span>
            <span className="text-[10px] font-semibold tracking-wider uppercase">
              {lang === 'zh' ? '早安 · 晨光时刻' : 'Good Morning · Dawn Ritual'}
            </span>
          </div>

          <h1 className="font-headline text-[30px] lg:text-[36px] text-primary tracking-tight font-medium leading-[1.2] text-balance">
            {lang === 'zh' ? '今天，感觉怎么样？' : 'How are you feeling today?'}
          </h1>

          <p className="text-sm lg:text-[15px] text-on-surface-variant mt-2 leading-relaxed max-w-md">
            {lang === 'zh'
              ? '深呼吸一下，你值得拥有片刻停留。'
              : 'Take a breath. You deserve a little pause.'}
          </p>

          {/* Desktop subtle quick links */}
          <div className="hidden lg:flex items-center gap-3 mt-6">
            <button
              type="button"
              onClick={() => navigate('mood')}
              className="px-5 py-2.5 rounded-full bg-primary-container text-on-primary text-xs font-semibold tracking-wide hover:bg-primary transition-colors cursor-pointer"
            >
              {lang === 'zh' ? '进入心绪空间' : 'Open Mood Sanctuary'}
            </button>
            <button
              type="button"
              onClick={() => navigate('origin')}
              className="px-4 py-2.5 rounded-full bg-surface-container-high text-primary text-xs font-medium hover:bg-secondary-container transition-colors cursor-pointer"
            >
              {lang === 'zh' ? '探索可可产地' : 'Explore Origins'}
            </button>
          </div>
        </section>

        {/* Editorial Hero Banner */}
        <section className="lg:col-span-7 relative rounded-3xl overflow-hidden bg-primary-container text-on-primary shadow-[0_16px_36px_rgba(86,26,5,0.14)]">
          <div className="relative h-72 lg:h-full lg:min-h-[300px] w-full flex flex-col justify-between p-6 overflow-hidden">
            <SafeImage
              src={HOME_HERO_IMAGE}
              alt="Artisanal single origin dark chocolate blocks on linen"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-transparent to-transparent pointer-events-none" />

            {/* Top Origin Tag & Ambient Sound */}
            <div className="relative z-10 flex items-center justify-between gap-2">
              <span className="px-3.5 py-1.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-primary text-xs font-medium tracking-wider shadow-sm flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-surface-tint" />
                72% Single Origin Criollo
              </span>

              <button
                type="button"
                aria-label={lang === 'zh' ? '可可环境音开关' : 'Ambient cocoa sound'}
                onClick={toggleSound}
                className="w-10 h-10 rounded-full bg-surface-container-lowest/85 backdrop-blur-md text-primary flex items-center justify-center transition-transform active:scale-90 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">
                  {soundPlaying ? 'volume_up' : 'volume_off'}
                </span>
              </button>
            </div>

            {/* Bottom Content & CTA */}
            <div className="relative z-10 flex flex-col gap-3">
              <div>
                <span className="text-secondary-fixed text-[10px] font-semibold tracking-widest uppercase block mb-1">
                  {lang === 'zh' ? '庄园慢焙系列 · 秘鲁白可可' : 'Single Estate · Piura Blanco'}
                </span>
                <h2 className="font-headline text-2xl text-surface-bright tracking-tight font-medium">
                  {lang === 'zh'
                    ? '微光、焦糖与深木气息'
                    : 'Amber warmth, cedar & quiet stillness'}
                </h2>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => navigate('mood')}
                  className="w-full sm:w-auto sm:min-w-[220px] py-3 px-6 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-semibold flex items-center justify-center gap-2 shadow-md active:scale-[0.98] hover:bg-secondary-container transition-all cursor-pointer"
                >
                  <span>{lang === 'zh' ? '寻找属于你的时刻' : 'Find Your Moment'}</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Main 2-Column Content Split on Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Daily Mood Check-in + Cocoa Journal + 60s Meditation */}
        <div className="lg:col-span-6 flex flex-col gap-8">
          {/* Daily Mood Check-in Section */}
          <section>
            <div className="flex items-baseline justify-between mb-3.5">
              <div>
                <h3 className="font-headline text-xl text-primary tracking-tight font-medium">
                  {lang === 'zh' ? '今天的小小片刻' : 'Your Little Moment'}
                </h3>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  {lang === 'zh'
                    ? '挑选此刻心境，定制专属风味调香'
                    : 'Select your mood to align your cocoa pairing'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('mood')}
                className="text-[10px] font-semibold text-on-surface-variant/80 hover:text-primary uppercase tracking-widest cursor-pointer"
              >
                {lang === 'zh' ? '轻点切换' : 'Tap to feel'}
              </button>
            </div>

            {/* 2x2 Mood Cards Grid */}
            <div className="grid grid-cols-2 gap-3">
              {MOOD_ORDER.map((moodKey) => {
                const profile = MOOD_PROFILES[moodKey];
                const isSelected = activeMood === moodKey;
                return (
                  <button
                    key={moodKey}
                    type="button"
                    onClick={() => setActiveMood(moodKey)}
                    className={`text-left p-4 rounded-2xl transition-all duration-200 relative flex flex-col justify-between h-36 active:scale-[0.98] cursor-pointer ${
                      isSelected
                        ? 'bg-secondary-container/45 shadow-[0_6px_20px_rgba(86,26,5,0.08)]'
                        : 'bg-surface-container-lowest shadow-[0_4px_16px_rgba(86,26,5,0.04)] hover:bg-surface-container-low'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center ${
                          isSelected
                            ? 'bg-secondary-fixed text-primary'
                            : 'bg-surface-container-high text-primary-container'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[19px]">
                          {profile.icon}
                        </span>
                      </span>
                      <span
                        className={`w-5 h-5 rounded-full bg-primary-container text-on-primary flex items-center justify-center transition-opacity ${
                          isSelected ? 'opacity-100' : 'opacity-0'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[14px]">check</span>
                      </span>
                    </div>

                    <div>
                      <span className="font-headline text-lg text-primary font-medium block">
                        {t(profile.label)}
                      </span>
                      <span className="text-xs text-on-surface-variant block mt-0.5 line-clamp-1">
                        {t(profile.subLabel)}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Dynamic Emotional Whisper Note */}
            <div className="mt-3.5 p-3.5 rounded-2xl bg-surface-container-low flex items-center justify-between gap-3 transition-all duration-300">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-on-primary-container flex-shrink-0" />
                <p className="text-xs text-on-surface-variant leading-snug">
                  {t(currentMoodProfile.homeWhisper)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('mood')}
                className="shrink-0 text-[11px] font-semibold text-primary-container hover:underline whitespace-nowrap cursor-pointer"
              >
                {lang === 'zh' ? '去配对 →' : 'Pair →'}
              </button>
            </div>
          </section>

          {/* Interactive Sensory Ritual Bar: 60s Cocoa Meditation */}
          <section className="rounded-2xl bg-surface-container-lowest p-4 flex items-center justify-between gap-3 shadow-[0_4px_16px_rgba(86,26,5,0.04)]">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]">timer</span>
              </div>
              <div>
                <h5 className="text-sm font-medium text-primary">
                  {lang === 'zh' ? '60秒融心冥想' : '60s Cocoa Meditation'}
                </h5>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  {meditating
                    ? lang === 'zh'
                      ? `慢呼吸 · 剩余 ${medSeconds} 秒`
                      : `Breathe slowly · ${medSeconds}s remaining`
                    : lang === 'zh'
                      ? '让黑巧在舌尖自然温润化开'
                      : 'Let it melt slowly upon your tongue'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleToggleMeditation}
              className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-semibold tabular-nums transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                meditating
                  ? 'bg-primary-container text-on-primary'
                  : 'bg-surface-container-high text-primary hover:bg-secondary-container'
              }`}
            >
              {meditating
                ? `${medSeconds}s · ${lang === 'zh' ? '停止' : 'Stop'}`
                : lang === 'zh'
                  ? '开启片刻'
                  : 'Begin'}
            </button>
          </section>

          {/* Brand Story / Cocoa Journal Section */}
          <section>
            <div className="rounded-3xl bg-gradient-to-br from-surface-container-high via-surface-container to-surface-container-low p-6 flex flex-col gap-4 shadow-sm relative overflow-hidden">
              <svg
                className="absolute -right-12 -bottom-12 w-48 h-48 text-secondary-container/40 pointer-events-none"
                fill="currentColor"
                viewBox="0 0 200 200"
              >
                <circle cx="100" cy="100" r="90" />
              </svg>
              <div className="flex items-center gap-2 relative z-10">
                <span className="material-symbols-outlined text-primary text-[20px]">
                  auto_stories
                </span>
                <span className="text-[10px] text-primary tracking-widest uppercase font-semibold">
                  {lang === 'zh' ? '品牌慢语 · 卷首录' : 'Cocoa Journal · Volume 04'}
                </span>
              </div>
              <blockquote className="font-headline text-xl text-primary leading-snug font-normal relative z-10">
                {lang === 'zh'
                  ? '“巧克力不只是味觉体验，更是重新感受自己的片刻。”'
                  : '“Chocolate is more than a taste. It is a moment to reconnect with yourself.”'}
              </blockquote>
              <p className="text-xs text-on-surface-variant leading-relaxed relative z-10">
                {lang === 'zh'
                  ? '从亚马逊河流域的高荫树林，到手心融化的一抹浓郁。每一片ANCOO黑巧，都保留着未经修饰的大地本味与慢工烘焙的温存。'
                  : 'From high-canopy shade trees in the Amazon basin to the warmth melting in your hand. Every bar preserves unfiltered earth and slow-roasted presence.'}
              </p>
              <button
                type="button"
                onClick={() => navigate('story')}
                className="relative z-10 w-fit inline-flex items-center gap-1.5 text-primary-container text-xs font-semibold pt-1 group cursor-pointer"
              >
                <span>{lang === 'zh' ? '阅读完整的可可日记' : 'Read Full Cocoa Journal'}</span>
                <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1">
                  arrow_right_alt
                </span>
              </button>
            </div>
          </section>
        </div>

        {/* Right Column: Today's Little Comfort Featured Product Card */}
        <section className="lg:col-span-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-on-primary-container text-[10px] font-semibold uppercase tracking-widest block">
                {lang === 'zh' ? '每日风味选集' : 'Daily Flavor Curation'}
              </span>
              <h3 className="font-headline text-xl text-primary tracking-tight font-medium">
                {lang === 'zh' ? '今日治愈推荐' : "Today's Little Comfort"}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => navigate('products')}
              className="text-xs font-medium text-primary-container flex items-center gap-0.5 hover:underline cursor-pointer"
            >
              <span>{lang === 'zh' ? '浏览全部' : 'View All'}</span>
              <span className="material-symbols-outlined text-[16px]">chevron_right</span>
            </button>
          </div>

          <div className="rounded-3xl bg-surface-container-lowest p-4 sm:p-5 shadow-[0_8px_28px_rgba(86,26,5,0.06)] flex flex-col gap-4">
            <div
              onClick={() => openProductDetail(featuredProduct)}
              className="relative w-full h-60 sm:h-64 rounded-2xl overflow-hidden bg-surface-container cursor-pointer group"
            >
              <SafeImage
                src={HOME_FEATURED_IMAGE}
                alt={t(featuredProduct.name)}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <button
                type="button"
                aria-label={lang === 'zh' ? '收藏风味' : 'Favorite product'}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(featuredProduct.id);
                }}
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-surface-container-lowest/90 backdrop-blur-md flex items-center justify-center text-primary shadow-sm active:scale-90 transition-transform cursor-pointer"
              >
                <span
                  className={`material-symbols-outlined text-[20px] ${
                    favorited ? 'material-symbols-filled text-error' : ''
                  }`}
                >
                  {favorited ? 'favorite' : 'favorite_border'}
                </span>
              </button>

              <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-primary-container/85 backdrop-blur-md text-on-primary text-[11px] font-medium flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[14px]">eco</span>
                <span>Ecuador Hacienda 75%</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-3">
                <h4 className="font-headline text-xl text-primary font-medium">
                  {lang === 'zh' ? 'NO. 03 烟熏海盐黑巧' : 'NO. 03 Smoked Sea Salt 75%'}
                </h4>
                <span className="font-headline text-xl text-primary font-semibold tabular-nums whitespace-nowrap">
                  ¥{featuredProduct.price}{' '}
                  <span className="text-xs text-on-surface-variant font-normal">/ 80g</span>
                </span>
              </div>

              <p className="text-xs text-on-primary-container">
                {lang === 'zh'
                  ? '适合微雨午后与自我对话的静谧时刻'
                  : 'Crafted for quiet rain reflections and slow conversation'}
              </p>

              {/* Sensory Flavor Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {[
                  { zh: '焦糖回甘', en: 'Caramel Notes' },
                  { zh: '雪松木香', en: 'Cedarwood' },
                  { zh: '盐之花浅咸', en: 'Fleur de Sel' },
                ].map((tag) => (
                  <span
                    key={tag.en}
                    className="px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant text-[11px] font-medium"
                  >
                    {t(tag)}
                  </span>
                ))}
              </div>

              {/* Sensory Progress Meter */}
              <div className="mt-2 bg-surface-container-low rounded-xl p-3.5 flex flex-col gap-2">
                <div className="flex justify-between items-center text-on-surface-variant text-[11px] font-medium">
                  <span>
                    {lang === 'zh' ? '风味饱满度 · Sensory Depth' : 'Sensory Depth'}
                  </span>
                  <span className="text-primary font-semibold tabular-nums">8.5 / 10</span>
                </div>
                <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
                  <div className="bg-primary-container h-full rounded-full w-[85%]" />
                </div>
              </div>

              {/* Action Row */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => addToBox(featuredProduct.id, 1)}
                  className="flex-1 py-3 px-4 rounded-full bg-primary-container text-on-primary text-xs font-semibold flex items-center justify-center gap-2 active:scale-[0.98] hover:bg-primary transition-all shadow-md cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">shopping_bag</span>
                  <span>
                    {lang === 'zh' ? '品味此款 · 加入心绪盒' : 'Taste This · Add to Box'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => openProductDetail(featuredProduct)}
                  className="py-3 px-4 rounded-full bg-surface-container-high text-primary text-xs font-medium hover:bg-secondary-container transition-colors cursor-pointer whitespace-nowrap"
                >
                  {lang === 'zh' ? '详情' : 'Details'}
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Footer Reflection */}
      <footer className="text-center pt-10 pb-4 flex flex-col items-center gap-2">
        <div className="w-8 h-0.5 bg-surface-container-highest rounded-full mb-2" />
        <p className="text-xs text-on-surface-variant/80 tracking-widest uppercase">
          {lang === 'zh'
            ? 'ANCOO · 纯粹可可与温柔心境的日常相遇'
            : 'ANCOO · Where pure cacao meets gentle mindful stillness'}
        </p>
        <span className="text-xs text-outline-variant">
          Artisanal Craft &amp; Mindful Confectionery
        </span>
      </footer>
    </div>
  );
};
