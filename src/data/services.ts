import type { Service, ServiceCategory } from "../types/service";

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  "Limpeza e manutenção",
  "Montagem e upgrades",
  "Software",
  "Notebook (reparos)",
  "Outros",
];

export const PRICING_DISCLAIMER =
  "Valores de mão de obra, sujeitos a alteração conforme a complexidade do equipamento. Peças cobradas à parte (salvo indicação).";

export const SERVICES: Service[] = [
  // Limpeza e manutenção
  {
    id: "limpeza-preventiva-desktop",
    name: "Limpeza preventiva (desktop)",
    category: "Limpeza e manutenção",
    startingPrice: 100,
    observation: "Valor varia conforme sujeira, gabinete e watercooler",
  },
  {
    id: "limpeza-preventiva-notebook",
    name: "Limpeza preventiva (notebook)",
    category: "Limpeza e manutenção",
    startingPrice: 120,
    observation: "Varia conforme dificuldade de desmontagem",
  },
  {
    id: "troca-pasta-termica-desktop",
    name: "Troca de pasta térmica (desktop)",
    category: "Limpeza e manutenção",
    startingPrice: 50,
    observation: "Pasta térmica de alta condutividade",
  },
  {
    id: "troca-pasta-termica-notebook",
    name: "Troca de pasta térmica (notebook)",
    category: "Limpeza e manutenção",
    startingPrice: 80,
    observation: "Pasta térmica de alta condutividade",
  },
  {
    id: "combo-limpeza-pasta-desktop",
    name: "Limpeza + pasta térmica (desktop)",
    category: "Limpeza e manutenção",
    startingPrice: 140,
    observation: "Combo/Recomendado",
    isRecommended: true,
  },
  {
    id: "combo-limpeza-pasta-notebook",
    name: "Limpeza + pasta térmica (notebook)",
    category: "Limpeza e manutenção",
    startingPrice: 170,
    observation: "Combo/Recomendado",
    isRecommended: true,
  },

  // Montagem e upgrades
  {
    id: "montagem-pc-basico",
    name: "Montagem de PC básico/escritório",
    category: "Montagem e upgrades",
    startingPrice: 150,
  },
  {
    id: "montagem-pc-gamer",
    name: "Montagem de PC gamer",
    category: "Montagem e upgrades",
    startingPrice: 200,
    observation: "Organização de cabos, RGB, watercooler",
  },
  {
    id: "upgrade-ram-ssd-hd",
    name: "Upgrade (RAM, SSD, HD)",
    category: "Montagem e upgrades",
    startingPrice: 50,
    observation: "Por peça trocada",
  },
  {
    id: "troca-fonte-ou-gpu",
    name: "Troca de fonte ou placa de vídeo",
    category: "Montagem e upgrades",
    startingPrice: 60,
    observation: "Por peça trocada",
  },
  {
    id: "troca-placa-mae",
    name: "Troca de placa-mãe",
    category: "Montagem e upgrades",
    startingPrice: 120,
    observation: "Inclui reinstalação e testes",
  },

  // Software
  {
    id: "formatacao-windows-drivers",
    name: "Formatação + Windows + drivers",
    category: "Software",
    startingPrice: 80,
  },
  {
    id: "formatacao-com-backup",
    name: "Formatação com backup dos dados",
    category: "Software",
    startingPrice: 120,
  },
  {
    id: "remocao-virus-malware",
    name: "Remoção de vírus/malware",
    category: "Software",
    startingPrice: 80,
  },
  {
    id: "instalacao-programas",
    name: "Instalação de programas",
    category: "Software",
    startingPrice: 30,
  },

  // Notebook (reparos)
  {
    id: "troca-teclado-notebook",
    name: "Troca de teclado",
    category: "Notebook (reparos)",
    startingPrice: 100,
    observation: "Peça não inclusa",
  },

  // Outros
  {
    id: "diagnostico-orcamento",
    name: "Diagnóstico/orçamento",
    category: "Outros",
    startingPrice: 20,
    observation: "Abatido se o cliente aprovar o serviço",
  },
  {
    id: "visita-tecnica-domicilio",
    name: "Visita técnica a domicílio",
    category: "Outros",
    startingPrice: 40,
  },
];
