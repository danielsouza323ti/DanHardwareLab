import { Differentials } from "@/components/landing/Differentials";
import { Footer } from "@/components/landing/Footer";
import { Hero } from "@/components/landing/Hero";
import { Navbar } from "@/components/landing/Navbar";
import { PricingSection } from "@/components/landing/PricingSection";

export function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-base-100 text-base-content">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Differentials />
        <PricingSection />
      </main>
      <Footer />
    </div>
  );
}
