import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, MessageCircle, Phone, Clock } from "lucide-react";

const models = [
  "Siris Compacto 60L",
  "Siris 60L",
  "Siris 90L",
  "Siris Duplo 120L",
  "Siris Abastecedor 150L",
  "Siris 25 (50L)",
  "Cesto Siris + Suporte",
  "Não sei ainda – quero orientação",
];

const CTAFormSection = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="formulario" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4">
            Peça sua cotação personalizada em 1 minuto
          </h2>
          <p className="text-lg text-muted-foreground">Sem compromisso • Resposta em até 24h úteis • 100% gratuito</p>
        </motion.div>

        <div className="max-w-4xl mx-auto grid lg:grid-cols-5 gap-8">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <div className="bg-primary/10 border border-primary/20 rounded-2xl p-10 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">Obrigado!</h3>
                <p className="text-muted-foreground">Recebemos sua solicitação. Entraremos em contato em até 24h úteis.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-background border border-border rounded-2xl p-8 space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-1.5">Nome *</label>
                    <input
                      type="text"
                      required
                      placeholder="Seu nome completo"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-1.5">Telefone/WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      placeholder="(11) 99999-9999"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-1.5">E-mail</label>
                    <input
                      type="email"
                      placeholder="seu@email.com"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-1.5">Cidade / Estado *</label>
                    <input
                      type="text"
                      required
                      placeholder="São Paulo / SP"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-1.5">Qual modelo interessa?</label>
                  <select
                    id="modelo"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition"
                  >
                    <option value="">Selecione um modelo</option>
                    {models.map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-1.5">Mensagem (opcional)</label>
                  <textarea
                    rows={3}
                    placeholder="Quantidade, prazo, dúvidas..."
                    className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg py-4 rounded-xl shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Enviar Solicitação
                </button>
              </form>
            )}
          </motion.div>

          {/* Contact alternatives */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-4"
          >
            <a
              href="https://wa.me/5511931092941?text=Olá,%20vi%20a%20landing%20page%20Siris%20e%20quero%20cotar%20carrinhos%20para%20meu%20mercado!"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-primary/10 border border-primary/20 rounded-2xl p-6 hover:bg-primary/15 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                <MessageCircle className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-bold text-foreground">WhatsApp</p>
                <p className="text-sm text-muted-foreground">Chamar agora</p>
              </div>
            </a>

            <a
              href="tel:+551131092941"
              className="flex items-center gap-4 bg-background border border-border rounded-2xl p-6 hover:bg-muted transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-foreground" />
              </div>
              <div>
                <p className="font-bold text-foreground">Telefone</p>
                <p className="text-sm text-muted-foreground">(11) 3109-2941</p>
              </div>
            </a>

            <div className="flex items-center gap-4 bg-background border border-border rounded-2xl p-6">
              <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-foreground" />
              </div>
              <div>
                <p className="font-bold text-foreground">Horário</p>
                <p className="text-sm text-muted-foreground">Seg-Sex 7h30 – 17h30</p>
              </div>
            </div>

            <div className="bg-primary/5 border border-primary/10 rounded-2xl p-6 text-center">
              <p className="text-sm text-muted-foreground">
                ✅ Resposta em até 24h úteis<br />
                ✅ Orçamento 100% gratuito<br />
                ✅ Sem compromisso
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTAFormSection;
