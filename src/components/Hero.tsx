import { useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { IMAGES, WEDDING } from '../data/wedding';
import { WeddingImage } from './WeddingImage';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function getTimeLeft(): TimeLeft {
  const diff = new Date(WEDDING.targetIsoDate).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isPast: false };
}

export function Hero() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="inicio" className="bg-[#FDFBF7] pt-10 pb-14 md:pt-14 md:pb-20">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial copy column */}
          <div className="flex flex-col justify-between gap-8 py-2 lg:col-span-5">
            <div className="space-y-6">
              <p className="text-sm font-medium text-[#535F50]">
                {WEDDING.dateLabel} <span aria-hidden="true">·</span> {WEDDING.city}
              </p>

              <h1 className="font-display text-[clamp(2.5rem,4.4vw,3.9rem)] leading-[1.06] font-normal tracking-tight text-[#1E261C]">
                Nos casamos entre flores en el verano de Madrid
              </h1>

              <p className="max-w-md text-base leading-relaxed text-[#535F50] md:text-[1.05rem]">
                Una tarde de sol, buganvillas, spritz bien frío y música al aire libre en
                Aravaca. Ven con ganas de brindar, bailar y celebrar con nosotros.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <a
                href="#rsvp"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#C93B62] px-7 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#A62D4E] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C93B62]"
              >
                Confirmar asistencia
              </a>
              <a
                href="#plan"
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#1E261C] underline underline-offset-4 transition-colors duration-150 hover:text-[#C93B62] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C93B62]"
              >
                Ver horarios
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right floral ceremony hero image matching column height */}
          <div className="lg:col-span-7">
            <div className="h-full overflow-hidden rounded-2xl bg-[#F3F6F1]">
              <WeddingImage
                src={IMAGES.heroCeremony.src}
                alt={IMAGES.heroCeremony.alt}
                title={IMAGES.heroCeremony.title}
                className="aspect-[4/3] w-full lg:h-full"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column detail strip below hero split */}
        <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-y border-[#DCE2D8] py-7 lg:mt-16 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-[#535F50]">Fecha</p>
            <p className="mt-1 font-display text-lg text-[#1E261C] tabular-nums">
              26 de junio, 2027
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-[#535F50]">Lugar</p>
            <p className="mt-1 font-display text-lg text-[#1E261C]">
              {WEDDING.venueName}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-[#535F50]">Horario</p>
            <p className="mt-1 font-display text-lg text-[#1E261C] tabular-nums">
              18:30 — 03:30
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-[#535F50]">Cuenta atrás</p>
            {timeLeft.isPast ? (
              <p className="mt-1 font-display text-lg text-[#C93B62]">
                ¡Llegó el gran día!
              </p>
            ) : (
              <p className="mt-1 font-display text-lg text-[#C93B62] tabular-nums">
                {timeLeft.days}d {String(timeLeft.hours).padStart(2, '0')}h{' '}
                {String(timeLeft.minutes).padStart(2, '0')}m{' '}
                {String(timeLeft.seconds).padStart(2, '0')}s
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
