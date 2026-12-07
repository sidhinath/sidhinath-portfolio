import { useEffect, useRef, useState } from "react";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Skip the animation entirely when it cannot run safely.
const shouldRevealImmediately = () => {
  if (typeof window === "undefined") return true;
  if (!("IntersectionObserver" in window)) return true;
  return prefersReducedMotion();
};

/*
 * Shared fallback so an element can never stay invisible if an
 * IntersectionObserver callback is delayed or never delivered.
 * A single passive scroll/resize listener checks every element that is
 * still waiting, so this stays cheap no matter how many cards are used.
 */
const pendingChecks = new Set();
let listening = false;
let timerId = 0;

const runChecks = () => {
  timerId = 0;
  const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
  pendingChecks.forEach((check) => check(viewportHeight));
};

// A short timeout keeps the fallback alive even when the browser is not
// producing animation frames (background tabs, some automation contexts).
const scheduleChecks = () => {
  if (timerId) return;
  timerId = window.setTimeout(runChecks, 60);
};

const startListening = () => {
  if (listening) return;
  listening = true;
  window.addEventListener("scroll", scheduleChecks, { passive: true });
  window.addEventListener("resize", scheduleChecks, { passive: true });
};

const stopListening = () => {
  if (!listening) return;
  listening = false;
  window.removeEventListener("scroll", scheduleChecks);
  window.removeEventListener("resize", scheduleChecks);
  if (timerId) {
    window.clearTimeout(timerId);
    timerId = 0;
  }
};

const registerCheck = (check) => {
  pendingChecks.add(check);
  startListening();
};

const unregisterCheck = (check) => {
  pendingChecks.delete(check);
  if (pendingChecks.size === 0) stopListening();
};

/**
 * Fades and slides its children into view once, using the native
 * IntersectionObserver API. No animation dependencies required.
 *
 * @param {object} props
 * @param {React.ElementType} [props.as="div"] Element or component to render.
 * @param {number} [props.delay=0] Stagger delay in milliseconds.
 */
export default function ScrollReveal({
  as: Tag = "div",
  children,
  className = "",
  delay = 0,
  ...rest
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(shouldRevealImmediately);

  useEffect(() => {
    if (isVisible) return undefined;

    const node = ref.current;
    if (!node) return undefined;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const revealNow = () => setIsVisible(true);

    // Never leave content hidden when motion is reduced or IO is unavailable.
    if (media.matches || typeof IntersectionObserver === "undefined") {
      revealNow();
      return undefined;
    }

    // Safety net for elements already on screen when the page mounts.
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      revealNow();
      return undefined;
    }

    // Fallback for browsers that throttle or drop observer notifications.
    // threshold 0 plus a 48px bottom inset matches the observer below.
    const checkInView = (viewportHeight) => {
      const current = ref.current;
      if (!current) return;
      const currentRect = current.getBoundingClientRect();
      if (currentRect.top < viewportHeight - 48 && currentRect.bottom > 0) {
        revealNow();
      }
    };

    let observer;

    try {
      // threshold 0 means even very tall sections reveal as soon as they touch
      // the viewport, which keeps mobile screens from getting stuck hidden.
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setIsVisible(true);
            observer.disconnect();
          }
        },
        { threshold: 0, rootMargin: "0px 0px -48px 0px" }
      );
      observer.observe(node);
      registerCheck(checkInView);
    } catch {
      revealNow();
    }

    const handleMotionPreference = (event) => {
      if (event.matches) revealNow();
    };
    media.addEventListener?.("change", handleMotionPreference);

    return () => {
      observer?.disconnect();
      unregisterCheck(checkInView);
      media.removeEventListener?.("change", handleMotionPreference);
    };
  }, [isVisible]);

  return (
    <Tag
      ref={ref}
      data-scroll-reveal={isVisible ? "visible" : "hidden"}
      className={`${className} transition-[opacity,transform] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
