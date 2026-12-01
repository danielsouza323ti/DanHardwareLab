import { Fragment } from "react";
import { RotateCcw, SearchX, Sparkles } from "lucide-react";
import { Reveal } from "@/components/common/Reveal";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { SERVICE_CATEGORIES } from "@/data/services";
import { useReveal } from "@/hooks/useReveal";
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
      <span>{service.name}</span>
      {service.isRecommended && (
        <span className="badge badge-primary badge-sm gap-1">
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
      className={`group btn ${sizeClass} border-primary/30 bg-base-200/80 text-base-content hover:bg-primary hover:text-primary-content hover:border-primary gap-1.5 transition-all`}
    >
      <WhatsAppIcon
        className={`${iconClass} text-primary group-hover:text-primary-content transition-colors`}
      />
      Orçar
    </a>
  );
}

function DesktopCategoryRow({ group }: { group: ServiceCategoryGroup }) {
  const { ref, isVisible } = useReveal<HTMLTableRowElement>({
    threshold: 0.1,
    rootMargin: "0px 0px -36px 0px",
  });

  return (
    <tr
      ref={ref}
      className={`bg-base-200/65 border-y border-base-300/80 transition-opacity duration-500 ease-out motion-reduce:transition-none ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <td colSpan={4} className="py-2.5 px-6">
        <div
          className={`flex items-center justify-between transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none ${
            isVisible ? "translate-y-0" : "translate-y-3"
          }`}
        >
          <span className="font-bold text-xs uppercase tracking-widest text-primary">
            {group.category}
          </span>
          <span className="text-[11px] text-base-content/55 tabular-nums">
            {group.services.length}{" "}
            {group.services.length === 1 ? "serviço" : "serviços"}
          </span>
        </div>
      </td>
    </tr>
  );
}

function DesktopServiceRow({
  service,
  index,
}: {
  service: Service;
  index: number;
}) {
  const { ref, isVisible } = useReveal<HTMLTableRowElement>({
    threshold: 0.1,
    rootMargin: "0px 0px -36px 0px",
  });
  const delayStyle = { transitionDelay: `${Math.min(index * 35, 140)}ms` };
  const cellMotionClass = `transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none ${
    isVisible ? "translate-y-0" : "translate-y-3"
  }`;

  return (
    <tr
      ref={ref}
      style={delayStyle}
      className={`border-b border-base-300/60 last:border-b-0 transition-[opacity,background-color] duration-500 ease-out motion-reduce:transition-none ${
        isVisible ? "opacity-100" : "opacity-0"
      } ${
        service.isRecommended
          ? "bg-primary/5 hover:bg-primary/10"
          : "hover:bg-base-200/45"
      }`}
    >
      <td className="py-4 pl-6 font-medium text-base-content">
        <div style={delayStyle} className={cellMotionClass}>
          <ServiceTitle service={service} />
        </div>
      </td>
      <td className="py-4 font-bold whitespace-nowrap text-base-content tabular-nums">
        <div style={delayStyle} className={cellMotionClass}>
          {BRL_FORMATTER.format(service.startingPrice)}
        </div>
      </td>
      <td className="py-4 text-sm text-base-content/70">
        <div style={delayStyle} className={cellMotionClass}>
          {service.observation ?? "—"}
        </div>
      </td>
      <td className="py-4 pr-6 text-right">
        <div style={delayStyle} className={cellMotionClass}>
          <QuoteLink serviceName={service.name} size="xs" />
        </div>
      </td>
    </tr>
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
          <p className="font-semibold text-base-content">
            Nenhum serviço encontrado para o filtro informado.
          </p>
          <p className="text-sm text-base-content/65">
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
            Limpar filtros
          </button>
        )}
      </div>
    );
  }

  return (
    <>
      {/* Cards empilhados para telas menores */}
      <div className="space-y-6 md:hidden">
        {groups.map((group) => (
          <div key={group.category} className="space-y-3">
            <Reveal>
              <div className="flex items-center justify-between px-1">
                <h3 className="text-xs font-bold uppercase tracking-widest text-primary">
                  {group.category}
                </h3>
                <span className="text-xs text-base-content/55 tabular-nums">
                  {group.services.length}{" "}
                  {group.services.length === 1 ? "serviço" : "serviços"}
                </span>
              </div>
            </Reveal>

            <div className="space-y-3">
              {group.services.map((service, serviceIndex) => (
                <Reveal
                  key={service.id}
                  delay={Math.min(serviceIndex * 45, 135)}
                >
                  <article
                    className={`rounded-2xl border p-4 space-y-3 transition-colors ${
                      service.isRecommended
                        ? "border-primary/45 bg-primary/5"
                        : "border-base-300 bg-base-100"
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="font-semibold text-base-content">
                        <ServiceTitle service={service} />
                      </div>
                      {service.observation && (
                        <p className="text-xs text-base-content/70 leading-relaxed">
                          {service.observation}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-3 border-t border-base-300/75">
                      <div>
                        <span className="block text-[11px] uppercase tracking-wider text-base-content/55">
                          A partir de
                        </span>
                        <span className="text-lg font-bold text-base-content tabular-nums">
                          {BRL_FORMATTER.format(service.startingPrice)}
                        </span>
                      </div>

                      <QuoteLink serviceName={service.name} size="sm" />
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Tabela estruturada para tablet e desktop */}
      <div className="hidden md:block overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-sm">
        <table className="table">
          <thead className="bg-base-200/90 text-xs uppercase tracking-wider text-base-content/75 border-b border-base-300">
            <tr>
              <th className="py-3.5 pl-6">Serviço</th>
              <th className="py-3.5 whitespace-nowrap">A partir de</th>
              <th className="py-3.5">Observação</th>
              <th className="py-3.5 pr-6 text-right">Orçamento</th>
            </tr>
          </thead>
          <tbody>
            {groups.map((group) => (
              <Fragment key={group.category}>
                <DesktopCategoryRow group={group} />
                {group.services.map((service, serviceIndex) => (
                  <DesktopServiceRow
                    key={service.id}
                    service={service}
                    index={serviceIndex}
                  />
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
