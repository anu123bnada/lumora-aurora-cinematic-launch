import { useEffect, useRef } from "react";
import { useMotionValue, useSpring } from "framer-motion";

export type Palette = {
  id: string;
  name: string;
  /** rim colors: [shadow, highlight] */
  rim: [string, string];
  /** back panel gradient */
  back: string;
  glow: string;
  swatch: string;
};

export const PALETTES: Palette[] = [
  {
    id: "titanium",
    name: "Natural Titanium",
    rim: ["#3a3d44", "#d4d7de"],
    back: "linear-gradient(145deg,#8e929c 0%,#4b4f58 45%,#9ea2ad 100%)",
    glow: "#a7b4ff",
    swatch: "linear-gradient(135deg,#d8dbe2,#6b6f79)",
  },
  {
    id: "obsidian",
    name: "Obsidian Black",
    rim: ["#0c0d10", "#6a6d76"],
    back: "linear-gradient(145deg,#24262c 0%,#07080a 50%,#2a2c33 100%)",
    glow: "#6e7bff",
    swatch: "linear-gradient(135deg,#3a3c44,#050506)",
  },
  {
    id: "violet",
    name: "Aurora Violet",
    rim: ["#2c1f66", "#b9a7ff"],
    back: "linear-gradient(145deg,#7c5cff 0%,#3a2391 45%,#ff7ad9 110%)",
    glow: "#a78bff",
    swatch: "linear-gradient(135deg,#9d84ff,#ff7ad9)",
  },
  {
    id: "solar",
    name: "Solar Gold",
    rim: ["#6b3f14", "#ffd9a3"],
    back: "linear-gradient(145deg,#ffcf8a 0%,#c4732c 50%,#ffb36b 100%)",
    glow: "#ffb36b",
    swatch: "linear-gradient(135deg,#ffd9a3,#c4732c)",
  },
];

export const WALLPAPER =
  "https://images.pexels.com/photos/24797166/pexels-photo-24797166.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800";
export const LANDSCAPE =
  "https://images.pexels.com/photos/11163056/pexels-photo-11163056.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600";

/** Normalised (-1..1) smoothed pointer position, relative to the viewport. */
export function usePointer() {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 70, damping: 18, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 70, damping: 18, mass: 0.5 });
  useEffect(() => {
    const move = (e: PointerEvent) => {
      rawX.set((e.clientX / window.innerWidth) * 2 - 1);
      rawY.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [rawX, rawY]);
  return { x, y };
}

/** Writes --mx / --my on the element so CSS spotlights can follow the pointer. */
export function useSpotlight<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const onPointerMove = (e: React.PointerEvent<T>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return { ref, onPointerMove };
}
