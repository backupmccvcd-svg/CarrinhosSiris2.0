import logo from "@/assets/siris-logo.png";

const Footer = () => (
  <footer className="bg-siris-black py-12">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img src={logo} alt="Siris Produtos" className="h-10" />
          <div>
            <p className="text-white/90 font-semibold">Grupo Plascar</p>
            <p className="text-white/50 text-sm">Desde 2009, pioneira em carrinhos 100% plásticos no Brasil</p>
          </div>
        </div>
        <div className="text-center md:text-right space-y-1">
          <p className="text-white/70 text-sm">(11) 3109-2941 • Seg-Sex 7h30 – 17h30</p>
          <a
            href="https://sirisprodutos.com/politica-de-privacidade"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/40 text-xs hover:text-white/60 transition-colors"
          >
            Política de Privacidade
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
