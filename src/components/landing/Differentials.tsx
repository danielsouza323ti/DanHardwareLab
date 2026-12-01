import { BadgeCheck, ShieldCheck, Wrench } from "lucide-react";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeader } from "@/components/common/SectionHeader";

const TECHNICAL_STANDARDS = [
  {
    icon: Wrench,
    title: "Cable management, airflow e estresse térmico",
    description:
      "Nada de fios soltos ou pasta térmica mal aplicada. Montamos e higienizamos seu setup otimizando o fluxo de ar, watercooler e validando temperaturas sob carga real.",
    guarantee: "Validado em benchmark",
  },
  {
    icon: BadgeCheck,
    title: "Linha direta com o técnico, sem burocracia",
    description:
      "Acompanhe o diagnóstico pelo WhatsApp em tempo real, aproveite combos completos de manutenção ou receba atendimento técnico sem sair de casa.",
    guarantee: "Bancada ou visita a domicílio",
  },
];

export function Differentials() {
  return (
    <section id="diferenciais" className="py-16 sm:py-24 bg-base-100">
      <div className="max-w-6xl mx-auto px-4 space-y-12">
        <Reveal>
          <SectionHeader
            title="Sua máquina tratada com rigor de laboratório"
            subtitle="Diagnóstico honesto, montagem limpa e contato direto na bancada. Sem intermediários nem letras miúdas."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12 items-stretch">
          {/* Pilar principal em destaque assimétrico */}
          <Reveal className="lg:col-span-5">
            <article className="h-full flex flex-col justify-between rounded-2xl border border-primary/35 bg-base-200/75 p-6 sm:p-8">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/30 text-primary flex items-center justify-center">
                    <ShieldCheck className="size-6" />
                  </div>
                  <span className="font-mono text-xs font-bold tabular-nums rounded-lg border border-primary/30 bg-primary/10 px-3 py-1.5 text-primary">
                    R$ 20 abatidos
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-[1.65rem] font-bold tracking-tight text-base-content leading-snug">
                  Preço aberto antes de abrir o gabinete
                </h3>

                <p className="text-sm sm:text-base text-base-content/75 leading-relaxed max-w-[65ch]">
                  Você já consulta os valores base antes mesmo do envio. Se
                  precisar de bancada, o diagnóstico de{" "}
                  <strong className="font-semibold text-base-content tabular-nums">
                    R$ 20
                  </strong>{" "}
                  vira desconto integral assim que você aprovar o serviço.
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-base-300 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                <span className="size-1.5 rounded-full bg-primary" />
                <span>Diagnóstico abatido no reparo</span>
              </div>
            </article>
          </Reveal>

          {/* Especificações técnicas em lista estruturada sem cards repetidos */}
          <div className="lg:col-span-7 flex flex-col justify-center divide-y divide-base-300 border-y border-base-300">
            {TECHNICAL_STANDARDS.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={(index + 1) * 110}>
                  <article className="group py-6 sm:py-8 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6">
                    <div className="w-11 h-11 rounded-xl bg-base-200 border border-base-300 text-primary flex items-center justify-center shrink-0 transition-colors duration-200 group-hover:border-primary/50 group-hover:bg-primary/15">
                      <Icon className="size-5" />
                    </div>

                    <div className="space-y-2.5 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-xl font-bold tracking-tight text-base-content leading-snug transition-colors duration-200 group-hover:text-primary">
                          {item.title}
                        </h3>
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-primary/90">
                          <span className="size-1.5 rounded-full bg-primary" />
                          {item.guarantee}
                        </span>
                      </div>

                      <p className="text-sm text-base-content/75 leading-relaxed max-w-[65ch]">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}