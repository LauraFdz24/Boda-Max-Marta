import { FormEvent, useEffect, useState } from 'react';
import { Check, ChevronDown, Copy, Gift } from 'lucide-react';
import { FAQS, WEDDING } from '../data/wedding';
import { BotanicalDivider } from './BotanicalMark';

const STORAGE_KEY = 'sofia_mateo_rsvp_v1';

interface RsvpData {
  fullName: string;
  email: string;
  attending: 'si' | 'no';
  companionName: string;
  needsBus: 'si' | 'no';
  allergies: string;
  song: string;
  submittedAt: string;
}

const INITIAL_FORM: Omit<RsvpData, 'submittedAt'> = {
  fullName: '',
  email: '',
  attending: 'si',
  companionName: '',
  needsBus: 'si',
  allergies: '',
  song: '',
};

export function RsvpSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [savedRsvp, setSavedRsvp] = useState<RsvpData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showGift, setShowGift] = useState(false);
  const [copiedIban, setCopiedIban] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as RsvpData;
        if (parsed && parsed.fullName && parsed.email) {
          setSavedRsvp(parsed);
        }
      }
    } catch {
      // Ignore storage read errors in restricted contexts
    }
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = form.fullName.trim();
    const trimmedEmail = form.email.trim();

    if (trimmedName.length < 2) {
      setError('Por favor, escribe tu nombre y apellidos.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Introduce un correo electrónico válido para guardar tu respuesta.');
      return;
    }

    const record: RsvpData = {
      ...form,
      fullName: trimmedName,
      email: trimmedEmail,
      companionName: form.companionName.trim(),
      allergies: form.allergies.trim(),
      song: form.song.trim(),
      submittedAt: new Date().toLocaleDateString('es-ES', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Still display confirmation in memory if storage is unavailable
    }

    setError(null);
    setSavedRsvp(record);
  };

  const handleEditRsvp = () => {
    if (savedRsvp) {
      setForm({
        fullName: savedRsvp.fullName,
        email: savedRsvp.email,
        attending: savedRsvp.attending,
        companionName: savedRsvp.companionName,
        needsBus: savedRsvp.needsBus,
        allergies: savedRsvp.allergies,
        song: savedRsvp.song,
      });
    }
    setSavedRsvp(null);
  };

  const handleCopyIban = async () => {
    try {
      await navigator.clipboard.writeText(WEDDING.iban);
      setCopiedIban(true);
      window.setTimeout(() => setCopiedIban(false), 2400);
    } catch {
      setCopiedIban(false);
    }
  };

  return (
    <section id="rsvp" className="border-t border-[#DCE2D8] bg-[#F3F6F1] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: RSVP Copy & Gift Toggle */}
          <div className="space-y-8 lg:col-span-5">
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#C93B62]">
                Confirmación de asistencia
              </p>
              <h2 className="font-display text-[clamp(2rem,3vw,2.75rem)] leading-[1.1] font-normal text-[#1E261C]">
                ¿Nos acompañas a brindar en Madrid?
              </h2>
              <p className="text-base leading-relaxed text-[#535F50]">
                Cuéntanos si vienes antes del{' '}
                <strong className="font-medium text-[#1E261C]">
                  {WEDDING.rsvpDeadline}
                </strong>{' '}
                para reservar tu sitio en la mesa, tu plaza de autobús y tu canción en
                la pista.
              </p>
            </div>

            {/* Subtle collapsible gift note */}
            <div className="border-y border-[#DCE2D8] py-5">
              <button
                type="button"
                onClick={() => setShowGift((prev) => !prev)}
                aria-expanded={showGift}
                className="flex min-h-[44px] w-full items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C93B62]"
              >
                <span className="flex items-center gap-2.5 text-sm font-medium text-[#1E261C]">
                  <Gift className="h-4 w-4 text-[#C93B62]" aria-hidden="true" />
                  ¿Quieres tener un detalle con nosotros?
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#535F50] transition-transform duration-150 ${
                    showGift ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {showGift && (
                <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#535F50]">
                  <p>
                    Tu presencia en la fiesta es el mejor regalo. Si además te apetece
                    ayudarnos con el viaje de novios, puedes hacerlo aquí:
                  </p>
                  <div className="rounded-xl border border-[#DCE2D8] bg-[#FDFBF7] p-4">
                    <p className="text-xs text-[#535F50]">{WEDDING.ibanHolder}</p>
                    <p className="mt-1 font-mono text-sm font-medium text-[#1E261C] tabular-nums">
                      {WEDDING.iban}
                    </p>
                    <button
                      type="button"
                      onClick={handleCopyIban}
                      className="mt-3 inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#C6CEC1] px-4 py-1.5 text-xs font-medium text-[#1E261C] transition-colors hover:border-[#1E261C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C93B62]"
                    >
                      {copiedIban ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#5C7056]" aria-hidden="true" />
                          IBAN copiado
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#535F50]" aria-hidden="true" />
                          Copiar IBAN
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="text-sm text-[#535F50]">
              ¿Dudas urgentes? Escríbenos a{' '}
              <a
                href={`mailto:${WEDDING.contactEmail}`}
                className="font-medium text-[#1E261C] underline underline-offset-4 hover:text-[#C93B62]"
              >
                {WEDDING.contactEmail}
              </a>
            </div>
          </div>

          {/* Right: RSVP Form or Confirmation Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#DCE2D8] bg-[#FDFBF7] p-6 sm:p-8 md:p-10">
              {savedRsvp ? (
                <div className="space-y-6">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#C93B62]/10 text-[#C93B62]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-normal text-[#1E261C]">
                      {savedRsvp.attending === 'si'
                        ? `¡Qué alegría, ${savedRsvp.fullName.split(' ')[0]}!`
                        : `¡Te echaremos de menos, ${savedRsvp.fullName.split(' ')[0]}!`}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#535F50]">
                      Tu respuesta ha quedado guardada en este dispositivo el{' '}
                      {savedRsvp.submittedAt}. Puedes modificarla en cualquier momento
                      si cambia algún plan.
                    </p>
                  </div>

                  <dl className="divide-y divide-[#DCE2D8] border-y border-[#DCE2D8] text-sm">
                    <div className="flex justify-between gap-4 py-3">
                      <dt className="text-[#535F50]">Asistencia</dt>
                      <dd className="font-medium text-[#1E261C]">
                        {savedRsvp.attending === 'si'
                          ? 'Sí, allí estaré'
                          : 'No podré ir'}
                      </dd>
                    </div>
                    {savedRsvp.attending === 'si' && (
                      <>
                        {savedRsvp.companionName && (
                          <div className="flex justify-between gap-4 py-3">
                            <dt className="text-[#535F50]">Acompañante</dt>
                            <dd className="font-medium text-[#1E261C]">
                              {savedRsvp.companionName}
                            </dd>
                          </div>
                        )}
                        <div className="flex justify-between gap-4 py-3">
                          <dt className="text-[#535F50]">Autobús lanzadera</dt>
                          <dd className="font-medium text-[#1E261C]">
                            {savedRsvp.needsBus === 'si'
                              ? 'Sí, reservo plaza'
                              : 'No, iré por mi cuenta'}
                          </dd>
                        </div>
                        {savedRsvp.allergies && (
                          <div className="flex justify-between gap-4 py-3">
                            <dt className="text-[#535F50]">Alergias / menú</dt>
                            <dd className="font-medium text-[#1E261C]">
                              {savedRsvp.allergies}
                            </dd>
                          </div>
                        )}
                        {savedRsvp.song && (
                          <div className="flex justify-between gap-4 py-3">
                            <dt className="text-[#535F50]">Tu canción</dt>
                            <dd className="font-medium text-[#1E261C]">
                              {savedRsvp.song}
                            </dd>
                          </div>
                        )}
                      </>
                    )}
                  </dl>

                  <button
                    type="button"
                    onClick={handleEditRsvp}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#1E261C] px-6 py-2.5 text-sm font-medium text-[#1E261C] transition-colors hover:bg-[#1E261C] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C93B62]"
                  >
                    Editar mi respuesta
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label
                        htmlFor="rsvp-name"
                        className="block text-sm font-medium text-[#1E261C]"
                      >
                        Nombre y apellidos *
                      </label>
                      <input
                        id="rsvp-name"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(event) =>
                          setForm({ ...form, fullName: event.target.value })
                        }
                        placeholder="Ej. Laura García Pérez"
                        className="min-h-[46px] w-full rounded-xl border border-[#C6CEC1] bg-white px-4 py-2.5 text-sm text-[#1E261C] placeholder:text-[#7D887A] focus:border-[#C93B62] focus:outline-none focus:ring-2 focus:ring-[#C93B62]/20"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="rsvp-email"
                        className="block text-sm font-medium text-[#1E261C]"
                      >
                        Correo electrónico *
                      </label>
                      <input
                        id="rsvp-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(event) =>
                          setForm({ ...form, email: event.target.value })
                        }
                        placeholder="laura@ejemplo.es"
                        className="min-h-[46px] w-full rounded-xl border border-[#C6CEC1] bg-white px-4 py-2.5 text-sm text-[#1E261C] placeholder:text-[#7D887A] focus:border-[#C93B62] focus:outline-none focus:ring-2 focus:ring-[#C93B62]/20"
                      />
                    </div>
                  </div>

                  {/* Attendance segmented toggle */}
                  <div className="space-y-2">
                    <span className="block text-sm font-medium text-[#1E261C]">
                      ¿Podrás asistir?
                    </span>
                    <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#F3F6F1] p-1">
                      <button
                        type="button"
                        onClick={() => setForm({ ...form, attending: 'si' })}
                        aria-pressed={form.attending === 'si'}
                        className={`min-h-[44px] rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                          form.attending === 'si'
                            ? 'bg-white text-[#1E261C] shadow-xs'
                            : 'text-[#535F50] hover:text-[#1E261C]'
                        }`}
                      >
                        Sí, allí estaré
                      </button>
                      <button
                        type="button"
                        onClick={() => setForm({ ...form, attending: 'no' })}
                        aria-pressed={form.attending === 'no'}
                        className={`min-h-[44px] rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                          form.attending === 'no'
                            ? 'bg-white text-[#1E261C] shadow-xs'
                            : 'text-[#535F50] hover:text-[#1E261C]'
                        }`}
                      >
                        No podré ir
                      </button>
                    </div>
                  </div>

                  {form.attending === 'si' && (
                    <>
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div className="space-y-2">
                          <label
                            htmlFor="rsvp-companion"
                            className="block text-sm font-medium text-[#1E261C]"
                          >
                            Acompañante (opcional)
                          </label>
                          <input
                            id="rsvp-companion"
                            type="text"
                            value={form.companionName}
                            onChange={(event) =>
                              setForm({ ...form, companionName: event.target.value })
                            }
                            placeholder="Nombre si vienes con +1"
                            className="min-h-[46px] w-full rounded-xl border border-[#C6CEC1] bg-white px-4 py-2.5 text-sm text-[#1E261C] placeholder:text-[#7D887A] focus:border-[#C93B62] focus:outline-none focus:ring-2 focus:ring-[#C93B62]/20"
                          />
                        </div>

                        <div className="space-y-2">
                          <span className="block text-sm font-medium text-[#1E261C]">
                            ¿Necesitas autobús lanzadera?
                          </span>
                          <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#F3F6F1] p-1">
                            <button
                              type="button"
                              onClick={() => setForm({ ...form, needsBus: 'si' })}
                              aria-pressed={form.needsBus === 'si'}
                              className={`min-h-[38px] rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                                form.needsBus === 'si'
                                  ? 'bg-white text-[#1E261C] shadow-xs'
                                  : 'text-[#535F50] hover:text-[#1E261C]'
                              }`}
                            >
                              Sí
                            </button>
                            <button
                              type="button"
                              onClick={() => setForm({ ...form, needsBus: 'no' })}
                              aria-pressed={form.needsBus === 'no'}
                              className={`min-h-[38px] rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                                form.needsBus === 'no'
                                  ? 'bg-white text-[#1E261C] shadow-xs'
                                  : 'text-[#535F50] hover:text-[#1E261C]'
                              }`}
                            >
                              No
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="rsvp-allergies"
                          className="block text-sm font-medium text-[#1E261C]"
                        >
                          Alergias, intolerancias o menú especial
                        </label>
                        <input
                          id="rsvp-allergies"
                          type="text"
                          value={form.allergies}
                          onChange={(event) =>
                            setForm({ ...form, allergies: event.target.value })
                          }
                          placeholder="Ej. Vegetariano, celíaco, alergia a frutos secos..."
                          className="min-h-[46px] w-full rounded-xl border border-[#C6CEC1] bg-white px-4 py-2.5 text-sm text-[#1E261C] placeholder:text-[#7D887A] focus:border-[#C93B62] focus:outline-none focus:ring-2 focus:ring-[#C93B62]/20"
                        />
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="rsvp-song"
                          className="block text-sm font-medium text-[#1E261C]"
                        >
                          ¿Qué canción te levanta de la silla?
                        </label>
                        <input
                          id="rsvp-song"
                          type="text"
                          value={form.song}
                          onChange={(event) =>
                            setForm({ ...form, song: event.target.value })
                          }
                          placeholder="Artista y título para la pista de baile"
                          className="min-h-[46px] w-full rounded-xl border border-[#C6CEC1] bg-white px-4 py-2.5 text-sm text-[#1E261C] placeholder:text-[#7D887A] focus:border-[#C93B62] focus:outline-none focus:ring-2 focus:ring-[#C93B62]/20"
                        />
                      </div>
                    </>
                  )}

                  {error && (
                    <p
                      role="alert"
                      className="rounded-xl border border-[#C93B62]/30 bg-[#C93B62]/8 px-4 py-3 text-sm font-medium text-[#A62D4E]"
                    >
                      {error}
                    </p>
                  )}

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#C93B62] px-8 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#A62D4E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C93B62] sm:w-auto"
                    >
                      Enviar confirmación
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        <BotanicalDivider className="my-16 md:my-20" />

        {/* FAQ Accordion */}
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 text-center">
            <p className="text-sm font-medium text-[#C93B62]">Preguntas frecuentes</p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,2.6vw,2.25rem)] font-normal text-[#1E261C]">
              Un par de detalles útiles
            </h2>
          </div>

          <div className="divide-y divide-[#DCE2D8] border-y border-[#DCE2D8]">
            {FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C93B62]"
                  >
                    <span className="font-display text-lg text-[#1E261C]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#535F50] transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm leading-relaxed text-[#535F50] md:text-[0.95rem]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
