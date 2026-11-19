import StarryBackground from "@/components/ui/StarryBackground";
import { CustomCursor } from "@/components/CustomCursor";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { WorkExperience } from "@/sections/WorkExperience";
import { Skills } from "@/sections/Skills";
import { Capabilities } from "@/sections/Capabilities";
import { Projects } from "@/sections/Projects";
import { ResumeCTA } from "@/sections/ResumeCTA";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/components/Footer";
import { ScrollToTop } from "@/components/ScrollToTop";
import { Chatbot } from "@/components/Chatbot";

export default function Home() {
  return (
    <>
      {/* 3D Cosmic Starry Universe Background */}
      <StarryBackground />

      {/* Desktop Fluid Cursor */}
      <CustomCursor />

      {/* Main Portfolio Sections */}
      <div className="relative z-10 w-full overflow-hidden">
        <Hero />
        <About />
        <WorkExperience />
        <Skills />
        <Capabilities />
        <Projects />
        <ResumeCTA />
        <Contact />
        <Footer />
      </div>

      {/* Utilities */}
      <ScrollToTop />
      <Chatbot />
    </>
  );
}
