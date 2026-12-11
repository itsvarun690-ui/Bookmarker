import { useEffect, useState, type FormEvent } from "react";
import { Add, Gallery, TickCircle } from "iconsax-react";
import { CATEGORIES, COVER_TONES, PLATFORM_META, type Category } from "@/lib/data";
import { useApp } from "@/lib/store";
import { cn, detectPlatform, isWebUrl, normalizeUrl, safeHost, titleFromUrl } from "@/lib/utils";
import { Button, FieldLabel, Modal, TextInput } from "./ui";

export function AddBookmarkDialog() {
  const { addOpen, closeAdd, addBookmark, collections } = useApp();
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<Category>("UI/UX");
  const [collectionId, setCollectionId] = useState(collections[0]?.id ?? "");
  const [cover, setCover] = useState("");
  const [tone, setTone] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!addOpen) return;
    setUrl("");
    setTitle("");
    setCategory("UI/UX");
    setCollectionId(collections[0]?.id ?? "");
    setCover("");
    setTone(Math.floor(Math.random() * COVER_TONES.length));
    setError("");
  }, [addOpen, collections]);

  const valid = isWebUrl(url);
  const platform = valid ? detectPlatform(url) : "Website";
  const host = valid ? safeHost(url) : "";
  const platformMeta = PLATFORM_META[platform];

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!valid) {
      setError("Enter a full link, for example https://dribbble.com/shots/123");
      return;
    }
    if (!collectionId) {
      setError("Choose a collection first.");
      return;
    }
    addBookmark({
      title: title.trim() || titleFromUrl(url) || "Untitled bookmark",
      url: normalizeUrl(url),
      category,
      collectionId,
      cover: cover.trim() || undefined,
      coverTone: tone,
    });
    closeAdd();
  };

  return (
    <Modal
      open={addOpen}
      onClose={closeAdd}
      title="Save a link"
      description="Add a find to your nest. The platform is detected from the link."
    >
      <form onSubmit={submit} className="grid gap-5 md:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <div>
            <FieldLabel htmlFor="bookmark-url">Link</FieldLabel>
            <TextInput
              id="bookmark-url"
              value={url}
              onChange={(event) => {
                setUrl(event.target.value);
                setError("");
              }}
              placeholder="https://dribbble.com/shots/..."
              autoFocus
              inputMode="url"
            />
          </div>

          <div>
            <FieldLabel htmlFor="bookmark-title">Title</FieldLabel>
            <TextInput
              id="bookmark-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder={valid ? titleFromUrl(url) : "A short, useful title"}
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <FieldLabel htmlFor="bookmark-category">Category</FieldLabel>
              <select
                id="bookmark-category"
                className="field"
                value={category}
                onChange={(event) => setCategory(event.target.value as Category)}
              >
                {CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <FieldLabel htmlFor="bookmark-collection">Collection</FieldLabel>
              <select
                id="bookmark-collection"
                className="field"
                value={collectionId}
                onChange={(event) => setCollectionId(event.target.value)}
              >
                {collections.map((collection) => (
                  <option key={collection.id} value={collection.id}>
                    {collection.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <FieldLabel htmlFor="bookmark-cover">Cover image URL (optional)</FieldLabel>
            <TextInput
              id="bookmark-cover"
              value={cover}
              onChange={(event) => setCover(event.target.value)}
              placeholder="https://…/cover.jpg"
              inputMode="url"
            />
            <p className="mt-1 text-[11px] text-[var(--muted)]">
              A manual cover wins. Without one, a generated cover is used.
            </p>
          </div>

          <div>
            <span className="mb-1.5 block text-xs font-semibold text-[var(--muted)]">Cover colour</span>
            <div className="flex flex-wrap gap-2">
              {COVER_TONES.map((gradient, index) => (
                <button
                  key={gradient}
                  type="button"
                  onClick={() => setTone(index)}
                  aria-label={`Use cover colour ${index + 1}`}
                  aria-pressed={tone === index}
                  className={cn(
                    "grid h-7 w-7 place-items-center rounded-full ring-offset-2 ring-offset-[var(--surface)] transition-transform hover:scale-110",
                    tone === index ? "ring-2 ring-[var(--accent)]" : "ring-1 ring-[var(--line)]",
                  )}
                  style={{ backgroundImage: gradient }}
                >
                  {tone === index ? <TickCircle size={12} color="#ffffff" variant="Bold" /> : null}
                </button>
              ))}
            </div>
          </div>

          {error ? <p className="text-sm font-medium text-red-500">{error}</p> : null}

          <div className="flex items-center justify-end gap-2 pt-1">
            <Button type="button" onClick={closeAdd}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              <Add color="currentColor" size={16} /> Save bookmark
            </Button>
          </div>
        </div>

        <aside className="panel-soft flex flex-col p-3">
          <p className="eyebrow mb-2">Link preview</p>
          <div className="overflow-hidden rounded-[calc(var(--radius)-8px)] border border-[var(--line)] bg-[var(--surface)]">
            <div className="cover-pattern relative aspect-[16/10]" style={{ backgroundImage: COVER_TONES[tone] }}>
              {cover ? (
                <img src={cover} alt="" className="absolute inset-0 h-full w-full object-cover" />
              ) : (
                <span
                  className="absolute inset-0 grid place-items-center font-bold text-white/90"
                  style={{ fontFamily: "var(--font-display)", fontSize: "2.5rem", letterSpacing: "-0.04em" }}
                >
                  {platformMeta.monogram}
                </span>
              )}
              <span className="cover-glass absolute left-2.5 top-2.5 rounded-full px-2 py-0.5 text-[10px] font-semibold">
                {valid ? platform : "Waiting for a link"}
              </span>
            </div>
            <div className="p-3">
              <p className="line-clamp-2 text-sm font-semibold text-[var(--ink)]">
                {title.trim() || (valid ? titleFromUrl(url) : "Your bookmark title")}
              </p>
              <p className="mt-1 truncate text-[11px] text-[var(--muted)]">{host || "example.com"}</p>
            </div>
          </div>

          <div className="mt-3 flex items-start gap-2 rounded-[calc(var(--radius)-10px)] bg-[var(--surface-2)] p-2.5 text-[11px] leading-relaxed text-[var(--muted)]">
            <Gallery color="currentColor" size={14} className="mt-0.5 shrink-0" />
            <span>
              Design preview: pages are not fetched. Choose a cover image or a generated cover colour above.
            </span>
          </div>
        </aside>
      </form>
    </Modal>
  );
}
