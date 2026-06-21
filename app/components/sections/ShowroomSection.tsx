import MagneticButton from "../MagneticButton";
import ParallaxImage from "../ParallaxImage";
import Reveal from "../Reveal";
import SplitReveal from "../SplitReveal";

export default function ShowroomSection() {
  return (
    <section className="container-fluid py-24 md:py-36">
      <div className="grid gap-4 md:grid-cols-12">
        <div className="dark-panel noise-card flex min-h-[560px] flex-col justify-between rounded-[2rem] p-6 md:col-span-5">
          <div>
            <p className="eyebrow text-white/45">Showroom</p>

            <SplitReveal
              as="h2"
              className="mt-10 max-w-[8ch] text-[clamp(3rem,7vw,8rem)] leading-[0.86] tracking-[-0.08em]"
            >
              Detayların gerçeğe dönüştüğü yer.
            </SplitReveal>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div></div>

            <div className="md:text-right">
              <MagneticButton>Showroom</MagneticButton>
            </div>
          </div>
        </div>

        <Reveal className="md:col-span-7">
          <ParallaxImage
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1800&auto=format&fit=crop"
            alt="Showroom interior"
            className="h-[560px] rounded-[2rem]"
          />
        </Reveal>
      </div>
    </section>
  );
}
