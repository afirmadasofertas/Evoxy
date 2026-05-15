import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import Testimonials from "@/components/sections/Testimonials";
import CTAFaq from "@/components/sections/CTAFaq";
import SmoothScrollProvider from "@/components/ui/SmoothScrollProvider";
import FloatingNav from "@/components/ui/FloatingNav";

export default function Home() {
  return (
    <SmoothScrollProvider>
      <FloatingNav />
      <main>
        <Hero />
        <HowItWorks />
        <Testimonials />
        <CTAFaq />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
