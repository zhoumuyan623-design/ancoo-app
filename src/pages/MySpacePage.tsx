import React, { useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { useAncoo } from '../context/AncooContext';
import { PRODUCTS, USER_AVATAR_IMAGE } from '../data/ancooData';

export const MySpacePage: React.FC = () => {
  const {
    lang,
    t,
    navigate,
    favorites,
    tastedIds,
    journals,
    totalJournalCount,
    mindfulPauses,
    openProductDetail,
    addToBox,
    setActiveServiceModal,
    showToast,
    salonReserved,
  } = useAncoo();

  const [collectionTab, setCollectionTab] = useState<'tasted' | 'wishlist'>('tasted');
  const [showAllJournals, setShowAllJournals] = useState(false);

  const displayedProducts =
    collectionTab === 'tasted'
      ? PRODUCTS.filter((p) => tastedIds.includes(p.id))
      : PRODUCTS.filter((p) => favorites.includes(p.id));

  const visibleJournals = showAllJournals ? journals : journals.slice(0, 3);

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-8 pb-10 flex flex-col gap-7 pt-4">
      {/* Top Chapter Tagline & Profile Card */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container/45">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-container" />
            <span className="text-[10px] tracking-widest text-primary font-semibold uppercase">
              COCOA ARCHIVE · 个人心绪档案 · NO. 07
            </span>
          </div>
          <button
            type="button"
            aria-label={lang === 'zh' ? '偏好设置' : 'Preferences'}
            onClick={() => setActiveServiceModal('settings')}
            className="w-9 h-9 rounded-full bg-surface-container-high/70 flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">tune</span>
          </button>
        </div>

        {/* Profile + Stats Grid on Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Member Profile Capsule */}
          <div className="lg:col-span-7 relative overflow-hidden rounded-2xl bg-surface-container-lowest p-5 shadow-[0_10px_30px_rgba(86,26,5,0.04)] flex items-center">
            <svg
              className="absolute -right-12 -bottom-10 w-44 h-44 text-secondary-fixed/40 pointer-events-none opacity-60"
              fill="currentColor"
              viewBox="0 0 200 200"
            >
              <path
                d="M45.5,-57.8C58.6,-49.2,68.7,-35.6,71.4,-20.9C74.1,-6.1,69.4,9.8,61.8,23.3C54.2,36.8,43.7,47.9,30.8,55.5C17.9,63.1,2.6,67.2,-13.6,66.6C-29.8,66,-46.9,60.7,-58.5,49.6C-70.1,38.5,-76.2,21.6,-76.4,4.9C-76.6,-11.8,-70.9,-28.3,-60.1,-40.7C-49.3,-53.1,-33.4,-61.4,-18.2,-64.7C-3,-68,12.4,-66.3,45.5,-57.8Z"
                transform="translate(100 100)"
              />
            </svg>

            <div className="relative z-10 flex items-start gap-4 w-full">
              <div className="relative shrink-0">
                <div className="w-16 h-16 rounded-full overflow-hidden shadow-inner bg-surface-container-high p-0.5">
                  <SafeImage
                    src={USER_AVATAR_IMAGE}
                    alt="Clara 林深"
                    fallbackIcon="person"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-primary-container text-on-primary flex items-center justify-center shadow-sm">
                  <span className="material-symbols-outlined text-[13px]">spa</span>
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="font-headline text-xl text-primary font-medium tracking-tight">
                    Clara 林深
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-semibold tracking-wide">
                    {lang === 'zh' ? '慢享探索者 · L3' : 'Slow Explorer · L3'}
                  </span>
                </div>

                <p className="text-xs text-on-surface-variant mt-1 italic flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px] text-primary-container">
                    air
                  </span>
                  <span>
                    {lang === 'zh'
                      ? '今日心境：微风吹过后的松弛 (Wind-swept Calm)'
                      : "Today's State: Wind-swept Calm"}
                  </span>
                </p>

                <button
                  type="button"
                  onClick={() => setActiveServiceModal('traceability')}
                  className="mt-2.5 flex items-center gap-1.5 text-secondary text-[11px] font-medium bg-surface-container-low hover:bg-secondary-container/40 px-3 py-1 rounded-full w-fit transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined material-symbols-filled text-[14px] text-primary-container">
                    eco
                  </span>
                  <span>
                    {lang === 'zh'
                      ? '已守护 1.2 ㎡ 厄瓜多尔遮阴雨林可可树'
                      : 'Protecting 1.2 m² Ecuadorian Shade Cacao Canopy'}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* 3-Column Stats Snapshot */}
          <div className="lg:col-span-5 grid grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => navigate('mood')}
              className="flex flex-col items-center justify-center p-3 rounded-2xl bg-surface-container-lowest shadow-[0_4px_16px_rgba(86,26,5,0.03)] text-center hover:bg-surface-container-low transition-colors cursor-pointer"
            >
              <span className="font-display text-[28px] leading-8 text-primary-container font-light tabular-nums">
                {mindfulPauses}
              </span>
              <span className="text-[11px] font-medium text-primary mt-1">
                {lang === 'zh' ? '呼吸暂停' : 'Pauses'}
              </span>
              <span className="text-[9px] text-outline tracking-tight">Mindful Pauses</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('products')}
              className="flex flex-col items-center justify-center p-3 rounded-2xl bg-surface-container-lowest shadow-[0_4px_16px_rgba(86,26,5,0.03)] text-center hover:bg-surface-container-low transition-colors cursor-pointer"
            >
              <span className="font-display text-[28px] leading-8 text-secondary font-light tabular-nums">
                {tastedIds.length}
                <span className="text-xs font-normal ml-0.5">
                  {lang === 'zh' ? '款' : ''}
                </span>
              </span>
              <span className="text-[11px] font-medium text-primary mt-1">
                {lang === 'zh' ? '心绪风土配方' : 'Tasted'}
              </span>
              <span className="text-[9px] text-outline tracking-tight">Flavors Tasted</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('mood')}
              className="flex flex-col items-center justify-center p-3 rounded-2xl bg-surface-container-lowest shadow-[0_4px_16px_rgba(86,26,5,0.03)] text-center hover:bg-surface-container-low transition-colors cursor-pointer"
            >
              <span className="font-display text-[28px] leading-8 text-primary font-light tabular-nums">
                {totalJournalCount}
              </span>
              <span className="text-[11px] font-medium text-primary mt-1">
                {lang === 'zh' ? '私语留白' : 'Journals'}
              </span>
              <span className="text-[9px] text-outline tracking-tight">Mood Journals</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Split on Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Left Column: Archived Aftertaste Journals */}
        <section className="lg:col-span-6 flex flex-col gap-3">
          <div className="flex items-baseline justify-between">
            <div>
              <h3 className="font-headline text-xl text-primary tracking-tight font-medium">
                {lang === 'zh' ? '心绪档案与私语留白' : 'Archived Aftertaste Journals'}
              </h3>
              <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">
                Archived Aftertaste Journals
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAllJournals((v) => !v)}
              className="text-xs font-medium text-primary-container hover:text-primary flex items-center gap-0.5 group cursor-pointer"
            >
              <span>
                {showAllJournals
                  ? lang === 'zh'
                    ? '收起'
                    : 'Collapse'
                  : lang === 'zh'
                    ? `全部 ${totalJournalCount} 篇`
                    : `All ${totalJournalCount}`}
              </span>
              <span className="material-symbols-outlined text-[16px] transition-transform group-hover:translate-x-0.5">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {visibleJournals.map((entry, idx) => (
              <article
                key={entry.id}
                className="p-4 rounded-2xl bg-surface-container-lowest shadow-[0_6px_20px_rgba(86,26,5,0.03)] flex flex-col gap-2.5 transition-all hover:bg-surface-container-low/50"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span
                    className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-0.5 rounded-full ${
                      idx === 0
                        ? 'text-primary-container bg-primary-fixed/40'
                        : 'text-secondary bg-surface-container-high'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[12px]">schedule</span>
                    {t(entry.timeLabel)}
                  </span>

                  <div
                    className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] ${
                      idx === 0
                        ? 'bg-secondary-container/50 text-on-secondary-container'
                        : 'bg-surface-container-high text-on-surface-variant'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[12px]">
                      {entry.feelingIcon}
                    </span>
                    <span>{t(entry.feelingTag)}</span>
                  </div>
                </div>

                <blockquote className="font-headline text-base leading-relaxed text-primary font-normal italic my-0.5">
                  {entry.quote}
                </blockquote>

                <div className="pt-2 flex items-center justify-between border-t border-surface-container/60">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg overflow-hidden bg-surface-container-high flex-shrink-0">
                      <SafeImage
                        src={entry.pairedProductImage}
                        alt={t(entry.pairedProduct)}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-xs text-on-surface-variant">
                      {t(entry.pairedProduct)}
                    </span>
                  </div>

                  <button
                    type="button"
                    aria-label="New reflection"
                    onClick={() => navigate('mood')}
                    className="text-on-surface-variant hover:text-primary p-1 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      bookmark_added
                    </span>
                  </button>
                </div>
              </article>
            ))}

            <button
              type="button"
              onClick={() => navigate('mood')}
              className="w-full py-3 rounded-2xl bg-surface-container-low hover:bg-surface-container text-primary text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[17px]">edit_note</span>
              <span>
                {lang === 'zh' ? '去心绪空间写下新留白' : 'Write a New Reflection in Mood Space'}
              </span>
            </button>
          </div>
        </section>

        {/* Right Column: Flavor Collection & Atelier Services */}
        <div className="lg:col-span-6 flex flex-col gap-7">
          {/* Flavor Collection & Palette */}
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div>
                <h3 className="font-headline text-xl text-primary tracking-tight font-medium">
                  {lang === 'zh' ? '风味藏品与感知雷达' : 'Flavor Collection & Palette'}
                </h3>
                <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">
                  Flavor Collection &amp; Palette
                </p>
              </div>

              <div className="flex items-center bg-surface-container-high p-0.5 rounded-full">
                <button
                  type="button"
                  onClick={() => setCollectionTab('tasted')}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer tabular-nums ${
                    collectionTab === 'tasted'
                      ? 'bg-primary-container text-on-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {lang === 'zh'
                    ? `已品鉴 (${tastedIds.length})`
                    : `Tasted (${tastedIds.length})`}
                </button>
                <button
                  type="button"
                  onClick={() => setCollectionTab('wishlist')}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer tabular-nums ${
                    collectionTab === 'wishlist'
                      ? 'bg-primary-container text-on-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {lang === 'zh'
                    ? `心愿单 (${favorites.length})`
                    : `Wishlist (${favorites.length})`}
                </button>
              </div>
            </div>

            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
              {displayedProducts.map((product) => (
                <div
                  key={product.id}
                  onClick={() => openProductDetail(product)}
                  className="min-w-[210px] max-w-[210px] flex-shrink-0 bg-surface-container-lowest p-3 rounded-2xl shadow-[0_4px_18px_rgba(86,26,5,0.04)] flex flex-col justify-between cursor-pointer hover:shadow-md transition-shadow"
                >
                  <div className="relative w-full h-28 rounded-xl overflow-hidden mb-2 bg-surface-container">
                    <SafeImage
                      src={product.image}
                      alt={t(product.name)}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-primary-container/85 text-on-primary text-[10px] backdrop-blur-sm font-medium">
                      {product.code}
                    </div>
                    <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-surface-container-lowest/90 text-[11px] font-semibold text-primary tabular-nums">
                      ★ {product.rating.toFixed(1)}
                    </div>
                  </div>

                  <div className="px-0.5">
                    <div className="flex justify-between items-baseline gap-1">
                      <span className="text-xs text-primary font-medium truncate">
                        {t(product.name).replace(`${product.code} `, '')}
                      </span>
                      <span className="text-[10px] text-outline shrink-0 tabular-nums">
                        {lang === 'zh' ? `${product.tastedCount}次品饮` : `${product.tastedCount}×`}
                      </span>
                    </div>
                    <p className="text-[11px] text-on-surface-variant mt-0.5 line-clamp-1">
                      {t(product.moodBadge)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      addToBox(product.id, 1);
                    }}
                    className="mt-3 w-full py-2 rounded-full bg-surface-container-high/75 hover:bg-secondary-container text-primary text-[11px] font-semibold transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[14px]">refresh</span>
                    <span>{lang === 'zh' ? '重新定制配方' : 'Reorder Bar'}</span>
                  </button>
                </div>
              ))}

              {/* Discover More Card */}
              <div className="min-w-[170px] flex-shrink-0 bg-surface-container-high/45 p-4 rounded-2xl flex flex-col items-center justify-center text-center">
                <div className="w-12 h-12 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary-container mb-2 shadow-sm">
                  <span className="material-symbols-outlined text-[24px]">add</span>
                </div>
                <span className="text-xs font-medium text-primary">
                  {lang === 'zh' ? '探索更多风土' : 'Explore Flavors'}
                </span>
                <span className="text-[10px] text-on-surface-variant mt-0.5">
                  Explore Curations
                </span>
                <button
                  type="button"
                  onClick={() => navigate('products')}
                  className="mt-3 px-4 py-1.5 rounded-full bg-primary text-on-primary text-[11px] font-medium cursor-pointer"
                >
                  {lang === 'zh' ? '去发现' : 'Discover'}
                </button>
              </div>
            </div>
          </section>

          {/* Confection Rituals & Atelier Services */}
          <section className="flex flex-col gap-3">
            <div>
              <h3 className="font-headline text-xl text-primary tracking-tight font-medium">
                {lang === 'zh' ? '慢工日常与可可礼遇' : 'Confection Rituals & Atelier Services'}
              </h3>
              <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">
                Confection Rituals &amp; Atelier Services
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setActiveServiceModal('subscription')}
                className="w-full text-left p-4 rounded-2xl bg-surface-container-lowest shadow-[0_4px_16px_rgba(86,26,5,0.03)] flex items-center justify-between hover:bg-surface-container-low transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-secondary-container/60 text-primary-container flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-[22px]">
                      calendar_month
                    </span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-primary font-medium">
                        {lang === 'zh' ? '月度心绪订制盒' : 'Monthly Mood Box'}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed text-[10px] font-semibold">
                        {lang === 'zh' ? '春季首订' : 'Spring Edition'}
                      </span>
                    </div>
                    <p className="text-xs text-on-surface-variant mt-0.5">
                      {lang === 'zh'
                        ? '次月预告：4月「春风微酸」冷榨柑橘系列'
                        : 'Next Drop: April Cold-Pressed Citrus Curation'}
                    </p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-outline text-[20px]">
                  chevron_right
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveServiceModal('traceability')}
                className="w-full text-left p-4 rounded-2xl bg-surface-container-lowest shadow-[0_4px_16px_rgba(86,26,5,0.03)] flex items-center justify-between hover:bg-surface-container-low transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-surface-container-high text-primary flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-[22px]">forest</span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-sm text-primary font-medium">
                      {lang === 'zh' ? '大地守护契约记录' : 'Rainforest Traceability Contract'}
                    </span>
                    <p className="text-xs text-on-surface-variant mt-0.5">
                      {lang === 'zh' ? '溯源契约编号：' : 'Contract ID: '}
                      <span className="font-mono text-[11px] text-primary">
                        EC-2025-VIC-07
                      </span>
                    </p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-outline text-[20px]">
                  chevron_right
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveServiceModal('salon')}
                className="w-full text-left p-4 rounded-2xl bg-surface-container-lowest shadow-[0_4px_16px_rgba(86,26,5,0.03)] flex items-center justify-between hover:bg-surface-container-low transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-surface-container-high text-primary flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-[22px]">coffee_maker</span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-primary font-medium">
                        {lang === 'zh' ? '可可品鉴工坊邀约' : 'Atelier Tasting Salon'}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[10px] font-semibold">
                        {salonReserved
                          ? lang === 'zh'
                            ? '已预约席位'
                            : 'Reserved'
                          : lang === 'zh'
                            ? '1个私享名额'
                            : '1 Private Seat'}
                      </span>
                    </div>
                    <p className="text-xs text-on-surface-variant mt-0.5">
                      {lang === 'zh'
                        ? '上海 · ANCOO 慢工沙龙（周六下午场）'
                        : 'Shanghai · ANCOO Slow-Craft Salon (Sat PM)'}
                    </p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-outline text-[20px]">
                  chevron_right
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveServiceModal('settings')}
                className="w-full text-left p-4 rounded-2xl bg-surface-container-lowest shadow-[0_4px_16px_rgba(86,26,5,0.03)] flex items-center justify-between hover:bg-surface-container-low transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-surface-container-high text-primary flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-[22px]">
                      favorite_border
                    </span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-sm text-primary font-medium">
                      {lang === 'zh' ? '心绪提醒与关怀设置' : 'Mindful Reminders & Preferences'}
                    </span>
                    <p className="text-xs text-on-surface-variant mt-0.5">
                      {lang === 'zh'
                        ? '每日呼吸留白时段 · 多语言 · 私密性'
                        : 'Daily pause reminders · Language · Privacy'}
                    </p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-outline text-[20px]">
                  chevron_right
                </span>
              </button>
            </div>
          </section>
        </div>
      </div>

      {/* Closing Touch & Footer */}
      <footer className="mt-4 pt-2 flex flex-col items-center text-center gap-2">
        <div className="w-8 h-0.5 bg-primary-fixed-dim/60 rounded-full" />
        <p className="font-headline text-[15px] italic text-primary leading-relaxed">
          {lang === 'zh'
            ? '「照顾好自己的每一个细微瞬间。」'
            : '"Take gentle care of every quiet moment."'}
        </p>
        <p className="text-[10px] text-outline tracking-widest uppercase">
          Treasure Every Tender Moment · ANCOO CONFECTION
        </p>
        <div className="mt-2 flex items-center gap-4 text-on-surface-variant text-xs">
          <button
            type="button"
            onClick={() =>
              showToast({
                zh: '慢享顾问在线时间：每日 10:00 - 21:00',
                en: 'Atelier Concierge is available daily 10:00 - 21:00',
              })
            }
            className="hover:text-primary transition-colors cursor-pointer"
          >
            {lang === 'zh' ? '联系慢享顾问' : 'Concierge'}
          </button>
          <span className="text-outline-variant">·</span>
          <button
            type="button"
            onClick={() => navigate('origin')}
            className="hover:text-primary transition-colors cursor-pointer"
          >
            {lang === 'zh' ? '雨林溯源标准' : 'Origin Standard'}
          </button>
          <span className="text-outline-variant">·</span>
          <button
            type="button"
            onClick={() => navigate('splash')}
            className="hover:text-primary transition-colors cursor-pointer"
          >
            {lang === 'zh' ? '退出当前空间' : 'Return to Welcome'}
          </button>
        </div>
      </footer>
    </div>
  );
};
