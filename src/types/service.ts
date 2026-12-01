export type ServiceCategory =
  | "Limpeza e manutenção"
  | "Montagem e upgrades"
  | "Software"
  | "Notebook (reparos)"
  | "Outros";

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  /** Valor inicial em reais (R$). Ex.: 100 para R$ 100,00 */
  startingPrice: number;
  observation?: string;
  isRecommended?: boolean;
}

export interface ServiceCategoryGroup {
  category: ServiceCategory;
  services: Service[];
}
