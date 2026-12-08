import { Toaster } from "sonner";
import { About } from "@/components/site/about";
import { Certificates } from "@/components/site/certificates";
import { Contact } from "@/components/site/contact";
import { Education } from "@/components/site/education";
import { Experience } from "@/components/site/experience";
import { Focus } from "@/components/site/focus";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Projects } from "@/components/site/projects";
import { Skills } from "@/components/site/skills";
import { Stats } from "@/components/site/stats";

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-lime focus:px-4 focus:py-2 focus:text-ink">Skip to main content</a>
      <Header />
      <main id="main">
        <Hero />
        <Stats />
        <About />
        <Focus />
        <Skills />
        <Projects />
        <Education />
        <Experience />
        <Certificates />
        <Contact />
      </main>
      <Footer />
      <Toaster theme="dark" richColors position="bottom-right" />
    </>
  );
}
