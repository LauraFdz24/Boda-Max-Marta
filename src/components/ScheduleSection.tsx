import { IMAGES, SCHEDULE } from '../data/wedding';
import { BotanicalDivider } from './BotanicalMark';
import { WeddingImage } from './WeddingImage';

export function ScheduleSection() {
  return (
    <section id="plan" className="bg-[#FDFBF7] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        {/* Story intro paired with bouquet & spritz photography */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <p className="text-sm font-medium text-[#C93B62]">Nuestra historia</p>
            <h2 className="font-display text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.12] font-normal text-[#1E261C]">
              De una terraza en Malasaña a una noche llena de flores
            </h2>
            <p className="text-base leading-relaxed text-[#535F50]">
              Han pasado seis veranos desde aquel primer vino que se alargó hasta las
              tres de la mañana. Ahora nos toca montar nuestra propia verbena en
              Madrid: sencilla, llena de color, buena comida y rodeados de la gente
              que hace que todo merezca la pena.
            </p>
            <p className="text-sm text-[#535F50]">
              Madrid <span aria-hidden="true">·</span> 2021 — 2027{' '}
              <span aria-hidden="true">·</span> Seis años de risas y escapadas
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:col-span-7">
            <div className="overflow-hidden rounded-2xl bg-[#F3F6F1]">
              <WeddingImage
                src={IMAGES.bouquetDetail.src}
                alt={IMAGES.bouquetDetail.alt}
                title={IMAGES.bouquetDetail.title}
                className="aspect-[3/4] w-full"
              />
            </div>
            <div className="flex flex-col justify-end pt-8 sm:pt-14">
              <div className="overflow-hidden rounded-2xl bg-[#F3F6F1]">
                <WeddingImage
                  src={IMAGES.aperitifSpritz.src}
                  alt={IMAGES.aperitifSpritz.alt}
                  title={IMAGES.aperitifSpritz.title}
                  className="aspect-[4/3] w-full"
                />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#535F50]">
                {IMAGES.aperitifSpritz.caption}
              </p>
            </div>
          </div>
        </div>

        <BotanicalDivider className="my-16 md:my-20" />

        {/* Editorial schedule list */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-4 lg:col-span-4">
            <p className="text-sm font-medium text-[#C93B62]">El plan del día</p>
            <h2 className="font-display text-[clamp(1.85rem,2.8vw,2.45rem)] leading-[1.15] font-normal text-[#1E261C]">
              Paso a paso, sin prisas y al aire libre
            </h2>
            <p className="text-base leading-relaxed text-[#535F50]">
              Todo ocurre en el mismo jardín para que no tengas que preocuparte por
              desplazamientos una vez llegues a la finca.
            </p>
          </div>

          <div className="lg:col-span-8">
            <ol className="divide-y divide-[#DCE2D8] border-y border-[#DCE2D8]">
              {SCHEDULE.map((item) => (
                <li
                  key={item.time}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-[5.5rem_1fr] sm:gap-8"
                >
                  <span className="font-display text-xl font-medium text-[#C93B62] tabular-nums">
                    {item.time}
                  </span>
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl font-normal text-[#1E261C]">
                        {item.title}
                      </h3>
                      <span className="text-xs font-medium text-[#535F50]">
                        {item.place}
                      </span>
                    </div>
                    <p className="max-w-xl text-sm leading-relaxed text-[#535F50] md:text-[0.95rem]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
