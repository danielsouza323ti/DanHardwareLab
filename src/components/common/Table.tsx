import { Fragment } from "react";
import { Sparkles } from "lucide-react";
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

interface TableProps {
  services: Service[];
}

export function Table({ services }: TableProps) {
  const groups = groupServicesByCategory(services);

  if (groups.length === 0) {
    return (
      <div className="card bg-base-200 border border-base-300 p-8 text-center">
        <p className="text-base-content/70">
          Nenhum serviço encontrado para o filtro informado.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100 shadow-sm">
      <table className="table">
        <thead className="bg-base-200 text-base-content">
          <tr>
            <th>Serviço</th>
            <th className="whitespace-nowrap">A partir de</th>
            <th>Observação</th>
            <th className="text-right">Orçamento</th>
          </tr>
        </thead>
        <tbody>
          {groups.map((group) => (
            <Fragment key={group.category}>
              <tr className="bg-base-200/70">
                <td
                  colSpan={4}
                  className="font-semibold text-sm uppercase tracking-wide text-primary"
                >
                  {group.category}
                </td>
              </tr>
              {group.services.map((service) => (
                <tr key={service.id} className="hover:bg-base-200/40">
                  <td className="font-medium">
                    <div className="flex flex-wrap items-center gap-2">
                      <span>{service.name}</span>
                      {service.isRecommended && (
                        <span className="badge badge-primary badge-sm gap-1">
                          <Sparkles className="size-3" />
                          Recomendado
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="font-semibold whitespace-nowrap text-base-content">
                    {BRL_FORMATTER.format(service.startingPrice)}
                  </td>
                  <td className="text-sm text-base-content/70">
                    {service.observation ?? "—"}
                  </td>
                  <td className="text-right">
                    <a
                      href={buildWhatsAppUrl(
                        `Olá! Gostaria de um orçamento para: ${service.name}.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost btn-xs gap-1 text-success"
                    >
                      <WhatsAppIcon className="size-3.5" />
                      Orçar
                    </a>
                  </td>
                </tr>
              ))}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}
