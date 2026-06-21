"use client";

import { useState } from "react";

import { testimonials, testimonialsContent } from "@/lib/data";
import Reveal from "../Reveal";
import SplitReveal from "../SplitReveal";

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const item = testimonials[active];

  const next = () => {
    setActive((value) => (value + 1) % testimonials.length);
  };

  const prev = () => {
    setActive(
      (value) => (value - 1 + testimonials.length) % testimonials.length,
    );
  };

  return (
    <section className="container-fluid py-20 md:py-36">
      <div className="dark-panel noise-card rounded-[1.6rem] p-5 md:rounded-[2rem] md:p-10">
        <div className="grid gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-4">
            <Reveal>
              <p className="eyebrow text-black/40">
                {testimonialsContent.eyebrow} /{" "}
                {String(active + 1).padStart(2, "0")} /{" "}
                {String(testimonials.length).padStart(2, "0")}
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-8">
            <SplitReveal
              key={item.quote}
              as="blockquote"
              className="text-[clamp(2rem,9vw,7rem)] leading-[0.98] tracking-[-0.075em] md:leading-[0.9] md:tracking-[-0.08em]"
            >
              “{item.quote}”
            </SplitReveal>

            <div className="mt-10 flex flex-wrap items-end justify-between gap-8 md:mt-14">
              <div>
                <p className="text-base md:text-lg">{item.name}</p>
                <p className="mt-1 text-sm text-black/45">{item.role}</p>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={prev}
                  className="h-11 w-11 rounded-full border border-black/15 text-sm"
                >
                  ←
                </button>

                <button
                  type="button"
                  onClick={next}
                  className="h-11 w-11 rounded-full border border-black/15 text-sm"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
