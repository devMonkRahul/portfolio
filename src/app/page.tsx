import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SocialRail } from "@/components/layout/SocialRail";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { ProjectsPreview } from "@/components/sections/ProjectsPreview";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <SocialRail />
      <main>
        <Hero />
        <About />
        <Skills />
        <ProjectsPreview />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
