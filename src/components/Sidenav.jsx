import { useState } from "react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";

const links = [
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Toolkit" },
  { href: "/#background", label: "Background" },
  { href: "/#contact", label: "Contact" },
];

const Sidenav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--line)]/80 bg-[rgba(16,24,32,0.88)] backdrop-blur-xl">
      <nav className="container-wide flex h-14 items-center justify-between" aria-label="Main navigation">
        <a href="/#main" onClick={closeMenu} className="group flex items-center gap-2.5" aria-label="Goran Škaljac, home">
          <span className="flex h-7 w-7 items-center justify-center bg-[var(--accent)] font-[var(--display)] text-xs font-bold tracking-tight text-[var(--on-accent)]">GŠ</span>
          <span className="font-[var(--display)] text-[13px] font-extrabold tracking-tight text-[var(--ink)]">GORAN ŠKALJAC<span className="text-[var(--accent)]">.</span></span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-xs font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent)]">{link.label}</a>
          ))}
          <a href="/pdfs/Resume-Goran-Skaljac.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 border-b border-[var(--accent)] pb-0.5 text-xs font-semibold text-[var(--accent)] hover:text-[var(--accent-strong)]">
            Résumé <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>

        <button type="button" className="inline-flex h-9 w-9 items-center justify-center border border-[var(--line)] text-lg text-[var(--ink)] md:hidden" onClick={() => setIsOpen((open) => !open)} aria-expanded={isOpen} aria-controls="mobile-navigation" aria-label={isOpen ? "Close navigation" : "Open navigation"}>
          {isOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
      </nav>

      {isOpen && (
        <div id="mobile-navigation" className="border-t border-[var(--line)] bg-[var(--paper)] px-6 py-3 md:hidden">
          <div className="container-wide flex flex-col gap-0.5">
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMenu} className="py-2.5 text-sm font-medium text-[var(--ink)]">{link.label}</a>
            ))}
            <a href="/pdfs/Resume-Goran-Skaljac.pdf" target="_blank" rel="noopener noreferrer" onClick={closeMenu} className="mt-1 inline-flex items-center gap-2 border-t border-[var(--line)] pt-3 text-sm font-semibold text-[var(--accent)]">
              View résumé <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Sidenav;