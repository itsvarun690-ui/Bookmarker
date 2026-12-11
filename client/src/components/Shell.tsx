import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import {
  Add,
  Category,
  Element3,
  Eye,
  Folder2,
  Heart,
  Home,
  Logout,
} from "iconsax-react";
import { CATEGORIES } from "@/lib/data";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";
import { AddBookmarkDialog } from "./AddBookmarkDialog";
import { Avatar, Button, Logo } from "./ui";

function useNarrow() {
  const [narrow, setNarrow] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(max-width: 1023px)").matches,
  );
  useEffect(() => {
    const query = window.matchMedia("(max-width: 1023px)");
    const handler = () => setNarrow(query.matches);
    query.addEventListener("change", handler);
    return () => query.removeEventListener("change", handler);
  }, []);
  return narrow;
}

export function Shell({ children }: { children: ReactNode }) {
  const { bookmarks, collections, openAdd, startPreview, preview, appliedVariant } = useApp();
  const [location] = useLocation();
  const narrow = useNarrow();
  const isMobile = narrow || (preview.active && preview.device === "mobile");

  const favorites = bookmarks.filter((bookmark) => bookmark.favorite).length;
  const countFor = (id: string) => bookmarks.filter((bookmark) => bookmark.collectionId === id).length;
  const appliedName = appliedVariant === "current" ? "Current" : appliedVariant[0].toUpperCase() + appliedVariant.slice(1);

  return (
    <div className="@container min-h-[100dvh]">
      {isMobile ? (
        <header className="app-bar sticky top-0 z-40 flex items-center justify-between px-4 py-2.5">
          <Logo />
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" onClick={startPreview} aria-label="Preview redesign">
              <Eye color="currentColor" size={19} />
            </Button>
            <Button variant="primary" size="icon" onClick={openAdd} aria-label="Save a link">
              <Add color="currentColor" size={20} />
            </Button>
          </div>
        </header>
      ) : null}

      <div className={isMobile ? "px-3 pb-4 pt-3" : "mx-auto flex w-full max-w-[1440px] gap-5 px-6 py-6"}>
        {!isMobile ? (
          <aside className="sidebar sticky top-6 flex h-[calc(100dvh-3rem)] w-[256px] shrink-0 flex-col p-3.5">
            <div className="px-1.5 pt-1">
              <Logo />
            </div>

            <Button variant="primary" className="mt-4 w-full" onClick={openAdd}>
              <Add color="currentColor" size={17} /> Save a link
            </Button>

            <div className="mt-4 flex-1 overflow-y-auto no-scrollbar">
              <nav className="flex flex-col gap-0.5" aria-label="Main">
                <NavItem href="/app" active={location === "/app"} icon={<Home color="currentColor" size={18} />} label="Overview" />
                <NavItem
                  href="/app/library"
                  active={location === "/app/library"}
                  icon={<Element3 color="currentColor" size={18} />}
                  label="All bookmarks"
                  badge={bookmarks.length}
                />
                <NavItem
                  href="/app/favorites"
                  active={location === "/app/favorites"}
                  icon={<Heart color="currentColor" size={18} />}
                  label="Favorites"
                  badge={favorites}
                />
              </nav>

              <div className="mt-5 flex items-center justify-between px-1.5 pb-1.5">
                <span className="eyebrow">Collections</span>
                <Link href="/app/collections" className="text-[11px] font-medium text-[var(--muted)] hover:text-[var(--ink)]">
                  View all
                </Link>
              </div>

              <div className="flex flex-col gap-0.5">
                {collections.map((collection) => (
                  <Link
                    key={collection.id}
                    href={`/app/collections/${collection.id}`}
                    className="nav-item"
                    data-active={location === `/app/collections/${collection.id}`}
                  >
                    <Folder2 color="currentColor" size={17} />
                    <span className="truncate">{collection.name}</span>
                    <span className="ml-auto text-[11px] tabular-nums text-[var(--muted)]">{countFor(collection.id)}</span>
                  </Link>
                ))}
              </div>

              <div className="mt-5 px-1.5 pb-1.5">
                <span className="eyebrow">Browse</span>
              </div>
              <NavItem
                href="/app/categories"
                active={location.startsWith("/app/categories")}
                icon={<Category color="currentColor" size={18} />}
                label="Categories"
              />
            </div>

            <div className="mt-3 border-t border-[var(--line)] pt-3">
              <Button variant="outline" className="w-full justify-start text-[13px]" onClick={startPreview}>
                <Eye color="currentColor" size={16} /> Preview redesign
                {appliedVariant !== "current" ? (
                  <span className="ml-auto rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent)]">
                    {appliedName}
                  </span>
                ) : null}
              </Button>

              <div className="mt-2 flex items-center gap-2.5 px-1.5 py-1.5">
                <Avatar />
                <div className="min-w-0 flex-1 leading-tight">
                  <p className="truncate text-[13px] font-semibold text-[var(--ink)]">Maya Chen</p>
                  <p className="truncate text-[11px] text-[var(--muted)]">maya@linknest.app</p>
                </div>
                <Link
                  href="/login"
                  aria-label="Log out"
                  className="grid h-8 w-8 place-items-center rounded-full text-[var(--muted)] hover:bg-[var(--surface-2)] hover:text-[var(--ink)]"
                >
                  <Logout color="currentColor" size={16} />
                </Link>
              </div>
            </div>
          </aside>
        ) : null}

        <main className="min-w-0 flex-1">
          {children}
          {isMobile ? <MobileNav favorites={favorites} counts={Object.fromEntries(collections.map((c) => [c.id, countFor(c.id)]))} /> : null}
        </main>
      </div>

      <AddBookmarkDialog />
    </div>
  );
}

