import { SiteNav } from "@/components/SiteNav";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { TrustedBy } from "@/components/TrustedBy";
import { About } from "@/components/About";
import { Testimonials } from "@/components/Testimonials";
import { CaseStudy } from "@/components/CaseStudy";
import { TrainerProfiles } from "@/components/TrainerProfiles";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { Cursor } from "@/components/motion/Cursor";
import { ScrollProgress } from "@/components/motion/ScrollProgress";

export default function Home() {
  return (
    <main>
      <ScrollProgress />
      <Cursor />
      <SiteNav />
      <Hero />
      <Services />
      <TrustedBy />
      <About />
      <Testimonials />
      <CaseStudy />
      <TrainerProfiles />
      <Projects />
      <Experience />
      <Skills />
      <Contact />
    </main>
  );
}
