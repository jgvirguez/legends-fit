import { useState } from 'react';
import { BadgeCheck, Clock, MessageSquare, User, X } from 'lucide-react';
import {
  CLUB_IMAGES,
  type ClassSession,
  DAYS_OF_WEEK,
  DISCIPLINE_FILTERS,
  type DayKey,
  type DisciplineKey,
  KEY_DISCIPLINES,
  WEEKLY_SCHEDULE,
  buildWhatsAppUrl,
} from '../data/clubData';
import { SafeImage } from './SafeImage';

interface SchedulePageProps {
  onNavigateToVisit: () => void;
}

export function SchedulePage({ onNavigateToVisit }: SchedulePageProps) {
  const [selectedDay, setSelectedDay] = useState<DayKey>('Lunes');
  const [selectedDiscipline, setSelectedDiscipline] =
    useState<DisciplineKey>('all');
  const [reservedIds, setReservedIds] = useState<string[]>([]);
  const [latestReserved, setLatestReserved] = useState<ClassSession | null>(
    null
  );

  const filteredSessions = WEEKLY_SCHEDULE.filter((session) => {
    const matchesDay = session.day === selectedDay;
    const matchesDiscipline =
      selectedDiscipline === 'all' || session.category === selectedDiscipline;
    return matchesDay && matchesDiscipline;
  });

  const handleToggleReserve = (session: ClassSession) => {
    const isAlreadyReserved = reservedIds.includes(session.id);
    if (isAlreadyReserved) {
      setReservedIds((prev) => prev.filter((id) => id !== session.id));
      if (latestReserved?.id === session.id) {
        setLatestReserved(null);
      }
    } else {
      setReservedIds((prev) => [...prev, session.id]);
      setLatestReserved(session);
    }
  };

  return (
    <div className="bg-[#0a0a0a] text-[#f4f4f5] min-h-screen">
      {/* Encabezado de Clases y Horarios */}
      <section className="relative overflow-hidden bg-[#0a0a0a] border-b border-[#2e2e32]">
        <div className="absolute inset-0">
          <SafeImage
            src={CLUB_IMAGES.cardioTreadmill}
            alt="Zona metabólica de alto rendimiento Legends Fit"
            className="w-full h-full object-cover object-center opacity-45"
            fallbackLabel="LEGENDS FIT · ZONA METABÓLICA"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/85 to-[#0a0a0a]/60" />
        </div>

        <div className="relative z-10 max-w-[1500px] mx-auto px-4 sm:px-8 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <span className="self-start inline-flex items-center px-3 py-1 bg-[#ffffff] text-[#0a0a0a] text-[10px] font-bold uppercase tracking-[0.2em]">
              GRUPOS PRIVADOS · MÁX. 12 ATLETAS
            </span>

            <h1 className="phive-title-3 text-[#ffffff]">
              CLASES Y HORARIOS
            </h1>

            <p className="text-xs sm:text-sm uppercase tracking-[0.12em] text-[#f4f4f5]/80 max-w-2xl leading-relaxed">
              SESIONES DIRIGIDAS CON ENFOQUE TÉCNICO EN FUERZA OLÍMPICA, ACONDICIONAMIENTO METABÓLICO Y MOVILIDAD. RESERVA TU LUGAR EN SEGUNDOS.
            </p>
          </div>

          <div className="lg:col-span-4 bg-[#141414] border border-[#2e2e32] p-6 flex items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold text-[#d4d4d8] uppercase tracking-[0.2em]">
                HORARIO DEL CLUB
              </span>
              <span className="font-mono text-sm text-[#f4f4f5] tabular-nums">
                LUN–DOM · 05:30 – 23:00
              </span>
            </div>
            <Clock className="w-5 h-5 text-[#ffffff] shrink-0" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* Selector Interactivo de Días y Disciplinas */}
      <section className="max-w-[1500px] mx-auto px-4 sm:px-8 py-12 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[#2e2e32]">
          {/* Selector de Días */}
          <div className="flex flex-wrap gap-2">
            {DAYS_OF_WEEK.map((day) => {
              const active = selectedDay === day;
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(day)}
                  className={`px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#ffffff] text-[#0a0a0a] border-[#ffffff]'
                      : 'bg-[#141414] text-[#f4f4f5]/80 border-[#2e2e32] hover:border-[#ffffff] hover:text-[#ffffff]'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          {/* Filtro de Disciplina */}
          <div className="flex flex-wrap gap-2">
            {DISCIPLINE_FILTERS.map((filter) => {
              const active = selectedDiscipline === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setSelectedDiscipline(filter.key)}
                  className={`rounded-full px-5 py-2 text-[11px] font-bold uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#f4f4f5] text-[#0a0a0a] border-[#f4f4f5]'
                      : 'bg-transparent text-[#f4f4f5]/75 border-[#2e2e32] hover:border-[#ffffff] hover:text-[#ffffff]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Toast / Banner de Reserva Reciente */}
        {latestReserved && (
          <div className="bg-[#141414] border border-[#ffffff] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <BadgeCheck className="w-5 h-5 text-[#ffffff] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#ffffff]">
                  CUPO PRE-RESERVADO: {latestReserved.title}
                </p>
                <p className="text-xs uppercase tracking-wider text-[#f4f4f5]/80 mt-0.5">
                  {latestReserved.day} · {latestReserved.time} ({latestReserved.duration}) · {latestReserved.location}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={buildWhatsAppUrl(
                  `Hola Legends Fit, quiero confirmar mi reserva para ${latestReserved.title} el ${latestReserved.day} a las ${latestReserved.time}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#ffffff] text-[#0a0a0a] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] hover:bg-[#d4d4d8]"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                CONFIRMAR POR WHATSAPP
              </a>
              <button
                type="button"
                onClick={() => setLatestReserved(null)}
                aria-label="Cerrar notificación"
                className="p-2 text-[#f4f4f5]/60 hover:text-[#ffffff] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Lista de Sesiones */}
        <div className="grid grid-cols-1 gap-4">
          {filteredSessions.map((session) => {
            const isReserved = reservedIds.includes(session.id);
            const remaining = Math.max(
              0,
              session.initialSpots - (isReserved ? 1 : 0)
            );
            return (
              <div
                key={session.id}
                className={`p-6 border transition-colors flex flex-col md:flex-row md:items-center justify-between gap-6 ${
                  isReserved
                    ? 'bg-[#141414] border-[#ffffff]'
                    : 'bg-[#0a0a0a] border-[#2e2e32] hover:bg-[#141414]'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                  <div className="min-w-[110px]">
                    <span className="font-display text-3xl text-[#ffffff] block leading-none">
                      {session.time}
                    </span>
                    <span className="text-[11px] font-mono uppercase text-[#a1a1aa]">
                      {session.duration}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 border border-[#ffffff]/40 text-[#ffffff] text-[10px] font-bold uppercase tracking-[0.16em]">
                        {session.categoryLabel}
                      </span>
                      <span className="text-[10px] font-mono uppercase text-[#a1a1aa]">
                        {session.levelOrIntensity}
                      </span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl uppercase text-[#f4f4f5]">
                      {session.title}
                    </h2>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-wider text-[#f4f4f5]/70">
                      <span className="inline-flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-[#ffffff]" />
                        {session.coach}
                      </span>
                      <span className="hidden sm:inline">·</span>
                      <span>{session.location}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-5">
                  <div className="text-left md:text-right">
                    <span className="block font-mono text-xs text-[#ffffff]">
                      {remaining} CUPOS
                    </span>
                    <span className="block text-[10px] uppercase tracking-widest text-[#a1a1aa]">
                      DISPONIBLES
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleToggleReserve(session)}
                    className={`rounded-full px-7 py-3 text-xs font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                      isReserved
                        ? 'bg-[#d4d4d8] text-[#0a0a0a] hover:bg-[#ffffff]'
                        : 'bg-[#ffffff] text-[#0a0a0a] hover:bg-[#d4d4d8]'
                    }`}
                  >
                    {isReserved ? 'RESERVADO ✓' : 'RESERVAR'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Disciplinas Destacadas */}
        <div className="pt-12 border-t border-[#2e2e32]">
          <h3 className="phive-headline text-[#ffffff] mb-8">
            DISCIPLINAS DEL CLUB
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {KEY_DISCIPLINES.map((disc) => (
              <div
                key={disc.id}
                className="border border-[#2e2e32] bg-[#141414] overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#0a0a0a]">
                  <SafeImage
                    src={disc.image}
                    alt={disc.alt}
                    className={`w-full h-full ${
                      disc.id === 'metabolic-burn'
                        ? 'object-contain bg-[#0a0a0a]'
                        : 'object-cover'
                    }`}
                  />
                </div>
                <div className="p-6 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#d4d4d8]">
                      {disc.kicker}
                    </span>
                    <h4 className="font-display text-3xl uppercase text-[#f4f4f5] mt-1">
                      {disc.title}
                    </h4>
                    <p className="text-xs uppercase tracking-wide text-[#f4f4f5]/75 mt-2 leading-relaxed">
                      {disc.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-[#f4f4f5] text-[#0a0a0a] p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="font-display text-3xl sm:text-4xl uppercase">
                ¿PRIMERA VEZ EN LEGENDS FIT?
              </h4>
              <p className="text-xs uppercase tracking-[0.14em] font-bold mt-1">
                AGENDA UNA VISITA PRIVADA Y PRUEBA UNA CLASE SIN COMPROMISO.
              </p>
            </div>
            <button
              type="button"
              onClick={onNavigateToVisit}
              className="rounded-full bg-[#0a0a0a] text-[#ffffff] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.18em] hover:bg-[#141414] transition-colors cursor-pointer shrink-0"
            >
              AGENDAR VISITA VIP
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
