"use client";

import { useRef } from "react";
import gsap from "gsap";
import clsx from "clsx";

type MagneticButtonProps = {
  href?: string;
  children: React.ReactNode;
  className?: string;
  variant?: "dark" | "light";
};

export default function MagneticButton({
  href = "#contact",
  children,
  className,
  variant = "dark",
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement | null>(null);

  const onMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.innerWidth < 1280) return;

    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    gsap.to(el, {
      x: x * 0.18,
      y: y * 0.18,
      duration: 0.45,
      ease: "power3.out",
    });
  };

  const onLeave = () => {
    if (!ref.current) return;

    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.7,
      ease: "elastic.out(1, 0.45)",
    });
  };

  return (
    <a
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={clsx(
        "group relative inline-flex h-12 min-w-37.5 items-center justify-center overflow-hidden rounded-full px-7 text-sm font-semibold transition-transform",
        variant === "dark" &&
          "bg-[#12110f] text-[#f5f1e8]! shadow-[0_18px_50px_rgba(18,17,15,0.18)]",
        variant === "light" &&
          "border border-black/10 bg-[#f5f1e8] text-[#12110f]!",
        className,
      )}
    >
      <span
        className={clsx(
          "relative z-10 block leading-none",
          variant === "dark" && "text-[#f5f1e8]!",
          variant === "light" && "text-[#12110f]!",
        )}
      >
        {children}
      </span>
    </a>
  );
}
