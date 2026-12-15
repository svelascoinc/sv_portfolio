import React, { useState, useCallback } from 'react';

const ExperienceItem = React.memo(({ item, language, defaultOpen = false, isLast = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const toggleDetails = useCallback(() => setIsOpen((prev) => !prev), []);
  const detailsId = `experience-details-${item.company.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`;

  return (
    <div className="relative pl-8 sm:pl-10 pb-8">
      {/* Línea de tiempo con degradado */}
      {!isLast && (
        <span className="absolute left-[9px] sm:left-[11px] top-6 bottom-0 w-px bg-gradient-to-b from-violet-500/70 to-cyan-400/10" aria-hidden="true" />
      )}
      <span className="absolute left-0 top-1.5 w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-violet-500 bg-white dark:bg-ink-950 grid place-items-center" aria-hidden="true">
        <span className="w-2 h-2 rounded-full bg-cyan-400" />
      </span>

      <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-ink-800/50 p-5 sm:p-6 hover:border-violet-400/50 transition-colors">
        <p className="font-mono text-xs sm:text-sm text-violet-600 dark:text-cyan-300">
          {typeof item.period === 'object' ? item.period[language] : item.period}
        </p>
        <h3 className="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-white">{item.role}</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400">{item.company}</p>
        <button
          onClick={toggleDetails}
          className="mt-3 text-xs font-semibold text-violet-700 dark:text-violet-300 hover:underline focus:outline-none focus-visible:underline"
          aria-expanded={isOpen}
          aria-controls={detailsId}
        >
          {isOpen
            ? (language === 'es' ? 'Ocultar detalles' : 'Hide details')
            : (language === 'es' ? 'Mostrar detalles' : 'Show details')}
        </button>
        {isOpen && (
          <ul id={detailsId} className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300 animate-slide-up">
            {item.description[language].map((desc, i) => (
              <li key={i} className="flex gap-2 leading-relaxed">
                <span className="mt-2 w-1.5 h-1.5 shrink-0 rounded-full bg-cyan-400" aria-hidden="true" />
                <span>{desc}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
});

ExperienceItem.displayName = 'ExperienceItem';

export default ExperienceItem;
