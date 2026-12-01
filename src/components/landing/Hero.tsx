import { ArrowDown, Cpu, ShieldCheck, Wrench } from "lucide-react";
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

const HERO_HIGHLIGHTS = [
  { value: "R$ 20", label: "Diagnóstico abatido no reparo" },
  { value: "5 áreas", label: "Hardware, PC gamer e software" },
  { value: "A domicílio", label: "Opção de visita técnica" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-base-300 bg-base-200/40 bg-lab-grid">
      <div className="max-w-6xl mx-auto px-4 py-16 sm:py-22 lg:py-26 grid gap-12 lg:grid-cols-12 items-center">
        <Reveal immediate className="lg:col-span-7 space-y-6">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-[-0.03em] text-base-content leading-[1.08] text-balance">
            Manutenção, upgrades e montagem de PC{" "}
            <span className="text-primary">com precisão técnica.</span>
          </h1>

          <p className="text-base sm:text-lg text-base-content/75 max-w-[62ch] leading-relaxed">
            Cuidamos do seu desktop ou notebook com valores transparentes desde o
            primeiro contato, limpeza preventiva completa, montagem organizada e
            suporte de software.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <WhatsAppButton label="Solicitar orçamento" size="lg" />
            <a
              href="#precos"
              className="btn btn-outline btn-lg border-base-300 bg-base-100/80 hover:border-primary/60 hover:bg-base-200 gap-2"
            >
              <span>Ver tabela de preços</span>
              <ArrowDown className="size-4" />
            </a>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-base-300 pt-6 mt-2 border-t border-base-300">
            {HERO_HIGHLIGHTS.map((item, index) => (
              <div
                key={item.value}
                className={
                  index === 0
                    ? "pb-3 sm:pb-0 sm:pr-5"
                    : index === HERO_HIGHLIGHTS.length - 1
                      ? "pt-3 sm:pt-0 sm:pl-5"
                      : "py-3 sm:py-0 sm:px-5"
                }
              >
                <dt className="font-display text-lg font-bold text-primary tabular-nums">
                  {item.value}
                </dt>
                <dd className="text-xs text-base-content/70 mt-0.5 leading-snug">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal immediate delay={120} className="lg:col-span-5">
          <div className="rounded-2xl border border-base-300 bg-base-100 shadow-xl overflow-hidden">
            <div className="flex items-center justify-between border-b border-base-300 bg-base-200/80 px-5 py-3.5">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-base-content/90">
                <Cpu className="size-4 text-primary" />
                <span>Protocolo de Bancada</span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-primary">
                <span className="size-2 rounded-full bg-primary" />
                Atendimento direto
              </span>
            </div>

            <ol className="divide-y divide-base-300 px-5 sm:px-6">
              {WORKFLOW_STEPS.map((item) => (
                <li key={item.step} className="flex items-start gap-4 py-4">
                  <span className="font-mono text-xs font-bold text-primary bg-primary/12 border border-primary/30 rounded-md px-2 py-1 shrink-0 tabular-nums mt-0.5">
                    {item.step}
                  </span>
                  <div className="space-y-1">
                    <p className="font-display text-sm font-bold text-base-content">
                      {item.title}
                    </p>
                    <p className="text-xs text-base-content/70 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="flex items-center justify-between gap-3 border-t border-base-300 bg-base-200/60 px-5 py-3 text-xs text-base-content/85">
              <div className="flex items-center gap-2 font-medium">
                <ShieldCheck className="size-4 text-primary shrink-0" />
                <span>Orçamento aprovado antes de qualquer execução</span>
              </div>
              <Wrench className="size-4 text-primary/75 shrink-0 hidden sm:block" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}