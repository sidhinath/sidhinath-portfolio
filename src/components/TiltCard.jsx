import Tilt from "react-parallax-tilt";
import useTiltEnabled from "../hooks/useTiltEnabled.js";

/**
 * Shared 3D tilt wrapper used across portfolio cards.
 * Tilt is automatically disabled on small/touch screens for smooth scrolling.
 */
export default function TiltCard({ children, className = "" }) {
  const enabled = useTiltEnabled();

  return (
    <Tilt
      tiltMaxAngleX={12}
      tiltMaxAngleY={12}
      glareEnable={enabled}
      glareMaxOpacity={0.2}
      glareColor="#ffffff"
      glarePosition="all"
      scale={enabled ? 1.03 : 1}
      transitionSpeed={400}
      tiltEnable={enabled}
      className={className}
    >
      {children}
    </Tilt>
  );
}
