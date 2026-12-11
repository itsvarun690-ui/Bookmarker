import { useState, type FormEvent } from "react";
import { Link, useLocation } from "wouter";
import { Google } from "iconsax-react";
import { COVER_TONES } from "@/lib/data";
import { Logo } from "@/components/ui";

export function Auth({ mode }: { mode: "login" | "signup" }) {
  const [, setLocation] = useLocation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const isSignup = mode === "signup";

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setLocation("/app");
  };

  return (
    <div className="grid min-h-[100dvh] lg:grid-cols-[1.05fr_0.95fr]">
      <section
        className="relative hidden flex-col justify-between overflow-hidden border-r border-[var(--line)] p-10 lg:flex"
        style={{ background: "var(--sidebar)" }}
        aria-hidden="true"
      >
        <div className="relative z-10">
          <Logo />
        </div>

        <div className="relative z-10 max-w-md">
          <p className="eyebrow">Private bookmark hub</p>
          <h1 className="display mt-3 text-[2.9rem] leading-[1.02]">
            Keep your best finds in one quiet place.
          </h1>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--muted)]">
            Collect links from Dribbble, Behance, Pinterest and the rest of the web. Sort them your
            way. Find them again when an idea needs them.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-3">
            {["Dr", "Bē", "P"].map((monogram, index) => (
              <div
                key={monogram}
                className="cover-pattern relative aspect-[4/5] overflow-hidden border border-[var(--line)]"
                style={{
                  backgroundImage: COVER_TONES[index * 3],
                  borderRadius: "calc(var(--radius) - 6px)",
                  transform: `rotate(${index === 1 ? 2.5 : index === 2 ? -2 : 0}deg)`,
                }}
              >
                <span
                  className="absolute inset-0 grid place-items-center font-bold text-white/90"
                  style={{ fontFamily: "var(--font-display)", fontSize: "2rem" }}
                >
                  {monogram}
                </span>
                <span className="absolute bottom-2 left-2 rounded-full bg-black/25 px-2 py-0.5 text-[9px] font-semibold text-white backdrop-blur">
                  Saved
                </span>
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-xs text-[var(--muted)]">LinkNest — private by default.</p>

        <div
          className="pointer-events-none absolute -right-24 top-1/3 h-72 w-72 rounded-full opacity-40 blur-3xl"
          style={{ background: "var(--accent)" }}
        />
      </section>

      <section className="flex items-center justify-center px-5 py-10 sm:px-10">
        <div className="rise w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>

          <h2 className="display text-[2rem]">{isSignup ? "Create your nest" : "Welcome back"}</h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            {isSignup
              ? "A private place for the links you want to keep."
              : "Sign in to pick up where you left off."}
          </p>

          <form onSubmit={submit} className="mt-7 space-y-4">
            {isSignup ? (
              <div>
                <label htmlFor="auth-name" className="mb-1.5 block text-xs font-semibold text-[var(--muted)]">
                  Name
                </label>
                <input
                  id="auth-name"
                  className="field"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Maya Chen"
                  autoComplete="name"
                />
              </div>
            ) : null}

            <div>
              <label htmlFor="auth-email" className="mb-1.5 block text-xs font-semibold text-[var(--muted)]">
                Email
              </label>
              <input
                id="auth-email"
                type="email"
                required
                className="field"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@studio.com"
                autoComplete="email"
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="auth-password" className="text-xs font-semibold text-[var(--muted)]">
                  Password
                </label>
                {!isSignup ? <span className="text-[11px] text-[var(--accent)]">Forgot?</span> : null}
              </div>
              <input
                id="auth-password"
                type="password"
                required
                className="field"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••••"
                autoComplete={isSignup ? "new-password" : "current-password"}
              />
            </div>

            <button type="submit" className="btn btn-primary w-full">
              {isSignup ? "Create account" : "Log in"}
            </button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <span className="h-px flex-1 bg-[var(--line)]" />
            <span className="text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]">or</span>
            <span className="h-px flex-1 bg-[var(--line)]" />
          </div>

          <button type="button" className="btn btn-outline w-full" onClick={() => setLocation("/app")}>
            <Google size={18} color="var(--ink)" /> Continue with Google
          </button>

          <p className="mt-6 text-center text-sm text-[var(--muted)]">
            {isSignup ? "Already have an account?" : "New to LinkNest?"}{" "}
            <Link href={isSignup ? "/login" : "/signup"} className="font-semibold text-[var(--accent)] no-underline hover:underline">
              {isSignup ? "Log in" : "Create one"}
            </Link>
          </p>

          <p className="mt-6 text-center text-[11px] leading-relaxed text-[var(--muted)]">
            Design preview only. This screen does not connect to real authentication.
          </p>
        </div>
      </section>
    </div>
  );
}
