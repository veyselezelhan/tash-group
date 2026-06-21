"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import clsx from "clsx";

gsap.registerPlugin(ScrollTrigger);

type SplitRevealProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: number;
  start?: string;
  once?: boolean;
  duration?: number;
  stagger?: number;
};

export default function SplitReveal({
  as: Tag = "div",
  children,
  className,
  delay = 0,
  start = "top 86%",
  once = true,
  duration = 1.15,
  stagger = 0.025,
}: SplitRevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;

    if (!el) return;

    const split = new SplitType(el, {
      types: "lines,words",
      lineClass: "split-line",
      wordClass: "split-word",
    });

    const words = split.words ?? [];

    if (!words.length) {
      split.revert();
      return;
    }

    gsap.set(words, {
      yPercent: 112,
      opacity: 0,
      rotate: 1.5,
      transformOrigin: "left bottom",
      willChange: "transform, opacity",
    });

    const tween = gsap.to(words, {
      yPercent: 0,
      opacity: 1,
      rotate: 0,
      duration,
      ease: "power4.out",
      stagger,
      delay,
      scrollTrigger: {
        trigger: el,
        start,
        once,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      split.revert();
    };
  }, [delay, start, once, duration, stagger]);

  return (
    <Tag ref={ref} className={clsx("will-change-transform", className)}>
      {children}
    </Tag>
  );
}
