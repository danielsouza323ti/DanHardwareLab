import type { ReactNode } from "react";
import { useReveal } from "@/hooks/useReveal";

type RevealDirection = "up" | "down" | "left" | "right" | "none";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: RevealDirection;
  immediate?: boolean;
  threshold?: number;
  rootMargin?: string;
}

const HIDDEN_TRANSFORM: Record<RevealDirection, string> = {
  up: "translate-y-8 scale-[0.98]",
  down: "-translate-y-8 scale-[0.98]",
  left: "translate-x-8",
  right: "-translate-x-8",
  none: "scale-[0.97]",
};

export function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
  immediate = false,
  threshold,
  rootMargin,
}: RevealProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>({
    immediate,
    threshold,
    rootMargin,
  });

  const stateClasses = isVisible
    ? "opacity-100 translate-x-0 translate-y-0 scale-100"
    : `opacity-0 ${HIDDEN_TRANSFORM[direction]}`;

  return (
    <div
      ref={ref}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
      className={`transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] motion-reduce:transition-none motion-reduce:transform-none ${stateClasses} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
