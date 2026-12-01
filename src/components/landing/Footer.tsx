import { Gpu } from "lucide-react";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";

const CURRENT_YEAR = new Date().getFullYear();

const FOOTER_LINKS = [
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Tabela de Preços", href: "#precos" },
];

export function Footer() {
  return (
    <footer
      id="contato"
      className="border-t border-base-300 bg-base-200/75 text-base-content"
    >
      <div className="max-w-6xl mx-auto px-4 py-12 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="space-y-3 max-w-md">
          <a
            href="#"
            className="inline-flex items-center gap-2.5 font-bold text-lg tracking-tight text-base-content"
          >
            <span className="p-2 rounded-xl bg-primary/15 border border-primary/30 text-primary">
              <Gpu className="size-5" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display">Dan Hardware Lab</span>
              <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-primary/80 mt-0.5">
                Bancada Técnica
              </span>
            </span>
          </a>

          <p className="text-sm text-base-content/75 leading-relaxed">
            Assistência técnica, manutenção preventiva, montagem de PCs e
            suporte de software com orçamento transparente via WhatsApp.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <nav
            aria-label="Navegação do rodapé"
            className="flex items-center gap-5 text-sm font-medium text-base-content/80"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <WhatsAppButton label="Entre em contato" />
        </div>
      </div>

      <div className="border-t border-base-300/80 py-4 px-4 text-center text-xs text-base-content/60 tabular-nums">
        © {CURRENT_YEAR} Dan Hardware Lab. Todos os direitos reservados.
      </div>
    </footer>
  );
}