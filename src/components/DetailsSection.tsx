import { useState } from 'react';
import { Bus, Check, Copy, MapPin } from 'lucide-react';
import { BUS_ROUTES, DRESS_SWATCHES, WEDDING } from '../data/wedding';
import { CornerBlossom } from './BotanicalMark';

export function DetailsSection() {
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [selectedSwatchIndex, setSelectedSwatchIndex] = useState(0);

  const selectedSwatch = DRESS_SWATCHES[selectedSwatchIndex];

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(`${WEDDING.venueName}, ${WEDDING.venueAddress}`);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2400);
    } catch {
      setCopiedAddress(false);
    }
  };

  return (
    <section className="border-y border-[#DCE2D8] bg-[#F3F6F1] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-16">
          {/* Column 1: How to get there (Madrid + Shuttles) */}
          <div id="llegar" className="scroll-mt-24 space-y-8">
            <div className="space-y-3">
              <p className="text-sm font-medium text-[#C93B62]">Cómo llegar</p>
              <h2 className="font-display text-[clamp(1.85rem,2.6vw,2.4rem)] leading-[1.15] font-normal text-[#1E261C]">
                {WEDDING.venueName}
              </h2>
              <p className="flex items-start gap-2 text-sm leading-relaxed text-[#535F50] md:text-[0.95rem]">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#5C7056]"
                  aria-hidden="true"
                />
                <span>{WEDDING.venueAddress}</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#C6CEC1] bg-[#FDFBF7] px-5 py-2 text-sm font-medium text-[#1E261C] transition-colors duration-150 hover:border-[#1E261C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C93B62]"
              >
                {copiedAddress ? (
                  <>
                    <Check className="h-4 w-4 text-[#5C7056]" aria-hidden="true" />
                    Dirección copiada
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#535F50]" aria-hidden="true" />
                    Copiar dirección
                  </>
                )}
              </button>
              <span className="text-xs text-[#535F50]">
                A 18 min en coche desde Moncloa · Parking gratuito
              </span>
            </div>

            <div className="divide-y divide-[#DCE2D8] border-y border-[#DCE2D8]">
              {BUS_ROUTES.map((route) => (
                <div key={route.direction} className="flex items-start gap-3 py-5">
                  <Bus
                    className="mt-1 h-4 w-4 shrink-0 text-[#C93B62]"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-[#1E261C] tabular-nums">
                      {route.direction}{' '}
                      <span className="font-normal text-[#535F50]">
                        · {route.times}
                      </span>
                    </p>
                    <p className="text-sm leading-relaxed text-[#535F50]">
                      {route.stop}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Dress Code & Interactive Floral Palette */}
          <div
            id="dresscode"
            className="scroll-mt-24 space-y-8 border-t border-[#DCE2D8] pt-12 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-16"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-3">
                <p className="text-sm font-medium text-[#C93B62]">Dress code</p>
                <h2 className="font-display text-[clamp(1.85rem,2.6vw,2.4rem)] leading-[1.15] font-normal text-[#1E261C]">
                  Verano, color y flores
                </h2>
              </div>
              <CornerBlossom className="shrink-0 opacity-90" />
            </div>

            <p className="text-base leading-relaxed text-[#535F50]">
              Queremos ver el jardín lleno de alegría. Vestidos largos o midi en tonos
              vivos o estampados florales, y trajes claros o de lino (corbata
              totalmente opcional). El blanco queda reservado para la novia.
            </p>

            <div className="space-y-4">
              <p className="text-xs font-medium text-[#535F50]">
                Paleta sugerida — pulsa un color para ver ideas
              </p>
              <div className="flex flex-wrap items-center gap-3" role="group" aria-label="Paleta de colores sugeridos">
                {DRESS_SWATCHES.map((swatch, index) => {
                  const isActive = index === selectedSwatchIndex;
                  return (
                    <button
                      key={swatch.name}
                      type="button"
                      onClick={() => setSelectedSwatchIndex(index)}
                      aria-pressed={isActive}
                      className={`flex min-h-[44px] items-center gap-2.5 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C93B62] ${
                        isActive
                          ? 'border-[#1E261C] bg-[#FDFBF7] text-[#1E261C]'
                          : 'border-[#DCE2D8] bg-[#FDFBF7]/70 text-[#535F50] hover:border-[#5C7056] hover:text-[#1E261C]'
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-black/10"
                        style={{ backgroundColor: swatch.hex }}
                        aria-hidden="true"
                      />
                      {swatch.name}
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-[#DCE2D8] pt-4">
                <p className="text-sm font-semibold text-[#1E261C]">
                  {selectedSwatch.name}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#535F50]">
                  {selectedSwatch.note}
                </p>
              </div>
            </div>

            <div className="border-t border-[#DCE2D8] pt-5 text-sm leading-relaxed text-[#535F50]">
              <strong className="font-medium text-[#1E261C]">Consejo práctico:</strong>{' '}
              La ceremonia y el cóctel son sobre césped. Mejor tacón ancho, cuñas o
              alpargatas cómodas para bailar sin sufrir.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
