export const COOKIE_NAME = "app_session_id";
export const ONE_YEAR_MS = 1000 * 60 * 60 * 24 * 365;

/**
 * Ink Painting Gallery - Categories Configuration
 * 十個水墨國畫創作類別
 */

export const CATEGORIES = [
  {
    id: 'landscape',
    name: '山水畫',
    description: '山水風景創作',
    slug: 'landscape',
    icon: '⛰️'
  },
  {
    id: 'flowers',
    name: '花卉畫',
    description: '花鳥花卉創作',
    slug: 'flowers',
    icon: '🌸'
  },
  {
    id: 'birds',
    name: '鳥類畫',
    description: '飛鳥禽類創作',
    slug: 'birds',
    icon: '🦅'
  },
  {
    id: 'animals',
    name: '動物畫',
    description: '走獸動物創作',
    slug: 'animals',
    icon: '🐯'
  },
  {
    id: 'figures',
    name: '人物畫',
    description: '人物肖像創作',
    slug: 'figures',
    icon: '👤'
  },
  {
    id: 'calligraphy',
    name: '書法篆刻',
    description: '書法篆刻藝術',
    slug: 'calligraphy',
    icon: '✍️'
  },
  {
    id: 'plum-orchid-bamboo-chrysanthemum',
    name: '梅蘭竹菊',
    description: '四君子創作',
    slug: 'plum-orchid-bamboo-chrysanthemum',
    icon: '🎋'
  },
  {
    id: 'still-life',
    name: '靜物畫',
    description: '靜物寫生創作',
    slug: 'still-life',
    icon: '🍇'
  },
  {
    id: 'abstract',
    name: '抽象創作',
    description: '現代抽象創作',
    slug: 'abstract',
    icon: '🎨'
  },
  {
    id: 'techniques',
    name: '技法教學',
    description: '水墨技法教程',
    slug: 'techniques',
    icon: '🖌️'
  }
] as const;

export type CategoryId = typeof CATEGORIES[number]['id'];

export function getCategoryById(id: string) {
  return CATEGORIES.find(cat => cat.id === id);
}

export function getCategoryBySlug(slug: string) {
  return CATEGORIES.find(cat => cat.slug === slug);
}
