import { ArrowRight, Heart } from "iconsax-react";
import { COVER_TONES, PLATFORM_META, type Bookmark } from "@/lib/data";
import { formatDate, safeHost } from "@/lib/utils";
import { useApp } from "@/lib/store";

export function BookmarkCard({ bookmark }: { bookmark: Bookmark }) {
  const { toggleFavorite } = useApp();
  const tone = COVER_TONES[bookmark.coverTone % COVER_TONES.length];
  const platform = PLATFORM_META[bookmark.platform];
  const host = safeHost(bookmark.url);

  return (
    <article className="panel group flex flex-col overflow-hidden transition-transform duration-200 hover:-translate-y-0.5">
      <div className="cover-pattern relative aspect-[16/10] overflow-hidden" style={{ backgroundImage: tone }}>
        {bookmark.cover ? (
          <img
            src={bookmark.cover}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <span
            className="absolute inset-0 grid place-items-center font-bold text-white/90"
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem, 7vw, 3.5rem)", letterSpacing: "-0.04em" }}
            aria-hidden="true"
          >
            {platform.monogram}
          </span>
        )}

        <span className="cover-glass absolute left-3 top-3 flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold">
          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: platform.color }} />
          {bookmark.platform}
        </span>

        <button
          type="button"
          onClick={() => toggleFavorite(bookmark.id)}
          aria-label={bookmark.favorite ? `Remove ${bookmark.title} from favorites` : `Add ${bookmark.title} to favorites`}
          aria-pressed={bookmark.favorite}
          className="cover-glass absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full transition-transform hover:scale-105"
        >
          <Heart
            size={16}
            variant={bookmark.favorite ? "Bold" : "Linear"}
            color={bookmark.favorite ? "#ff5d7a" : "#ffffff"}
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center gap-2 text-[11px]">
          <span className="font-semibold uppercase tracking-[0.1em] text-[var(--accent)]">{bookmark.category}</span>
          <span className="text-[var(--muted)]">·</span>
          <span className="text-[var(--muted)]">{formatDate(bookmark.savedAt)}</span>
        </div>

        <h3 className="mt-2 line-clamp-2 text-[15px] font-semibold leading-snug text-[var(--ink)]">
          <a href={bookmark.url} target="_blank" rel="noreferrer noopener" className="hover:underline">
            {bookmark.title}
          </a>
        </h3>

        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <span className="truncate text-xs text-[var(--muted)]">{host || bookmark.url}</span>
          <a
            href={bookmark.url}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`Open ${bookmark.title}`}
            className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-[var(--muted)] transition-colors hover:bg-[var(--surface-2)] hover:text-[var(--ink)]"
          >
            <ArrowRight color="currentColor" size={14} className="-rotate-45" />
          </a>
        </div>
      </div>
    </article>
  );
}
