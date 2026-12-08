import { useEffect, useRef, useState } from "react";

export const CursorSpotlight = () => {
  const spotRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerQuery = window.matchMedia("(pointer: fine)");

    const syncEnabled = () => {
      setEnabled(!motionQuery.matches && pointerQuery.matches);
    };

    syncEnabled();
    motionQuery.addEventListener("change", syncEnabled);
    pointerQuery.addEventListener("change", syncEnabled);

    return () => {
      motionQuery.removeEventListener("change", syncEnabled);
      pointerQuery.removeEventListener("change", syncEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const spot = spotRef.current;
    if (!spot) return;

    const paint = () => {
      spot.style.setProperty("--spot-x", `${posRef.current.x}px`);
      spot.style.setProperty("--spot-y", `${posRef.current.y}px`);
      rafRef.current = null;
    };

    const schedule = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(paint);
    };

    const onMove = (event: PointerEvent) => {
      posRef.current = { x: event.clientX, y: event.clientY };
      spot.style.opacity = "1";
      schedule();
    };

    const onLeave = () => {
      spot.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={spotRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-40 opacity-0 transition-opacity duration-300"
      style={{
        background:
          "radial-gradient(420px circle at var(--spot-x, -999px) var(--spot-y, -999px), hsl(var(--gold) / 0.22), transparent 70%)",
      }}
    />
  );
};
