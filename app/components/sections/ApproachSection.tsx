import { approachContent, approachSteps } from "@/lib/data";
import Reveal from "../Reveal";
import SplitReveal from "../SplitReveal";
import MagneticButton from "../MagneticButton";

export default function ApproachSection() {
  return (
    <section id="approach" className="container-fluid py-20 md:py-36">
      <div className="grid gap-8 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-4">
          <Reveal>
            <p className="eyebrow">{approachContent.eyebrow}</p>
          </Reveal>
        </div>

        <div className="md:col-span-8">
          <SplitReveal
            as="h2"
            className="text-[clamp(2.8rem,13vw,9rem)] font-medium leading-[0.9] tracking-[-0.075em] md:leading-[0.86] md:tracking-[-0.08em]"
          >
            {approachContent.title}
          </SplitReveal>
        </div>
      </div>

      <div className="mt-10 grid gap-3 md:mt-16 md:grid-cols-3">
        {approachSteps.map((step, index) => (
          <Reveal key={step.title} delay={index * 0.05}>
            <article className="min-h-[260px] rounded-[1.6rem] border border-black/10 bg-[#f5f1e8]/50 p-5 md:min-h-[340px] md:rounded-[2rem] md:p-6">
              <p className="eyebrow">{String(index + 1).padStart(2, "0")}</p>

              <h3 className="mt-16 text-[clamp(2rem,10vw,4.5rem)] leading-[0.96] tracking-[-0.07em] md:mt-24 md:leading-[0.9]">
                {step.title}
              </h3>

              <p className="mt-6 max-w-[22rem] text-sm leading-[1.55] text-black/55">
                {step.text}
              </p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-8 md:mt-10">
        <MagneticButton>{approachContent.button}</MagneticButton>
      </Reveal>
    </section>
  );
}
