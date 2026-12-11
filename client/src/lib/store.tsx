import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { seedData, type AppData, type Bookmark, type Category } from "./data";
import { detectPlatform } from "./utils";

export type VariantId = "current" | "aurora" | "editorial" | "mono";

export interface VariantMeta {
  id: VariantId;
  name: string;
  note: string;
  swatch: string;
}

export const VARIANTS: VariantMeta[] = [
  { id: "current", name: "Current", note: "The existing LinkNest look", swatch: "#4f46e5" },
  { id: "aurora", name: "Aurora", note: "Dark glass, violet glow", swatch: "#8b7cff" },
  { id: "editorial", name: "Editorial", note: "Warm paper, serif display", swatch: "#ad4a25" },
  { id: "mono", name: "Swiss", note: "Hard edges, high contrast", swatch: "#2447ff" },
];

export interface AddBookmarkInput {
  title: string;
  url: string;
  category: Category;
  collectionId: string;
  cover?: string;
  coverTone: number;
}

interface PreviewState {
  active: boolean;
  variant: VariantId;
  device: "desktop" | "mobile";
}

interface AppContextValue extends AppData {
  preview: PreviewState;
  appliedVariant: VariantId;
  addOpen: boolean;
  openAdd: () => void;
  closeAdd: () => void;
  addBookmark: (input: AddBookmarkInput) => void;
  toggleFavorite: (id: string) => void;
  startPreview: () => void;
  exitPreview: () => void;
  applyPreview: () => void;
  setPreviewVariant: (variant: VariantId) => void;
  setPreviewDevice: (device: PreviewState["device"]) => void;
}

const DATA_KEY = "linknest.data.v1";
const THEME_KEY = "linknest.theme.v1";

const AppContext = createContext<AppContextValue | null>(null);

function isVariantId(value: string | null): value is VariantId {
  return value === "current" || value === "aurora" || value === "editorial" || value === "mono";
}

function loadData(): AppData {
  try {
    const raw = localStorage.getItem(DATA_KEY);
    if (!raw) return seedData();
    const parsed = JSON.parse(raw) as Partial<AppData>;
    if (!Array.isArray(parsed.bookmarks) || !Array.isArray(parsed.collections)) return seedData();
    return { bookmarks: parsed.bookmarks as Bookmark[], collections: parsed.collections };
  } catch {
    return seedData();
  }
}

function loadTheme(): VariantId {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (isVariantId(stored)) return stored;
  } catch {
    /* ignore storage errors */
  }
  return "aurora";
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(loadData);
  const [appliedVariant, setAppliedVariant] = useState<VariantId>(loadTheme);
  const [preview, setPreview] = useState<PreviewState>({ active: false, variant: "current", device: "desktop" });
  const [addOpen, setAddOpen] = useState(false);
  const snapshot = useRef<AppData | null>(null);

  const effectiveVariant: VariantId = preview.active ? preview.variant : appliedVariant;

  useEffect(() => {
    document.documentElement.dataset.variant = effectiveVariant;
  }, [effectiveVariant]);

  useEffect(() => {
    try {
      localStorage.setItem(THEME_KEY, appliedVariant);
    } catch {
      /* ignore storage errors */
    }
  }, [appliedVariant]);

  // Preview content is sandboxed: nothing is written while preview mode is on.
  useEffect(() => {
    if (preview.active) return;
    try {
      localStorage.setItem(DATA_KEY, JSON.stringify(data));
    } catch {
      /* ignore storage errors */
    }
  }, [data, preview.active]);

  const openAdd = useCallback(() => setAddOpen(true), []);
  const closeAdd = useCallback(() => setAddOpen(false), []);

  const addBookmark = useCallback((input: AddBookmarkInput) => {
    const bookmark: Bookmark = {
      id: `bm-${Math.random().toString(36).slice(2, 9)}`,
      title: input.title,
      url: input.url,
      platform: detectPlatform(input.url),
      category: input.category,
      collectionId: input.collectionId,
      cover: input.cover,
      coverTone: input.coverTone,
      favorite: false,
      savedAt: new Date().toISOString(),
    };
    setData((current) => ({ ...current, bookmarks: [bookmark, ...current.bookmarks] }));
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setData((current) => ({
      ...current,
      bookmarks: current.bookmarks.map((bookmark) =>
        bookmark.id === id ? { ...bookmark, favorite: !bookmark.favorite } : bookmark,
      ),
    }));
  }, []);

  const startPreview = useCallback(() => {
    snapshot.current = data;
    setPreview((current) => ({ active: true, variant: appliedVariant, device: current.device }));
  }, [data, appliedVariant]);

  const restoreSnapshot = useCallback(() => {
    if (snapshot.current) setData(snapshot.current);
    snapshot.current = null;
  }, []);

  const exitPreview = useCallback(() => {
    restoreSnapshot();
    setPreview((current) => ({ ...current, active: false }));
  }, [restoreSnapshot]);

  const applyPreview = useCallback(() => {
    setAppliedVariant(preview.variant);
    restoreSnapshot();
    setPreview((current) => ({ ...current, active: false }));
  }, [preview.variant, restoreSnapshot]);

  const setPreviewVariant = useCallback((variant: VariantId) => {
    setPreview((current) => ({ ...current, variant }));
  }, []);

  const setPreviewDevice = useCallback((device: PreviewState["device"]) => {
    setPreview((current) => ({ ...current, device }));
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      bookmarks: data.bookmarks,
      collections: data.collections,
      preview,
      appliedVariant,
      addOpen,
      openAdd,
      closeAdd,
      addBookmark,
      toggleFavorite,
      startPreview,
      exitPreview,
      applyPreview,
      setPreviewVariant,
      setPreviewDevice,
    }),
    [
      data,
      preview,
      appliedVariant,
      addOpen,
      openAdd,
      closeAdd,
      addBookmark,
      toggleFavorite,
      startPreview,
      exitPreview,
      applyPreview,
      setPreviewVariant,
      setPreviewDevice,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used inside AppProvider");
  return context;
}

