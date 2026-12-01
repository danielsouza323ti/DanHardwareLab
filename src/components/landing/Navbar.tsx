import { useEffect, useRef } from "react";
import { Gpu, Menu } from "lucide-react";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";

const NAV_LINKS = [
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Tabela de Preços", href: "#precos" },
  { label: "Contato", href: "#contato" },
];

export function Navbar() {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    function updateProgress() {
      rafId = 0;
      const bar = progressRef.current;
      if (!bar) return;

      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    }

    function handleScroll() {
      if (rafId !== 0) return;
      rafId = requestAnimationFrame(updateProgress);
    }

    updateProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId !== 0) cancelAnimationFrame(rafId);
    };
  }, []);

  function closeMobileDropdown() {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }

  return (
    <header className="sticky top-0 z-30 border-b border-base-300/90 bg-base-100/85 backdrop-blur-md">
      <div className="navbar max-w-6xl mx-auto px-4 min-h-16">
        <div className="navbar-start gap-2">
          <div className="dropdown md:hidden">
            <button
              type="button"
              tabIndex={0}
              className="btn btn-ghost btn-square btn-sm border border-base-300"
              aria-label="Abrir menu"
            >
              <Menu className="size-5" />
            </button>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-20 p-2 shadow-xl bg-base-200 border border-base-300 rounded-box w-56"
            >
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={closeMobileDropdown}
                    className="font-medium py-2"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <a
            href="#"
            className="group flex items-center gap-2.5 font-bold text-lg tracking-tight text-base-content"
          >
            <span className="p-2 rounded-xl bg-primary/15 border border-primary/30 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-content">
              <Gpu className="size-5" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display">Dan Hardware Lab</span>
              <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-primary/80 hidden sm:block mt-0.5">
                Bancada Técnica
              </span>
            </span>
          </a>
        </div>

        <nav className="navbar-center hidden md:flex">
          <ul className="flex items-center gap-1 rounded-full border border-base-300 bg-base-200/70 px-2 py-1 text-sm font-medium">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-block rounded-full px-3.5 py-1.5 text-base-content/80 transition-colors hover:bg-base-300/70 hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar-end">
          <WhatsAppButton label="Orçamento" size="sm" variant="outline" />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-transparent overflow-hidden"
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left bg-gradient-to-r from-primary via-accent to-primary/70 transition-transform duration-75 ease-out motion-reduce:hidden"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
    </header>
  );
}