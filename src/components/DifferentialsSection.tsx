import { motion } from "framer-motion";
import { Paintbrush, Leaf, Shield, SmilePlus, Banknote, MapPin } from "lucide-react";

const items = [
  { icon: Paintbrush, title: "Personalização grátis", desc: "Alça com hot stamping do logo do seu mercado" },
  { icon: Leaf, title: "Sustentabilidade", desc: "100% reciclável, feito com polímeros sustentáveis" },
  { icon: Shield, title: "Durabilidade extrema", desc: "Resistente a UV, intempéries e produtos químicos" },
  { icon: SmilePlus, title: "Conforto do cliente", desc: "Carrinho fácil = cliente fica mais tempo e compra mais" },
  { icon: Banknote, title: "Baixo custo operacional", desc: "Sem pintura, sem ferrugem, rodízios silenciosos" },
  { icon: MapPin, title: "Atendimento nacional", desc: "Representantes em todos os estados + entrega rápida" },
];

const DifferentialsSection = () => (
  <section className="py-20 bg-card">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4">
          Por que donos de mercado estão escolhendo Siris?
        </h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {items.map(({ icon: Icon, title, desc }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="bg-background border border-border rounded-2xl p-6 hover:shadow-lg hover:shadow-primary/5 transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <Icon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-bold text-foreground mb-2">{title}</h3>
            <p className="text-sm text-muted-foreground">{desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default DifferentialsSection;
