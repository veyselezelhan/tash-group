import { collectionItems } from "@/lib/data";
import Reveal from "../Reveal";
import SplitReveal from "../SplitReveal";
import { collectionContent } from "@/lib/data";

export default function CollectionSection() {
  return (
    <section id="collection" className="container-fluid py-20 md:py-36">
      <div className="grid gap-8 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-4">
          <Reveal>
            <p className="eyebrow">{collectionContent.eyebrow}</p>
          </Reveal>
        </div>

        <div className="md:col-span-7">
          <SplitReveal
            as="h2"
            className="text-[clamp(2.8rem,13vw,8.5rem)] font-medium leading-[0.9] tracking-[-0.075em] md:leading-[0.88]"
          >
            {collectionContent.title}
          </SplitReveal>
        </div>
      </div>

      <div className="mt-10 grid gap-3 sm:grid-cols-2 md:mt-16 md:grid-cols-4">
        {collectionItems.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.04}>
            <article className="group flex min-h-[270px] flex-col justify-between rounded-[1.6rem] border border-black/10 bg-[#f5f1e8]/50 p-5 transition-all duration-500 hover:bg-[#12110f] hover:text-[#f5f1e8] md:min-h-[420px] md:rounded-[2rem]">
              <div>
                <p className="eyebrow transition-colors group-hover:text-[#f5f1e8]/55">
                  {item.category}
                </p>

                <h3 className="mt-7 text-[clamp(1.8rem,8vw,3.5rem)] leading-[0.96] tracking-[-0.065em] md:mt-8 md:leading-[0.92]">
                  {item.title}
                </h3>
              </div>

              <p className="mt-8 text-sm leading-[1.5] text-black/55 transition-colors group-hover:text-[#f5f1e8]/65">
                {item.text}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
