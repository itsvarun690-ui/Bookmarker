import { Check, Eye, Monitor, Mobile, Gallery } from "iconsax-react";
import { useApp, VARIANTS } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Button } from "./ui";

export function PreviewBar() {
  const { preview, setPreviewVariant, setPreviewDevice, exitPreview, applyPreview } = useApp();
  if (!preview.active) return null;

  return (
    <div className="app-bar sticky top-0 z-50">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-x-3 gap-y-2 px-3 py-2.5 sm:px-5">
        <span className="flex items-center gap-2 text-sm font-semibold text-[var(--ink)]">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
            <Eye color="currentColor" size={15} variant="Bold" />
          </span>
          Preview
          <span className="hidden font-normal text-[var(--muted)] sm:inline">redesign</span>
        </span>

        <span className="hidden h-5 w-px bg-[var(--line)] sm:block" />

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar" role="group" aria-label="Design variants">
          {VARIANTS.map((variant) => (
            <button
              key={variant.id}
              type="button"
              onClick={() => setPreviewVariant(variant.id)}
              aria-pressed={preview.variant === variant.id}
              title={variant.note}
              className="chip"
              data-active={preview.variant === variant.id}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: preview.variant === variant.id ? "var(--accent-ink)" : variant.swatch }}
              />
              {variant.name}
              {preview.variant === variant.id ? <Check color="currentColor" size={12} variant="Bold" /> : null}
            </button>
          ))}
        </div>

        <span className="hidden text-xs text-[var(--muted)] lg:inline">Content changes are temporary.</span>

        <div className="ml-auto flex items-center gap-2">
          <div className="panel-soft flex items-center gap-0.5 p-0.5">
            <button
              type="button"
              onClick={() => setPreviewDevice("desktop")}
              aria-label="Preview desktop"
              aria-pressed={preview.device === "desktop"}
              className={cn(
                "grid h-7 w-7 place-items-center rounded-[calc(var(--radius-sm)-1px)] transition-colors",
                preview.device === "desktop" ? "bg-[var(--surface)] text-[var(--ink)] shadow-sm" : "text-[var(--muted)]",
              )}
            >
              <Monitor color="currentColor" size={15} />
            </button>
            <button
              type="button"
              onClick={() => setPreviewDevice("mobile")}
              aria-label="Preview mobile"
              aria-pressed={preview.device === "mobile"}
              className={cn(
                "grid h-7 w-7 place-items-center rounded-[calc(var(--radius-sm)-1px)] transition-colors",
                preview.device === "mobile" ? "bg-[var(--surface)] text-[var(--ink)] shadow-sm" : "text-[var(--muted)]",
              )}
            >
              <Mobile color="currentColor" size={15} />
            </button>
          </div>

          <Button size="sm" onClick={exitPreview}>
            Discard
          </Button>
          <Button size="sm" variant="primary" onClick={applyPreview}>
            <Gallery color="currentColor" size={14} /> Apply design
          </Button>
        </div>
      </div>
    </div>
  );
}
