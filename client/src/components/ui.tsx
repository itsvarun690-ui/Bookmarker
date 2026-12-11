import { useEffect, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Link } from "wouter";
import { Link1 } from "iconsax-react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "icon";

export function Button({
  variant = "outline",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant; size?: ButtonSize }) {
  return (
    <button
      type={type}
      className={cn(
        "btn",
        variant === "primary" && "btn-primary",
        variant === "outline" && "btn-outline",
        variant === "ghost" && "btn-ghost",
        size === "sm" && "btn-sm",
        size === "icon" && "btn-icon",
        className,
      )}
      {...props}
    />
  );
}

export function TextInput({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn("field", className)} {...props} />;
}

export function FieldLabel({ htmlFor, children }: { htmlFor: string; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-semibold text-[var(--muted)]">
      {children}
    </label>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4 pb-6">
      <div className="min-w-0">
        {eyebrow ? <div className="eyebrow">{eyebrow}</div> : null}
        <h1 className="display mt-1.5 text-3xl sm:text-[2.15rem]">{title}</h1>
        {description ? <p className="mt-2 max-w-xl text-sm text-[var(--muted)]">{description}</p> : null}
      </div>
      {action}
    </header>
  );
}

export function Logo() {
  return (
    <Link href="/app" className="flex items-center gap-2.5 no-underline">
      <span
        className="grid h-9 w-9 place-items-center bg-[var(--accent)] text-[var(--accent-ink)]"
        style={{ borderRadius: "calc(var(--radius) - 7px)" }}
      >
        <Link1 color="currentColor" size={18} variant="Bold" />
      </span>
      <span className="text-[15px] font-semibold tracking-tight text-[var(--ink)]">LinkNest</span>
    </Link>
  );
}

export function Avatar({ initials = "MC", className }: { initials?: string; className?: string }) {
  return (
    <span
      className={cn(
        "grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#fda4af] via-[#c084fc] to-[#818cf8] text-[11px] font-bold text-white",
        className,
      )}
    >
      {initials}
    </span>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="panel flex flex-col items-center justify-center px-6 py-14 text-center">
      <span className="tile-icon mb-4 h-12 w-12">{icon}</span>
      <h3 className="text-base font-semibold text-[var(--ink)]">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-[var(--muted)]">{description}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  className,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6">
      <div className="modal-backdrop absolute inset-0" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={cn("panel modal-panel rise relative z-10 max-h-[92dvh] w-full overflow-y-auto p-5 sm:max-w-3xl sm:p-6", className)}
        style={{ borderRadius: "var(--radius)" }}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 className="display text-2xl">{title}</h2>
            {description ? <p className="mt-1 text-sm text-[var(--muted)]">{description}</p> : null}
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close dialog">
            <span className="text-xl leading-none">×</span>
          </Button>
        </div>
        {children}
      </div>
    </div>,
    document.body,
  );
}
