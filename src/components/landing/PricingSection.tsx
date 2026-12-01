import { useState } from "react";
import { Info } from "lucide-react";
import { Searchbar } from "@/components/common/Searchbar";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Table } from "@/components/common/Table";
import {
  PRICING_DISCLAIMER,
  SERVICE_CATEGORIES,
  SERVICES,
} from "@/data/services";
import type { ServiceCategory } from "@/types/service";

type CategoryFilter = "Todas" | ServiceCategory;

const FILTER_OPTIONS: CategoryFilter[] = ["Todas", ...SERVICE_CATEGORIES];

export function PricingSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("Todas");

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredServices = SERVICES.filter((service) => {
    const matchesCategory =
      selectedCategory === "Todas" || service.category === selectedCategory;

    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    const matchesName = service.name.toLowerCase().includes(normalizedQuery);
    const matchesObservation =
      service.observation?.toLowerCase().includes(normalizedQuery) ?? false;

    return matchesName || matchesObservation;
  });

  return (
    <section
      id="precos"
      className="py-16 sm:py-20 bg-base-200/40 border-t border-base-300"
    >
      <div className="max-w-6xl mx-auto px-4 space-y-6">
        <SectionHeader
          badge="Tabela de Preços"
          title="Serviços e valores iniciais"
          subtitle="Filtre por categoria ou busque pelo serviço desejado para conferir os valores iniciais de mão de obra."
        />

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {FILTER_OPTIONS.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`btn btn-sm ${
                    isActive ? "btn-primary" : "btn-outline border-base-300"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="w-full lg:w-80">
            <Searchbar value={searchQuery} onChange={setSearchQuery} />
          </div>
        </div>

        <Table services={filteredServices} />

        <div className="alert bg-base-100 border border-base-300 text-sm text-base-content/80">
          <Info className="size-4 text-primary shrink-0" />
          <span>{PRICING_DISCLAIMER}</span>
        </div>
      </div>
    </section>
  );
}
