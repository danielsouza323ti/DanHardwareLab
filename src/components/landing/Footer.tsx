import { Gpu } from "lucide-react";
import { Reveal } from "@/components/common/Reveal";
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
      className="border-t border-base-300 bg-base-200/90 text-base-content"
    >
      <Reveal rootMargin="0px" threshold={0.05}>
        <div className="max-w-6xl mx-auto px-4 py-12 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="space-y-3 max-w-md">
            <div className="flex items-center gap-2.5 font-bold text-lg">
              <span className="p-1.5 rounded-lg bg-primary/15 border border-primary/30 text-primary">
                <Gpu className="size-5" />
              </span>
              <span>Dan Hardware Lab</span>
            </div>
            <p className="text-sm text-base-content/70 leading-relaxed">
              Assistência técnica, manutenção preventiva, montagem de PCs e
              suporte de software com orçamento transparente via WhatsApp.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <nav className="flex items-center gap-5 text-sm font-medium text-base-content/75">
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
      </Reveal>

      <div className="border-t border-base-300/80 py-4 text-center text-xs text-base-content/55">
        © {CURRENT_YEAR} Dan Hardware Lab. Todos os direitos reservados.
      </div>
    </footer>
  );
}
