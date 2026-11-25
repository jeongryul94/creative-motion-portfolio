"use client";

// Adapted from Motion Primitives Spotlight (MIT). See THIRD_PARTY_NOTICES.md.
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useSpring, useTransform } from "motion/react";

export function Spotlight({ size = 320 }: { size?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const reduced = useReducedMotion();
  const x = useSpring(0, { stiffness: 180, damping: 28 });
  const y = useSpring(0, { stiffness: 180, damping: 28 });
  const left = useTransform(x, (value) => value - size / 2);
  const top = useTransform(y, (value) => value - size / 2);

  useEffect(() => {
    const parent = ref.current?.parentElement;
    if (!parent || reduced || !window.matchMedia("(hover: hover)").matches) return;
    const controller = new AbortController();
    const options = { signal: controller.signal };
    parent.addEventListener("pointermove", (event) => {
      const bounds = parent.getBoundingClientRect();
      x.set(event.clientX - bounds.left);
      y.set(event.clientY - bounds.top);
    }, options);
    parent.addEventListener("pointerenter", () => setHovered(true), options);
    parent.addEventListener("pointerleave", () => setHovered(false), options);
    return () => controller.abort();
  }, [reduced, x, y]);

  return <motion.div ref={ref} aria-hidden className="pointer-events-none absolute z-0 rounded-full bg-[radial-gradient(circle,rgba(209,239,120,0.12),transparent_70%)] transition-opacity duration-300" style={{ width: size, height: size, left, top, opacity: hovered && !reduced ? 1 : 0 }} />;
}
