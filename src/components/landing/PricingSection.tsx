import { useState } from "react";
import { Info, RotateCcw } from "lucide-react";
import { Reveal } from "@/components/common/Reveal";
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
  const hasActiveFilters =
    selectedCategory !== "Todas" || normalizedQuery.length > 0;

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

  function handleResetFilters() {
    setSearchQuery("");
    setSelectedCategory("Todas");
  }

  return (
    <section
      id="precos"
      className="py-16 sm:py-24 bg-base-200/40 border-t border-base-300"
    >
      <div className="max-w-6xl mx-auto px-4 space-y-8">
        <Reveal>
          <SectionHeader
            title="Serviços e valores iniciais"
            subtitle="Filtre por categoria ou busque pelo serviço desejado para conferir os valores base de mão de obra."
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="rounded-2xl border border-base-300 bg-base-100 p-4 sm:p-5 space-y-4">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div
                role="tablist"
                aria-label="Filtrar serviços por categoria"
                className="flex flex-wrap gap-2"
              >
                {FILTER_OPTIONS.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(category)}
                      className={`btn btn-sm rounded-lg font-medium transition-colors ${
                        isActive
                          ? "btn-primary"
                          : "btn-ghost border border-base-300 bg-base-200/60 text-base-content/80 hover:border-primary/50 hover:bg-base-200 hover:text-base-content"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <div className="w-full lg:w-80 shrink-0">
                <Searchbar value={searchQuery} onChange={setSearchQuery} />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-base-300 text-xs text-base-content/70">
              <span aria-live="polite" className="font-mono tabular-nums">
                Exibindo{" "}
                <strong className="text-base-content">
                  {filteredServices.length}
                </strong>{" "}
                de {SERVICES.length} serviços
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1.5 font-medium text-primary hover:text-accent transition-colors cursor-pointer"
                >
                  <RotateCcw className="size-3.5" />
                  <span>Limpar filtros</span>
                </button>
              )}
            </div>
          </div>
        </Reveal>

        <Table
          services={filteredServices}
          onResetFilters={hasActiveFilters ? handleResetFilters : undefined}
        />

        <Reveal delay={100}>
          <div className="flex items-start gap-3 rounded-xl border border-base-300 bg-base-100/80 px-4 py-3.5 text-xs sm:text-sm text-base-content/75">
            <Info className="size-4 text-primary shrink-0 mt-0.5" />
            <span className="max-w-[75ch]">{PRICING_DISCLAIMER}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}