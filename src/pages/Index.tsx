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
    <div className="relative z-20 mt-[10px] mb-[20px] hidden justify-center bg-white lg:flex">
      <div className="flex flex-col items-center gap-2">
        <div className="relative flex h-12 w-8 items-start justify-center rounded-full border border-foreground/20 bg-background/92 shadow-[0_10px_26px_rgba(0,0,0,0.08)] backdrop-blur-md">
          <div className="mt-2 h-2.5 w-2.5 rounded-full bg-primary animate-bounce" />
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Mouse className="h-4 w-4 text-primary" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em]">Role para continuar</span>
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
