import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import {
  INITIAL_JOURNALS,
  INITIAL_NOTIFICATIONS,
  PRODUCTS,
} from '../data/ancooData';
import {
  AppNotification,
  AppRoute,
  BilingualText,
  JournalEntry,
  Language,
  MoodKey,
  Product,
  ProductCategory,
  TastingBoxItem,
} from '../types';

export type AtelierServiceType = 'subscription' | 'traceability' | 'salon' | 'settings' | null;

interface AncooContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (text: BilingualText) => string;

  route: AppRoute;
  previousRoute: AppRoute;
  navigate: (to: AppRoute) => void;

  activeMood: MoodKey;
  setActiveMood: (mood: MoodKey) => void;

  favorites: string[];
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;

  tastedIds: string[];
  markTasted: (productId: string) => void;

  boxItems: TastingBoxItem[];
  addToBox: (productId: string, qty?: number) => void;
  updateBoxQuantity: (productId: string, qty: number) => void;
  clearBox: () => void;
  boxTotalCount: number;
  boxSubtotal: number;

  journals: JournalEntry[];
  totalJournalCount: number;
  addJournalEntry: (entry: Omit<JournalEntry, 'id'>) => void;

  mindfulPauses: number;
  incrementMindfulPauses: () => void;

  soundPlaying: boolean;
  toggleSound: () => void;

  notifications: AppNotification[];
  unreadCount: number;
  markAllNotificationsRead: () => void;

  // Modals & Drawers
  selectedProduct: Product | null;
  openProductDetail: (product: Product) => void;
  closeProductDetail: () => void;

  isBoxOpen: boolean;
  setBoxOpen: (open: boolean) => void;

  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;

  isNotificationsOpen: boolean;
  setNotificationsOpen: (open: boolean) => void;

  isCompassOpen: boolean;
  setCompassOpen: (open: boolean) => void;

  activeServiceModal: AtelierServiceType;
  setActiveServiceModal: (type: AtelierServiceType) => void;

  // Products catalog filter state (for deep-linking from other pages)
  catalogCategory: ProductCategory;
  setCatalogCategory: (cat: ProductCategory) => void;

  // Daily reminder & preference settings
  dailyReminderEnabled: boolean;
  setDailyReminderEnabled: (v: boolean) => void;
  salonReserved: boolean;
  setSalonReserved: (v: boolean) => void;

  // Toast
  toastMessage: string | null;
  showToast: (msg: string | BilingualText) => void;
}

const AncooContext = createContext<AncooContextValue | null>(null);

const STORAGE_KEY = 'ancoo_app_state_v1';

