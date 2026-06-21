import Reveal from "../Reveal";
import SplitReveal from "../SplitReveal";
import ParallaxImage from "../ParallaxImage";
import MagneticButton from "../MagneticButton";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="container-fluid relative flex min-h-screen flex-col justify-between pt-28"
    >
      <div className="grid gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-3">
          <p className="eyebrow">İnşaat ve Mimari Çözümler</p>
        </Reveal>

        <div className="md:col-span-9 mt-8">
          <SplitReveal
            as="h4"
            className="max-w-[13ch] text-[clamp(4rem,11vw,11rem)] font-medium leading-[0.78] tracking-[-0.085em]"
            start="top 100%"
          >
            İnşaat Sektöründe Lider
          </SplitReveal>
        </div>
      </div>

      <div className="grid items-end gap-8 pb-8 md:grid-cols-12">
        <Reveal className="md:col-span-4 md:col-start-2">
          <p className="max-w-124 text-[clamp(1.3rem,2.1vw,2.5rem)] leading-[1.05] tracking-[-0.055em]">
            Vizyon sahibi şirketler için olağanüstü çözümler.
          </p>
        </Reveal>

        <Reveal className="md:col-span-3 md:col-start-7">
          <MagneticButton>
            <p className="text-white">İletişime Geçin</p>
          </MagneticButton>
        </Reveal>

        <Reveal className="hidden md:col-span-2 md:block">
          <p className="eyebrow">Daha fazlası için kaydırın</p>
        </Reveal>
      </div>

      <div className="pointer-events-none absolute bottom-0 right-0 hidden h-[42vh] w-[34vw] translate-y-1/3 overflow-hidden rounded-tl-[2.5rem] md:block">
        <ParallaxImage
          src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?q=80&w=1400&auto=format&fit=crop"
          alt="Modern glass architecture"
          className="h-full w-full"
          speed={10}
        />
      </div>
    </section>
  );
}
