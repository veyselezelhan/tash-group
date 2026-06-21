"use client";

import { Menu } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import gsap from "gsap";
import { navItems, site } from "@/lib/data";
import Image from "next/image";

export default function NavigationIsland() {
  const navRef = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(navItems[0]?.label ?? "Hakkımızda");

  useEffect(() => {
    const onScroll = () => {
      const sections = navItems
        .map((item) => {
          const id = item.href.replace("#", "");
          const el = document.getElementById(id);

          if (!el) return null;

          return {
            label: item.label,
            top: Math.abs(
              el.getBoundingClientRect().top - window.innerHeight * 0.32,
            ),
          };
        })
        .filter(Boolean) as { label: string; top: number }[];

      const closest = sections.sort((a, b) => a.top - b.top)[0];

      if (closest) {
        setActive(closest.label);
      }
    };

    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!navRef.current) return;

    gsap.to(navRef.current, {
      y: 0,
      opacity: 1,
      scale: 1,
      duration: 0.8,
      ease: "power4.out",
      delay: 0.2,
    });
  }, []);

  const expanded = open;

  return (
    <div
      ref={navRef}
      className="fixed left-1/2 top-3 z-50 w-[calc(100%-2rem)] max-w-[760px] -translate-x-1/2 translate-y-[-16px] scale-[0.98] rounded-3xl bg-white/90 px-4 py-3 opacity-0 shadow-2xl backdrop-blur md:top-5 md:w-[calc(100%-4rem)]"
    >
      <nav
        className={clsx(
          "overflow-hidden transition-all duration-500",
          expanded
            ? "rounded-[1.6rem] px-3 py-3"
            : "rounded-[1.6rem] px-2.5 py-2 md:px-3",
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <a
            href="#home"
            className="flex h-10 min-w-0 items-center rounded-full px-3 text-sm font-semibold tracking-[-0.02em] md:px-4"
          >
            <Image
              src="https://krrsme5shednx75x.public.blob.vercel-storage.com/tash-group/Untitled-1.png"
              alt="Tash Group Logo"
              width={130}
              height={130}
              className="mr-3 h-auto w-[130px] object-contain"
              priority
            />
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={expanded ? "Menüyü kapat" : "Menüyü aç"}
            className="flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-medium text-[#12110f]"
          >
            <Menu size={22} />

            <span className="relative h-2 w-2">
              <span
                className={clsx(
                  "absolute inset-0 rounded-full bg-current transition-transform duration-300",
                  expanded && "scale-[1.55]",
                )}
              />
            </span>
          </button>
        </div>

        <div
          className={clsx(
            "grid transition-all duration-500",
            expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
          )}
        >
          <div className="overflow-hidden">
            <div className="mt-3 grid gap-1 border-t border-black/10 pt-3 md:grid-cols-5">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={clsx(
                    "rounded-full px-4 py-3 text-sm transition-colors",
                    active === item.label
                      ? "bg-[#12110f] !text-[#f5f1e8]"
                      : "text-[#12110f] hover:bg-black/5",
                  )}
                >
                  <span
                    className={clsx(
                      "block font-medium",
                      active === item.label && "!text-[#f5f1e8]",
                    )}
                  >
                    {item.label}
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-2 grid gap-2 rounded-[1.25rem] bg-black/[0.035] px-4 py-3 text-xs text-black/60 md:flex md:flex-wrap md:items-center md:justify-between">
              <span>{site.phone}</span>

              <span className="mobile-safe-text">{site.email}</span>

              <a href="#contact" className="font-medium text-black">
                Teklif Al
              </a>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}
