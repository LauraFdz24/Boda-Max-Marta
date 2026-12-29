import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { WEDDING } from '../data/wedding';

const NAV_LINKS = [
  { href: '#plan', label: 'El plan' },
  { href: '#llegar', label: 'Cómo llegar' },
  { href: '#dresscode', label: 'Dress code' },
  { href: '#galeria', label: 'Galería' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DCE2D8] bg-[#FDFBF7]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 md:px-8">
        {/* Zone 1: Single clean wordmark */}
        <a
          href="#inicio"
          onClick={handleNavClick}
          className="font-display text-xl font-medium tracking-tight text-[#1E261C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C93B62]"
        >
          {WEDDING.couple}
        </a>

        {/* Zone 2: 4 single-line nav links */}
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#535F50] underline-offset-4 transition-colors duration-150 hover:text-[#1E261C] hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C93B62]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#rsvp"
            className="hidden items-center justify-center rounded-full bg-[#C93B62] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#A62D4E] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C93B62] md:inline-flex"
          >
            Confirmar asistencia
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#1E261C] transition-colors hover:bg-[#F3F6F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C93B62] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navegación móvil"
          className="border-t border-[#DCE2D8] bg-[#FDFBF7] px-6 py-5 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center text-base font-medium text-[#1E261C] transition-colors hover:text-[#C93B62]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#rsvp"
              onClick={handleNavClick}
              className="mt-3 flex min-h-[44px] items-center justify-center rounded-full bg-[#C93B62] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#A62D4E]"
            >
              Confirmar asistencia
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
