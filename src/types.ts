export type Language = 'zh' | 'en';

export type AppRoute = 'splash' | 'home' | 'products' | 'mood' | 'story' | 'origin' | 'my';

export type MoodKey = 'tired' | 'anxious' | 'happy' | 'calm';

export type ProductCategory = 'all' | 'relax' | 'estate' | 'moodbox';

export interface BilingualText {
  zh: string;
  en: string;
}

export interface Product {
  id: string;
  code: string;
  name: BilingualText;
  originSubtitle: string;
  moodBadge: BilingualText;
  categories: Exclude<ProductCategory, 'all'>[];
  price: number;
  weight: BilingualText;
  tags: BilingualText[];
  sensoryDepth: number; // out of 10
  acidity: number; // out of 10
  roast: number; // out of 10
  floral: number; // out of 10
  description: BilingualText;
  storyNote: BilingualText;
  pairedMood: MoodKey;
  image: string;
  limitedBadge?: BilingualText;
  rating: number;
  tastedCount: number;
}

export interface MoodProfile {
  key: MoodKey;
  icon: string;
  label: BilingualText;
  subLabel: BilingualText;
  homeWhisper: BilingualText;
  reflectionTitleCn: string;
  reflectionTitleEn: string;
  reflectionBody: BilingualText;
  recommendedProductId: string;
  cocoaTitle: BilingualText;
  cocoaDesc: BilingualText;
  cocoaTags: BilingualText[];
  originTag: string;
  batchTag: string;
  image: string;
}

export interface OriginTerroir {
  id: 'ecuador' | 'madagascar' | 'peru';
  tabLabel: BilingualText;
  estateBadge: string;
  forestLabel: BilingualText;
  image: string;
  specs: {
    climate: BilingualText;
    variety: BilingualText;
    flavor: BilingualText;
    pledge: BilingualText;
  };
  evaluationSummary: BilingualText;
  metrics: {
    label: BilingualText;
    score: number;
  }[];
  hashtags: BilingualText[];
  batchCode: string;
  ctaLabel: BilingualText;
}

export interface JournalEntry {
  id: string;
  timeLabel: BilingualText;
  feelingTag: BilingualText;
  feelingIcon: string;
  quote: string;
  pairedProduct: BilingualText;
  pairedProductImage: string;
  isPrivateOnly?: boolean;
}

export interface TastingBoxItem {
  productId: string;
  quantity: number;
}

export interface AppNotification {
  id: string;
  title: BilingualText;
  body: BilingualText;
  time: BilingualText;
  route?: AppRoute;
  unread: boolean;
}
