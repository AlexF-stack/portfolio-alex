import { SiteNav } from "@/components/SiteNav";
import { Hero } from "@/components/Hero";
import { TrustedBy } from "@/components/TrustedBy";
import { About } from "@/components/About";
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
      <TrustedBy />
      <About />
      <TrainerProfiles />
      <Projects />
      <Experience />
      <Skills />
      <Contact />
    </main>
  );
}
