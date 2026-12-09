import { useState } from "react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Toolkit" },
  { href: "#background", label: "Background" },
  { href: "#contact", label: "Contact" },
];

const Sidenav = () => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[rgba(245,246,241,0.94)] backdrop-blur-md">
      <nav className="container-wide flex min-h-[76px] items-center justify-between" aria-label="Main navigation">
        <a href="#main" onClick={closeMenu} className="group flex items-center gap-3" aria-label="Goran Škaljac, home">
          <span className="flex h-9 w-9 items-center justify-center bg-[var(--forest)] font-[var(--display)] text-sm font-bold tracking-tight text-white">GŠ</span>
          <span className="font-[var(--display)] text-sm font-extrabold tracking-tight text-[var(--ink)]">GORAN ŠKALJAC<span className="text-[#82966f]">.</span></span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-[13px] font-medium text-[var(--muted)] transition-colors hover:text-[var(--ink)]">
              {link.label}
            </a>
          ))}
          <a href="/pdfs/Resume-Goran-Skaljac.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border-b border-[var(--forest)] pb-1 text-[13px] font-semibold text-[var(--forest)] hover:text-[#587344]">
            Résumé <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>

        <button type="button" className="inline-flex h-11 w-11 items-center justify-center border border-[var(--line)] text-xl text-[var(--ink)] md:hidden" onClick={() => setIsOpen((open) => !open)} aria-expanded={isOpen} aria-controls="mobile-navigation" aria-label={isOpen ? "Close navigation" : "Open navigation"}>
          {isOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
      </nav>

      {isOpen && (
        <div id="mobile-navigation" className="border-t border-[var(--line)] bg-[var(--paper)] px-6 py-5 md:hidden">
          <div className="container-wide flex flex-col gap-1">
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMenu} className="py-3 text-base font-medium text-[var(--ink)]">{link.label}</a>
            ))}
            <a href="/pdfs/Resume-Goran-Skaljac.pdf" target="_blank" rel="noopener noreferrer" onClick={closeMenu} className="mt-2 inline-flex items-center gap-2 border-t border-[var(--line)] pt-4 text-sm font-semibold text-[var(--forest)]">
              View résumé <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Sidenav;