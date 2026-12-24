import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Search, Sparkles } from 'lucide-react';
import episodesData from './data/episodes.json';
import { EpisodeRow } from './components/EpisodeRow';
import { AmbientBackdrop, KineticTicker, TimelineBar } from './components/MotionChrome';
import type { Episode, MascotMood } from './types';

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];
const KINETIC_WORDS = ['en 1 clic.', 'sin acortadores.', 'código abierto.', '100% auditables.'];
const MASCOT_MOODS: { id: MascotMood; label: string }[] = [
  { id: 'confident', label: 'Confiado' },
  { id: 'focused', label: 'Auditando' },
  { id: 'happy', label: 'Listo' },
  { id: 'angry', label: 'Modo pro' },
  { id: 'panic', label: 'Sin backup' },
  { id: 'facepalm', label: 'Acortadores' },
];

type FilterTab = 'all' | 'available' | 'upcoming';

export function App() {
  const episodes = episodesData as Episode[];
  const [wordIdx, setWordIdx] = useState(0);
  const [mood, setMood] = useState<MascotMood>('confident');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FilterTab>('all');
  const [toastEpisode, setToastEpisode] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => {
      setWordIdx((prev) => (prev + 1) % KINETIC_WORDS.length);
    }, 2300);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const availableCount = useMemo(
    () => episodes.filter((ep) => ep.status === 'available').length,
    [episodes],
  );

  const filteredEpisodes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return episodes.filter((ep) => {
      const matchesFilter = filter === 'all' || ep.status === filter;
      const matchesQuery =
        !q ||
        ep.title.toLowerCase().includes(q) ||
        ep.summary.toLowerCase().includes(q) ||
        ep.codeName.toLowerCase().includes(q) ||
        `ep ${ep.episodeNumber}`.includes(q) ||
        `episodio ${Number(ep.episodeNumber)}`.includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [episodes, filter, query]);

  const handleDownloadStart = (ep: Episode, filename?: string) => {
    setMood('happy');
    setToastEpisode(filename || ep.downloadFilename);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastEpisode(null), 3200);
  };

  const cycleMood = () => {
    const idx = MASCOT_MOODS.findIndex((m) => m.id === mood);
    const next = MASCOT_MOODS[(idx + 1) % MASCOT_MOODS.length];
    setMood(next.id);
  };

  const mascotSrc = `${import.meta.env.BASE_URL}mascot/${mood}.png`;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-dvh flex flex-col">
        <AmbientBackdrop />
        <TimelineBar />

        {/* Header */}
        <header className="max-w-4xl w-full mx-auto px-4 sm:px-6 pt-6 pb-4 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="w-3 h-3 rounded-full bg-[#E4572E] inline-block" aria-hidden="true" />
            <span className="font-mono-tech text-sm sm:text-base font-bold tracking-tight">@dh4shh</span>
            <span className="hidden sm:inline-block font-mono-tech text-[11px] px-2.5 py-0.5 rounded-full bg-[#F8F4EC] border border-[#D5CCB9] text-[#595248]">
              Tech Lab
            </span>
          </a>

          <nav className="flex items-center gap-2" aria-label="Enlaces externos">
            <a
              href="https://github.com/jose-seminario"
              target="_blank"
              rel="noopener noreferrer"
              className="no-select inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#F8F4EC] border border-[#D5CCB9] text-xs font-medium text-[#181614] hover:border-[#181614] transition-colors active:scale-95"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://www.tiktok.com/@dh4shh"
              target="_blank"
              rel="noopener noreferrer"
              className="no-select inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#181614] text-[#F8F4EC] text-xs font-medium hover:bg-[#2F2B27] transition-colors active:scale-95"
            >
              <span>TikTok</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </nav>
        </header>

        <main id="top" className="max-w-4xl w-full mx-auto px-4 sm:px-6 pb-16 flex-1">
          {/* Kinetic Motion Graphics Hero */}
          <section className="pt-4 pb-8 sm:pt-7 sm:pb-10">
            <div className="rounded-3xl bg-[#F8F4EC]/90 backdrop-blur-sm border border-[#D5CCB9] p-6 sm:p-8 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                {/* Lead Copy */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: EASE_OUT }}
                  className="md:col-span-8 space-y-4"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-tech text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#E4572E] text-white tracking-wide inline-flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3" />
                      RECURSOS TIKTOK
                    </span>
                    <span className="font-mono-tech text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#2656E8]/10 text-[#1F47C7] border border-[#2656E8]/25">
                      OPEN SOURCE
                    </span>
                  </div>

                  <h1 className="font-display text-3xl sm:text-[42px] font-bold tracking-[-0.035em] leading-[1.1] text-[#181614]">
                    Scripts limpios, abiertos y probados{' '}
                    <span className="inline-flex items-center align-middle mt-1 sm:mt-0 px-3 py-0.5 rounded-xl bg-[#E59A23] text-[#181614] text-2xl sm:text-[34px] font-bold tracking-tight shadow-sm overflow-hidden min-h-[1.25em]">
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.span
                          key={KINETIC_WORDS[wordIdx]}
                          initial={{ opacity: 0, y: 12, scale: 0.94 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -12, scale: 0.94 }}
                          transition={{ duration: 0.28, ease: EASE_OUT }}
                          className="inline-block whitespace-nowrap"
                        >
                          {KINETIC_WORDS[wordIdx]}
                        </motion.span>
                      </AnimatePresence>
                    </span>
                  </h1>

                  <p className="text-sm sm:text-base text-[#595248] max-w-lg leading-relaxed">
                    ¿Vienes de un video de <strong className="font-semibold text-[#181614]">@dh4shh</strong>? Elige el episodio en la lista, descarga directo y revisa el código en GitHub cuando quieras.
                  </p>
                </motion.div>

                {/* Mascot Orbital Stage */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.48, delay: 0.08, ease: EASE_OUT }}
                  className="md:col-span-4 flex flex-col items-center justify-center"
                >
                  <button
                    type="button"
                    onClick={cycleMood}
                    title="Toca para cambiar la expresión del profe"
                    aria-label="Cambiar expresión de la mascota"
                    className="no-select relative w-44 h-44 flex items-center justify-center cursor-pointer rounded-full focus-visible:outline-2"
                  >
                    <div
                      className="orbit-spin absolute inset-0 rounded-full border-2 border-dashed border-[#E4572E]/45"
                      aria-hidden="true"
                    />
                    <div
                      className="orbit-counter absolute inset-3 rounded-full border border-[#2656E8]/35"
                      aria-hidden="true"
                    />
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.img
                        key={mood}
                        src={mascotSrc}
                        alt={`Mascota @dh4shh (${mood})`}
                        initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        exit={{ opacity: 0, scale: 0.92, rotate: 4 }}
                        transition={{ duration: 0.2, ease: EASE_OUT }}
                        className="mascot-float relative z-10 w-36 h-36 object-contain drop-shadow-md pointer-events-none"
                      />
                    </AnimatePresence>
                  </button>

                  <div className="flex flex-wrap items-center justify-center gap-1 mt-2 max-w-[230px]">
                    {MASCOT_MOODS.slice(0, 3).map((item) => {
                      const active = mood === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setMood(item.id)}
                          className={`no-select font-mono-tech text-[11px] px-2.5 py-0.5 rounded-full transition-colors cursor-pointer active:scale-95 ${
                            active
                              ? 'bg-[#181614] text-[#F8F4EC]'
                              : 'bg-[#E5DEC9] text-[#595248] hover:text-[#181614]'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          <KineticTicker availableCount={availableCount} />

          {/* Multi-Episode Expandable List */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: EASE_OUT }}
            className="space-y-4"
            aria-label="Lista de episodios y scripts"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
                  Programas &amp; Scripts
                </h2>
                <div className="inline-flex p-1 rounded-xl bg-[#E5DEC9] border border-[#D5CCB9] gap-1">
                  {(
                    [
                      { key: 'all', label: 'Todos' },
                      { key: 'available', label: 'Listos' },
                      { key: 'upcoming', label: 'Próximos' },
                    ] as const
                  ).map((tab) => {
                    const active = filter === tab.key;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => setFilter(tab.key)}
                        className={`no-select relative px-2.5 py-1 rounded-lg font-mono-tech text-[11px] font-semibold cursor-pointer transition-colors ${
                          active ? 'text-[#F8F4EC]' : 'text-[#595248] hover:text-[#181614]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="filterPill"
                            transition={{ type: 'spring', duration: 0.32, bounce: 0.15 }}
                            className="absolute inset-0 rounded-lg bg-[#181614]"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="relative w-full sm:w-56">
                <Search
                  className="w-4 h-4 text-[#72695D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar episodio..."
                  enterKeyHint="search"
                  aria-label="Buscar episodio o script"
                  className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-[#F8F4EC] border border-[#D5CCB9] text-sm text-[#181614] placeholder-[#72695D] focus:outline-none focus:border-[#E4572E] transition-colors"
                />
              </div>
            </div>

            <div className="space-y-3">
              {filteredEpisodes.length > 0 ? (
                filteredEpisodes.map((ep) => (
                  <EpisodeRow key={ep.id} episode={ep} onDownloadStart={handleDownloadStart} />
                ))
              ) : (
                <div className="rounded-2xl bg-[#F8F4EC] border border-[#D5CCB9] p-8 text-center space-y-2">
                  <p className="text-sm font-medium text-[#181614]">No hay episodios que coincidan con "{query}".</p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setFilter('all');
                    }}
                    className="no-select font-mono-tech text-xs text-[#C8431D] hover:underline cursor-pointer"
                  >
                    Limpiar filtro
                  </button>
                </div>
              )}
            </div>
          </motion.section>
        </main>

        {/* Footer */}
        <footer className="border-t border-[#D5CCB9] bg-[#F8F4EC]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#595248]">
            <span className="font-mono-tech">@dh4shh · Código abierto sin acortadores</span>
            <div className="flex items-center gap-4 font-medium">
              <a
                href="https://github.com/jose-seminario"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#E4572E] transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://www.tiktok.com/@dh4shh"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#E4572E] transition-colors"
              >
                TikTok
              </a>
            </div>
          </div>
        </footer>

        {/* Download Toast */}
        <AnimatePresence>
          {toastEpisode && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="fixed bottom-5 right-5 z-50 pointer-events-none rounded-xl bg-[#181614] text-[#F8F4EC] px-4 py-3 text-xs sm:text-sm shadow-xl flex items-center gap-2.5 border border-[#E4572E]/50"
            >
              <CheckCircle2 className="w-4 h-4 text-[#E4572E] shrink-0" />
              <span>
                Descargando <strong className="font-semibold">{toastEpisode}</strong>...
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
