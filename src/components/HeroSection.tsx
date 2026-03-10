import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Leaf,
  MessageCircle,
  Shield,
  Star,
  Truck,
  Wrench,
  Mouse,
} from "lucide-react";
import bannerFarmacia from "@/assets/banner-farmacia.png";
import bannerMercadoLivre from "@/assets/banner-mercado-livre.png";
import bannerSupermercado from "@/assets/banner-supermercado.png";
import logoOficial from "@/assets/logo-siris-oficial.png";
import prod120 from "@/assets/prod-siris-120.webp";
import prod150 from "@/assets/prod-siris-150.webp";
import prod25 from "@/assets/prod-siris-25-50.webp";
import prodCesto25 from "@/assets/prod-cesto-siris-25.webp";

const whatsappLink =
  "https://wa.me/5511931092941?text=Olá,%20vi%20a%20landing%20page%20Siris%20e%20quero%20cotar%20carrinhos%20para%20meu%20mercado!";

const stats = [
  { id: "market-years", value: 15, suffix: "+", label: "Anos no mercado", icon: Clock },
  { id: "market-rust", value: 0, suffix: "%", label: "Ferrugem", icon: Shield },
  { id: "market-recycle", value: 100, suffix: "%", label: "Reciclável", icon: Leaf },
  { id: "market-maintenance", value: 50, suffix: "%", label: "Menos manutenção", icon: Wrench },
];

const slides = [
  {
    id: "mercados",
    badge: "Supermercados e atacarejos",
    eyebrow: "Pioneira no Brasil desde 2009",
    title: "Carrinhos verdes para mercados com operação mais bonita e durável",
    emphasis: "mercados",
    subtitle: "Siris em supermercados com alto giro, conforto para o cliente e identidade visual mais forte na loja.",
    description: "Carrinhos 100% plásticos, silenciosos e sempre verdes para padronizar a operação do salão de vendas.",
    features: ["Carrinhos verdes padronizados", "Personalização com a marca da loja", "Mais conforto no salão de vendas"],
    image: bannerSupermercado,
    imageAlt: "Carrinhos Siris verdes em supermercado",
    panel: "stats",
  },
  {
    id: "logistica",
    badge: "Centros logísticos e CDs",
    eyebrow: "Movimentação interna mais leve",
    title: "Soluções Siris para centros logísticos e apoio à separação de mercadorias",
    emphasis: "centros logísticos",
    subtitle: "Carrinhos verdes para abastecimento interno, picking e deslocamento de cargas leves em centros de distribuição.",
    description: "Uma alternativa robusta para operações estilo Mercado Livre, com organização visual e menos manutenção no uso diário.",
    features: ["Picking e abastecimento", "Estruturas de maior capacidade", "Leveza para uso intensivo"],
    image: bannerMercadoLivre,
    imageAlt: "Siris em centro logístico",
    panel: "logistics",
  },
  {
    id: "farmacias",
    badge: "Farmácias e perfumarias",
    eyebrow: "Layouts compactos pedem mais agilidade",
    title: "Carrinhos menores para corredores estreitos e jornadas rápidas de compra",
    emphasis: "corredores estreitos",
    subtitle: "Modelos compactos para farmácias, perfumarias e lojas de conveniência que precisam circular bem em áreas reduzidas.",
    description: "Estrutura leve, manobra fácil e visual limpo para ambientes com corredores menores e fluxo constante.",
    features: ["Modelos compactos", "Excelente raio de giro", "Ideal para tickets rápidos"],
    image: bannerFarmacia,
    imageAlt: "Siris em farmácia com carrinho compacto",
    panel: "compact",
  },
] as const;

const splitTitle = (title: string, emphasis: string) => {
  const parts = title.split(emphasis);
  return {
    before: parts[0] ?? "",
    emphasis,
    after: parts[1] ?? "",
  };
};

