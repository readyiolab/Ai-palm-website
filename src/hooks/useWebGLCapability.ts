import { useSyncExternalStore } from "react";

export type RenderMode = "full" | "lite" | "fallback";

const detectWebGL = () => {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl") || canvas.getContext("experimental-webgl"));
  } catch {
    return false;
  }
};

const getClientMode = (): RenderMode => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  if (!detectWebGL() || reducedMotion || saveData) return "fallback";
  if (window.matchMedia("(max-width: 767px)").matches) return "lite";
  return "full";
};

const subscribe = (onStoreChange: () => void) => {
  const media = window.matchMedia("(max-width: 767px)");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onStoreChange);
  motion.addEventListener("change", onStoreChange);
  return () => {
    media.removeEventListener("change", onStoreChange);
    motion.removeEventListener("change", onStoreChange);
  };
};

export const useWebGLCapability = (): RenderMode =>
  useSyncExternalStore(subscribe, getClientMode, () => "fallback");
