/**
 * Eased window scroll to a target Y.
 *
 * Why not `behavior: "smooth"`? The browser picks its own speed and curve, which
 * on a long page feels like a jump. Here the duration grows with distance
 * (clamped) and an ease-in-out curve makes it lift off gently, glide, and
 * settle at the top.
 *
 * If the user scrolls/touches/presses a key mid-way, we stop and hand control
 * back instead of fighting them.
 */
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

export function smoothScrollTo(targetY: number, onDone?: () => void) {
  const startY = window.scrollY;
  const distance = targetY - startY;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || Math.abs(distance) < 2) {
    window.scrollTo(0, targetY);
    onDone?.();
    return;
  }

  // ~0.6s for short hops, up to 1.6s for the full page
  const duration = Math.min(1600, Math.max(600, Math.abs(distance) * 0.35));
  const start = performance.now();
  let frame = 0;

  const cancel = () => {
    cancelAnimationFrame(frame);
    stopListening();
  };
  const events = ["wheel", "touchstart", "keydown"] as const;
  const stopListening = () => events.forEach((e) => window.removeEventListener(e, cancel));
  events.forEach((e) => window.addEventListener(e, cancel, { passive: true }));

  const step = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    window.scrollTo(0, startY + distance * easeInOutCubic(t));
    if (t < 1) {
      frame = requestAnimationFrame(step);
    } else {
      stopListening();
      onDone?.();
    }
  };
  frame = requestAnimationFrame(step);
}
