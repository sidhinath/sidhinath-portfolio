import { useEffect, useState } from "react";

/**
 * Enable 3D tilt only on devices with a fine pointer (mouse/trackpad)
 * and a reasonable viewport width, so touch scrolling stays smooth.
 */
export default function useTiltEnabled() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;

    const media = window.matchMedia("(min-width: 768px) and (pointer: fine)");
    const update = () => setEnabled(media.matches);

    update();

    if (media.addEventListener) {
      media.addEventListener("change", update);
      return () => media.removeEventListener("change", update);
    }

    // Fallback for older browsers
    media.addListener(update);
    return () => media.removeListener(update);
  }, []);

  return enabled;
}
