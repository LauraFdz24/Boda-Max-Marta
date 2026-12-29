import { WEDDING } from '../data/wedding';

export function Footer() {
  return (
    <footer className="border-t border-[#DCE2D8] bg-[#FDFBF7] py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center md:px-8">
        <div>
          <p className="font-display text-xl text-[#1E261C]">{WEDDING.couple}</p>
          <p className="mt-1 text-xs text-[#535F50]">
            {WEDDING.dateLabel} <span aria-hidden="true">·</span> {WEDDING.venueName},{' '}
            {WEDDING.city}
          </p>
        </div>

        <nav
          aria-label="Enlaces del pie de página"
          className="flex flex-wrap items-center gap-6 text-sm text-[#535F50]"
        >
          <a href="#plan" className="hover:text-[#1E261C] whitespace-nowrap">
            El plan
          </a>
          <a href="#llegar" className="hover:text-[#1E261C] whitespace-nowrap">
            Cómo llegar
          </a>
          <a href="#dresscode" className="hover:text-[#1E261C] whitespace-nowrap">
            Dress code
          </a>
          <a href="#galeria" className="hover:text-[#1E261C] whitespace-nowrap">
            Galería
          </a>
          <a href="#rsvp" className="font-medium text-[#C93B62] hover:text-[#A62D4E] whitespace-nowrap">
            Confirmar
          </a>
        </nav>
      </div>
    </footer>
  );
}
