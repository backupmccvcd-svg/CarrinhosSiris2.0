import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import prodCompacto60 from "@/assets/prod-siris-compacto-60.webp";
import prod60 from "@/assets/prod-siris-60.webp";
import prod90 from "@/assets/prod-siris-90.webp";
import prod120 from "@/assets/prod-siris-120.webp";
import prod150 from "@/assets/prod-siris-150.webp";
import prod2550 from "@/assets/prod-siris-25-50.webp";
import prodCesto25 from "@/assets/prod-cesto-siris-25.webp";

const products = [
  { name: "Siris Compacto 60L", desc: "Ideal para compras rápidas em minimercados", diff: "Leve e ágil", img: prodCompacto60 },
  { name: "Siris 60L", desc: "Modelo versátil para lojas de conveniência e mercados compactos", diff: "Uso diário", img: prod60 },
  { name: "Siris 90L", desc: "Perfeito para supermercados de bairro", diff: "Assento infantil integrado", img: prod90 },
  { name: "Siris Duplo 120L", desc: "Para famílias e compras maiores", diff: "Dois compartimentos", img: prod120 },
  { name: "Siris Abastecedor 150L", desc: "Atacados, CDs e grandes redes", diff: "Máxima capacidade", img: prod150 },
  { name: "Siris 25 (50L)", desc: "Compacto com cestos removíveis", diff: "Versatilidade total", img: prod2550 },
  { name: "Cesto Siris + Suporte", desc: "Para hortifrutis e mercearias", diff: "Econômico e prático", img: prodCesto25 },
];

const ProductsSection = () => {
  const scrollToForm = (model: string) => {
    const el = document.getElementById("formulario");
    el?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      const select = document.querySelector<HTMLSelectElement>("#modelo");
      if (select) {
        select.value = model;
        select.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }, 800);
  };

  return (
    <section id="produtos" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4">
            Escolha o modelo ideal para o tamanho da sua loja
          </h2>
          <p className="text-muted-foreground text-lg">
            Do minimercado à grande rede, temos a solução perfeita.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {products.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-primary/10 transition-all hover:-translate-y-1"
            >
              <div className="aspect-square bg-muted overflow-hidden">
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-full h-full object-contain bg-white group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-foreground mb-1">{p.name}</h3>
                <p className="text-sm text-muted-foreground mb-2">{p.desc}</p>
                <span className="inline-block bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full mb-4">
                  {p.diff}
                </span>
                <button
                  onClick={() => scrollToForm(p.name)}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Quero este modelo
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
