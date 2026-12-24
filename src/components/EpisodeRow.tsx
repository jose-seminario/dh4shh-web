import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Code2, Download, ExternalLink, ShieldCheck } from 'lucide-react';
import type { Episode, EpisodeAccent } from '../types';

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

const ACCENT_MAP: Record<EpisodeAccent, { badgeBg: string; badgeBorder: string; epText: string }> = {
  orange: {
    badgeBg: 'bg-[#E4572E]/12',
    badgeBorder: 'border-[#E4572E]/30',
    epText: 'text-[#C8431D]',
  },
  cobalt: {
    badgeBg: 'bg-[#2656E8]/10',
    badgeBorder: 'border-[#2656E8]/25',
    epText: 'text-[#1F47C7]',
  },
  green: {
    badgeBg: 'bg-[#15803D]/10',
    badgeBorder: 'border-[#15803D]/25',
    epText: 'text-[#15803D]',
  },
};

interface EpisodeRowProps {
  episode: Episode;
  onDownloadStart: (episode: Episode, filename?: string) => void;
}

export function EpisodeRow({ episode, onDownloadStart }: EpisodeRowProps) {
  const [isOpen, setIsOpen] = useState(false);
  const accent = ACCENT_MAP[episode.accent];
  const isAvailable = episode.status === 'available';
  const isWebApp = !episode.downloadFilename;
  const hasSecondaryAction = Boolean(episode.webUrl || episode.secondaryDownloadUrl);
  const panelId = `panel-${episode.id}`;

  return (
    <article
      className={`ep-row rounded-2xl border border-[#D5CCB9] transition-all duration-200 overflow-hidden ${
        isAvailable ? 'bg-[#F8F4EC]' : 'bg-[#F8F4EC]/75'
      }`}
    >
      <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="no-select flex items-center gap-3.5 text-left flex-1 min-w-0 cursor-pointer group"
        >
          <div
            className={`shrink-0 w-12 h-12 rounded-xl ${accent.badgeBg} border ${accent.badgeBorder} flex flex-col items-center justify-center`}
          >
            <span className={`font-mono-tech text-[10px] font-bold leading-none ${accent.epText}`}>
              EP
            </span>
            <span className="font-mono-tech text-base font-bold text-[#181614] leading-tight">
              {episode.episodeNumber}
            </span>
          </div>

          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-base sm:text-lg font-bold tracking-tight text-[#181614] group-hover:text-[#E4572E] transition-colors">
                {episode.title}
              </h3>
              <span
                className={`font-mono-tech text-[11px] px-2 py-0.5 rounded-full font-semibold ${
                  isAvailable
                    ? 'bg-[#15803D]/12 text-[#136B33]'
                    : 'bg-[#E59A23]/22 text-[#854D00]'
                }`}
              >
                {isAvailable ? `${episode.version} · Disponible` : episode.version}
              </span>
            </div>
            <p className="font-mono-tech text-[11px] font-semibold text-[#72695D]">
              Episodio {Number(episode.episodeNumber)}
              <span className="font-sans font-normal text-[#595248] hidden sm:inline">
                {' '}· {episode.summary}
              </span>
            </p>
          </div>

          <motion.span
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            className="shrink-0 w-8 h-8 rounded-lg bg-[#EFEAE0] border border-[#D5CCB9] flex items-center justify-center text-[#595248]"
            aria-hidden="true"
          >
            <ChevronDown className="w-4 h-4" />
          </motion.span>
        </button>

        {/* Direct 1-click download / web buttons + GitHub audit icon right alongside */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0 sm:pl-2">
          {isAvailable ? (
            <>
              {episode.webUrl && (
                <motion.a
                  href={episode.webUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={{ scale: 0.96 }}
                  transition={{ duration: 0.12, ease: EASE_OUT }}
                  className="no-select inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#181614] text-[#F8F4EC] font-semibold text-xs sm:text-sm shadow-sm hover:bg-[#2F2B27] transition-colors flex-1 sm:flex-none whitespace-nowrap"
                >
                  <ExternalLink className="w-4 h-4 shrink-0" strokeWidth={2.2} />
                  <span>{episode.webLabel ?? 'Abrir web'}</span>
                </motion.a>
              )}

              {episode.secondaryDownloadUrl && (
                <motion.a
                  href={episode.secondaryDownloadUrl}
                  download={episode.secondaryDownloadFilename || true}
                  onClick={() => onDownloadStart(episode, episode.secondaryDownloadFilename)}
                  whileTap={{ scale: 0.96 }}
                  transition={{ duration: 0.12, ease: EASE_OUT }}
                  className="no-select inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#181614] text-[#F8F4EC] font-semibold text-xs sm:text-sm shadow-sm hover:bg-[#2F2B27] transition-colors flex-1 sm:flex-none whitespace-nowrap"
                >
                  <Download className="w-4 h-4 shrink-0" strokeWidth={2.2} />
                  <span>{episode.secondaryDownloadLabel ?? 'Descargar APK'}</span>
                </motion.a>
              )}

              <motion.a
                href={episode.downloadUrl}
                {...(isWebApp
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : { download: episode.downloadFilename, onClick: () => onDownloadStart(episode) })}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.12, ease: EASE_OUT }}
                className={`no-select btn-download btn-sheen relative overflow-hidden inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#E4572E] text-white font-semibold text-xs sm:text-sm shadow-sm whitespace-nowrap ${
                  hasSecondaryAction ? 'flex-1 sm:flex-none' : 'w-full sm:w-auto'
                }`}
              >
                {isWebApp ? (
                  <ExternalLink className="w-4 h-4 shrink-0" strokeWidth={2.4} />
                ) : (
                  <Download className="icon-bounce w-4 h-4 shrink-0" strokeWidth={2.4} />
                )}
                <span>{episode.downloadLabel}</span>
              </motion.a>

              <motion.a
                href={episode.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Auditar código abierto en GitHub"
                aria-label={`Auditar código de ${episode.title} en GitHub`}
                whileTap={{ scale: 0.94 }}
                transition={{ duration: 0.12, ease: EASE_OUT }}
                className="no-select inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#EFEAE0] border border-[#D5CCB9] text-[#181614] hover:border-[#181614] transition-colors shrink-0"
              >
                <Code2 className="w-4 h-4" />
              </motion.a>
            </>
          ) : (
            <span className="no-select inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-[#E5DEC9] text-[#595248] font-mono-tech font-medium text-xs w-full sm:w-auto">
              {episode.downloadLabel}
            </span>
          )}
        </div>
      </div>

      {/* Optional compact dropdown (only steps + verification links) */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: EASE_OUT }}
            className="overflow-hidden"
          >
            <div className="px-4 sm:px-5 pb-4 pt-3 border-t border-[#D5CCB9] bg-[#EFEAE0]/65 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              {episode.steps.length > 0 ? (
                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-1.5 text-[#181614]">
                  <span className="font-mono-tech font-bold text-[#C8431D] mr-1">USO:</span>
                  {episode.steps.map((step, i) => (
                    <span key={step} className="inline-flex items-center gap-1.5">
                      <span className="px-2 py-1 rounded-md bg-[#F8F4EC] border border-[#D5CCB9]">
                        {i + 1}. {step}
                      </span>
                      {i < episode.steps.length - 1 && (
                        <span className="hidden sm:inline text-[#72695D]" aria-hidden="true">
                          →
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              ) : (
                <span className="text-[#595248]">{episode.safetyNote}</span>
              )}

              <div className="flex flex-wrap items-center gap-3 font-mono-tech shrink-0">
                {episode.steps.length > 0 && (
                  <span className="inline-flex items-start sm:items-center gap-1.5 text-[#136B33]">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0 mt-0.5 sm:mt-0" />
                    <span>{episode.safetyNote}</span>
                  </span>
                )}
                {episode.releaseUrl && (
                  <a
                    href={episode.releaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#1F47C7] hover:underline"
                  >
                    <span>
                      {isWebApp || !episode.releaseUrl.includes('/releases/')
                        ? 'Abrir web'
                        : `Release ${episode.version}`}
                    </span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
