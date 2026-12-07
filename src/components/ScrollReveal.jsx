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

/**
 * Fades and slides its children into view whenever they enter the viewport,
 * using the native IntersectionObserver API. No animation dependencies required.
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
    const node = ref.current;
    if (!node) return undefined;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Never leave content hidden when motion is reduced or IO is unavailable.
    if (media.matches || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return undefined;
    }

    // Reveal immediately if already visible on initial mount.
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setIsVisible(true);
    }

    let observer;

    try {
      observer = new IntersectionObserver(
        (entries) => {
          const [entry] = entries;
          if (entry) {
            setIsVisible(entry.isIntersecting);
          }
        },
        { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
      );
      observer.observe(node);
    } catch {
      setIsVisible(true);
    }

    const handleMotionPreference = (event) => {
      if (event.matches) setIsVisible(true);
    };
    media.addEventListener?.("change", handleMotionPreference);

    return () => {
      observer?.disconnect();
      media.removeEventListener?.("change", handleMotionPreference);
    };
  }, []);

  return (
    <Tag
      ref={ref}
      data-scroll-reveal={isVisible ? "visible" : "hidden"}
      className={`${className} transition-all duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
