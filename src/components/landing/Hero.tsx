import { ArrowDown, Cpu, Gpu, ShieldCheck, Wrench } from "lucide-react";
import { Reveal } from "@/components/common/Reveal";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Diagnóstico técnico",
    detail: "Avaliação completa do problema com valor inicial transparente.",
  },
  {
    step: "02",
    title: "Orçamento sem surpresas",
    detail: "Você aprova antes da execução; R$ 20 do diagnóstico são abatidos.",
  },
  {
    step: "03",
    title: "Bancada e validação",
    detail: "Serviço executado com organização, limpeza e testes finais.",
  },
];

const HERO_METRICS = [
  { value: "R$ 20", label: "Diagnóstico abatido no reparo" },
  { value: "5 áreas", label: "Hardware, PC gamer e software" },
  { value: "A domicílio", label: "Opção de visita técnica" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-base-300 bg-base-200/40 bg-lab-grid">
      <div className="max-w-6xl mx-auto px-4 py-14 sm:py-20 lg:py-24 grid gap-10 lg:grid-cols-12 items-center">
        <Reveal immediate className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-base-100/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary shadow-sm">
            <Gpu className="size-3.5" />
            <span>Assistência Técnica Especializada</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-base-content leading-[1.12]">
            Manutenção, upgrades e montagem de PC{" "}
            <span className="text-primary">com precisão técnica.</span>
          </h1>

          <p className="text-base sm:text-lg text-base-content/75 max-w-2xl leading-relaxed">
            Cuidamos do seu desktop ou notebook com valores transparentes desde o
            primeiro contato, limpeza preventiva completa, montagem organizada e
            suporte de software.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <WhatsAppButton label="Solicitar orçamento" size="lg" />
            <a
              href="#precos"
              className="btn btn-outline btn-lg border-base-300 bg-base-100/70 hover:border-primary/60 hover:bg-base-200 gap-2"
            >
              <span>Ver tabela de preços</span>
              <ArrowDown className="size-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-base-300/80">
            {HERO_METRICS.map((metric, metricIndex) => (
              <Reveal
                key={metric.value}
                immediate
                delay={180 + metricIndex * 80}
              >
                <div className="h-full rounded-xl border border-base-300/80 bg-base-100/75 px-4 py-3">
                  <div className="text-base font-bold text-primary tabular-nums">
                    {metric.value}
                  </div>
                  <div className="text-xs text-base-content/70 mt-0.5">
                    {metric.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <Reveal immediate delay={140} className="lg:col-span-5">
          <div className="rounded-2xl border border-primary/30 bg-base-100/95 shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between border-b border-base-300 bg-base-200/90 px-5 py-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-base-content/85">
                <Cpu className="size-4 text-primary" />
                <span>Protocolo de Bancada</span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-primary/90">
                <span className="size-2 rounded-full bg-primary animate-pulse" />
                Atendimento direto
              </span>
            </div>

            <div className="p-5 sm:p-6 space-y-4">
              <div className="space-y-3">
                {WORKFLOW_STEPS.map((item, stepIndex) => (
                  <Reveal
                    key={item.step}
                    immediate
                    delay={220 + stepIndex * 100}
                  >
                    <div className="flex items-start gap-3.5 rounded-xl border border-base-300/80 bg-base-200/50 p-3.5">
                      <span className="font-mono text-xs font-bold text-primary bg-primary/15 border border-primary/30 rounded-lg px-2 py-1 shrink-0 tabular-nums">
                        {item.step}
                      </span>
                      <div>
                        <h2 className="text-sm font-semibold text-base-content">
                          {item.title}
                        </h2>
                        <p className="text-xs text-base-content/70 mt-1 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>

              <div className="flex items-center justify-between gap-3 rounded-xl border border-primary/25 bg-primary/10 px-4 py-3 text-xs">
                <div className="flex items-center gap-2 text-base-content/90 font-medium">
                  <ShieldCheck className="size-4 text-primary shrink-0" />
                  <span>Garantia de orçamento transparente antes do serviço</span>
                </div>
                <Wrench className="size-4 text-primary/80 shrink-0 hidden sm:block" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
