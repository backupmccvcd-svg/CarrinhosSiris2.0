import { motion } from "framer-motion";
import { Shield, Leaf, Wrench, MessageCircle, ArrowDown, Truck, Star, Clock } from "lucide-react";
import heroImg from "@/assets/hero-supermarket.jpg";
import logo from "@/assets/siris-logo.png";

const HeroSection = () => {
  const scrollToForm = () => {
    document.getElementById("formulario")?.scrollIntoView({ behavior: "smooth" });
  };

  const whatsappLink =
    "https://wa.me/5511931092941?text=Olá,%20vi%20a%20landing%20page%20Siris%20e%20quero%20cotar%20carrinhos%20para%20meu%20mercado!";

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img src={heroImg} alt="Carrinhos plásticos Siris em supermercado moderno" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-siris-black/85 via-siris-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-siris-black/40 to-transparent" />
      </div>

      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 z-20">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <img src={logo} alt="Siris Produtos" className="h-12 md:h-16 drop-shadow-lg" />
          <div className="hidden md:flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2">
            <Truck className="w-4 h-4 text-primary" />
            <span className="text-sm text-white font-medium">Entrega em todo Brasil</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-24 pb-16">
        <div className="grid lg:grid-cols-5 gap-8 items-center">
          {/* Left: Value Proposition */}
          <div className="lg:col-span-3 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm border border-primary/30 rounded-full px-4 py-2"
            >
              <Star className="w-4 h-4 text-primary fill-primary" />
              <span className="text-sm text-white font-medium">Pioneira no Brasil desde 2009</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight"
              style={{ textShadow: "0 4px 20px rgba(0,0,0,0.5)" }}
            >
              Carrinhos 100%{" "}
              <span className="text-primary">Plásticos</span>{" "}
              Siris
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl text-white/90 font-medium"
            >
              Mais beleza para sua loja. Mais conforto para os seus clientes.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base text-white/70 max-w-lg"
            >
              Nunca enferruja • Leve e silencioso • 100% reciclável • Personalize com o logo do seu mercado!
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button
                onClick={scrollToForm}
                className="group bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg px-8 py-4 rounded-xl shadow-lg shadow-primary/30 transition-all hover:shadow-xl hover:shadow-primary/40 hover:scale-105 flex items-center justify-center gap-2"
              >
                Solicite Orçamento Gratuito
                <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
              </button>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 text-white font-semibold text-lg px-8 py-4 rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5 text-green-400" />
                WhatsApp
              </a>
            </motion.div>

            {/* USP pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap gap-3 pt-2"
            >
              {[
                { icon: Shield, label: "Durabilidade extrema" },
                { icon: Leaf, label: "Sustentabilidade" },
                { icon: Wrench, label: "Economia em manutenção" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full px-4 py-2"
                >
                  <Icon className="w-4 h-4 text-primary" />
                  <span className="text-sm text-white/90">{label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Stats card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="lg:col-span-2 hidden lg:block"
          >
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 space-y-6">
              <h3 className="text-white font-bold text-lg text-center">Por que Siris?</h3>
              {[
                { value: "15+", label: "Anos no mercado", icon: Clock },
                { value: "0%", label: "Ferrugem – Garantido", icon: Shield },
                { value: "100%", label: "Reciclável", icon: Leaf },
                { value: "50%", label: "Menos manutenção", icon: Wrench },
              ].map(({ value, label, icon: Icon }) => (
                <div key={label} className="flex items-center gap-4 bg-white/5 rounded-xl p-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-black text-white">{value}</p>
                    <p className="text-sm text-white/70">{label}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
