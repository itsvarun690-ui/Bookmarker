import { useState } from "react";
import { Link } from "wouter";
import { Add, ArrowRight, Bookmark2, Folder2, Global, Heart } from "iconsax-react";
import { useApp } from "@/lib/store";
import { BookmarkCard } from "@/components/BookmarkCard";
import { BookmarkToolbar, emptyFilters, filterBookmarks, type Filters } from "@/components/Filters";
import { EmptyState, PageHeader } from "@/components/ui";
import { Shell } from "@/components/Shell";

export function Dashboard() {
  const { bookmarks, collections, openAdd } = useApp();
  const [filters, setFilters] = useState<Filters>(emptyFilters);

  const sorted = [...bookmarks].sort((a, b) => +new Date(b.savedAt) - +new Date(a.savedAt));
  const filtered = filterBookmarks(sorted, filters);
  const favorites = bookmarks.filter((bookmark) => bookmark.favorite).length;
  const platforms = new Set(bookmarks.map((bookmark) => bookmark.platform)).size;

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  const stats = [
    { label: "Bookmarks", value: bookmarks.length, note: `${filtered.length} shown now`, icon: <Bookmark2 color="currentColor" size={19} /> },
    { label: "Collections", value: collections.length, note: "Curated groups", icon: <Folder2 color="currentColor" size={19} /> },
    { label: "Platforms", value: platforms, note: "Sources in your nest", icon: <Global color="currentColor" size={19} /> },
    { label: "Favorites", value: favorites, note: "Marked to revisit", icon: <Heart color="currentColor" size={19} /> },
  ];

  return (
    <Shell>
      <PageHeader
        eyebrow={today}
        title="A quieter place for good links."
        description="Collect, sort and find the work that keeps your ideas moving."
        action={
          <button type="button" className="btn btn-primary" onClick={openAdd}>
            <Add color="currentColor" size={17} /> Save a link
          </button>
        }
      />

      <section className="grid gap-3 @2xl:grid-cols-2 @5xl:grid-cols-4" aria-label="Overview">
        {stats.map((stat) => (
          <div key={stat.label} className="panel flex items-center gap-3.5 p-4">
            <span className="tile-icon">{stat.icon}</span>
            <div className="min-w-0">
              <p className="text-2xl font-semibold leading-none tracking-tight text-[var(--ink)]">{stat.value}</p>
              <p className="mt-1.5 text-[12px] font-medium text-[var(--ink)]">{stat.label}</p>
              <p className="truncate text-[11px] text-[var(--muted)]">{stat.note}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="mt-8" aria-labelledby="recent-heading">
        <div className="mb-3 flex items-end justify-between gap-3">
          <div>
            <h2 id="recent-heading" className="text-lg font-semibold text-[var(--ink)]">
              Recent bookmarks
            </h2>
            <p className="mt-0.5 text-xs text-[var(--muted)]">Newest finds across every collection.</p>
          </div>
          <Link
            href="/app/library"
            className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--accent)] no-underline hover:underline"
          >
            All bookmarks <ArrowRight color="currentColor" size={14} />
          </Link>
        </div>

        <BookmarkToolbar value={filters} onChange={setFilters} shown={filtered.length} total={bookmarks.length} />

        {filtered.length ? (
          <div className="grid gap-4 @2xl:grid-cols-2 @5xl:grid-cols-3">
            {filtered.slice(0, 9).map((bookmark) => (
              <BookmarkCard key={bookmark.id} bookmark={bookmark} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Bookmark2 color="currentColor" size={22} />}
            title="No bookmarks match these filters"
            description="Clear the filters or save a new link to fill this space."
            action={
              <button type="button" className="btn btn-outline" onClick={() => setFilters(emptyFilters)}>
                Clear filters
              </button>
            }
          />
        )}

        {filtered.length > 9 ? (
          <div className="mt-4 flex justify-center">
            <Link href="/app/library" className="btn btn-outline">
              Show all {filtered.length} bookmarks
            </Link>
          </div>
        ) : null}
      </section>
    </Shell>
  );
}
