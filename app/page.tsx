import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import Conditions from "@/components/sections/Conditions";
import Assessment from "@/components/sections/Assessment";
import Team from "@/components/sections/Team";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Booking from "@/components/sections/Booking";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main id="home" className="min-h-screen">
      <Header />
      <Hero />
      <Conditions />
      <Assessment />
      <Team />
      <Testimonials />
      <FAQ />
      <Booking />
      <Footer />
    </main>
  );
}