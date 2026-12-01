import { BadgeCheck, ShieldCheck, Wrench } from "lucide-react";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeader } from "@/components/common/SectionHeader";

const DIFFERENTIALS = [
  {
    index: "01",
    icon: ShieldCheck,
    title: "Orçamento claro antes de qualquer reparo",
    description:
      "Você acompanha os valores iniciais por serviço desde o início, sem surpresas na entrega. O diagnóstico de R$ 20 é abatido integralmente se você aprovar o serviço.",
    trustNote: "Zero cobrança surpresa",
  },
  {
    index: "02",
    icon: Wrench,
    title: "Montagem e cuidado de bancada",
    description:
      "Da limpeza preventiva à montagem de PC gamer, cada equipamento recebe organização de cabos, atenção ao fluxo de ar, watercooler e validação em testes reais.",
    trustNote: "Testado antes da entrega",
  },
  {
    index: "03",
    icon: BadgeCheck,
    title: "Atendimento direto com o técnico",
    description:
      "Fale direto pelo WhatsApp com quem cuida da sua máquina, aproveite combos econômicos de manutenção e conte com opção de visita técnica a domicílio.",
    trustNote: "Suporte próximo e prático",
  },
];

export function Differentials() {
  return (
    <section id="diferenciais" className="py-16 sm:py-22 bg-base-100">
      <div className="max-w-6xl mx-auto px-4">
        <Reveal>
          <SectionHeader
            badge="Por que confiar"
            title="Precisão técnica e transparência em cada etapa"
            subtitle="Três pilares que garantem tranquilidade na hora de entregar seu desktop ou notebook para manutenção."
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {DIFFERENTIALS.map((item, cardIndex) => {
            const Icon = item.icon;
            return (
              <Reveal
                key={item.title}
                delay={cardIndex * 110}
                className="h-full"
              >
                <article className="group relative h-full flex flex-col justify-between overflow-hidden rounded-2xl border border-base-300 bg-gradient-to-b from-base-200/90 to-base-100 p-6 sm:p-7 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-primary/60 hover:shadow-[0_18px_40px_-15px_rgba(212,154,106,0.28)]">
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-accent/70 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100" />

                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <div className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/30 text-primary flex items-center justify-center transition-all duration-300 ease-out group-hover:scale-105 group-hover:bg-primary group-hover:text-primary-content group-hover:shadow-md">
                        <Icon className="size-6" />
                      </div>
                      <span className="font-mono text-sm font-bold tracking-widest text-primary/60 group-hover:text-primary transition-colors">
                        {item.index}
                      </span>
                    </div>

                    <h3 className="font-bold text-xl text-base-content leading-snug transition-colors duration-300 group-hover:text-primary">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm text-base-content/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-base-300/80 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary/90">
                    <span className="size-1.5 rounded-full bg-primary" />
                    <span>{item.trustNote}</span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
