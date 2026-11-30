import PersistentUI from "../components/nav/PersistentUI";
import DepthNav from "../components/nav/DepthNav";
import MobileDepthBar from "../components/nav/MobileDepthBar";
import About from "../components/sections/About";
import Activity from "../components/sections/Activity";
import Contact from "../components/sections/Contact";
import Experience from "../components/sections/Experience";
import Projects from "../components/sections/Projects";
import TechStack from "../components/sections/TechStack";
import { Hero } from "../components/sections/Hero";
import Footer from "../components/ui/Footer";
import SkipLink from "../components/ui/SkipLink";
import WaterBackdrop from "../components/ui/WaterBackdrop";
import { site } from "../content/site";

/** The single page: seven sections in depth order (DESIGN.md 7). */
export default function Home() {
  return (
    <>
      <SkipLink />
      <WaterBackdrop />
      <PersistentUI />
      <DepthNav />
      <MobileDepthBar />
      <main id="main" tabIndex={-1} className="outline-none">
        {/* The hero's own h1 names the page. */}
        <section id="surface" aria-label={site.nav[0].label} className="relative min-h-screen">
          <Hero />
        </section>
        <About />
        <Experience />
        <TechStack />
        <Activity />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
