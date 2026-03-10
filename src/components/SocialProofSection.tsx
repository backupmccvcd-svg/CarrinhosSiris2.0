import { motion } from "framer-motion";
import sp1 from "@/assets/social-proof-1.jpg";
import sp2 from "@/assets/social-proof-2.jpg";
import sp3 from "@/assets/social-proof-3.jpg";
import sp4 from "@/assets/social-proof-4.jpg";

const images = [
  { src: sp1, alt: "Carrinhos Siris em supermercado" },
  { src: sp2, alt: "Fileira de carrinhos Siris organizados" },
  { src: sp3, alt: "Clientes usando carrinho Siris no hortifruti" },
  { src: sp4, alt: "Carrinhos Siris no checkout" },
];

const SocialProofSection = () => (
  <section className="py-20 bg-background">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4">
          Já está em milhares de lojas pelo Brasil
        </h2>
        <p className="text-lg text-muted-foreground">
          Veja como fica bonito e moderno na sua loja!
        </p>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
        {images.map(({ src, alt }, i) => (
          <motion.div
            key={alt}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="rounded-2xl overflow-hidden aspect-square"
          >
            <img src={src} alt={alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default SocialProofSection;
