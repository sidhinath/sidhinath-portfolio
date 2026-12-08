import { useEffect, useState } from "react";

const STORAGE_KEY = "portfolio_unlocked";

function LockIcon({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="5" y="10" width="14" height="10" rx="2.2" />
      <path d="M8 10V7a4 4 0 1 1 8 0v3" />
      <circle cx="12" cy="15" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function UnlockIcon({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="5" y="10" width="14" height="10" rx="2.2" />
      <path d="M8 10V7a4 4 0 0 1 7.7-1.5" />
      <circle cx="12" cy="15" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Preloader() {
  const [isLocked, setIsLocked] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return window.sessionStorage.getItem(STORAGE_KEY) !== "true";
    } catch {
      return true;
    }
  });
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [isGone, setIsGone] = useState(() => {
    if (typeof window === "undefined") return true;
    try {
      return window.sessionStorage.getItem(STORAGE_KEY) === "true";
    } catch {
      return false;
    }
  });

  // Lock page scroll only while the gate is visible.
  useEffect(() => {
    if (typeof document === "undefined") return undefined;
    if (!isGone) {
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
    }

    return undefined;
  }, [isGone]);

  const handleUnlock = () => {
    if (!isLocked || isUnlocking) return;
    setIsUnlocking(true);

    try {
      window.sessionStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // Ignore storage errors (private mode/restrictions) and still unlock for this view.
    }

    // Let the unlock animation play before removing the overlay.
    window.setTimeout(() => {
      setIsLocked(false);
    }, 650);

    window.setTimeout(() => {
      setIsGone(true);
    }, 1100);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleUnlock();
    }
  };

  if (isGone) return null;

  return (
    <div
      className={`fixed inset-0 z-[70] flex items-center justify-center overflow-hidden bg-slate-950/95 backdrop-blur-xl transition-all duration-700 ease-out ${
        isLocked ? "opacity-100 scale-100" : "pointer-events-none opacity-0 scale-105"
      }`}
      aria-hidden={isLocked ? "false" : "true"}
    >
      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(40rem 28rem at 50% 40%, rgba(34,211,238,0.14), transparent 65%), radial-gradient(30rem 24rem at 60% 65%, rgba(16,185,129,0.10), transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 opacity-40"
      />

      <div
        className={`relative mx-6 flex w-full max-w-md flex-col items-center px-6 py-10 text-center transition-all duration-700 ease-out ${
          isLocked ? "translate-y-0 opacity-100" : "-translate-y-6 opacity-0"
        }`}
      >
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300 sm:text-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
          Welcome
        </p>

        <button
          type="button"
          onClick={handleUnlock}
          onKeyDown={handleKeyDown}
          aria-label={isUnlocking ? "Unlocking portfolio" : "Unlock portfolio"}
          aria-pressed={isUnlocking}
          className="group relative mt-2 grid h-28 w-28 place-items-center rounded-full border border-cyan-400/30 bg-slate-900/70 text-cyan-300 shadow-[0_0_0_1px_rgba(34,211,238,0.08),0_20px_60px_-20px_rgba(34,211,238,0.55)] outline-none transition-all duration-300 hover:scale-105 hover:border-cyan-300/70 hover:text-cyan-200 hover:shadow-[0_0_0_1px_rgba(34,211,238,0.2),0_0_45px_rgba(34,211,238,0.28),0_20px_60px_-20px_rgba(34,211,238,0.65)] focus-visible:ring-2 focus-visible:ring-cyan-400/80 focus-visible:ring-offset-4 focus-visible:ring-offset-slate-950 active:scale-[1.02] sm:h-32 sm:w-32"
        >
          {/* Pulsing ring */}
          <span
            aria-hidden="true"
            className={`absolute inset-[-10px] rounded-full border border-cyan-400/25 ${isUnlocking ? "animate-ping opacity-30" : "animate-pulse"}`}
          />
          <span
            aria-hidden="true"
            className={`absolute inset-[-22px] rounded-full border border-emerald-400/10 ${isUnlocking ? "scale-125 opacity-0" : "animate-[pulse_2.8s_ease-in-out_infinite] opacity-100"} transition-all duration-700`}
          />
          {/* Glow burst on unlock */}
          <span
            aria-hidden="true"
            className={`absolute inset-0 rounded-full bg-cyan-400/20 blur-xl transition-all duration-500 ${
              isUnlocking ? "scale-150 opacity-100" : "scale-75 opacity-0"
            }`}
          />

          <span className="relative">
            {isUnlocking ? (
              <UnlockIcon className="h-12 w-12 drop-shadow-[0_0_14px_rgba(52,211,153,0.55)] transition-all duration-300 sm:h-14 sm:w-14" />
            ) : (
              <LockIcon className="h-12 w-12 transition-all duration-300 group-hover:drop-shadow-[0_0_12px_rgba(34,211,238,0.55)] sm:h-14 sm:w-14" />
            )}
          </span>
        </button>

        <div className="mt-8 space-y-3">
          <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Sidhinath Kumar
            <span className="mt-1 block text-gradient">Portfolio</span>
          </h1>
          <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
            {isUnlocking ? "Unlocking..." : "Click the lock to unlock"}
          </p>
          <p className="text-sm text-slate-500">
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
  );
}
