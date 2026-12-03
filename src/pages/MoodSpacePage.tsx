import React, { useEffect, useRef, useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { useAncoo } from '../context/AncooContext';
import {
  JOURNAL_FEELING_TAGS,
  MOOD_PROFILES,
  PRODUCTS,
} from '../data/ancooData';
import { MoodKey } from '../types';

const MOOD_LIST: { key: MoodKey; icon: string; iconBg: string; iconColor: string }[] = [
  { key: 'tired', icon: 'dark_mode', iconBg: 'bg-secondary-fixed-dim/35', iconColor: 'text-primary-container' },
  { key: 'anxious', icon: 'air', iconBg: 'bg-surface-container-highest', iconColor: 'text-on-surface-variant' },
  { key: 'happy', icon: 'wb_sunny', iconBg: 'bg-secondary-container/60', iconColor: 'text-secondary' },
  { key: 'calm', icon: 'spa', iconBg: 'bg-surface-container', iconColor: 'text-secondary' },
];

export const MoodSpacePage: React.FC = () => {
  const {
    lang,
    t,
    activeMood,
    setActiveMood,
    isFavorite,
    toggleFavorite,
    openProductDetail,
    addToBox,
    addJournalEntry,
    incrementMindfulPauses,
    navigate,
  } = useAncoo();

  const moodProfile = MOOD_PROFILES[activeMood];
  const recommendedProduct =
    PRODUCTS.find((p) => p.id === moodProfile.recommendedProductId) || PRODUCTS[0];
  const isBookmarked = isFavorite(recommendedProduct.id);

  // 10-second Circular Breathing Ritual state
  const [remainingSeconds, setRemainingSeconds] = useState(10);
  const [isBreathingRunning, setIsBreathingRunning] = useState(false);
  const [breathingCompleted, setBreathingCompleted] = useState(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, []);

  const startBreathing = () => {
    if (isBreathingRunning) return;
    if (remainingSeconds <= 0) {
      setRemainingSeconds(10);
    }
    setBreathingCompleted(false);
    setIsBreathingRunning(true);

    intervalRef.current = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          if (intervalRef.current) window.clearInterval(intervalRef.current);
          setIsBreathingRunning(false);
          setBreathingCompleted(true);
          incrementMindfulPauses();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const pauseBreathing = () => {
    if (!isBreathingRunning) return;
    if (intervalRef.current) window.clearInterval(intervalRef.current);
    setIsBreathingRunning(false);
  };

  const resetBreathing = () => {
    if (intervalRef.current) window.clearInterval(intervalRef.current);
    setIsBreathingRunning(false);
    setBreathingCompleted(false);
    setRemainingSeconds(10);
  };

  // Breathing phase calculation
  let phaseLabel = lang === 'zh' ? '吸气 · Inhale' : 'Inhale';
  let phaseSub = lang === 'zh' ? '感知香气 · Fill Lungs' : 'Fill Lungs Gently';
  let outerRadius = 82;
  let outerOpacity = 0.25;

  if (breathingCompleted || remainingSeconds === 0) {
    phaseLabel = lang === 'zh' ? '完成 · Complete' : 'Complete';
    phaseSub = lang === 'zh' ? '身心已安宁 · At Peace' : 'Body & Mind at Peace';
    outerRadius = 86;
    outerOpacity = 0.35;
  } else if (isBreathingRunning) {
    if (remainingSeconds >= 7) {
      phaseLabel = lang === 'zh' ? '吸气 · Inhale' : 'Inhale';
      phaseSub = lang === 'zh' ? '感知香气 · 4 Seconds' : 'Breathe In · 4s';
      outerRadius = 95;
      outerOpacity = 0.42;
    } else if (remainingSeconds >= 5) {
      phaseLabel = lang === 'zh' ? '屏息 · Hold' : 'Hold';
      phaseSub = lang === 'zh' ? '在此刻驻足 · Stillness' : 'Soft Stillness · 2s';
      outerRadius = 95;
      outerOpacity = 0.36;
    } else {
      phaseLabel = lang === 'zh' ? '呼气 · Exhale' : 'Exhale';
      phaseSub = lang === 'zh' ? '释放负担 · Release' : 'Let Go · 4s';
      outerRadius = 70;
      outerOpacity = 0.16;
    }
  } else {
    phaseSub = '4 Seconds · Ready';
  }

  // Step 05 Aftertaste Journal state
  const [selectedFeelingId, setSelectedFeelingId] = useState(JOURNAL_FEELING_TAGS[0].id);
  const [journalText, setJournalText] = useState('');

  const handleSaveJournal = (isPrivateOnly: boolean) => {
    const trimmed = journalText.trim();
    const feelingObj =
      JOURNAL_FEELING_TAGS.find((f) => f.id === selectedFeelingId) || JOURNAL_FEELING_TAGS[0];
    const fallbackQuote =
      lang === 'zh'
        ? '「允许自己慢下来，在可可的微温里好好喘一口气。」'
        : '"Allowing myself to pause and breathe inside a quiet melt of cocoa."';
    const formattedQuote = trimmed
      ? trimmed.startsWith('「') || trimmed.startsWith('"')
        ? trimmed
        : `「${trimmed}」`
      : fallbackQuote;

    addJournalEntry({
      timeLabel: {
        zh: '刚刚 · 心绪空间记录',
        en: 'Just now · Mood Sanctuary',
      },
      feelingTag: feelingObj.label,
      feelingIcon: feelingObj.icon,
      quote: formattedQuote,
      pairedProduct: recommendedProduct.name,
      pairedProductImage: recommendedProduct.image,
      isPrivateOnly,
    });
    setJournalText('');
  };

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-8 pb-10">
      {/* Editorial Sanctuary Header */}
      <section className="pt-4 pb-6 flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center px-3 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-semibold tracking-wider uppercase">
            MOOD SANCTUARY · 心绪空间 · ISSUE NO. 05
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-primary-container/40" />
        </div>
        <div className="mt-1">
          <h1 className="font-headline text-[30px] lg:text-[36px] text-primary tracking-tight font-light leading-tight">
            {lang === 'zh' ? '此刻，你的心情是什么？' : 'How are you feeling right now?'}
          </h1>
          <p className="text-sm text-on-surface-variant font-medium mt-1">
            {lang === 'zh'
              ? 'How are you feeling right now?'
              : 'Welcome every emotion with gentle curiosity.'}
          </p>
        </div>
        <p className="text-sm text-on-surface-variant mt-1 leading-relaxed max-w-xl">
          {lang === 'zh'
            ? '接纳当下的每一次涌动。挑一种属于此刻的心境，让可可成为你温柔的锚点。'
            : 'Honor each feeling as it arrives. Choose your current mood and let pure cacao be your gentle anchor.'}
        </p>
      </section>

      {/* Main Responsive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Step 01 Selector + Step 02 Reflection + Step 03 Recommendation */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          {/* Step 1: Interactive Mood Selection Grid */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-on-surface-variant tracking-wider uppercase">
                {lang === 'zh'
                  ? '01 / 选择心绪状态 · Choose State'
                  : '01 / Choose Emotional State'}
              </span>
              <span className="text-[11px] text-secondary font-medium">4 Core States</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {MOOD_LIST.map((item) => {
                const profile = MOOD_PROFILES[item.key];
                const isSelected = activeMood === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setActiveMood(item.key)}
                    className={`group text-left p-4 rounded-xl relative overflow-hidden transition-all duration-200 active:scale-[0.98] cursor-pointer ${
                      isSelected
                        ? 'bg-surface-container-lowest shadow-[0_6px_22px_rgba(86,26,5,0.09)] ring-1 ring-primary-container/15'
                        : 'bg-surface-container-low shadow-[0_2px_12px_rgba(86,26,5,0.03)] hover:bg-surface-container-lowest/80'
                    }`}
                  >
                    <div className="absolute top-3 right-3">
                      {isSelected && (
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-primary-container text-on-primary">
                          <span className="material-symbols-outlined text-[14px]">check</span>
                        </span>
                      )}
                    </div>

                    <div
                      className={`w-10 h-10 rounded-full ${item.iconBg} flex items-center justify-center ${item.iconColor} mb-2.5 group-hover:scale-105 transition-transform`}
                    >
                      <span className="material-symbols-outlined text-[22px]">{item.icon}</span>
                    </div>

                    <div className="font-headline text-lg text-primary font-medium">
                      {profile.label.zh}
                    </div>
                    <div className="text-xs text-on-surface-variant">{profile.label.en}</div>
                    <p className="text-[11px] text-secondary mt-1 line-clamp-1">
                      {t(profile.subLabel)}
                    </p>

                    {isSelected && (
                      <div className="mt-2 inline-block px-2 py-0.5 rounded-full bg-primary-container/10 text-primary-container text-[10px] font-semibold">
                        {lang === 'zh' ? '当前选中 / Selected' : 'Selected'}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Step 2: Dynamic Personalized Supportive Reflection */}
          <section>
            <div className="relative bg-surface-container-low rounded-2xl p-6 shadow-[0_4px_24px_rgba(86,26,5,0.04)] overflow-hidden">
              <div className="absolute -right-8 -bottom-8 w-36 h-36 rounded-full bg-secondary-fixed-dim/25 pointer-events-none" />
              <div className="flex items-start gap-3 relative z-10">
                <span className="material-symbols-outlined text-primary-container text-[36px] select-none leading-none opacity-80">
                  format_quote
                </span>
                <div className="flex flex-col gap-1.5">
                  <h2 className="font-headline text-xl text-primary font-medium leading-snug">
                    {lang === 'zh'
                      ? moodProfile.reflectionTitleCn
                      : moodProfile.reflectionTitleEn}
                  </h2>
                  <p className="text-xs text-on-surface-variant italic">
                    “{lang === 'zh' ? moodProfile.reflectionTitleEn : moodProfile.reflectionTitleCn}”
                  </p>
                  <div className="w-12 h-0.5 bg-secondary-container my-1.5" />
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {t(moodProfile.reflectionBody)}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Step 3: Concept Cocoa Recommendation */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-primary-container" />
                <span className="text-xs text-primary-container tracking-wider uppercase font-semibold">
                  {lang === 'zh' ? 'MOOD PAIRING · 心绪专属配方' : 'MOOD PAIRING · CURATED BAR'}
                </span>
              </div>
              <span className="text-[11px] text-on-surface-variant">Recommended</span>
            </div>

            <div className="bg-surface-container-lowest rounded-2xl p-4 sm:p-5 shadow-[0_8px_30px_rgba(86,26,5,0.06)] flex flex-col gap-4">
              <div
                onClick={() => openProductDetail(recommendedProduct)}
                className="relative w-full h-56 rounded-xl overflow-hidden bg-surface-container cursor-pointer group"
              >
                <SafeImage
                  src={moodProfile.image}
                  alt={t(moodProfile.cocoaTitle)}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-md shadow-sm">
                  <span className="text-[10px] text-primary-container font-semibold tracking-wide">
                    {moodProfile.originTag}
                  </span>
                </div>
                <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-primary-container text-on-primary">
                  <span className="text-[10px] tracking-widest uppercase font-semibold">
                    {moodProfile.batchTag}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-headline text-xl text-primary font-medium">
                    {t(moodProfile.cocoaTitle)}
                  </h3>
                  <span className="font-headline text-xl text-primary font-medium tabular-nums whitespace-nowrap">
                    ¥ {recommendedProduct.price}
                  </span>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {t(moodProfile.cocoaDesc)}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1.5">
                  {moodProfile.cocoaTags.map((tag, idx) => {
                    const icons = ['tune', 'grain', 'nest_eco_leaf'];
                    return (
                      <span
                        key={tag.en}
                        className="px-2.5 py-1 rounded-full bg-surface-container text-primary text-[11px] font-medium flex items-center gap-1"
                      >
                        <span className="material-symbols-outlined text-[14px]">
                          {icons[idx % icons.length]}
                        </span>
                        {t(tag)}
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => addToBox(recommendedProduct.id, 1)}
                  className="flex-1 h-12 rounded-full bg-primary-container text-on-primary text-xs font-semibold flex items-center justify-center gap-1.5 shadow-[0_4px_16px_rgba(86,26,5,0.18)] hover:bg-primary active:scale-[0.98] transition-all cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">shopping_bag</span>
                  <span>
                    {lang === 'zh'
                      ? '探索此款巧克力 / Add to Box'
                      : 'Add Pairing to Tasting Box'}
                  </span>
                </button>
                <button
                  type="button"
                  aria-label={lang === 'zh' ? '加入心绪收藏' : 'Bookmark'}
                  onClick={() => toggleFavorite(recommendedProduct.id)}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors active:scale-95 cursor-pointer ${
                    isBookmarked
                      ? 'bg-primary-container text-on-primary'
                      : 'bg-surface-container-high text-primary hover:bg-secondary-container'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-[20px] ${
                      isBookmarked ? 'material-symbols-filled' : ''
                    }`}
                  >
                    {isBookmarked ? 'bookmark' : 'bookmark_border'}
                  </span>
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Step 04 Breathing Ritual + Step 05 Aftertaste Journal */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          {/* Step 4: 10-Second Circular Breathing Ritual */}
          <section className="bg-surface-container-low rounded-3xl p-6 flex flex-col items-center text-center shadow-[0_8px_32px_rgba(86,26,5,0.04)] relative overflow-hidden">
            <div className="w-full flex items-center justify-between mb-4">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[18px] text-primary-container">
                  self_improvement
                </span>
                <span className="text-[10px] text-primary-container font-semibold tracking-wider uppercase">
                  {lang === 'zh' ? 'MINDFUL RITUAL · 呼吸凝视' : 'MINDFUL RITUAL · BREATHE'}
                </span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-surface-container-highest text-on-surface-variant text-[10px] font-semibold">
                10 SECONDS
              </span>
            </div>

            <h2 className="font-headline text-2xl text-primary font-light">
              {lang === 'zh' ? '给自己一点暂停时间。' : 'Take a Little Pause.'}
            </h2>
            <p className="text-xs text-on-surface-variant italic mt-0.5">
              {lang === 'zh' ? 'Take a Little Pause.' : 'Slow your breath, soften your shoulders.'}
            </p>
            <p className="text-xs text-on-surface-variant max-w-xs mt-2 leading-relaxed">
              {lang === 'zh'
                ? '跟随圆环舒缓收放，进行 10 秒深呼吸。吸气感知香气，呼气释放负担。'
                : 'Follow the concentric circle for 10 seconds. Inhale warmth, exhale tension.'}
            </p>

            {/* Concentric Breathing Visual Circle */}
            <div className="relative w-56 h-56 my-5 flex items-center justify-center">
              <svg
                className="absolute inset-0 w-full h-full"
                fill="none"
                viewBox="0 0 220 220"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  className="text-secondary-container"
                  cx="110"
                  cy="110"
                  opacity="0.6"
                  r="98"
                  stroke="currentColor"
                  strokeDasharray="3 4"
                  strokeWidth="1.5"
                />
                <circle
                  className="text-secondary-fixed-dim transition-all duration-1000 ease-in-out"
                  cx="110"
                  cy="110"
                  fill="currentColor"
                  style={{ opacity: outerOpacity }}
                  r={outerRadius}
                />
                <circle
                  className="text-surface-container-lowest stroke-primary-container/20"
                  cx="110"
                  cy="110"
                  fill="currentColor"
                  r="64"
                  strokeWidth="1.5"
                />
              </svg>

              <div className="relative z-10 flex flex-col items-center justify-center text-center px-4">
                <span className="font-headline text-lg text-primary font-semibold tracking-tight">
                  {phaseLabel}
                </span>
                <span className="text-[10px] text-secondary uppercase tracking-widest mt-0.5">
                  {phaseSub}
                </span>
                <div className="mt-2 px-3 py-0.5 rounded-full bg-primary-container text-on-primary text-[11px] font-mono tabular-nums tracking-wider">
                  00:{remainingSeconds < 10 ? `0${remainingSeconds}` : remainingSeconds}
                </div>
              </div>
            </div>

            {/* Breathing Controls */}
            <div className="flex items-center justify-center gap-2.5 w-full max-w-xs mb-4">
              <button
                type="button"
                onClick={startBreathing}
                className="flex-1 h-12 rounded-full bg-primary-container text-on-primary text-xs font-semibold flex items-center justify-center gap-1.5 shadow-[0_4px_16px_rgba(86,26,5,0.16)] active:scale-95 transition-transform cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">play_arrow</span>
                <span>
                  {isBreathingRunning
                    ? lang === 'zh'
                      ? '进行中 / Breathing'
                      : 'Breathing...'
                    : breathingCompleted
                      ? lang === 'zh'
                        ? '再来一次 / Again'
                        : 'Breathe Again'
                      : remainingSeconds < 10
                        ? lang === 'zh'
                          ? '继续 / Resume'
                          : 'Resume'
                        : lang === 'zh'
                          ? '开始呼吸 / Start'
                          : 'Start Pause'}
                </span>
              </button>

              <button
                type="button"
                aria-label="Pause breathing"
                onClick={pauseBreathing}
                disabled={!isBreathingRunning}
                className={`w-12 h-12 rounded-full bg-surface-container-high text-primary flex items-center justify-center active:scale-95 transition-all cursor-pointer ${
                  isBreathingRunning ? 'opacity-100 hover:bg-secondary-container' : 'opacity-50'
                }`}
              >
                <span className="material-symbols-outlined text-[20px]">pause</span>
              </button>

              <button
                type="button"
                aria-label="Reset breathing"
                onClick={resetBreathing}
                className="w-12 h-12 rounded-full bg-surface-container-high text-primary flex items-center justify-center active:scale-95 hover:bg-secondary-container transition-all cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">refresh</span>
              </button>
            </div>

            {/* Completion validation note */}
            <div
              className={`w-full rounded-xl py-3 px-4 flex items-center justify-center gap-2 transition-colors ${
                breathingCompleted
                  ? 'bg-primary-container text-on-primary'
                  : 'bg-surface-container-lowest/85 text-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">favorite</span>
              <span className="text-xs font-medium">
                {lang === 'zh'
                  ? '此刻，你已经做得很好了。You did enough for this moment.'
                  : 'You did enough for this moment. Rest gently here.'}
              </span>
            </div>
          </section>

          {/* Step 5: Aftertaste Mood Journal */}
          <section id="step-5-mood-journal">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-primary-container" />
                <span className="text-xs text-primary-container tracking-wider uppercase font-semibold">
                  {lang === 'zh'
                    ? 'STEP 05 · 心绪沉淀 · AFTERTASTE JOURNAL'
                    : 'STEP 05 · AFTERTASTE JOURNAL'}
                </span>
              </div>
              <span className="text-[11px] text-secondary font-medium">Cocoa Reflection</span>
            </div>

            <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-[0_8px_32px_rgba(86,26,5,0.04)] border border-surface-container-highest/60 flex flex-col gap-4">
              <div>
                <h2 className="font-headline text-2xl text-primary font-light">
                  {lang === 'zh' ? '记下此刻的余韵与轻叹。' : 'Pen Down This Moment.'}
                </h2>
                <p className="text-xs text-on-surface-variant italic mt-0.5">
                  Pen Down This Moment &amp; Cocoa Aftertaste.
                </p>
                <p className="text-xs text-on-surface-variant mt-2 leading-relaxed">
                  {lang === 'zh'
                    ? '可可融化后，舌尖会留下一缕微甘与温热。你当下的心绪，也可以轻柔安放在这里。'
                    : 'After cocoa melts, a warm sweetness lingers. Rest your unspoken thoughts gently here.'}
                </p>
              </div>

              {/* Quick Mood Reflection Tags */}
              <div className="flex flex-col gap-2">
                <span className="text-[10px] text-secondary uppercase tracking-wider font-semibold">
                  {lang === 'zh'
                    ? '此时此刻的微妙感受 / Touch of Feeling'
                    : 'Touch of Feeling'}
                </span>
                <div className="flex flex-wrap gap-2">
                  {JOURNAL_FEELING_TAGS.map((tag) => {
                    const active = selectedFeelingId === tag.id;
                    return (
                      <button
                        key={tag.id}
                        type="button"
                        onClick={() => setSelectedFeelingId(tag.id)}
                        className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition-all flex items-center gap-1.5 active:scale-95 cursor-pointer ${
                          active
                            ? 'bg-secondary-container text-primary font-semibold shadow-sm'
                            : 'bg-surface-container text-on-surface-variant hover:bg-secondary-container/50'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[15px]">
                          {tag.icon}
                        </span>
                        <span>{t(tag.label)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Safe Note Textarea */}
              <div className="rounded-2xl bg-surface-container-low p-4 border border-surface-container-highest/80 flex flex-col gap-2">
                <div className="flex items-center justify-between text-on-surface-variant/80 border-b border-surface-container-high pb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px] text-primary-container">
                      edit_note
                    </span>
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-primary-container">
                      {lang === 'zh' ? '私语留白 · Safe Note' : 'Safe Private Note'}
                    </span>
                  </div>
                  <span className="text-[10px] text-secondary font-mono opacity-80">
                    PRIVATE ARCHIVE
                  </span>
                </div>
                <textarea
                  rows={3}
                  value={journalText}
                  onChange={(e) => setJournalText(e.target.value)}
                  placeholder={
                    lang === 'zh'
                      ? '写下一句对自己的温和私语，或今天想放下的事情... (比如：今天我已经尽力了，晚安。)'
                      : 'Write a gentle note to yourself, or something you wish to set down tonight...'
                  }
                  className="w-full bg-transparent text-primary placeholder:text-on-surface-variant/60 text-xs focus:outline-none resize-none leading-relaxed"
                />
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => handleSaveJournal(false)}
                  className="w-full h-12 rounded-full bg-primary-container text-on-primary text-xs font-semibold flex items-center justify-center gap-1.5 shadow-[0_4px_16px_rgba(86,26,5,0.18)] hover:bg-primary active:scale-[0.98] transition-all cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">bookmark_added</span>
                  <span>
                    {lang === 'zh'
                      ? '存入心绪档案 · Archive to My Space'
                      : 'Archive to My Space'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSaveJournal(true)}
                  className="w-full h-10 rounded-full text-on-surface-variant hover:text-primary text-xs font-medium transition-colors text-center cursor-pointer"
                >
                  {lang === 'zh'
                    ? '仅作为此刻留白 / Keep as Private Thought'
                    : 'Keep as Quiet Private Thought'}
                </button>
              </div>

              {/* Archival Wisdom Stamp */}
              <div className="rounded-2xl bg-surface-container-high/60 p-4 flex items-start gap-3 border border-secondary-fixed-dim/30">
                <div className="w-10 h-10 rounded-full bg-secondary-container/60 flex-shrink-0 flex items-center justify-center text-primary-container">
                  <span className="material-symbols-outlined text-[20px]">verified</span>
                </div>
                <div className="flex flex-col gap-1">
                  <p className="text-xs text-primary leading-relaxed">
                    {lang === 'zh'
                      ? '「我们所经历的每一场情绪，都会在温柔的接纳中，沉淀为生命甘醇的底色。」'
                      : '"Every emotion held with kindness matures into the rich depth of who we are."'}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                    <button
                      type="button"
                      onClick={() => navigate('my')}
                      className="text-[10px] text-secondary tracking-wider font-semibold uppercase hover:text-primary cursor-pointer"
                    >
                      —— ANCOO 心绪日历 · 查看我的档案 →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Footer */}
      <footer className="pt-10 pb-4 flex flex-col items-center text-center">
        <div className="w-16 h-0.5 bg-surface-container-highest mb-4" />
        <span className="font-headline text-lg text-primary-container tracking-wider font-semibold">
          ANCOO
        </span>
        <p className="text-xs text-on-surface-variant mt-1">
          {lang === 'zh' ? '每一种滋味，都是自己。' : 'Every flavor, a part of you.'}
        </p>
        <p className="text-[10px] text-secondary uppercase tracking-widest mt-0.5">
          Mindful Cocoa Archive · Issue No. 05
        </p>
      </footer>
    </div>
  );
};
