import { Home, ShieldCheck, Thermometer, Wrench } from "lucide-react";
import { SectionHeader } from "@/components/common/SectionHeader";

const DIFFERENTIALS = [
  {
    icon: Thermometer,
    title: "Pasta térmica de alta performance",
    description:
      "Aplicação cuidadosa com pasta térmica de alta condutividade para reduzir temperaturas em desktops e notebooks.",
  },
  {
    icon: Wrench,
    title: "Montagem e upgrades organizados",
    description:
      "Montagem para escritório ou PC gamer com atenção a fluxo de ar, organização de cabos, RGB, watercooler e testes.",
  },
  {
    icon: ShieldCheck,
    title: "Orçamento sem surpresas",
    description:
      "Valores iniciais claros por serviço e diagnóstico de R$ 20 abatido integralmente caso você aprove o reparo.",
  },
  {
    icon: Home,
    title: "Atendimento prático",
    description:
      "Combos recomendados de limpeza + pasta térmica, suporte de software e opção de visita técnica a domicílio.",
  },
];

export function Differentials() {
  return (
    <section id="diferenciais" className="py-16 sm:py-20 bg-base-100">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeader
          badge="Diferenciais"
          title="Cuidado técnico pensado para durar"
          subtitle="Cada equipamento passa por avaliação cuidadosa e procedimentos padronizados para entregar mais estabilidade e vida útil."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DIFFERENTIALS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group card bg-base-200/70 border border-base-300 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-primary/60 hover:bg-base-200 hover:shadow-[0_12px_30px_-10px_rgba(212,154,106,0.25)]"
              >
                <div className="card-body gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/15 text-primary flex items-center justify-center transition-all duration-300 ease-out group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-content group-hover:shadow-md">
                    <Icon className="size-5 transition-transform duration-300 group-hover:rotate-3" />
                  </div>
                  <h3 className="font-semibold text-lg text-base-content transition-colors duration-300 group-hover:text-primary">
                    {item.title}
                  </h3>
                  <p className="text-sm text-base-content/70 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