const AnimatedNumber = ({ value, suffix }: { value: number; suffix: string }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const duration = 900;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(value * eased));

      if (progress < 1) {
        window.requestAnimationFrame(tick);
      }
    };

    setDisplayValue(0);
    const frame = window.requestAnimationFrame(tick);

    return () => window.cancelAnimationFrame(frame);
  }, [value]);

  return (
    <span>
      {displayValue}
      {suffix}
    </span>
  );
};

const HeroSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 6500);

    return () => window.clearInterval(interval);
  }, []);

  const scrollToForm = () => {
    document.getElementById("formulario")?.scrollIntoView({ behavior: "smooth" });
  };

  const activeSlide = slides[activeIndex];
  const titleParts = splitTitle(activeSlide.title, activeSlide.emphasis);

  return (
    <section className="relative overflow-hidden bg-siris-black lg:h-[calc(100vh-200px)] lg:min-h-[620px]">
      <div className="absolute inset-0">
        <img src={activeSlide.image} alt={activeSlide.imageAlt} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,6,7,0.96)_0%,rgba(3,6,7,0.88)_38%,rgba(3,6,7,0.66)_60%,rgba(3,6,7,0.38)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_40%,rgba(15,152,57,0.16),transparent_34%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,8,8,0.18)_0%,rgba(4,8,8,0.12)_55%,rgba(4,8,8,0.32)_100%)]" />
      </div>

      <div className="relative z-20 mx-auto flex max-w-[1600px] items-center justify-between px-[30px] py-5 md:px-10">
        <div className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-[rgba(5,10,12,0.78)] px-3 py-2 shadow-[0_16px_40px_rgba(0,0,0,0.22)] backdrop-blur-md md:px-4">
          <img src={logoOficial} alt="Siris" className="h-9 w-auto md:h-10" />
          <div className="min-w-0 self-center">
            <p className="truncate text-sm font-semibold uppercase tracking-[0.18em] text-white">Grupo Plascar</p>
            <p className="truncate text-xs text-white/78">Carrinhos 100% plásticos</p>
          </div>
        </div>

        <div className="hidden items-center gap-2 rounded-full border border-white/20 bg-black/20 px-4 py-2 backdrop-blur-md md:flex">
          <Truck className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium text-white">Entrega em todo Brasil</span>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1600px] px-[30px] pb-[30px] pt-[30px] md:px-10 md:pb-10 md:pt-10 lg:flex lg:h-[calc(100vh-280px)] lg:min-h-[540px] lg:items-center">
        <div className="grid w-full items-center gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(400px,500px)] xl:grid-cols-[minmax(0,1.12fr)_minmax(430px,520px)]">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="min-w-0"
          >
            <div className="max-w-[980px] rounded-[28px] border border-white/12 bg-[linear-gradient(90deg,rgba(3,6,7,0.94)_0%,rgba(3,6,7,0.88)_76%,rgba(3,6,7,0.62)_100%)] p-5 shadow-[0_30px_80px_rgba(0,0,0,0.36)] backdrop-blur-[6px] md:p-6 lg:p-7">
              <div className="mb-3 inline-flex max-w-full items-center gap-2 rounded-full border border-primary/40 bg-black/38 px-3 py-1.5 backdrop-blur-sm">
                <Star className="h-4 w-4 fill-primary text-primary" />
                <span className="truncate text-xs font-medium text-white md:text-sm">{activeSlide.eyebrow}</span>
              </div>

              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/82 md:text-sm">
                {activeSlide.badge}
              </p>

              <h1
                className="max-w-[17ch] text-[2.35rem] font-extrabold leading-[0.94] text-white sm:max-w-[18ch] sm:text-[2.8rem] md:max-w-[20ch] md:text-[3.1rem] lg:max-w-[21ch] lg:text-[3.35rem] xl:max-w-[22ch] xl:text-[3.7rem]"
                style={{ textShadow: "0 10px 28px rgba(0,0,0,0.35)" }}
              >
                {titleParts.before}
                <span className="text-primary">{titleParts.emphasis}</span>
                {titleParts.after}
              </h1>

              <p className="mt-4 max-w-[46rem] text-base font-medium leading-6 text-white md:text-lg md:leading-7 lg:text-[1.15rem]">
                {activeSlide.subtitle}
              </p>

              <p className="mt-2 max-w-[40rem] text-sm leading-5 text-white/90 md:text-[15px] md:leading-6">
                {activeSlide.description}
              </p>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={scrollToForm}
                  className="group flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-bold text-primary-foreground shadow-lg shadow-primary/30 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/40"
                >
                  Solicite Orçamento Gratuito
                  <ArrowDown className="h-5 w-5 transition-transform group-hover:translate-y-1" />
                </button>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/22 bg-black/42 px-6 py-3 text-base font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/12"
                >
                  <MessageCircle className="h-5 w-5 text-green-400" />
                  WhatsApp
                </a>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {activeSlide.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-2 rounded-full border border-white/18 bg-black/36 px-3.5 py-1.5 backdrop-blur-sm"
                  >
                    <Shield className="h-3.5 w-3.5 text-primary" />
                    <span className="text-xs text-white md:text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t border-white/12 pt-5">
                <div className="flex flex-wrap gap-2.5">
                  {slides.map((slide, index) => (
                    <button
                      key={slide.id}
                      onClick={() => setActiveIndex(index)}
                      className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors md:text-sm ${
                        index === activeIndex
                          ? "border-primary bg-primary text-white"
                          : "border-white/18 bg-black/34 text-white hover:bg-white/12"
                      }`}
                    >
                      {slide.badge}
                    </button>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActiveIndex((current) => (current - 1 + slides.length) % slides.length)}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/18 bg-black/36 text-white transition-colors hover:bg-white/12"
                      aria-label="Banner anterior"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => setActiveIndex((current) => (current + 1) % slides.length)}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/18 bg-black/36 text-white transition-colors hover:bg-white/12"
                      aria-label="Próximo banner"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    {slides.map((slide, index) => (
                      <button
                        key={`${slide.id}-dot`}
                        onClick={() => setActiveIndex(index)}
                        className={`h-2.5 rounded-full transition-all ${index === activeIndex ? "w-10 bg-primary" : "w-5 bg-white/30 hover:bg-white/45"}`}
                        aria-label={`Ir para banner ${index + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            key={`${activeSlide.id}-panel`}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35 }}
            className="hidden lg:block"
          >
            {activeSlide.panel === "stats" && (
              <div className="rounded-[28px] border border-white/16 bg-[linear-gradient(180deg,rgba(3,6,7,0.92),rgba(3,6,7,0.82))] p-5 shadow-[0_30px_80px_rgba(0,0,0,0.34)] backdrop-blur-xl">
                <h3 className="mb-4 text-center text-xl font-bold text-white">Por que Siris?</h3>
                <div className="space-y-2.5">
                  {stats.map(({ id, value, suffix, label, icon: Icon }) => (
                    <div key={id} className="flex items-center gap-3 rounded-2xl border border-white/12 bg-black/30 p-3.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/18">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-xl font-black text-white">
                          <AnimatedNumber value={value} suffix={suffix} />
                        </p>
                        <p className="text-sm text-white">{label}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSlide.panel === "compact" && (
              <div className="rounded-[28px] border border-white/16 bg-[linear-gradient(180deg,rgba(3,6,7,0.92),rgba(3,6,7,0.82))] p-5 shadow-[0_30px_80px_rgba(0,0,0,0.34)] backdrop-blur-xl">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/65">Linha compacta</p>
                    <h3 className="text-xl font-bold text-white">Farmácias e corredores menores</h3>
                  </div>
                  <span className="rounded-full border border-primary/25 bg-primary/14 px-3 py-1 text-xs font-semibold text-white">
                    Sempre verde
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-[26px] border border-white/12 bg-black/38 p-3.5 shadow-[0_18px_50px_rgba(0,0,0,0.2)]">
                    <img src={prod25} alt="Carrinho verde Siris compacto para farmácia" className="mx-auto aspect-square w-full max-w-[165px] object-contain" />
                    <div className="pt-3 text-white">
                      <p className="text-xl font-bold">Siris 25</p>
                      <p className="text-sm text-white/84">Manobra fácil em corredores estreitos</p>
                    </div>
                  </div>

                  <div className="rounded-[26px] border border-white/12 bg-black/38 p-3.5 shadow-[0_18px_50px_rgba(0,0,0,0.2)]">
                    <img src={prodCesto25} alt="Cesto verde Siris para compras rápidas" className="mx-auto aspect-square w-full max-w-[165px] object-contain" />
                    <div className="pt-3 text-white">
                      <p className="text-xl font-bold">Cesto Siris</p>
                      <p className="text-sm text-white/84">Ideal para compra rápida e conveniência</p>
                    </div>
                  </div>
                </div>

                <div className="mt-3 rounded-2xl border border-white/12 bg-[rgba(6,10,12,0.82)] p-4">
                  <p className="text-base font-semibold text-white [color:#ffffff]">Aplicação recomendada</p>
                  <p className="mt-2 text-sm leading-6 text-white [color:rgba(255,255,255,0.92)]">
                    Farmácias, perfumarias, lojas de conveniência e operações com circulação intensa em espaços compactos.
                  </p>
                </div>
              </div>
            )}

            {activeSlide.panel === "logistics" && (
              <div className="rounded-[28px] border border-white/16 bg-[linear-gradient(180deg,rgba(3,6,7,0.92),rgba(3,6,7,0.82))] p-5 shadow-[0_30px_80px_rgba(0,0,0,0.34)] backdrop-blur-xl">
                <div className="mb-4">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/65">Operação interna</p>
                  <h3 className="text-xl font-bold text-white">Centros de distribuição e abastecimento</h3>
                </div>

                <div className="grid gap-3">
                  <div className="flex items-center gap-3 rounded-[24px] border border-white/12 bg-black/38 p-3.5 shadow-[0_18px_50px_rgba(0,0,0,0.2)]">
                    <img src={prod150} alt="Carrinho verde Siris para centro logístico" className="h-20 w-20 rounded-2xl object-cover" />
                    <div className="text-white">
                      <p className="text-lg font-bold">Linha abastecedora</p>
                      <p className="mt-1 text-sm text-white/84">Para deslocamento de mercadorias, picking e apoio de separação em CDs.</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-[24px] border border-white/12 bg-black/38 p-3.5 shadow-[0_18px_50px_rgba(0,0,0,0.2)]">
                    <img src={prod120} alt="Carrinho duplo verde Siris para logística" className="h-20 w-20 rounded-2xl object-cover" />
                    <div className="text-white">
                      <p className="text-lg font-bold">Carrinho duplo</p>
                      <p className="mt-1 text-sm text-white/84">Organização por compartimentos para rotas internas e abastecimento setorizado.</p>
                    </div>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-3">
                  <div className="rounded-2xl border border-white/12 bg-black/30 p-3.5">
                    <p className="text-xl font-black text-white [color:#ffffff]">Leve</p>
                    <p className="text-xs text-white [color:rgba(255,255,255,0.92)]">Uso intensivo diário</p>
                  </div>
                  <div className="rounded-2xl border border-white/12 bg-black/30 p-3.5">
                    <p className="text-xl font-black text-white [color:#ffffff]">Verde</p>
                    <p className="text-xs text-white [color:rgba(255,255,255,0.92)]">Padrão visual Siris</p>
                  </div>
                  <div className="rounded-2xl border border-white/12 bg-black/30 p-3.5">
                    <p className="text-xl font-black text-white [color:#ffffff]">0% ferrugem</p>
                    <p className="text-xs text-white [color:rgba(255,255,255,0.92)]">Baixa manutenção</p>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>

    </section>
  );
};

export default HeroSection;
