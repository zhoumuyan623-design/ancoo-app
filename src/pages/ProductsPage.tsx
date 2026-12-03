import React, { useMemo, useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { useAncoo } from '../context/AncooContext';
import {
  CATALOG_ORIGIN_GATEWAY_IMAGE,
  CATALOG_SPOTLIGHT_IMAGE,
  PRODUCTS,
} from '../data/ancooData';
import { ProductCategory } from '../types';

const CATEGORY_TABS: { id: ProductCategory; icon: string; zh: string; en: string }[] = [
  { id: 'all', icon: 'all_inclusive', zh: '全部产品 / All', en: 'All Curations' },
  { id: 'relax', icon: 'air', zh: '轻松解压 / Relaxing', en: 'Relaxing' },
  { id: 'estate', icon: 'terrain', zh: '庄园精选 / Signature', en: 'Single Estate' },
  { id: 'moodbox', icon: 'card_giftcard', zh: '情绪风味盒 / Gift Set', en: 'Gift Set' },
];

export const ProductsPage: React.FC = () => {
  const {
    lang,
    t,
    navigate,
    catalogCategory,
    setCatalogCategory,
    isFavorite,
    toggleFavorite,
    openProductDetail,
    addToBox,
    setCompassOpen,
  } = useAncoo();

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'default' | 'depth' | 'price-asc'>('default');
  const [showSortMenu, setShowSortMenu] = useState(false);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((item) => {
      const matchesCat =
        catalogCategory === 'all' || item.categories.includes(catalogCategory);
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = [
        item.name.zh,
        item.name.en,
        item.originSubtitle,
        item.moodBadge.zh,
        item.moodBadge.en,
        ...item.tags.map((tg) => `${tg.zh} ${tg.en}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    if (sortBy === 'depth') {
      return [...list].sort((a, b) => b.sensoryDepth - a.sensoryDepth);
    }
    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    return list;
  }, [catalogCategory, searchQuery, sortBy]);

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-8 pb-10">
      {/* Top Narrative Title & Search */}
      <section className="pt-4 pb-3 flex flex-col gap-2">
        <div className="flex items-center gap-1.5 text-secondary">
          <span className="material-symbols-outlined text-[16px]">
            temp_preferences_custom
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-widest text-secondary">
            Tasting Room · Issue N° 03
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h1 className="font-headline text-2xl md:text-3xl font-normal text-primary tracking-tight">
              {lang === 'zh' ? '感官风味 · 探索纯粹' : 'Sensory Notes & Pure Curation'}
            </h1>
            <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed mt-1">
              {lang === 'zh'
                ? '从原产地庄园到舌尖融化的温度，挑选此刻陪伴你的风味。'
                : 'From shade-grown single estates to the warmth melting on your palate.'}
            </p>
          </div>

          {/* Search & Filter Bar */}
          <div className="flex items-center gap-2 w-full md:w-96 relative">
            <div className="flex-1 flex items-center bg-surface-container-low px-3.5 py-2.5 rounded-full shadow-[inset_0_1px_3px_rgba(86,26,5,0.04)]">
              <span className="material-symbols-outlined text-outline text-[20px] mr-2">
                search
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === 'zh'
                    ? '搜索风味、可可产地或心绪系列...'
                    : 'Search flavors, origins, or moods...'
                }
                className="bg-transparent text-on-surface placeholder:text-outline text-xs w-full focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery('')}
                  className="text-outline hover:text-primary p-0.5 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]">close</span>
                </button>
              )}
            </div>

            <button
              type="button"
              aria-label={lang === 'zh' ? '排序与筛选' : 'Sort & Filter'}
              onClick={() => setShowSortMenu((v) => !v)}
              className={`w-11 h-11 flex-shrink-0 flex items-center justify-center rounded-full transition-all shadow-sm cursor-pointer ${
                showSortMenu || sortBy !== 'default'
                  ? 'bg-primary-container text-on-primary'
                  : 'bg-surface-container hover:bg-surface-container-high text-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">tune</span>
            </button>

            {showSortMenu && (
              <div className="absolute right-0 top-13 z-30 w-52 rounded-2xl bg-surface-container-lowest p-2 shadow-xl border border-outline-variant/30">
                <span className="block px-3 py-1.5 text-[10px] font-semibold text-secondary uppercase tracking-wider">
                  {lang === 'zh' ? '排序方式' : 'Sort By'}
                </span>
                {[
                  { id: 'default' as const, zh: '风味推荐序', en: 'Curated Order' },
                  { id: 'depth' as const, zh: '风味饱满度优先', en: 'Highest Sensory Depth' },
                  { id: 'price-asc' as const, zh: '价格由低到高', en: 'Price: Low to High' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setSortBy(opt.id);
                      setShowSortMenu(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between cursor-pointer ${
                      sortBy === opt.id
                        ? 'bg-secondary-container/60 text-primary font-semibold'
                        : 'text-on-surface-variant hover:bg-surface-container-low'
                    }`}
                  >
                    <span>{lang === 'zh' ? opt.zh : opt.en}</span>
                    {sortBy === opt.id && (
                      <span className="material-symbols-outlined text-[14px]">check</span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Horizontal Filter Categories */}
      <section className="w-full overflow-x-auto no-scrollbar py-2">
        <div className="flex items-center gap-2 min-w-max">
          {CATEGORY_TABS.map((tab) => {
            const active = catalogCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCatalogCategory(tab.id)}
                className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-primary-container text-on-primary shadow-sm'
                    : 'bg-surface-container-low text-on-surface-variant hover:text-primary'
                }`}
              >
                <span className="material-symbols-outlined text-[15px]">{tab.icon}</span>
                <span>{lang === 'zh' ? tab.zh : tab.en}</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => navigate('origin')}
            className="min-h-[40px] px-3.5 py-2 rounded-full text-xs font-medium bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed transition-colors flex items-center gap-1 whitespace-nowrap cursor-pointer"
          >
            <span>{lang === 'zh' ? '探访可可原点 / Craft' : 'Origin & Craft'}</span>
            <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
          </button>
        </div>
      </section>

      {/* Curated Collection Hero Banner: Slow Roast Criollo Spotlight */}
      <section className="mt-3 mb-6">
        <div className="relative w-full rounded-2xl overflow-hidden bg-primary text-on-primary shadow-md">
          <SafeImage
            src={CATALOG_SPOTLIGHT_IMAGE}
            alt="Slow Roast Criollo Beans"
            className="absolute inset-0 w-full h-full object-cover opacity-35 mix-blend-luminosity scale-105"
          />
          <div className="relative z-10 p-5 md:p-7 flex flex-col justify-between min-h-[175px]">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-1.5 bg-secondary-container/90 backdrop-blur-md px-3 py-1 rounded-full text-on-secondary-container text-[11px] font-semibold">
                <span className="material-symbols-outlined text-[13px]">local_fire_department</span>
                <span>
                  {lang === 'zh' ? '庄园限定 · 慢火烘焙系列' : 'Estate Reserve · Slow Roast'}
                </span>
              </div>
              <span className="text-[10px] font-semibold text-primary-fixed-dim uppercase tracking-wider">
                Criollo 100% Reserve
              </span>
            </div>

            <div className="mt-4">
              <h2 className="font-headline text-xl md:text-2xl text-on-primary font-normal leading-snug">
                {lang === 'zh'
                  ? '低转速石磨细研 · 72小时慢淬'
                  : 'Low-Speed Granite Melangeur · 72h Slow Conching'}
              </h2>
              <p className="text-xs text-primary-fixed-dim mt-1">
                {lang === 'zh'
                  ? '保留马达加斯加古树野生莓果香与温润木质调'
                  : 'Preserving wild Madagascar red-berry brightness and warm cedarwood notes'}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between pt-2">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary-container" />
                <span className="text-[11px] text-primary-fixed-dim">
                  {lang === 'zh'
                    ? '初春批次 · 仅余 120 席品鉴'
                    : 'Early Spring Batch · 120 Tasting Seats Left'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCatalogCategory('estate');
                  openProductDetail(PRODUCTS[2]);
                }}
                className="flex items-center gap-1 text-on-primary hover:text-secondary-fixed transition-colors text-xs font-medium cursor-pointer"
              >
                <span>{lang === 'zh' ? '浏览限定集' : 'View Reserve'}</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section Summary Header */}
      <div className="flex items-center justify-between mb-3.5 text-on-surface-variant text-xs">
        <div className="flex items-center gap-1.5">
          <span className="material-symbols-outlined text-[15px] text-secondary">
            bubble_chart
          </span>
          <span className="tabular-nums">
            {lang === 'zh'
              ? `呈现 ${filteredProducts.length} 款心绪手作风味`
              : `Showing ${filteredProducts.length} Artisanal Curations`}
          </span>
        </div>
        <span className="text-on-surface-variant text-[11px]">
          {lang === 'zh' ? '天然手工冷压' : 'Cold-Pressed Craft'}
        </span>
      </div>

      {/* Product Grid: 2-col on mobile, 3-col on desktop */}
      {filteredProducts.length > 0 ? (
        <section className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 md:gap-6">
          {filteredProducts.map((product) => {
            const fav = isFavorite(product.id);
            return (
              <article
                key={product.id}
                onClick={() => openProductDetail(product)}
                className="flex flex-col bg-surface-container-lowest rounded-2xl p-3 md:p-4 shadow-[0_2px_12px_rgba(86,26,5,0.04)] relative group transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
              >
                <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-surface-container-low mb-3">
                  <SafeImage
                    src={product.image}
                    alt={t(product.name)}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {product.limitedBadge && (
                    <div className="absolute top-2 left-2 bg-primary text-on-primary text-[10px] font-semibold px-2 py-0.5 rounded-full shadow-sm">
                      {t(product.limitedBadge)}
                    </div>
                  )}

                  <button
                    type="button"
                    aria-label={lang === 'zh' ? '收藏至心愿单' : 'Save to wishlist'}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(product.id);
                    }}
                    className="absolute top-2 right-2 w-8 h-8 rounded-full bg-surface-container-lowest/85 backdrop-blur-sm flex items-center justify-center transition-colors shadow-sm active:scale-90 cursor-pointer"
                  >
                    <span
                      className={`material-symbols-outlined text-[18px] ${
                        fav ? 'material-symbols-filled text-error' : 'text-outline hover:text-error'
                      }`}
                    >
                      favorite
                    </span>
                  </button>

                  <div className="absolute bottom-2 left-2 bg-surface-container-lowest/90 backdrop-blur-sm px-2.5 py-0.5 rounded-full text-primary text-[10px] font-medium">
                    {t(product.moodBadge)}
                  </div>
                </div>

                <div className="flex flex-col flex-1 justify-between">
                  <div>
                    <span className="text-[10px] font-semibold text-secondary block mb-0.5">
                      {product.originSubtitle}
                    </span>
                    <h3 className="font-headline text-[15px] md:text-base leading-snug font-medium text-primary">
                      {t(product.name)}
                    </h3>
                    <div className="flex flex-wrap gap-1 mt-1.5 mb-2.5">
                      {product.tags.map((tag) => (
                        <span
                          key={tag.en}
                          className="px-1.5 py-0.5 rounded bg-surface-container-low text-on-surface-variant text-[10px]"
                        >
                          {t(tag)}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-2 mt-auto">
                    <div className="flex items-baseline tabular-nums">
                      <span className="font-headline text-lg font-semibold text-primary">
                        ¥{product.price}
                      </span>
                      <span className="text-on-surface-variant text-[10px] ml-1">
                        / {t(product.weight)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        addToBox(product.id, 1);
                      }}
                      className="px-3 py-1.5 rounded-full bg-primary-container text-on-primary text-[11px] font-semibold hover:bg-primary transition-all active:scale-95 shadow-sm whitespace-nowrap cursor-pointer"
                    >
                      {lang === 'zh' ? '加入礼盒' : 'Add to Box'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      ) : (
        <div className="py-12 flex flex-col items-center justify-center text-center">
          <div className="w-14 h-14 rounded-full bg-surface-container-high flex items-center justify-center text-outline mb-3">
            <span className="material-symbols-outlined text-[28px]">search_off</span>
          </div>
          <h4 className="font-headline text-lg text-primary mb-1">
            {lang === 'zh' ? '未寻得相应风味心绪' : 'No matching flavors found'}
          </h4>
          <p className="text-xs text-on-surface-variant max-w-xs mb-4">
            {lang === 'zh'
              ? '可尝试调整风味搜索词，或者让调配师为你推荐此时的心绪配方。'
              : 'Try adjusting your search query or explore all artisanal curations.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setCatalogCategory('all');
            }}
            className="px-5 py-2.5 rounded-full bg-primary text-on-primary text-xs font-semibold shadow-sm active:scale-95 cursor-pointer"
          >
            {lang === 'zh' ? '恢复全部风味展列' : 'Reset Filters'}
          </button>
        </div>
      )}

      {/* Interactive Sensory Radar & Origin Gateway Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-8">
        {/* Interactive Sensory Radar / Flavor Matrix Banner */}
        <section className="bg-surface-container-low rounded-2xl p-5 flex flex-col justify-between gap-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary-container" />
              <span className="text-[10px] text-secondary uppercase tracking-wider font-semibold">
                Tasting Matrix
              </span>
            </div>
            <span className="text-[11px] text-on-surface-variant">
              {lang === 'zh' ? 'ANCOO 感官风味轮' : 'ANCOO Sensory Wheel'}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <svg
              className="w-20 h-20 flex-shrink-0 text-primary-container"
              viewBox="0 0 100 100"
            >
              <circle
                cx="50"
                cy="50"
                fill="none"
                r="42"
                stroke="currentColor"
                strokeOpacity="0.12"
                strokeWidth="1"
              />
              <circle
                cx="50"
                cy="50"
                fill="none"
                r="26"
                stroke="currentColor"
                strokeOpacity="0.12"
                strokeWidth="1"
              />
              <circle
                cx="50"
                cy="50"
                fill="none"
                r="12"
                stroke="currentColor"
                strokeOpacity="0.12"
                strokeWidth="1"
              />
              <line
                stroke="currentColor"
                strokeOpacity="0.15"
                strokeWidth="1"
                x1="50"
                x2="50"
                y1="8"
                y2="92"
              />
              <line
                stroke="currentColor"
                strokeOpacity="0.15"
                strokeWidth="1"
                x1="8"
                x2="92"
                y1="50"
                y2="50"
              />
              <polygon
                fill="currentColor"
                fillOpacity="0.24"
                points="50,16 78,35 68,75 32,70 24,40"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <circle cx="50" cy="16" fill="currentColor" r="2.5" />
              <circle cx="78" cy="35" fill="currentColor" r="2.5" />
              <circle cx="68" cy="75" fill="currentColor" r="2.5" />
              <circle cx="32" cy="70" fill="currentColor" r="2.5" />
              <circle cx="24" cy="40" fill="currentColor" r="2.5" />
            </svg>

            <div className="flex flex-col justify-center">
              <h4 className="font-headline text-base text-primary font-medium">
                {lang === 'zh' ? '寻找属于你的感官光谱' : 'Discover Your Sensory Spectrum'}
              </h4>
              <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                {lang === 'zh'
                  ? '根据酸度、花果香、烘焙度与坚果醇厚感，智能匹配当下心绪。'
                  : 'Match acidity, floral brightness, and roast depth to your current mood.'}
              </p>
              <button
                type="button"
                onClick={() => setCompassOpen(true)}
                className="mt-2.5 text-left text-primary hover:text-secondary text-xs font-semibold flex items-center gap-1 cursor-pointer"
              >
                <span>
                  {lang === 'zh' ? '开启风味罗盘测试' : 'Start Flavor Compass Quiz'}
                </span>
                <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
              </button>
            </div>
          </div>
        </section>

        {/* Origin & Craft Exploration Gateway */}
        <section className="relative w-full rounded-2xl overflow-hidden bg-surface-container p-5 shadow-sm group flex flex-col justify-between">
          <SafeImage
            src={CATALOG_ORIGIN_GATEWAY_IMAGE}
            alt="High-altitude sustainable cacao plantation"
            className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-multiply group-hover:scale-105 transition-transform duration-700"
          />
          <div className="relative z-10 flex flex-col gap-3 h-full justify-between">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-secondary">
                <span className="material-symbols-outlined text-[16px]">nature_people</span>
                <span className="text-[10px] uppercase tracking-wider font-semibold">
                  Origin &amp; Craftsmanship
                </span>
              </div>
              <span className="text-[10px] bg-surface-container-high px-2.5 py-0.5 rounded-full text-on-surface-variant font-medium">
                {lang === 'zh' ? '溯源篇章' : 'Chapter 06'}
              </span>
            </div>

            <div>
              <h3 className="font-headline text-lg text-primary font-normal">
                {lang === 'zh'
                  ? '探索可可的诞生地：每一粒可可豆的慢工旅程'
                  : 'Explore Cacao Origins: From Forest Canopy to Melt'}
              </h3>
              <p className="text-xs text-on-surface-variant mt-1.5 leading-relaxed">
                {lang === 'zh'
                  ? '从秘鲁古树林区至马达加斯加原产地，溯源公平贸易庄园与石磨古法温控研磨工艺。'
                  : 'Trace direct-trade agroforestry estates across Peru, Ecuador, and Madagascar.'}
              </p>
            </div>

            <div className="pt-2 flex items-center justify-between">
              <div className="flex items-center -space-x-1.5">
                <div className="w-6 h-6 rounded-full bg-secondary-container flex items-center justify-center text-[10px] text-on-secondary-container font-medium">
                  秘
                </div>
                <div className="w-6 h-6 rounded-full bg-primary-fixed flex items-center justify-center text-[10px] text-on-primary-fixed font-medium">
                  厄
                </div>
                <div className="w-6 h-6 rounded-full bg-tertiary-fixed flex items-center justify-center text-[10px] text-on-tertiary-fixed font-medium">
                  马
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate('origin')}
                className="min-h-[42px] px-4 py-2 rounded-full bg-primary-container text-on-primary text-xs font-semibold flex items-center gap-1.5 hover:bg-primary transition-colors shadow-sm active:scale-95 cursor-pointer"
              >
                <span>{lang === 'zh' ? '漫游产地工坊' : 'Explore Origins'}</span>
                <span className="material-symbols-outlined text-[16px]">menu_book</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
