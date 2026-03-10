import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";

const whatsappLink =
  "https://wa.me/5511931092941?text=Olá,%20vi%20a%20landing%20page%20Siris%20e%20quero%20cotar%20carrinhos%20para%20meu%20mercado!";

const FloatingActions = () => {
  const [showTopButton, setShowTopButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTopButton(window.scrollY > 320);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 left-5 z-50 flex items-center gap-3 rounded-full border border-green-500/25 bg-white px-4 py-3 text-[#0d1b14] shadow-[0_18px_45px_rgba(0,0,0,0.18)] backdrop-blur-md transition-transform hover:scale-[1.02] hover:bg-[#f7fffa] md:bottom-7 md:left-7"
        aria-label="Falar no WhatsApp"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_22px_rgba(37,211,102,0.35)]">
          <MessageCircle className="h-5 w-5" />
        </span>
        <span className="hidden text-sm font-semibold md:block">Fale com a Siris</span>
      </a>

      <button
        onClick={scrollToTop}
        className={`fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-green-500/25 bg-white text-[#0d1b14] shadow-[0_18px_45px_rgba(0,0,0,0.18)] backdrop-blur-md transition-all hover:scale-[1.02] hover:bg-[#f7fffa] md:bottom-7 md:right-7 ${
          showTopButton ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
        aria-label="Voltar ao topo"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_22px_rgba(37,211,102,0.28)]">
          <ArrowUp className="h-5 w-5" />
        </span>
      </button>
    </>
  );
};

export default FloatingActions;
