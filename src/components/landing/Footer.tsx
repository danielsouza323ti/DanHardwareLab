import { Gpu } from "lucide-react";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer
      id="contato"
      className="border-t border-base-300 bg-base-200 text-base-content"
    >
      <div className="max-w-6xl mx-auto px-4 py-12 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2 max-w-md">
          <div className="flex items-center gap-2 font-bold text-lg">
            <Gpu className="size-5 text-primary" />
            <span>Dan Hardware Lab</span>
          </div>
          <p className="text-sm text-base-content/70">
            Assistência técnica, manutenção preventiva, montagem de PCs e
            suporte de software com atendimento direto via WhatsApp.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <WhatsAppButton label="Chamar no WhatsApp" />
        </div>
      </div>

      <div className="border-t border-base-300 py-4 text-center text-xs text-base-content/60">
        © {CURRENT_YEAR} Dan Hardware Lab. Todos os direitos reservados.
      </div>
    </footer>
  );
}
