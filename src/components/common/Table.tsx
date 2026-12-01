import { Fragment } from "react";
import { RotateCcw, SearchX, Sparkles } from "lucide-react";
import { Reveal } from "@/components/common/Reveal";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { SERVICE_CATEGORIES } from "@/data/services";
import type { Service, ServiceCategoryGroup } from "@/types/service";
import { buildWhatsAppUrl } from "@/utils/whatsapp";

const BRL_FORMATTER = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

function groupServicesByCategory(services: Service[]): ServiceCategoryGroup[] {
  return SERVICE_CATEGORIES.map((category) => ({
    category,
    services: services.filter((service) => service.category === category),
  })).filter((group) => group.services.length > 0);
}

function getServiceQuoteUrl(serviceName: string) {
  return buildWhatsAppUrl(
    `Olá! Gostaria de um orçamento para: ${serviceName}.`,
  );
}

function ServiceTitle({ service }: { service: Service }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="font-medium text-base-content">{service.name}</span>
      {service.isRecommended && (
        <span className="inline-flex items-center gap-1 rounded-md border border-primary/35 bg-primary/15 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-primary">
          <Sparkles className="size-3" />
          Recomendado
        </span>
      )}
    </div>
  );
}

function QuoteLink({
  serviceName,
  size,
}: {
  serviceName: string;
  size: "xs" | "sm";
}) {
  const sizeClass = size === "xs" ? "btn-xs" : "btn-sm";
  const iconClass = size === "xs" ? "size-3.5" : "size-4";

  return (
    <a
      href={getServiceQuoteUrl(serviceName)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Orçar ${serviceName} pelo WhatsApp`}
      className={`group btn ${sizeClass} border-primary/35 bg-base-200/80 text-base-content hover:bg-primary hover:text-primary-content hover:border-primary gap-1.5 transition-colors`}
    >
      <WhatsAppIcon
        className={`${iconClass} text-primary group-hover:text-primary-content transition-colors`}
      />
      <span>Orçar</span>
    </a>
  );
}

interface TableProps {
  services: Service[];
  onResetFilters?: () => void;
}

export function Table({ services, onResetFilters }: TableProps) {
  const groups = groupServicesByCategory(services);

  if (groups.length === 0) {
    return (
      <div className="rounded-2xl border border-base-300 bg-base-100 p-10 text-center space-y-3">
        <div className="mx-auto flex size-12 items-center justify-center rounded-xl border border-base-300 bg-base-200 text-primary">
          <SearchX className="size-5" />
        </div>
        <div className="space-y-1">
          <p className="font-display text-lg font-bold text-base-content">
            Nenhum serviço encontrado para o filtro informado.
          </p>
          <p className="text-sm text-base-content/70">
            Tente buscar outro termo ou selecionar todas as categorias.
          </p>
        </div>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="btn btn-sm btn-outline border-primary/40 text-primary hover:bg-primary hover:text-primary-content gap-1.5 mt-2"
          >
            <RotateCcw className="size-3.5" />
            <span>Limpar filtros</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <Reveal delay={100}>
      {/* Lista agrupada por categoria para telas menores (sem cards repetidos) */}
      <div className="space-y-6 md:hidden">
        {groups.map((group) => (
          <section
            key={group.category}
            className="rounded-2xl border border-base-300 bg-base-100 overflow-hidden"
          >
            <header className="flex items-center justify-between gap-2 bg-base-200/85 px-4 py-3 border-b border-base-300">
              <h3 className="font-display text-sm font-bold text-base-content">
                {group.category}
              </h3>
              <span className="font-mono text-[11px] text-base-content/65 tabular-nums">
                {String(group.services.length).padStart(2, "0")}{" "}
                {group.services.length === 1 ? "serviço" : "serviços"}
              </span>
            </header>

            <ul className="divide-y divide-base-300">
              {group.services.map((service) => (
                <li
                  key={service.id}
                  className={`p-4 space-y-3 ${
                    service.isRecommended ? "bg-primary/5" : ""
                  }`}
                >
                  <div className="space-y-1">
                    <ServiceTitle service={service} />
                    {service.observation && (
                      <p className="text-xs text-base-content/70 leading-relaxed">
                        {service.observation}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2.5 border-t border-base-300/70">
                    <div>
                      <span className="block text-[11px] text-base-content/60">
                        A partir de
                      </span>
                      <span className="font-display text-lg font-bold text-primary tabular-nums">
                        {BRL_FORMATTER.format(service.startingPrice)}
                      </span>
                    </div>

                    <QuoteLink serviceName={service.name} size="sm" />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {/* Tabela com rolagem horizontal nativa para tablet e desktop */}
      <div className="hidden md:block overflow-x-auto rounded-2xl border border-base-300 bg-base-100">
        <table className="table w-full">
          <thead className="bg-base-200/90 text-xs uppercase tracking-wider text-base-content/75 border-b border-base-300">
            <tr>
              <th className="py-3.5 pl-6 font-semibold">Serviço</th>
              <th className="py-3.5 font-semibold whitespace-nowrap">
                A partir de
              </th>
              <th className="py-3.5 font-semibold">Observação</th>
              <th className="py-3.5 pr-6 text-right font-semibold">
                Orçamento
              </th>
            </tr>
          </thead>
          <tbody>
            {groups.map((group) => (
              <Fragment key={group.category}>
                <tr className="bg-base-200/65 border-y border-base-300">
                  <td colSpan={4} className="py-2.5 px-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-display text-sm font-bold text-base-content">
                        {group.category}
                      </span>
                      <span className="font-mono text-xs text-base-content/65 tabular-nums">
                        {String(group.services.length).padStart(2, "0")}{" "}
                        {group.services.length === 1 ? "serviço" : "serviços"}
                      </span>
                    </div>
                  </td>
                </tr>

                {group.services.map((service) => (
                  <tr
                    key={service.id}
                    className={`border-b border-base-300/65 last:border-b-0 transition-colors ${
                      service.isRecommended
                        ? "bg-primary/5 hover:bg-primary/10"
                        : "hover:bg-base-200/50"
                    }`}
                  >
                    <td className="py-4 pl-6">
                      <ServiceTitle service={service} />
                    </td>
                    <td className="py-4 whitespace-nowrap">
                      <span className="font-display text-base font-bold text-primary tabular-nums">
                        {BRL_FORMATTER.format(service.startingPrice)}
                      </span>
                    </td>
                    <td className="py-4 text-sm text-base-content/75 max-w-[42ch]">
                      {service.observation ?? "—"}
                    </td>
                    <td className="py-4 pr-6 text-right whitespace-nowrap">
                      <QuoteLink serviceName={service.name} size="xs" />
                    </td>
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </Reveal>
  );
}