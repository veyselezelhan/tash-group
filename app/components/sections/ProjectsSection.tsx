"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { projects, projectsContent } from "@/lib/data";
import Reveal from "../Reveal";
import SplitReveal from "../SplitReveal";

export default function ProjectsSection() {
  const [active, setActive] = useState(0);
  const imageRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!imageRef.current) return;

    gsap.fromTo(
      imageRef.current,
      {
        opacity: 0.65,
        scale: 1.04,
        filter: "blur(8px)",
      },
      {
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
        duration: 0.75,
        ease: "power3.out",
      },
    );
  }, [active]);

  return (
    <section id="projects" className="container-fluid py-20 md:py-36">
      <div className="grid gap-8 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-4">
          <Reveal>
            <p className="eyebrow">{projectsContent.eyebrow}</p>
          </Reveal>
        </div>

        <div className="md:col-span-7">
          <SplitReveal
            as="h2"
            className="text-[clamp(2.8rem,13vw,8rem)] font-medium leading-[0.9] tracking-[-0.075em] md:leading-[0.88]"
          >
            {projectsContent.title}
          </SplitReveal>
        </div>
      </div>

      <div className="mt-10 grid gap-8 md:mt-16 md:grid-cols-12">
        <div className="order-2 md:order-1 md:col-span-6">
          <div className="border-t border-black/10">
            {projects.map((project, index) => (
              <button
                key={project.title}
                type="button"
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
                className="grid w-full gap-4 border-b border-black/10 py-6 text-left transition-colors md:grid-cols-12 md:py-7"
              >
                <span className="eyebrow md:col-span-2">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="md:col-span-7">
                  <span className="block text-[clamp(1.4rem,3.2vw,3.2rem)] leading-[0.96] tracking-[-0.07em] md:leading-[0.9]">
                    {project.title}
                  </span>

                  <span className="mt-3 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-black/10 px-3 py-1 text-xs text-black/55"
                      >
                        {tag}
                      </span>
                    ))}
                  </span>
                </span>

                <span className="text-sm text-black/50 md:col-span-3 md:text-right">
                  {project.location}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="order-1 md:sticky md:top-28 md:order-2 md:col-span-6 md:h-[72vh]">
          <div className="h-[42svh] overflow-hidden rounded-[1.6rem] md:h-[72vh] md:rounded-[2rem]">
            <img
              ref={imageRef}
              key={projects[active].image}
              src={projects[active].image}
              alt={projects[active].title}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
