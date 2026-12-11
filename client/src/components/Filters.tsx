import { ArrowDown2, Heart, SearchNormal1 } from "iconsax-react";
import { CATEGORIES, PLATFORMS, type Bookmark, type Category, type Platform } from "@/lib/data";

export interface Filters {
  query: string;
  category: Category | "All";
  platform: Platform | "All";
  favoritesOnly: boolean;
}

export const emptyFilters: Filters = {
  query: "",
  category: "All",
  platform: "All",
  favoritesOnly: false,
};

export function filterBookmarks(bookmarks: Bookmark[], filters: Filters): Bookmark[] {
  const query = filters.query.trim().toLowerCase();
  return bookmarks.filter((bookmark) => {
    if (filters.favoritesOnly && !bookmark.favorite) return false;
    if (filters.category !== "All" && bookmark.category !== filters.category) return false;
    if (filters.platform !== "All" && bookmark.platform !== filters.platform) return false;
    if (!query) return true;
    return [bookmark.title, bookmark.url, bookmark.category, bookmark.platform]
      .join(" ")
      .toLowerCase()
      .includes(query);
  });
}

export function BookmarkToolbar({
  value,
  onChange,
  shown,
  total,
}: {
  value: Filters;
  onChange: (next: Filters) => void;
  shown: number;
  total: number;
}) {
  return (
    <div className="panel mb-4 flex flex-col gap-2 p-2 @2xl:flex-row @2xl:items-center">
      <div className="relative min-w-0 flex-1">
        <SearchNormal1 color="currentColor"
          size={18}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]"
        />
        <input
          type="search"
          value={value.query}
          onChange={(event) => onChange({ ...value, query: event.target.value })}
          placeholder="Search titles, domains or categories"
          aria-label="Search bookmarks"
          className="field field-search"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative">
          <select
            value={value.category}
            onChange={(event) => onChange({ ...value, category: event.target.value as Filters["category"] })}
            aria-label="Filter by category"
            className="field w-[8.8rem] text-[13px]"
          >
            <option value="All">All categories</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          <ArrowDown2 color="currentColor"
            size={14}
            className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--muted)]"
          />
        </div>

        <div className="relative">
          <select
            value={value.platform}
            onChange={(event) => onChange({ ...value, platform: event.target.value as Filters["platform"] })}
            aria-label="Filter by platform"
            className="field w-[8.3rem] text-[13px]"
          >
            <option value="All">All platforms</option>
            {PLATFORMS.map((platform) => (
              <option key={platform} value={platform}>
                {platform}
              </option>
            ))}
          </select>
          <ArrowDown2 color="currentColor"
            size={14}
            className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--muted)]"
          />
        </div>

        <button
          type="button"
          className="chip"
          data-active={value.favoritesOnly}
          onClick={() => onChange({ ...value, favoritesOnly: !value.favoritesOnly })}
          aria-pressed={value.favoritesOnly}
        >
          <Heart color="currentColor" size={13} variant={value.favoritesOnly ? "Bold" : "Linear"} />
          Favorites
        </button>

        <span className="ml-auto hidden text-xs tabular-nums text-[var(--muted)] @2xl:block">
          {shown} of {total}
        </span>
      </div>
    </div>
  );
}
