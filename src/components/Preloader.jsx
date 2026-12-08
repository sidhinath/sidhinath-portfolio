import { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "portfolio_unlocked";

function LockGlyph({ unlocking }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-12 w-12 sm:h-14 sm:w-14"
    >
      {/* Shackle - lifts/opens on unlock */}
      <path
        d="M8 10V7a4 4 0 1 1 8 0v3"
        className="transition-all duration-500 ease-out"
        style={{
          transformOrigin: "16px 10px",
          transform: unlocking
            ? "translateY(-4px) translateX(2px) rotate(-28deg)"
            : "translateY(0px) translateX(0px) rotate(0deg)",
        }}
      />
      {/* Body */}
      <rect x="5" y="10" width="14" height="10" rx="2.2" />
      <circle cx="12" cy="15" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Preloader({ onUnlockComplete }) {
  const [phase, setPhase] = useState(() => {
    // "locked" | "unlocking" | "exiting" | "done"
    if (typeof window === "undefined") return "done";
    try {
      return window.sessionStorage.getItem(STORAGE_KEY) === "true" ? "done" : "locked";
    } catch {
      return "locked";
    }
  });

  const timersRef = useRef([]);
  const hasCompletedRef = useRef(false);
  const handleUnlockRef = useRef(() => {});

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };

  // If already unlocked on mount, ensure the portfolio is marked ready.
  useEffect(() => {
    if (phase === "done" && !hasCompletedRef.current) {
      hasCompletedRef.current = true;
      onUnlockComplete?.();
    }
  }, [phase, onUnlockComplete]);

  // Lock page scroll only while the gate is visible.
  useEffect(() => {
    if (typeof document === "undefined") return undefined;
    if (phase === "done") return undefined;

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
    };
  }, [phase]);

  useEffect(() => () => clearTimers(), []);

  const handleUnlock = () => {
    if (phase !== "locked") return;

    setPhase("unlocking");

    try {
      window.sessionStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // Ignore storage errors (private mode/restrictions) and still unlock for this view.
    }

    // Step 2: begin cinematic exit after the lock "mechanical open" moment.
    timersRef.current.push(
      window.setTimeout(() => {
        setPhase("exiting");
      }, 350)
    );

    // Step 3: reveal the portfolio as the curtains finish opening.
    timersRef.current.push(
      window.setTimeout(() => {
        if (!hasCompletedRef.current) {
          hasCompletedRef.current = true;
          onUnlockComplete?.();
        }
      }, 900)
    );

    // Unmount only after the exit animation fully completes.
    timersRef.current.push(
      window.setTimeout(() => {
        setPhase("done");
      }, 1200)
    );
  };

  // Keep a stable ref so the global key listener always calls the latest handler.
  handleUnlockRef.current = handleUnlock;

  // Allow Enter/Space to unlock globally while the gate is active (no manual focus needed).
  useEffect(() => {
    if (phase !== "locked") return undefined;

    const handleGlobalKeyDown = (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      handleUnlockRef.current();
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => {
      window.removeEventListener("keydown", handleGlobalKeyDown);
    };
  }, [phase]);

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleUnlock();
    }
  };

  if (phase === "done") return null;

  const isLocked = phase === "locked";
  const isUnlocking = phase === "unlocking";
  const isExiting = phase === "exiting";
  const isUnlockingOrExiting = isUnlocking || isExiting;

  return (
    <div
      className="fixed inset-0 z-[70] overflow-hidden"
      aria-hidden={isExiting ? "true" : "false"}
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio entry gate"
    >
      {/* Split curtain panels (cinematic exit) */}
      <div
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 w-1/2 border-r border-white/[0.04] bg-slate-950/95 backdrop-blur-xl transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isExiting ? "-translate-x-full" : "translate-x-0"
        }`}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(40rem 28rem at 100% 40%, rgba(34,211,238,0.14), transparent 65%), radial-gradient(30rem 24rem at 85% 65%, rgba(16,185,129,0.10), transparent 70%)",
          }}
        />
        <div className="bg-grid absolute inset-0 opacity-35" />
      </div>

      <div
        aria-hidden="true"
        className={`absolute inset-y-0 right-0 w-1/2 border-l border-white/[0.04] bg-slate-950/95 backdrop-blur-xl transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isExiting ? "translate-x-full" : "translate-x-0"
        }`}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(40rem 28rem at 0% 40%, rgba(34,211,238,0.14), transparent 65%), radial-gradient(30rem 24rem at 15% 65%, rgba(16,185,129,0.10), transparent 70%)",
          }}
        />
        <div className="bg-grid absolute inset-0 opacity-35" />
      </div>

      {/* Center seam glow that fades during exit */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-cyan-400/40 to-transparent transition-opacity duration-500 ${
          isExiting ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center px-6">
        <div
          className={`flex w-full max-w-md flex-col items-center text-center transition-all duration-500 ease-out ${
            isExiting
              ? "pointer-events-none scale-95 opacity-0 blur-sm"
              : "scale-100 opacity-100 blur-0"
          }`}
        >
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300 sm:text-sm">
            <span className={`h-1.5 w-1.5 rounded-full shadow-[0_0_10px_rgba(52,211,153,0.9)] transition-colors duration-300 ${isUnlockingOrExiting ? "bg-emerald-400" : "bg-cyan-400"}`} />
            {isUnlockingOrExiting ? "Access Granted" : "Welcome"}
          </p>

          <button
            type="button"
            onClick={handleUnlock}
            onKeyDown={handleKeyDown}
            aria-label={isUnlockingOrExiting ? "Portfolio unlocked" : "Unlock portfolio"}
            aria-pressed={isUnlockingOrExiting}
            disabled={isUnlockingOrExiting}
            className={`group relative mt-2 grid h-28 w-28 place-items-center rounded-full border bg-slate-900/70 shadow-[0_0_0_1px_rgba(34,211,238,0.08),0_20px_60px_-20px_rgba(34,211,238,0.55)] outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-cyan-400/80 focus-visible:ring-offset-4 focus-visible:ring-offset-slate-950 sm:h-32 sm:w-32 ${
              isUnlockingOrExiting
                ? "scale-105 border-emerald-400/60 text-emerald-300 shadow-[0_0_0_1px_rgba(52,211,153,0.2),0_0_55px_rgba(52,211,153,0.28),0_20px_60px_-20px_rgba(34,211,238,0.65)]"
                : "border-cyan-400/30 text-cyan-300 hover:scale-105 hover:border-cyan-300/70 hover:text-cyan-200 hover:shadow-[0_0_0_1px_rgba(34,211,238,0.2),0_0_45px_rgba(34,211,238,0.28),0_20px_60px_-20px_rgba(34,211,238,0.65)] active:scale-[1.02]"
            }`}
          >
            {/* Pulsing ring */}
            <span
              aria-hidden="true"
              className={`absolute inset-[-10px] rounded-full border transition-all duration-500 ${
                isUnlockingOrExiting
                  ? "scale-125 border-emerald-400/40 opacity-0"
                  : "animate-pulse border-cyan-400/25 opacity-100"
              }`}
            />
            <span
              aria-hidden="true"
              className={`absolute inset-[-22px] rounded-full border border-emerald-400/10 transition-all duration-700 ${
                isUnlockingOrExiting ? "scale-150 opacity-0" : "animate-[pulse_2.8s_ease-in-out_infinite] opacity-100"
              }`}
            />

            {/* Glow burst on unlock */}
            <span
              aria-hidden="true"
              className={`absolute inset-0 rounded-full blur-xl transition-all duration-500 ${
                isUnlockingOrExiting ? "scale-[1.8] bg-emerald-400/25 opacity-100" : "scale-75 bg-cyan-400/20 opacity-0"
              }`}
            />
            <span
              aria-hidden="true"
              className={`absolute inset-[-6px] rounded-full border-2 transition-all duration-500 ${
                isUnlocking ? "scale-125 border-emerald-300/60 opacity-100" : "scale-100 border-transparent opacity-0"
              }`}
            />

            <span className={`relative transition-all duration-500 ${isUnlockingOrExiting ? "drop-shadow-[0_0_14px_rgba(52,211,153,0.7)]" : "group-hover:drop-shadow-[0_0_12px_rgba(34,211,238,0.55)]"}`}>
              <LockGlyph unlocking={isUnlockingOrExiting} />
            </span>
          </button>

          <div className="mt-8 space-y-3">
            <p className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Sidhinath Kumar
              <span className="mt-1 block text-gradient">Portfolio</span>
            </p>
            <p
              className={`text-base leading-relaxed transition-colors duration-300 sm:text-lg ${
                isUnlockingOrExiting ? "text-emerald-300" : "text-slate-300"
              }`}
              aria-live="polite"
            >
              {isUnlocking ? "Access Granted. Welcome..." : isExiting ? "Welcome" : "Click the lock to unlock"}
            </p>
            <p className={`text-sm text-slate-500 transition-opacity duration-300 ${isUnlockingOrExiting ? "opacity-0" : "opacity-100"}`}>
              Press Enter or Space to enter
            </p>
          </div>

          <div className="mt-8 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
            <span className="h-px w-8 bg-white/10" />
            <span>Full Stack Developer</span>
            <span className="h-px w-8 bg-white/10" />
          </div>
        </div>
      </div>
    </div>
  );
}
