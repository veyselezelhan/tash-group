import AboutSection from "./components/sections/AboutSection";
import ApproachSection from "./components/sections/ApproachSection";
import CollectionSection from "./components/sections/CollectionSection";
import FooterSection from "./components/sections/FooterSection";
import HeroSection from "./components/sections/HeroSection";
import ProjectsSection from "./components/sections/ProjectsSection";
import ShowroomSection from "./components/sections/ShowroomSection";
import TestimonialsSection from "./components/sections/TestimonialsSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <CollectionSection />
      <ShowroomSection />
      <ProjectsSection />
      <TestimonialsSection />
      <ApproachSection />
      <FooterSection />
    </main>
  );
}
