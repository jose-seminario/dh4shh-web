import { useEffect, useRef } from 'react';

/**
 * Ambient Motion Graphics backdrop with warm drifting orbs over the greige canvas.
 */
export function AmbientBackdrop() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10" aria-hidden="true">
      <div className="blob-a absolute -top-24 -left-20 w-80 h-80 rounded-full bg-[#E4572E]/14 blur-3xl" />
      <div className="blob-b absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-[#2656E8]/10 blur-3xl" />
      <div className="blob-a absolute -bottom-24 left-1/3 w-80 h-80 rounded-full bg-[#E59A23]/16 blur-3xl" />
    </div>
  );
}

/**
 * Remotion-inspired 60fps timeline bar with direct DOM frame counter (zero React re-renders).
 */
export function TimelineBar() {
  const frameRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      if (frameRef.current) {
        const frame = Math.floor(((now - start) / 1000) * 60) % 1800;
        frameRef.current.textContent = String(frame).padStart(4, '0');
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="w-full bg-[#181614] text-[#F8F4EC] border-b border-black/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-3 text-[11px] font-mono-tech">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="pulse-dot absolute inline-flex h-full w-full rounded-full bg-[#E4572E]" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E4572E]" />
          </span>
          <span className="tracking-wide">@DH4SHH · RECURSOS DIRECTOS</span>
        </div>

        <div className="flex items-center gap-2.5 text-[#D5CCB9]">
          <span className="hidden sm:inline">REMOTION LAB</span>
          <div className="w-20 sm:w-28 h-1.5 rounded-full bg-white/15 overflow-hidden relative" aria-hidden="true">
            <div className="playhead-dot w-3 h-full rounded-full bg-[#E59A23]" />
          </div>
          <span className="hidden xs:inline">
            F:<span ref={frameRef}>0000</span>
          </span>
          <span className="text-[#E59A23]">60FPS</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Dual opposing infinite kinetic marquee strips.
 */
export function KineticTicker({ availableCount }: { availableCount: number }) {
  const topItems = [
    {
      color: '#E4572E',
      text: `${availableCount} ${availableCount === 1 ? 'SCRIPT DISPONIBLE' : 'SCRIPTS DISPONIBLES'}`,
    },
    { color: '#E59A23', text: 'DESCARGA EN 1 CLIC' },
    { color: '#2656E8', text: '100% OPEN SOURCE' },
    { color: '#22C55E', text: 'SIN ACORTADORES' },
  ];

  const bottomItems = [
    '@DH4SHH · 1080×1920 @ 60FPS',
    'RESPALDO .REG AUTOMÁTICO',
    'GITHUB AUDITABLE',
    'LISTA ACTUALIZADA POR EPISODIO',
  ];

  return (
    <section className="mb-8 rounded-2xl overflow-hidden border border-[#D5CCB9] bg-[#F8F4EC]" aria-label="Resumen rápido">
      <div className="ticker-wrap py-2.5 border-b border-[#D5CCB9] bg-[#181614] text-[#F8F4EC]">
        <div className="ticker-left font-mono-tech text-xs font-semibold tracking-wide">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center" aria-hidden={dup === 1}>
              {topItems.map((item) => (
                <span key={`${dup}-${item.text}`} className="px-4 flex items-center gap-2 whitespace-nowrap">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                  {item.text}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="ticker-wrap py-2 bg-[#EFEAE0] text-[#595248]">
        <div className="ticker-right font-mono-tech text-[11px]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center" aria-hidden={dup === 1}>
              {bottomItems.map((text, idx) => (
                <span key={`${dup}-${text}`} className="flex items-center whitespace-nowrap">
                  <span className="px-4">{text}</span>
                  <span
                    className="px-1 font-bold"
                    style={{ color: idx % 3 === 0 ? '#E4572E' : idx % 3 === 1 ? '#2656E8' : '#E59A23' }}
                  >
                    /
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
