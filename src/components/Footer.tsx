import { Clock3, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import logo from "@/assets/logo-siris-oficial.png";

const whatsappLink =
  "https://wa.me/5511931092941?text=Olá,%20vi%20a%20landing%20page%20Siris%20e%20quero%20cotar%20carrinhos%20para%20meu%20mercado!";

const Footer = () => (
  <footer className="border-t border-white/10 bg-siris-black text-white">
    <div className="container mx-auto px-4 py-14">
      <div className="grid gap-10 lg:grid-cols-[1.3fr_0.9fr_1fr]">
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-20 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10">
              <img src={logo} alt="Siris Produtos" className="max-h-12 w-auto object-contain" />
            </div>
            <div>
              <p className="text-xl font-bold tracking-tight">Grupo Plascar</p>
              <p className="text-sm text-white/60">Siris Produtos</p>
            </div>
          </div>

          <p className="max-w-xl text-sm leading-6 text-white/72">
            Desde 2009, desenvolvendo carrinhos 100% plásticos para supermercados, atacados, hortifrutis e varejo
            alimentar em todo o Brasil.
          </p>

          <div className="flex flex-wrap gap-3 text-xs font-medium text-white/80">
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">Nunca enferruja</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">100% reciclável</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">Menos manutenção</span>
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/45">Contato comercial</p>

          <a
            href="tel:+551131092941"
            className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/8"
          >
            <div className="mt-0.5 rounded-xl bg-primary/15 p-2 text-primary">
              <Phone className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Telefone</p>
              <p className="text-sm text-white/70">(11) 3109-2941</p>
            </div>
          </a>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/8"
          >
            <div className="mt-0.5 rounded-xl bg-primary/15 p-2 text-primary">
              <MessageCircle className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">WhatsApp</p>
              <p className="text-sm text-white/70">Atendimento para orçamento e dúvidas</p>
            </div>
          </a>

          <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="mt-0.5 rounded-xl bg-primary/15 p-2 text-primary">
              <Clock3 className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Horário de atendimento</p>
              <p className="text-sm text-white/70">Segunda a sexta, das 7h30 às 17h30</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/45">Informações</p>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">
              <ShieldCheck className="h-4 w-4 text-primary" />
              Dados institucionais
            </div>
            <div className="space-y-3 text-sm text-white/70">
              <div>
                <p className="text-white/45">Empresa</p>
                <p>Grupo Plascar</p>
              </div>
              <div>
                <p className="text-white/45">Marca</p>
                <p>Siris Produtos</p>
              </div>
              <div>
                <p className="text-white/45">Cobertura</p>
                <p>Atendimento comercial para todo o Brasil</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 text-sm">
            <a href="#formulario" className="text-white/70 transition-colors hover:text-white">
              Solicitar orçamento
            </a>
            <a
              href="https://sirisprodutos.com/politica-de-privacidade"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 transition-colors hover:text-white"
            >
              Política de privacidade
            </a>
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/45 md:flex-row md:items-center md:justify-between">
        <p>© 2026 Grupo Plascar. Todos os direitos reservados.</p>
        <p>
          Landing page desenvolvida por{" "}
          <a
            href="https://vocedigitalpropaganda.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/50 transition-colors hover:text-white/75"
          >
            Você Digital Propaganda
          </a>
          .
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