function NavItem({
  href,
  active,
  icon,
  label,
  badge,
}: {
  href: string;
  active: boolean;
  icon: ReactNode;
  label: string;
  badge?: number;
}) {
  return (
    <Link href={href} className="nav-item" data-active={active}>
      {icon}
      <span>{label}</span>
      {typeof badge === "number" ? (
        <span className="ml-auto text-[11px] tabular-nums text-[var(--muted)]">{badge}</span>
      ) : null}
    </Link>
  );
}

function MobileNav({ favorites, counts }: { favorites: number; counts: Record<string, number> }) {
  const { collections, openAdd } = useApp();
  const [location] = useLocation();
  const [menu, setMenu] = useState<null | "collections" | "categories">(null);

  useEffect(() => {
    setMenu(null);
  }, [location]);

  return (
    <>
      {menu ? <div className="fixed inset-0 z-30" onClick={() => setMenu(null)} aria-hidden="true" /> : null}

      <div className="sticky bottom-4 z-40 mx-auto mt-8 w-full max-w-md">
        <div className="panel mobile-nav flex items-end justify-between gap-0.5 px-1.5 py-1.5">
          <Tab href="/app" active={location === "/app"} icon={<Home color="currentColor" size={20} />} label="Home" />

          <div className="relative">
            {menu === "collections" ? (
              <div className="panel absolute bottom-[calc(100%+0.85rem)] left-1/2 z-40 w-60 -translate-x-1/2 p-1.5 !shadow-xl">
                <p className="eyebrow px-2 pb-1 pt-1.5">Collections</p>
                <Link
                  href="/app/collections"
                  className="flex items-center justify-between gap-2 rounded-[calc(var(--radius)-10px)] px-2 py-2 text-[13px] text-[var(--ink)] hover:bg-[var(--surface-2)]"
                >
                  All collections
                </Link>
                {collections.map((collection) => (
                  <Link
                    key={collection.id}
                    href={`/app/collections/${collection.id}`}
                    className="flex items-center justify-between gap-2 rounded-[calc(var(--radius)-10px)] px-2 py-2 text-[13px] text-[var(--ink)] hover:bg-[var(--surface-2)]"
                  >
                    <span className="truncate">{collection.name}</span>
                    <span className="text-[11px] tabular-nums text-[var(--muted)]">{counts[collection.id] ?? 0}</span>
                  </Link>
                ))}
              </div>
            ) : null}
            <TabButton
              active={location.startsWith("/app/collections")}
              icon={<Folder2 color="currentColor" size={20} />}
              label="Collections"
              expanded={menu === "collections"}
              onClick={() => setMenu(menu === "collections" ? null : "collections")}
            />
          </div>

          <div className="px-1">
            <button
              type="button"
              onClick={openAdd}
              aria-label="Save a link"
              className="btn btn-primary -mt-7 grid h-14 w-14 place-items-center rounded-full"
            >
              <Add color="currentColor" size={24} />
            </button>
          </div>

          <Tab
            href="/app/favorites"
            active={location === "/app/favorites"}
            icon={<Heart color="currentColor" size={20} />}
            label={`Favorites${favorites ? ` ${favorites}` : ""}`}
          />

          <div className="relative">
            {menu === "categories" ? (
              <div className="panel absolute bottom-[calc(100%+0.85rem)] left-1/2 z-40 w-56 -translate-x-1/2 p-1.5 !shadow-xl">
                <p className="eyebrow px-2 pb-1 pt-1.5">Categories</p>
                {CATEGORIES.map((category) => (
                  <Link
                    key={category}
                    href={`/app/categories/${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                    className="block rounded-[calc(var(--radius)-10px)] px-2 py-2 text-[13px] text-[var(--ink)] hover:bg-[var(--surface-2)]"
                  >
                    {category}
                  </Link>
                ))}
              </div>
            ) : null}
            <TabButton
              active={location.startsWith("/app/categories")}
              icon={<Category color="currentColor" size={20} />}
              label="Categories"
              expanded={menu === "categories"}
              onClick={() => setMenu(menu === "categories" ? null : "categories")}
            />
          </div>
        </div>
      </div>
    </>
  );
}

function Tab({ href, active, icon, label }: { href: string; active: boolean; icon: ReactNode; label: string }) {
  return (
    <Link
      href={href}
      className="flex w-14 flex-col items-center gap-1 rounded-[calc(var(--radius)-10px)] py-1.5 text-[10px] font-medium no-underline"
      style={{ color: active ? "var(--accent)" : "var(--muted)" }}
    >
      {icon}
      <span className="max-w-full truncate">{label}</span>
    </Link>
  );
}

function TabButton({
  active,
  icon,
  label,
  expanded,
  onClick,
}: {
  active: boolean;
  icon: ReactNode;
  label: string;
  expanded: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={expanded}
      className="flex w-14 flex-col items-center gap-1 rounded-[calc(var(--radius)-10px)] py-1.5 text-[10px] font-medium"
      style={{ color: active || expanded ? "var(--accent)" : "var(--muted)" }}
    >
      {icon}
      <span className="max-w-full truncate">{label}</span>
    </button>
  );
}
