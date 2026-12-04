import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export function useAutoAdvance(length: number, enabled = true) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [interactionActive, setInteractionActive] = useState(false);
  const active = enabled && !interactionActive && !reduce;

  useEffect(() => {
    if (!active) return undefined;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % length), 4500);
    return () => window.clearInterval(timer);
  }, [active, length]);

  return {
    index,
    setIndex,
    next: () => setIndex((current) => (current + 1) % length),
    prev: () => setIndex((current) => (current - 1 + length) % length),
    bind: {
      onMouseEnter: () => setInteractionActive(true),
      onMouseLeave: () => setInteractionActive(false),
      onFocus: () => setInteractionActive(true),
      onBlur: () => setInteractionActive(false),
    },
  };
}
