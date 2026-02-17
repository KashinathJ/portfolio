/**
 * Mouse-follow glow: subtle radial gradient that highlights content
 * as the user scrolls. Non-blocking, pointer-events-none.
 */
import { useMouseGlow } from '../context/MouseGlowContext';

const RADIUS = 420;
const OPACITY = 0.18;

export default function MouseGlowSpot() {
  const { x, y } = useMouseGlow();

  return (
    <div
      className="fixed inset-0 pointer-events-none -z-[1]"
      aria-hidden
      style={{
        background: `radial-gradient(
          circle ${RADIUS}px at ${x}px ${y}px,
          rgba(34, 211, 238, ${OPACITY}) 0%,
          rgba(34, 211, 238, ${OPACITY * 0.3}) 35%,
          transparent 70%
        )`,
      }}
    />
  );
}
