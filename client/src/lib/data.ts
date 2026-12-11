export const CATEGORIES = [
  "Website",
  "UI/UX",
  "Dashboard",
  "Mobile App",
  "Branding",
  "Illustration",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const PLATFORMS = [
  "Dribbble",
  "Behance",
  "Pinterest",
  "Instagram",
  "LinkedIn",
  "Website",
] as const;

export type Platform = (typeof PLATFORMS)[number];

export interface Collection {
  id: string;
  name: string;
  description: string;
}

export interface Bookmark {
  id: string;
  title: string;
  url: string;
  platform: Platform;
  category: Category;
  collectionId: string;
  cover?: string;
  coverTone: number;
  favorite: boolean;
  savedAt: string;
}

export interface AppData {
  bookmarks: Bookmark[];
  collections: Collection[];
}

export const COVER_TONES: string[] = [
  "linear-gradient(135deg,#c7d2fe 0%,#a5b4fc 48%,#818cf8 100%)",
  "linear-gradient(135deg,#fde68a 0%,#fca5a5 52%,#f472b6 100%)",
  "linear-gradient(135deg,#99f6e4 0%,#5eead4 45%,#38bdf8 100%)",
  "linear-gradient(135deg,#1e1b4b 0%,#4338ca 55%,#7c3aed 100%)",
  "linear-gradient(135deg,#fed7aa 0%,#fb923c 50%,#ef4444 100%)",
  "linear-gradient(135deg,#f5d0fe 0%,#c084fc 50%,#8b5cf6 100%)",
  "linear-gradient(135deg,#bbf7d0 0%,#4ade80 48%,#0d9488 100%)",
  "linear-gradient(135deg,#e2e8f0 0%,#94a3b8 45%,#475569 100%)",
  "linear-gradient(135deg,#ffe4e6 0%,#fda4af 45%,#e11d48 100%)",
  "linear-gradient(135deg,#cffafe 0%,#67e8f9 45%,#0e7490 100%)",
];

export const PLATFORM_META: Record<Platform, { monogram: string; color: string }> = {
  Dribbble: { monogram: "Dr", color: "#ea4c89" },
  Behance: { monogram: "Bē", color: "#1769ff" },
  Pinterest: { monogram: "P", color: "#e60023" },
  Instagram: { monogram: "Ig", color: "#c13584" },
  LinkedIn: { monogram: "in", color: "#0a66c2" },
  Website: { monogram: "W", color: "#334155" },
};

const COLLECTIONS: Collection[] = [
  { id: "portfolio", name: "Portfolio inspiration", description: "Layouts and case studies worth a second look." },
  { id: "product", name: "Product design", description: "Patterns for real product surfaces." },
  { id: "brand", name: "Brand systems", description: "Identity, type and colour references." },
  { id: "dashboards", name: "SaaS dashboards", description: "Data-dense screens that still breathe." },
  { id: "mobile", name: "Mobile patterns", description: "Flows, gestures and small-screen craft." },
];

const BOOKMARKS: Bookmark[] = [
  {
    id: "bm-orbit",
    title: "Orbit — analytics dashboard",
    url: "https://dribbble.com/shots/orbit-analytics-dashboard",
    platform: "Dribbble",
    category: "Dashboard",
    collectionId: "dashboards",
    coverTone: 3,
    favorite: true,
    savedAt: "2026-12-09T10:20:00.000Z",
  },
  {
    id: "bm-mono",
    title: "Studio Mono — portfolio",
    url: "https://www.behance.net/gallery/studio-mono-portfolio",
    platform: "Behance",
    category: "UI/UX",
    collectionId: "portfolio",
    coverTone: 0,
    favorite: false,
    savedAt: "2026-12-08T15:05:00.000Z",
  },
  {
    id: "bm-quiet",
    title: "Quiet grid — editorial layout",
    url: "https://dribbble.com/shots/quiet-grid-editorial",
    platform: "Dribbble",
    category: "Website",
    collectionId: "portfolio",
    coverTone: 1,
    favorite: true,
    savedAt: "2026-12-07T09:40:00.000Z",
  },
  {
    id: "bm-teardown",
    title: "SaaS pricing page teardown",
    url: "https://www.linkedin.com/posts/saas-pricing-teardown",
    platform: "LinkedIn",
    category: "Website",
    collectionId: "product",
    coverTone: 8,
    favorite: false,
    savedAt: "2026-12-06T17:12:00.000Z",
  },
  {
    id: "bm-coffee",
    title: "Coffee brand identity",
    url: "https://www.behance.net/gallery/coffee-brand-identity",
    platform: "Behance",
    category: "Branding",
    collectionId: "brand",
    coverTone: 4,
    favorite: false,
    savedAt: "2026-12-05T11:30:00.000Z",
  },
  {
    id: "bm-banking",
    title: "Mobile banking flows",
    url: "https://www.pinterest.com/pin/mobile-banking-flows",
    platform: "Pinterest",
    category: "Mobile App",
    collectionId: "mobile",
    coverTone: 5,
    favorite: true,
    savedAt: "2026-12-04T08:55:00.000Z",
  },
  {
    id: "bm-type",
    title: "Type in motion — moodboard",
    url: "https://www.pinterest.com/pin/type-in-motion",
    platform: "Pinterest",
    category: "Illustration",
    collectionId: "portfolio",
    coverTone: 2,
    favorite: false,
    savedAt: "2026-12-03T14:18:00.000Z",
  },
  {
    id: "bm-systems",
    title: "Design systems checklist",
    url: "https://www.instagram.com/p/design-systems-checklist",
    platform: "Instagram",
    category: "UI/UX",
    collectionId: "product",
    coverTone: 9,
    favorite: false,
    savedAt: "2026-12-02T19:02:00.000Z",
  },
  {
    id: "bm-challenge",
    title: "30-day UI challenge",
    url: "https://www.instagram.com/p/30-day-ui-challenge",
    platform: "Instagram",
    category: "UI/UX",
    collectionId: "portfolio",
    coverTone: 6,
    favorite: true,
    savedAt: "2026-12-01T07:45:00.000Z",
  },
  {
    id: "bm-linear",
    title: "Linear-style dashboard clone",
    url: "https://dribbble.com/shots/linear-style-dashboard",
    platform: "Dribbble",
    category: "Dashboard",
    collectionId: "dashboards",
    coverTone: 7,
    favorite: false,
    savedAt: "2026-11-29T12:10:00.000Z",
  },
];

export function seedData(): AppData {
  return {
    collections: COLLECTIONS.map((collection) => ({ ...collection })),
    bookmarks: BOOKMARKS.map((bookmark) => ({ ...bookmark })),
  };
}
