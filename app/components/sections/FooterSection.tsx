import { footerContent, site } from "@/lib/data";
import SplitReveal from "../SplitReveal";
import MagneticButton from "../MagneticButton";

export default function FooterSection() {
  return (
    <footer
      id="contact"
      className="container-fluid pb-4 pt-20 md:pb-6 md:pt-36"
    >
      <div className="dark-panel noise-card rounded-[1.6rem] p-5 md:rounded-[2rem] md:p-10">
        <div className="grid min-h-[auto] gap-14 md:min-h-[74vh] md:grid-cols-12 md:gap-16">
          <div className="flex flex-col justify-between gap-14 md:col-span-5">
            <p className="eyebrow text-black/40">{footerContent.eyebrow}</p>

            <div>
              <p className="text-sm text-black/45">
                {footerContent.phoneLabel}
              </p>

              <p className="mt-2 text-[clamp(1.8rem,9vw,4rem)] leading-[1] tracking-[-0.06em]">
                {site.phone}
              </p>

              <p className="mt-8 text-sm text-black/45">
                {footerContent.emailLabel}
              </p>

              <p className="mobile-safe-text mt-2 text-[clamp(1.55rem,7vw,4rem)] leading-[1.05] tracking-[-0.055em]">
                {site.email}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-12 md:col-span-7">
            <SplitReveal
              as="h2"
              className="text-[clamp(3rem,14vw,13rem)] font-medium leading-[0.86] tracking-[-0.08em] md:leading-[0.78] md:tracking-[-0.085em]"
            >
              {footerContent.title}
            </SplitReveal>

            <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
              <MagneticButton>{footerContent.button}</MagneticButton>

              <div className="flex flex-wrap gap-4 text-sm text-black/45">
                {footerContent.socials.map((social) => (
                  <a href="#" key={social}>
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-black/10 pt-5 text-xs text-black/35 sm:flex-row">
          <span>{footerContent.copyright}</span>
          <span>{footerContent.credit}</span>
        </div>
      </div>
    </footer>
  );
}
