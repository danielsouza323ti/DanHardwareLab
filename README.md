# DanHardwareLab — Landing Page & Tabela de Preços

Landing page responsiva da assistência técnica **DanHardwareLab**, especializada em manutenção preventiva, montagem de computadores, upgrades e reparos em desktops e notebooks.

## Funcionalidades

- **Tabela de preços interativa:** busca instantânea por nome ou observação e filtragem por categorias (*Limpeza e manutenção*, *Montagem e upgrades*, *Software*, *Notebook (reparos)* e *Outros*)[cite: 1].
- **Agendamento direto via WhatsApp:** botões de ação que abrem o atendimento com mensagem personalizada para o serviço escolhido.
- **Tema claro e escuro:** alternância dinâmica de temas utilizando tokens semânticos do DaisyUI.
- **Arquitetura componentizada:** componentes reutilizáveis (`Table`, `SearchBar`, `SectionHeader`, `WhatsAppButton`) estruturados em React + TypeScript.

## Tecnologias

- **React + TypeScript**
- **Vite**
- **Tailwind CSS v4 + DaisyUI**
- **Lucide React**

## Como executar localmente

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Gerar build de produção
npm run build
```

## Personalização

Os dados de contato, número de WhatsApp e lista de serviços/valores ficam centralizados em `src/data/services.ts` (`BUSINESS_CONFIG` e `TECHNICAL_SERVICES`).
