import React, { useMemo, useState } from 'react';
import { useAncoo } from '../context/AncooContext';
import { MOOD_PROFILES, PRODUCTS } from '../data/ancooData';
import { MoodKey } from '../types';
import { SafeImage } from './SafeImage';

export const Overlays: React.FC = () => {
  const {
    lang,
    setLang,
    t,
    navigate,
    selectedProduct,
    closeProductDetail,
    isFavorite,
    toggleFavorite,
    addToBox,
    isBoxOpen,
    setBoxOpen,
    boxItems,
    updateBoxQuantity,
    clearBox,
    boxSubtotal,
    isSearchOpen,
    setSearchOpen,
    isNotificationsOpen,
    setNotificationsOpen,
    notifications,
    markAllNotificationsRead,
    isCompassOpen,
    setCompassOpen,
    activeServiceModal,
    setActiveServiceModal,
    dailyReminderEnabled,
    setDailyReminderEnabled,
    salonReserved,
    setSalonReserved,
    setActiveMood,
    openProductDetail,
    showToast,
    toastMessage,
  } = useAncoo();

  // Tasting Box checkout state
  const [giftNote, setGiftNote] = useState('');
  const [orderConfirmedId, setOrderConfirmedId] = useState<string | null>(null);

  // Search state
  const [modalSearch, setModalSearch] = useState('');

  // Flavor Compass state
  const [compassStep, setCompassStep] = useState(0);
  const [compassAnswers, setCompassAnswers] = useState<{
    note: 'caramel' | 'floral' | 'citrus' | 'smoke';
    mood: MoodKey;
    intensity: 'gentle' | 'deep';
  }>({
    note: 'caramel',
    mood: 'tired',
    intensity: 'gentle',
  });

  const compassResultProduct = useMemo(() => {
    if (compassAnswers.note === 'citrus') return PRODUCTS[3]; // NO. 04 Yuzu
    if (compassAnswers.note === 'floral') return PRODUCTS[1]; // NO. 02 Lavender
    if (compassAnswers.note === 'smoke' || compassAnswers.intensity === 'deep')
      return PRODUCTS[2]; // NO. 03 Whisky
    if (compassAnswers.mood === 'calm') return PRODUCTS[4]; // NO. 05 Matcha
    return PRODUCTS[0]; // NO. 01 Caramel Sea Salt
  }, [compassAnswers]);

  const searchResults = useMemo(() => {
    const q = modalSearch.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter((p) => {
      const text = [
        p.name.zh,
        p.name.en,
        p.originSubtitle,
        p.moodBadge.zh,
        p.moodBadge.en,
        ...p.tags.map((tg) => `${tg.zh} ${tg.en}`),
      ]
        .join(' ')
        .toLowerCase();
      return text.includes(q);
    });
  }, [modalSearch]);

  const handleCheckout = () => {
    const id = `ANC-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderConfirmedId(id);
    clearBox();
    showToast({
      zh: `心绪礼盒订单 #${id} 已确认`,
      en: `Tasting Box #${id} confirmed`,
    });
  };

  return (
    <>
      {/* 1. Product Detail Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={closeProductDetail}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-lg bg-surface rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
          >
            <div className="relative h-60 w-full bg-surface-container shrink-0">
              <SafeImage
                src={selectedProduct.image}
                alt={t(selectedProduct.name)}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                aria-label="Close"
                onClick={closeProductDetail}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-surface/90 backdrop-blur-md text-primary flex items-center justify-center shadow-sm cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
              <div className="absolute bottom-3 left-4 px-3 py-1 rounded-full bg-primary-container/90 text-on-primary text-[11px] font-medium">
                {selectedProduct.originSubtitle}
              </div>
            </div>

            <div className="p-6 overflow-y-auto flex flex-col gap-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] text-secondary font-medium">
                    {t(selectedProduct.moodBadge)}
                  </span>
                  <h2 className="font-headline text-xl text-primary font-medium mt-0.5">
                    {t(selectedProduct.name)}
                  </h2>
                </div>
                <div className="text-right tabular-nums shrink-0">
                  <span className="font-headline text-2xl text-primary font-semibold">
                    ¥{selectedProduct.price}
                  </span>
                  <span className="block text-[11px] text-on-surface-variant">
                    / {t(selectedProduct.weight)}
                  </span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                {t(selectedProduct.description)}
              </p>

              <div className="p-3.5 rounded-2xl bg-surface-container-low text-xs text-primary leading-relaxed italic">
                “{t(selectedProduct.storyNote)}”
              </div>

              {/* Sensory Breakdown */}
              <div className="space-y-2.5 pt-1">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-secondary">
                  {lang === 'zh' ? '感官风味维度 · Sensory Profile' : 'Sensory Profile'}
                </span>
                {[
                  { label: { zh: '风味饱满度', en: 'Sensory Depth' }, val: selectedProduct.sensoryDepth },
                  { label: { zh: '烘焙醇厚度', en: 'Roast Depth' }, val: selectedProduct.roast },
                  { label: { zh: '花果明亮感', en: 'Floral & Fruit' }, val: selectedProduct.floral },
                  { label: { zh: '柔和果酸', en: 'Bright Acidity' }, val: selectedProduct.acidity },
                ].map((m) => (
                  <div key={m.label.en} className="flex items-center gap-3">
                    <span className="w-24 text-[11px] text-on-surface-variant shrink-0">
                      {t(m.label)}
                    </span>
                    <div className="flex-1 h-1.5 rounded-full bg-surface-container-high overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary-container"
                        style={{ width: `${m.val * 10}%` }}
                      />
                    </div>
                    <span className="text-[11px] font-semibold text-primary tabular-nums w-8 text-right">
                      {m.val.toFixed(1)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 border-t border-surface-container-high bg-surface flex items-center gap-3">
              <button
                type="button"
                aria-label="Toggle wishlist"
                onClick={() => toggleFavorite(selectedProduct.id)}
                className="w-12 h-12 rounded-full bg-surface-container-high text-primary flex items-center justify-center shrink-0 cursor-pointer"
              >
                <span
                  className={`material-symbols-outlined text-[20px] ${
                    isFavorite(selectedProduct.id)
                      ? 'material-symbols-filled text-error'
                      : ''
                  }`}
                >
                  favorite
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  addToBox(selectedProduct.id, 1);
                  closeProductDetail();
                }}
                className="flex-1 h-12 rounded-full bg-primary-container text-on-primary text-xs font-semibold flex items-center justify-center gap-2 hover:bg-primary transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">shopping_bag</span>
                <span>
                  {lang === 'zh' ? '加入心绪礼盒 · Add to Box' : 'Add to Tasting Box'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. Tasting Box Drawer */}
      {isBoxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex justify-end"
          onClick={() => {
            setBoxOpen(false);
            setOrderConfirmedId(null);
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-surface h-full flex flex-col shadow-2xl"
          >
            <div className="px-6 py-5 border-b border-surface-container-high flex items-center justify-between">
              <div>
                <h2 className="font-headline text-xl text-primary font-medium">
                  {lang === 'zh' ? '我的心绪礼盒' : 'Your Tasting Box'}
                </h2>
                <p className="text-xs text-on-surface-variant">
                  {lang === 'zh'
                    ? '可堆肥植物纤维素包装 · 满 ¥150 顺丰冷链包邮'
                    : 'Compostable plant wrap · Complimentary chilled shipping over ¥150'}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => {
                  setBoxOpen(false);
                  setOrderConfirmedId(null);
                }}
                className="w-10 h-10 rounded-full bg-surface-container-low text-primary flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              {orderConfirmedId ? (
                <div className="my-auto text-center flex flex-col items-center gap-3 p-6 rounded-3xl bg-surface-container-low">
                  <div className="w-14 h-14 rounded-full bg-primary-container text-on-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-[28px]">check</span>
                  </div>
                  <h3 className="font-headline text-xl text-primary font-medium">
                    {lang === 'zh' ? '心绪礼盒已封缄' : 'Tasting Box Confirmed'}
                  </h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {lang === 'zh'
                      ? `订单号 #${orderConfirmedId} · 工坊正在为您手写风味留白卡片，预计24小时内恒温冷链发出。`
                      : `Order #${orderConfirmedId} confirmed — our atelier is hand-packing your bars with chilled care.`}
                  </p>
                  {giftNote && (
                    <div className="w-full p-3 rounded-xl bg-surface text-xs text-primary italic">
                      “{giftNote}”
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setOrderConfirmedId(null);
                      setBoxOpen(false);
                      navigate('products');
                    }}
                    className="mt-2 px-6 py-2.5 rounded-full bg-primary-container text-on-primary text-xs font-semibold cursor-pointer"
                  >
                    {lang === 'zh' ? '继续探索风味' : 'Continue Exploring'}
                  </button>
                </div>
              ) : boxItems.length === 0 ? (
                <div className="my-auto text-center flex flex-col items-center gap-3 py-10">
                  <div className="w-14 h-14 rounded-full bg-surface-container-high text-outline flex items-center justify-center">
                    <span className="material-symbols-outlined text-[26px]">
                      shopping_bag
                    </span>
                  </div>
                  <p className="text-sm font-medium text-primary">
                    {lang === 'zh' ? '心绪礼盒还是空的' : 'Your Tasting Box is empty'}
                  </p>
                  <p className="text-xs text-on-surface-variant max-w-xs">
                    {lang === 'zh'
                      ? '去挑选一块与今天心情共鸣的手工黑巧吧。'
                      : 'Choose a single-origin bar that resonates with your mood today.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setBoxOpen(false);
                      navigate('products');
                    }}
                    className="mt-1 px-5 py-2.5 rounded-full bg-primary-container text-on-primary text-xs font-semibold cursor-pointer"
                  >
                    {lang === 'zh' ? '浏览产品目录' : 'Browse Catalog'}
                  </button>
                </div>
              ) : (
                <>
                  {boxItems.map((item) => {
                    const prod = PRODUCTS.find((p) => p.id === item.productId);
                    if (!prod) return null;
                    return (
                      <div
                        key={item.productId}
                        className="flex gap-3 p-3 rounded-2xl bg-surface-container-lowest shadow-sm"
                      >
                        <div className="w-16 h-20 rounded-xl overflow-hidden bg-surface-container shrink-0">
                          <SafeImage
                            src={prod.image}
                            alt={t(prod.name)}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <span className="text-[10px] text-secondary font-medium">
                              {prod.originSubtitle}
                            </span>
                            <h4 className="text-xs font-semibold text-primary truncate">
                              {t(prod.name)}
                            </h4>
                          </div>
                          <div className="flex items-center justify-between pt-2">
                            <span className="text-sm font-semibold text-primary tabular-nums">
                              ¥{prod.price * item.quantity}
                            </span>
                            <div className="flex items-center gap-2 bg-surface-container-low rounded-full px-2 py-0.5">
                              <button
                                type="button"
                                aria-label="Decrease quantity"
                                onClick={() =>
                                  updateBoxQuantity(item.productId, item.quantity - 1)
                                }
                                className="w-6 h-6 flex items-center justify-center text-primary cursor-pointer"
                              >
                                -
                              </button>
                              <span className="text-xs font-semibold tabular-nums min-w-[16px] text-center">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                aria-label="Increase quantity"
                                onClick={() =>
                                  updateBoxQuantity(item.productId, item.quantity + 1)
                                }
                                className="w-6 h-6 flex items-center justify-center text-primary cursor-pointer"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  <div className="mt-2 p-4 rounded-2xl bg-surface-container-low">
                    <label className="block text-[10px] font-semibold uppercase tracking-wider text-secondary mb-1.5">
                      {lang === 'zh'
                        ? '随盒留白手写卡（选填）'
                        : 'Handwritten Mood Card (Optional)'}
                    </label>
                    <textarea
                      rows={2}
                      value={giftNote}
                      onChange={(e) => setGiftNote(e.target.value)}
                      placeholder={
                        lang === 'zh'
                          ? '写给今天自己的温柔一句话，或赠礼寄语...'
                          : 'A gentle note for yourself or someone dear...'
                      }
                      className="w-full bg-transparent text-xs text-primary placeholder:text-outline focus:outline-none resize-none"
                    />
                  </div>
                </>
              )}
            </div>

            {boxItems.length > 0 && !orderConfirmedId && (
              <div className="p-5 border-t border-surface-container-high bg-surface flex flex-col gap-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-on-surface-variant">
                    {lang === 'zh' ? '礼盒小计' : 'Subtotal'}
                  </span>
                  <span className="font-headline text-xl font-semibold text-primary tabular-nums">
                    ¥{boxSubtotal}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full h-12 rounded-full bg-primary-container text-on-primary text-xs font-semibold flex items-center justify-center gap-2 hover:bg-primary transition-colors cursor-pointer"
                >
                  <span>{lang === 'zh' ? '封缄并确认礼盒订单' : 'Confirm Tasting Box'}</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. Global Search Modal */}
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-start justify-center p-4 pt-16"
          onClick={() => setSearchOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-surface rounded-3xl p-5 shadow-2xl flex flex-col gap-4 max-h-[80vh]"
          >
            <div className="flex items-center gap-2 bg-surface-container-low px-4 py-3 rounded-full">
              <span className="material-symbols-outlined text-outline text-[20px]">
                search
              </span>
              <input
                type="text"
                autoFocus
                value={modalSearch}
                onChange={(e) => setModalSearch(e.target.value)}
                placeholder={
                  lang === 'zh'
                    ? '搜索可可风味、产地、海盐、薰衣草...'
                    : 'Search cocoa bars, origins, sea salt, lavender...'
                }
                className="flex-1 bg-transparent text-xs text-primary placeholder:text-outline focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-outline hover:text-primary cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            <div className="overflow-y-auto flex flex-col gap-2">
              {searchResults.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    openProductDetail(p);
                  }}
                  className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-surface-container-low transition-colors text-left cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-surface-container shrink-0">
                    <SafeImage
                      src={p.image}
                      alt={t(p.name)}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-semibold text-primary truncate">
                      {t(p.name)}
                    </h4>
                    <p className="text-[11px] text-on-surface-variant truncate">
                      {p.originSubtitle} · {t(p.moodBadge)}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-primary tabular-nums">
                    ¥{p.price}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 4. Notifications Modal */}
      {isNotificationsOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-start justify-center p-4 pt-16"
          onClick={() => setNotificationsOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-surface rounded-3xl p-5 shadow-2xl flex flex-col gap-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-lg text-primary font-medium">
                {lang === 'zh' ? '工坊来信与沙龙通知' : 'Atelier Updates'}
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={markAllNotificationsRead}
                  className="text-[11px] text-primary-container font-medium hover:underline cursor-pointer"
                >
                  {lang === 'zh' ? '全部已读' : 'Mark read'}
                </button>
                <button
                  type="button"
                  onClick={() => setNotificationsOpen(false)}
                  className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center text-primary cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">close</span>
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              {notifications.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => {
                    markAllNotificationsRead();
                    setNotificationsOpen(false);
                    if (n.route) navigate(n.route);
                  }}
                  className="text-left p-3.5 rounded-2xl bg-surface-container-low hover:bg-surface-container transition-colors flex flex-col gap-1 cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-primary">{t(n.title)}</span>
                    <span className="text-[10px] text-outline shrink-0">{t(n.time)}</span>
                  </div>
                  <p className="text-[11px] text-on-surface-variant leading-relaxed">
                    {t(n.body)}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 5. Flavor Compass Interactive Quiz Modal */}
      {isCompassOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => {
            setCompassOpen(false);
            setCompassStep(0);
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-surface rounded-3xl p-6 shadow-2xl flex flex-col gap-5"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-secondary">
                ANCOO FLAVOR COMPASS · {compassStep < 3 ? `${compassStep + 1} / 3` : 'MATCH'}
              </span>
              <button
                type="button"
                onClick={() => {
                  setCompassOpen(false);
                  setCompassStep(0);
                }}
                className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center text-primary cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            {compassStep === 0 && (
              <div className="flex flex-col gap-3">
                <h3 className="font-headline text-xl text-primary font-medium">
                  {lang === 'zh'
                    ? '此刻舌尖更渴望哪种香气？'
                    : 'Which aroma calls to you right now?'}
                </h3>
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { id: 'caramel' as const, zh: '焦糖海盐暖香', en: 'Amber Caramel & Salt' },
                    { id: 'floral' as const, zh: '草本薰衣草花韵', en: 'Herbal Lavender' },
                    { id: 'citrus' as const, zh: '清冽柑橘蜜柚', en: 'Bright Yuzu Citrus' },
                    { id: 'smoke' as const, zh: '橡木烟熏深焙', en: 'Smoked Oak Reserve' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setCompassAnswers((a) => ({ ...a, note: opt.id }));
                        setCompassStep(1);
                      }}
                      className="p-3.5 rounded-2xl bg-surface-container-low hover:bg-secondary-container/60 text-left text-xs font-medium text-primary transition-colors cursor-pointer"
                    >
                      {lang === 'zh' ? opt.zh : opt.en}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {compassStep === 1 && (
              <div className="flex flex-col gap-3">
                <h3 className="font-headline text-xl text-primary font-medium">
                  {lang === 'zh'
                    ? '希望这块巧克力带给你什么？'
                    : 'What kind of pause do you need?'}
                </h3>
                <div className="grid grid-cols-2 gap-2.5">
                  {(['tired', 'anxious', 'happy', 'calm'] as MoodKey[]).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => {
                        setCompassAnswers((a) => ({ ...a, mood: m }));
                        setActiveMood(m);
                        setCompassStep(2);
                      }}
                      className="p-3.5 rounded-2xl bg-surface-container-low hover:bg-secondary-container/60 text-left transition-colors cursor-pointer"
                    >
                      <span className="block text-sm font-medium text-primary">
                        {t(MOOD_PROFILES[m].label)}
                      </span>
                      <span className="block text-[11px] text-on-surface-variant mt-0.5">
                        {t(MOOD_PROFILES[m].subLabel)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {compassStep === 2 && (
              <div className="flex flex-col gap-3">
                <h3 className="font-headline text-xl text-primary font-medium">
                  {lang === 'zh'
                    ? '偏好柔和丝滑还是深邃苦甘？'
                    : 'Prefer gentle velvet or deep roast?'}
                </h3>
                <div className="flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setCompassAnswers((a) => ({ ...a, intensity: 'gentle' }));
                      setCompassStep(3);
                    }}
                    className="p-4 rounded-2xl bg-surface-container-low hover:bg-secondary-container/60 text-left cursor-pointer"
                  >
                    <span className="text-sm font-medium text-primary block">
                      {lang === 'zh' ? '58% - 72% 温和丝滑 · 轻甜融化' : '58%–72% Gentle Velvet Melt'}
                    </span>
                    <span className="text-[11px] text-on-surface-variant">
                      {lang === 'zh' ? '保留较多天然花蜜与奶脂顺滑感' : 'Soft finish with delicate sweetness'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCompassAnswers((a) => ({ ...a, intensity: 'deep' }));
                      setCompassStep(3);
                    }}
                    className="p-4 rounded-2xl bg-surface-container-low hover:bg-secondary-container/60 text-left cursor-pointer"
                  >
                    <span className="text-sm font-medium text-primary block">
                      {lang === 'zh' ? '75% - 85% 醇厚深焙 · 浓郁回甘' : '75%–85% Deep Single Origin Roast'}
                    </span>
                    <span className="text-[11px] text-on-surface-variant">
                      {lang === 'zh' ? '低糖纯粹，风味层次饱满悠长' : 'Low sugar, intense cacao resonance'}
                    </span>
                  </button>
                </div>
              </div>
            )}

            {compassStep === 3 && (
              <div className="flex flex-col gap-4">
                <h3 className="font-headline text-xl text-primary font-medium">
                  {lang === 'zh' ? '为你匹配到此刻的风味配方' : 'Your Matched Cacao Pairing'}
                </h3>
                <div className="rounded-2xl bg-surface-container-low p-3.5 flex gap-3 items-center">
                  <div className="w-20 h-24 rounded-xl overflow-hidden shrink-0">
                    <SafeImage
                      src={compassResultProduct.image}
                      alt={t(compassResultProduct.name)}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] text-secondary font-semibold">
                      {compassResultProduct.originSubtitle}
                    </span>
                    <h4 className="text-sm font-semibold text-primary">
                      {t(compassResultProduct.name)}
                    </h4>
                    <p className="text-[11px] text-on-surface-variant line-clamp-2 mt-1">
                      {t(compassResultProduct.description)}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setCompassOpen(false);
                      setCompassStep(0);
                      openProductDetail(compassResultProduct);
                    }}
                    className="flex-1 py-2.5 rounded-full bg-surface-container-high text-primary text-xs font-semibold cursor-pointer"
                  >
                    {lang === 'zh' ? '查看档案' : 'View Notes'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      addToBox(compassResultProduct.id, 1);
                      setCompassOpen(false);
                      setCompassStep(0);
                    }}
                    className="flex-1 py-2.5 rounded-full bg-primary-container text-on-primary text-xs font-semibold cursor-pointer"
                  >
                    {lang === 'zh' ? '加入心绪盒' : 'Add to Box'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 6. Atelier Services Modal (My Space items) */}
      {activeServiceModal && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveServiceModal(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-surface rounded-3xl p-6 shadow-2xl flex flex-col gap-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-secondary">
                ANCOO ATELIER SERVICE
              </span>
              <button
                type="button"
                onClick={() => setActiveServiceModal(null)}
                className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center text-primary cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            {activeServiceModal === 'subscription' && (
              <>
                <h3 className="font-headline text-xl text-primary font-medium">
                  {lang === 'zh' ? '月度心绪订制盒' : 'Monthly Mood Subscription Box'}
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {lang === 'zh'
                    ? '每月1日发出当季庄园限定风味4片装，附带手写节气明信片。4月预告：「春风微酸」冷榨柑橘与白花系列。'
                    : 'Four seasonal single-origin bars shipped on the 1st of every month. April Preview: Cold-Pressed Citrus & White Blossom.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    addToBox('no-06', 1);
                    setActiveServiceModal(null);
                  }}
                  className="w-full py-3 rounded-full bg-primary-container text-on-primary text-xs font-semibold cursor-pointer"
                >
                  {lang === 'zh' ? '将四季探索盒加入礼盒 (¥168)' : 'Add Discovery Box (¥168)'}
                </button>
              </>
            )}

            {activeServiceModal === 'traceability' && (
              <>
                <h3 className="font-headline text-xl text-primary font-medium">
                  {lang === 'zh' ? '大地守护契约证书' : 'Rainforest Canopy Contract'}
                </h3>
                <div className="p-4 rounded-2xl bg-surface-container-low space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">
                      {lang === 'zh' ? '守护人' : 'Steward'}
                    </span>
                    <span className="font-semibold text-primary">Clara 林深</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">
                      {lang === 'zh' ? '契约编号' : 'Batch ID'}
                    </span>
                    <span className="font-mono font-semibold text-primary">EC-2025-VIC-07</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">
                      {lang === 'zh' ? '守护林区' : 'Protected Area'}
                    </span>
                    <span className="font-semibold text-primary">
                      1.2 ㎡ · Hacienda Victoria
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveServiceModal(null);
                    navigate('origin');
                  }}
                  className="w-full py-3 rounded-full bg-primary-container text-on-primary text-xs font-semibold cursor-pointer"
                >
                  {lang === 'zh' ? '前往溯源与慢工页面' : 'Explore Origin & Craft'}
                </button>
              </>
            )}

            {activeServiceModal === 'salon' && (
              <>
                <h3 className="font-headline text-xl text-primary font-medium">
                  {lang === 'zh' ? '上海 · ANCOO 慢工品鉴沙龙' : 'Shanghai Slow-Craft Tasting Salon'}
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {lang === 'zh'
                    ? '周六 14:30 - 16:00 · 愚园路静谧工坊。包含单品可可石磨参观、三款风土盲品与60秒静心导引。'
                    : 'Saturday 14:30–16:00 · Yuyuan Rd Atelier. Includes stone-conch tour, 3-origin tasting flight, and guided pause.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSalonReserved(!salonReserved);
                    showToast(
                      !salonReserved
                        ? { zh: '已为您保留周六下午私享席位', en: 'Saturday salon seat reserved' }
                        : { zh: '已取消沙龙席位预约', en: 'Salon reservation cancelled' },
                    );
                    setActiveServiceModal(null);
                  }}
                  className="w-full py-3 rounded-full bg-primary-container text-on-primary text-xs font-semibold cursor-pointer"
                >
                  {salonReserved
                    ? lang === 'zh'
                      ? '取消席位预约'
                      : 'Cancel Reservation'
                    : lang === 'zh'
                      ? '确认预约我的私享名额'
                      : 'Reserve My Private Seat'}
                </button>
              </>
            )}

            {activeServiceModal === 'settings' && (
              <>
                <h3 className="font-headline text-xl text-primary font-medium">
                  {lang === 'zh' ? '心绪提醒与关怀设置' : 'Care & Language Settings'}
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3.5 rounded-2xl bg-surface-container-low">
                    <div>
                      <span className="text-xs font-semibold text-primary block">
                        {lang === 'zh' ? '每日 15:00 呼吸留白提醒' : 'Daily 15:00 Pause Reminder'}
                      </span>
                      <span className="text-[11px] text-on-surface-variant">
                        {lang === 'zh' ? '提醒自己停下来喘一口气' : 'Gentle afternoon breath prompt'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDailyReminderEnabled(!dailyReminderEnabled)}
                      className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold cursor-pointer ${
                        dailyReminderEnabled
                          ? 'bg-primary-container text-on-primary'
                          : 'bg-surface-container-high text-on-surface-variant'
                      }`}
                    >
                      {dailyReminderEnabled
                        ? lang === 'zh'
                          ? '已开启'
                          : 'On'
                        : lang === 'zh'
                          ? '已关闭'
                          : 'Off'}
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-3.5 rounded-2xl bg-surface-container-low">
                    <span className="text-xs font-semibold text-primary">
                      {lang === 'zh' ? '界面语言 / Language' : 'Display Language'}
                    </span>
                    <div className="flex gap-1 bg-surface-container-high p-0.5 rounded-full">
                      <button
                        type="button"
                        onClick={() => setLang('zh')}
                        className={`px-3 py-1 rounded-full text-[11px] font-semibold cursor-pointer ${
                          lang === 'zh' ? 'bg-primary-container text-on-primary' : 'text-on-surface-variant'
                        }`}
                      >
                        中文
                      </button>
                      <button
                        type="button"
                        onClick={() => setLang('en')}
                        className={`px-3 py-1 rounded-full text-[11px] font-semibold cursor-pointer ${
                          lang === 'en' ? 'bg-primary-container text-on-primary' : 'text-on-surface-variant'
                        }`}
                      >
                        EN
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* 7. Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-[60] bg-primary/95 text-on-primary px-4 py-2.5 rounded-full text-xs font-medium shadow-xl flex items-center gap-2 whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-[17px] text-secondary-container">
            done
          </span>
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  );
};
