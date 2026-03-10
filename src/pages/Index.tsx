import HeroSection from "@/components/HeroSection";
import ProblemSolutionSection from "@/components/ProblemSolutionSection";
import ProductsSection from "@/components/ProductsSection";
import DifferentialsSection from "@/components/DifferentialsSection";
import SocialProofSection from "@/components/SocialProofSection";
import CTAFormSection from "@/components/CTAFormSection";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import { Mouse } from "lucide-react";

const Index = () => (
  <main className="min-h-screen">
    <HeroSection />
    <div className="relative z-20 -mt-6 mb-4 hidden justify-center lg:flex">
      <div className="flex items-center gap-3 rounded-full border border-border bg-card/92 px-4 py-2 shadow-[0_18px_40px_rgba(0,0,0,0.12)] backdrop-blur-md">
        <div className="relative flex h-10 w-7 items-start justify-center rounded-full border border-foreground/20">
          <div className="mt-2 h-2 w-2 rounded-full bg-foreground/85 animate-bounce" />
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Mouse className="h-4 w-4 text-primary" />
          <span className="text-xs font-semibold uppercase tracking-[0.18em]">Role para continuar</span>
        </div>
      </div>
    </div>
    <ProblemSolutionSection />
    <ProductsSection />
    <DifferentialsSection />
    <SocialProofSection />
    <CTAFormSection />
    <Footer />
    <FloatingActions />
  </main>
);

export default Index;
