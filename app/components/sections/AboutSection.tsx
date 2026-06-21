import ParallaxImage from "../ParallaxImage";
import Reveal from "../Reveal";
import SplitReveal from "../SplitReveal";
import { aboutContent } from "@/lib/data";

export default function AboutSection() {
  return (
    <section id="about" className="container-fluid py-20 md:py-36">
      <div className="grid gap-8 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-4">
          <Reveal>
            <p className="eyebrow">{aboutContent.eyebrow}</p>
          </Reveal>
        </div>

        <div className="md:col-span-8">
          <SplitReveal
            as="h2"
            className="max-w-[12ch] text-[clamp(3rem,14vw,11rem)] font-medium leading-[0.9] tracking-[-0.075em] md:leading-[0.84] md:tracking-[-0.08em]"
          >
            {aboutContent.title}
          </SplitReveal>
        </div>
      </div>

      <div className="mt-12 grid gap-7 md:mt-20 md:grid-cols-12 md:items-end">
        <Reveal className="md:col-span-5 md:col-start-2">
          <p className="max-w-[38rem] text-[clamp(1.45rem,7vw,3rem)] leading-[1.06] tracking-[-0.06em] md:leading-[1.02]">
            {aboutContent.description}
          </p>
        </Reveal>

        <Reveal className="md:col-span-4 md:col-start-8">
          <p className="text-sm leading-[1.55] text-black/55 md:text-base">
            {aboutContent.smallText}
          </p>
        </Reveal>
      </div>

      <div className="mt-10 grid gap-4 md:mt-16 md:grid-cols-12">
        <ParallaxImage
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1800&auto=format&fit=crop"
          alt={aboutContent.imageAlt}
          className="h-[42svh] rounded-[1.6rem] md:col-span-8 md:h-[58vh] md:rounded-[2rem]"
        />

        <div className="dark-panel noise-card flex min-h-[280px] flex-col justify-between rounded-[1.6rem] p-5 md:col-span-4 md:min-h-[360px] md:rounded-[2rem] md:p-6">
          <p className="eyebrow text-black/45">{aboutContent.cardEyebrow}</p>

          <p className="text-[clamp(2rem,10vw,4.8rem)] leading-[0.92] tracking-[-0.07em] md:leading-[0.9]">
            {aboutContent.cardTitle}
          </p>
        </div>
      </div>
    </section>
  );
}
