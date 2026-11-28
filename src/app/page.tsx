import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Intro from "@/components/sections/Intro";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import WhyUs from "@/components/sections/WhyUs";
import Projects from "@/components/sections/Projects";
import Pricing from "@/components/sections/Pricing";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import ContactCta from "@/components/sections/ContactCta";
import StructuredData from "@/components/seo/StructuredData";
import FloatingCta from "@/components/ui/FloatingCta";
import SectionFade from "@/components/ui/SectionFade";
import { hasProjects } from "@/data/projects";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col overflow-x-clip">
      <StructuredData />
      <Header />
      <main className="flex flex-1 flex-col">
        <Hero />
        <Intro />
        <SectionFade from="white" to="mist" />
        <About />
        <SectionFade from="mist" to="black" />
        <Services />
        <SectionFade from="black" to="white" />
        <WhyUs />
        {hasProjects && (
          <>
            <SectionFade from="white" to="mist" />
            <Projects />
            <SectionFade from="mist" to="white" />
          </>
        )}
        <Pricing />
        <Testimonials />
        <SectionFade from="white" to="mist" />
        <FAQ />
        <SectionFade from="mist" to="black" />
        <ContactCta />
      </main>
      <Footer />
      <FloatingCta />
    </div>
  );
}
