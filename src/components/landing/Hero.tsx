import { ArrowDown, CheckCircle2, Gpu } from "lucide-react";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";

const HERO_HIGHLIGHTS = [
  "Diagnóstico de R$ 20 abatido se você aprovar o serviço",
  "Pasta térmica de alta condutividade em desktops e notebooks",
  "Montagem de PC gamer com organização de cabos, RGB e watercooler",
  "Opção de visita técnica a domicílio",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-base-300 bg-base-200/50">
      <div className="max-w-6xl mx-auto px-4 py-16 sm:py-24 grid gap-10 lg:grid-cols-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <span className="badge badge-primary badge-outline gap-1.5 font-medium">
            <Gpu className="size-3.5" />
            Assistência Técnica Especializada
          </span>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-base-content leading-tight">
            Manutenção, upgrades e montagem de PC com precisão técnica.
          </h1>

          <p className="text-base sm:text-lg text-base-content/75 max-w-2xl">
            Cuidamos do seu desktop ou notebook com transparência nos valores,
            limpeza preventiva completa, troca de pasta térmica e suporte de
            software.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <WhatsAppButton
              label="Solicitar orçamento"
              size="lg"
            />
            <a href="#precos" className="btn btn-outline btn-lg gap-2">
              <span>Ver tabela de preços</span>
              <ArrowDown className="size-4" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="card bg-base-100 border border-base-300 shadow-md">
            <div className="card-body gap-4">
              <h2 className="card-title text-lg">
                Transparência do diagnóstico à entrega
              </h2>
              <ul className="space-y-3">
                {HERO_HIGHLIGHTS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" />
                    <span className="text-base-content/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
