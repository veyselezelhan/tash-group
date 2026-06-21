"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import clsx from "clsx";

gsap.registerPlugin(ScrollTrigger);

type ParallaxImageProps = {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  speed?: number;
};

export default function ParallaxImage({
  src,
  alt,
  className,
  imageClassName,
  speed = 18,
}: ParallaxImageProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!wrapRef.current || !imgRef.current) return;

    const tween = gsap.fromTo(
      imgRef.current,
      {
        yPercent: -speed,
        scale: 1.12,
      },
      {
        yPercent: speed,
        scale: 1.04,
        ease: "none",
        scrollTrigger: {
          trigger: wrapRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );

    return () => {
      tween.kill();
    };
  }, [speed]);

  return (
    <div ref={wrapRef} className={clsx("overflow-hidden", className)}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        draggable={false}
        className={clsx("image-cover will-change-transform", imageClassName)}
      />
    </div>
  );
}