export const AncooProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.lang === 'zh' || parsed.lang === 'en') return parsed.lang;
      }
    } catch {
      // ignore storage errors
    }
    return 'zh';
  });

  const [route, setRoute] = useState<AppRoute>('splash');
  const [previousRoute, setPreviousRoute] = useState<AppRoute>('home');
  const [activeMood, setActiveMood] = useState<MoodKey>('happy');

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.favorites)) return parsed.favorites;
      }
    } catch {
      // ignore
    }
    return ['no-01', 'no-04', 'no-05'];
  });

  const [tastedIds, setTastedIds] = useState<string[]>(['no-01', 'no-02', 'no-03', 'no-04', 'no-05', 'no-06']);

  const [boxItems, setBoxItems] = useState<TastingBoxItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.boxItems)) return parsed.boxItems;
      }
    } catch {
      // ignore
    }
    return [{ productId: 'no-03', quantity: 1 }];
  });

  const [journals, setJournals] = useState<JournalEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.journals) && parsed.journals.length > 0) return parsed.journals;
      }
    } catch {
      // ignore
    }
    return INITIAL_JOURNALS;
  });

  const [mindfulPauses, setMindfulPauses] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed.mindfulPauses === 'number') return parsed.mindfulPauses;
      }
    } catch {
      // ignore
    }
    return 28;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);
  const [dailyReminderEnabled, setDailyReminderEnabled] = useState(true);
  const [salonReserved, setSalonReserved] = useState(false);

  // Modals
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isBoxOpen, setBoxOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isNotificationsOpen, setNotificationsOpen] = useState(false);
  const [isCompassOpen, setCompassOpen] = useState(false);
  const [activeServiceModal, setActiveServiceModal] = useState<AtelierServiceType>(null);
  const [catalogCategory, setCatalogCategory] = useState<ProductCategory>('all');

  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Ambient Sound via Web Audio API
  const [soundPlaying, setSoundPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          lang,
          favorites,
          boxItems,
          journals,
          mindfulPauses,
        }),
      );
    } catch {
      // ignore storage quota errors
    }
  }, [lang, favorites, boxItems, journals, mindfulPauses]);

  const t = useCallback((text: BilingualText) => text[lang], [lang]);

  const showToast = useCallback(
    (msg: string | BilingualText) => {
      const resolved = typeof msg === 'string' ? msg : msg[lang];
      setToastMessage(resolved);
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      toastTimerRef.current = window.setTimeout(() => {
        setToastMessage(null);
      }, 2400);
    },
    [lang],
  );

  const setLang = useCallback((newLang: Language) => {
    setLangState(newLang);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'zh' ? 'en' : 'zh'));
  }, []);

  const navigate = useCallback(
    (to: AppRoute) => {
      setRoute((current) => {
        if (current !== to && current !== 'origin') {
          setPreviousRoute(current);
        }
        return to;
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [],
  );

  const toggleFavorite = useCallback(
    (productId: string) => {
      setFavorites((prev) => {
        const exists = prev.includes(productId);
        const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
        showToast(
          exists
            ? { zh: '已从心绪珍藏清单中移除', en: 'Removed from your tasting wishlist' }
            : { zh: '已珍藏至您的品鉴心绪单', en: 'Saved to your tasting wishlist' },
        );
        return next;
      });
    },
    [showToast],
  );

  const isFavorite = useCallback((productId: string) => favorites.includes(productId), [favorites]);

  const markTasted = useCallback((productId: string) => {
    setTastedIds((prev) => (prev.includes(productId) ? prev : [...prev, productId]));
  }, []);

  const addToBox = useCallback(
    (productId: string, qty = 1) => {
      setBoxItems((prev) => {
        const existing = prev.find((item) => item.productId === productId);
        if (existing) {
          return prev.map((item) =>
            item.productId === productId ? { ...item, quantity: item.quantity + qty } : item,
          );
        }
        return [...prev, { productId, quantity: qty }];
      });
      const product = PRODUCTS.find((p) => p.id === productId);
      showToast({
        zh: `已将 ${product ? product.code : ''} 加入心绪礼盒`,
        en: `Added ${product ? product.code : 'item'} to your Tasting Box`,
      });
    },
    [showToast],
  );

  const updateBoxQuantity = useCallback((productId: string, qty: number) => {
    if (qty <= 0) {
      setBoxItems((prev) => prev.filter((item) => item.productId !== productId));
    } else {
      setBoxItems((prev) =>
        prev.map((item) => (item.productId === productId ? { ...item, quantity: qty } : item)),
      );
    }
  }, []);

  const clearBox = useCallback(() => {
    setBoxItems([]);
  }, []);

  const boxTotalCount = boxItems.reduce((sum, item) => sum + item.quantity, 0);
  const boxSubtotal = boxItems.reduce((sum, item) => {
    const product = PRODUCTS.find((p) => p.id === item.productId);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  const addJournalEntry = useCallback(
    (entry: Omit<JournalEntry, 'id'>) => {
      const newEntry: JournalEntry = {
        ...entry,
        id: `j-${Date.now()}`,
      };
      setJournals((prev) => [newEntry, ...prev]);
      showToast(
        entry.isPrivateOnly
          ? { zh: '此刻留白已温柔安放', en: 'Saved as a quiet private thought' }
          : { zh: '已存入个人心绪档案 · My Space', en: 'Archived to your My Space journal' },
      );
    },
    [showToast],
  );

  const totalJournalCount = 12 + journals.length; // Starts at 14 with 2 featured entries

  const incrementMindfulPauses = useCallback(() => {
    setMindfulPauses((prev) => prev + 1);
  }, []);

  const toggleSound = useCallback(() => {
    setSoundPlaying((prev) => {
      const next = !prev;
      try {
        if (next) {
          const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
          if (!audioCtxRef.current && AudioCtx) {
            const ctx = new AudioCtx();
            const masterGain = ctx.createGain();
            masterGain.gain.value = 0.03;
            masterGain.connect(ctx.destination);

            // Warm meditative Fmaj7 pad frequencies
            [174.61, 220.0, 261.63, 329.63].forEach((freq) => {
              const osc = ctx.createOscillator();
              osc.type = 'sine';
              osc.frequency.value = freq;
              const oscGain = ctx.createGain();
              oscGain.gain.value = 0.25;
              osc.connect(oscGain);
              oscGain.connect(masterGain);
              osc.start();
            });

            audioCtxRef.current = ctx;
            gainNodeRef.current = masterGain;
          } else if (audioCtxRef.current && gainNodeRef.current) {
            if (audioCtxRef.current.state === 'suspended') {
              audioCtxRef.current.resume();
            }
            gainNodeRef.current.gain.setTargetAtTime(0.03, audioCtxRef.current.currentTime, 0.3);
          }
          showToast({ zh: '已开启可可工坊环境音', en: 'Ambient cacao soundscape on' });
        } else {
          if (audioCtxRef.current && gainNodeRef.current) {
            gainNodeRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.2);
          }
          showToast({ zh: '环境音已静音', en: 'Ambient sound muted' });
        }
      } catch {
        // Fallback if Web Audio is restricted
      }
      return next;
    });
  }, [showToast]);

  const unreadCount = notifications.filter((n) => n.unread).length;
  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  }, []);

  const openProductDetail = useCallback((product: Product) => {
    setSelectedProduct(product);
  }, []);

  const closeProductDetail = useCallback(() => {
    setSelectedProduct(null);
  }, []);

  return (
    <AncooContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        t,
        route,
        previousRoute,
        navigate,
        activeMood,
        setActiveMood,
        favorites,
        toggleFavorite,
        isFavorite,
        tastedIds,
        markTasted,
        boxItems,
        addToBox,
        updateBoxQuantity,
        clearBox,
        boxTotalCount,
        boxSubtotal,
        journals,
        totalJournalCount,
        addJournalEntry,
        mindfulPauses,
        incrementMindfulPauses,
        soundPlaying,
        toggleSound,
        notifications,
        unreadCount,
        markAllNotificationsRead,
        selectedProduct,
        openProductDetail,
        closeProductDetail,
        isBoxOpen,
        setBoxOpen,
        isSearchOpen,
        setSearchOpen,
        isNotificationsOpen,
        setNotificationsOpen,
        isCompassOpen,
        setCompassOpen,
        activeServiceModal,
        setActiveServiceModal,
        catalogCategory,
        setCatalogCategory,
        dailyReminderEnabled,
        setDailyReminderEnabled,
        salonReserved,
        setSalonReserved,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </AncooContext.Provider>
  );
};

export function useAncoo(): AncooContextValue {
  const ctx = useContext(AncooContext);
  if (!ctx) throw new Error('useAncoo must be used within AncooProvider');
  return ctx;
}
