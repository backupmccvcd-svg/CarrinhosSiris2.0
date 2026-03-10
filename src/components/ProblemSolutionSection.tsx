import { motion } from "framer-motion";
import { X, Check, AlertTriangle, Sparkles } from "lucide-react";

const problems = [
  "Enferruja rapidamente com umidade",
  "Pesado e difícil de manobrar",
  "Manutenção constante e cara",
  "Barulhento e desconfortável",
  "Visual envelhecido e descascado",
];

const solutions = [
  "Nunca enferruja, plástico de engenharia",
  "Leve e silencioso nas rodas",
  "Quase zero manutenção",
  "Design moderno e confortável",
  "100% reciclável e sustentável",
];

const ProblemSolutionSection = () => (
  <section className="pb-20 pt-0 bg-card">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4">
          Chega de carrinhos enferrujados, pesados e barulhentos!
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Invista uma vez e economize por anos. Seus clientes vão notar a diferença no primeiro dia!
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {/* Problems */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-destructive/5 border border-destructive/20 rounded-2xl p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-destructive" />
            </div>
            <h3 className="text-xl font-bold text-foreground">Carrinhos Metálicos</h3>
          </div>
          <ul className="space-y-4">
            {problems.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-destructive/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <X className="w-3.5 h-3.5 text-destructive" />
                </div>
                <span className="text-foreground/80">{p}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Solutions */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-primary/5 border border-primary/20 rounded-2xl p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-foreground">Solução Siris 100% Plástico</h3>
          </div>
          <ul className="space-y-4">
            {solutions.map((s) => (
              <li key={s} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 text-primary" />
                </div>
                <span className="text-foreground/80">{s}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  </section>
);

export default ProblemSolutionSection;
