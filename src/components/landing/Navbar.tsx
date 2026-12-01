import { Gpu, Menu } from "lucide-react";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";

const NAV_LINKS = [
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Tabela de Preços", href: "#precos" },
  { label: "Contato", href: "#contato" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-base-300 bg-base-100/90 backdrop-blur">
      <div className="navbar max-w-6xl mx-auto px-4">
        <div className="navbar-start gap-2">
          <div className="dropdown md:hidden">
            <button
              type="button"
              tabIndex={0}
              className="btn btn-ghost btn-square btn-sm"
              aria-label="Abrir menu"
            >
              <Menu className="size-5" />
            </button>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-1 p-2 shadow-lg bg-base-100 border border-base-300 rounded-box w-52"
            >
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <a
            href="#"
            className="flex items-center gap-2 font-bold text-lg tracking-tight text-base-content"
          >
            <span className="p-1.5 rounded-lg bg-primary/15 text-primary">
              <Gpu className="size-5" />
            </span>
            <span>Dan Hardware Lab</span>
          </a>
        </div>

        <nav className="navbar-center hidden md:flex">
          <ul className="menu menu-horizontal px-1 gap-1 font-medium">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar-end">
          <WhatsAppButton label="Orçamento" size="sm" />
        </div>
      </div>
    </header>
  );
}
