import { useState, type ReactNode } from "react";
import { Link } from "wouter";
import { Add, ArrowRight, Bookmark2, Category, Folder2, Global, Heart } from "iconsax-react";
import { CATEGORIES, COVER_TONES } from "@/lib/data";
import { useApp } from "@/lib/store";
import { BookmarkCard } from "@/components/BookmarkCard";
import { BookmarkToolbar, emptyFilters, filterBookmarks, type Filters } from "@/components/Filters";
import { EmptyState, PageHeader } from "@/components/ui";
import { Shell } from "@/components/Shell";
import { categorySlug } from "@/lib/utils";

export type Scope =
  | { kind: "all" }
  | { kind: "favorites" }
  | { kind: "collection"; id: string }
  | { kind: "category"; name: string };

export function Library({ scope }: { scope: Scope }) {
  const { bookmarks, collections, openAdd } = useApp();
  const [filters, setFilters] = useState<Filters>(emptyFilters);

  const collection = scope.kind === "collection" ? collections.find((item) => item.id === scope.id) : undefined;
  const base = bookmarks.filter((bookmark) => {
    if (scope.kind === "favorites") return bookmark.favorite;
    if (scope.kind === "collection") return bookmark.collectionId === scope.id;
    if (scope.kind === "category") return bookmark.category === scope.name;
    return true;
  });
  const sorted = base.sort((a, b) => +new Date(b.savedAt) - +new Date(a.savedAt));
  const filtered = filterBookmarks(sorted, filters);

  let eyebrow: ReactNode = "Library";
  let title = "All bookmarks";
  let description = "Every link in the nest, newest first.";

  if (scope.kind === "favorites") {
    title = "Favorites";
    description = "The links you keep coming back to.";
  } else if (scope.kind === "collection") {
    eyebrow = (
      <Link href="/app/collections" className="text-[var(--accent)] no-underline hover:underline">
        Collections
      </Link>
    );
    title = collection?.name ?? "Collection";
    description = collection?.description ?? "This collection no longer exists.";
  } else if (scope.kind === "category") {
    eyebrow = (
      <Link href="/app/categories" className="text-[var(--accent)] no-underline hover:underline">
        Categories
      </Link>
    );
    title = scope.name;
    description = `Every bookmark filed under ${scope.name}.`;
  }

  return (
    <Shell>
      <PageHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
        action={
          <button type="button" className="btn btn-primary" onClick={openAdd}>
            <Add color="currentColor" size={17} /> Save a link
          </button>
        }
      />

      <BookmarkToolbar value={filters} onChange={setFilters} shown={filtered.length} total={base.length} />

      {filtered.length ? (
        <div className="grid gap-4 @2xl:grid-cols-2 @5xl:grid-cols-3">
          {filtered.map((bookmark) => (
            <BookmarkCard key={bookmark.id} bookmark={bookmark} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={scope.kind === "favorites" ? <Heart color="currentColor" size={22} /> : <Bookmark2 color="currentColor" size={22} />}
          title={base.length ? "No matches here" : "Nothing saved yet"}
          description={
            base.length
              ? "Change the search or filters to see more bookmarks."
              : "Save your first link and it will appear in this view."
          }
          action={
            base.length ? (
              <button type="button" className="btn btn-outline" onClick={() => setFilters(emptyFilters)}>
                Clear filters
              </button>
            ) : (
              <button type="button" className="btn btn-primary" onClick={openAdd}>
                <Add color="currentColor" size={16} /> Save a link
              </button>
            )
          }
        />
      )}
    </Shell>
  );
}

export function CollectionsPage() {
  const { collections, bookmarks, openAdd } = useApp();

  return (
    <Shell>
      <PageHeader
        eyebrow="Library"
        title="Collections"
        description="Groups you made to keep related finds together."
        action={
          <button type="button" className="btn btn-primary" onClick={openAdd}>
            <Add color="currentColor" size={17} /> Save a link
          </button>
        }
      />

      <div className="grid gap-4 @2xl:grid-cols-2 @5xl:grid-cols-3">
        {collections.map((collection, index) => {
          const items = bookmarks.filter((bookmark) => bookmark.collectionId === collection.id);
          return (
            <Link
              key={collection.id}
              href={`/app/collections/${collection.id}`}
              className="panel group block overflow-hidden p-4 no-underline transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="relative h-32">
                {[2, 1, 0].map((offset) => (
                  <span
                    key={offset}
                    className="absolute h-[6.5rem] rounded-[calc(var(--radius)-8px)] border border-white/25"
                    style={{
                      left: offset * 10,
                      right: offset * 10,
                      top: 6 + offset * 8,
                      backgroundImage: COVER_TONES[(index + offset) % COVER_TONES.length],
                      opacity: offset === 0 ? 1 : 0.55,
                    }}
                  />
                ))}
                <span className="absolute bottom-2 left-3 flex items-center gap-1.5 rounded-full bg-black/30 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur">
                  <Folder2 color="currentColor" size={12} /> {items.length} saved
                </span>
              </div>

              <div className="mt-3 flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h2 className="truncate text-[15px] font-semibold text-[var(--ink)]">{collection.name}</h2>
                  <p className="mt-0.5 line-clamp-1 text-xs text-[var(--muted)]">{collection.description}</p>
                </div>
                <ArrowRight color="currentColor"
                  size={15}
                  className="mt-1 shrink-0 text-[var(--muted)] transition-transform group-hover:translate-x-0.5"
                />
              </div>
            </Link>
          );
        })}
      </div>
    </Shell>
  );
}

const CATEGORY_ICONS: Record<string, ReactNode> = {
  Website: <Global color="currentColor" size={20} />,
  "UI/UX": <Category color="currentColor" size={20} />,
  Dashboard: <Folder2 color="currentColor" size={20} />,
  "Mobile App": <Bookmark2 color="currentColor" size={20} />,
  Branding: <Heart color="currentColor" size={20} />,
  Illustration: <Category color="currentColor" size={20} />,
};

export function CategoriesPage() {
  const { bookmarks } = useApp();

  return (
    <Shell>
      <PageHeader
        eyebrow="Library"
        title="Categories"
        description="A simple way to slice the nest by the kind of work."
      />

      <div className="grid gap-3 @2xl:grid-cols-2 @5xl:grid-cols-3">
        {CATEGORIES.map((category) => {
          const count = bookmarks.filter((bookmark) => bookmark.category === category).length;
          return (
            <Link
              key={category}
              href={`/app/categories/${categorySlug(category)}`}
              className="panel flex items-center gap-3 p-4 no-underline transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span className="tile-icon">{CATEGORY_ICONS[category] ?? <Category color="currentColor" size={20} />}</span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[var(--ink)]">{category}</p>
                <p className="text-xs text-[var(--muted)]">
                  {count} {count === 1 ? "bookmark" : "bookmarks"}
                </p>
              </div>
              <ArrowRight color="currentColor" size={15} className="ml-auto shrink-0 text-[var(--muted)]" />
            </Link>
          );
        })}
      </div>
    </Shell>
  );
}
