import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import { DownloadIcon, ThemeToggleIcon } from '../common/Icons';
import Spinner from '../common/Spinner';

const NAV = [
  { href: '#focus', es: 'Qué hago', en: 'What I do' },
  { href: '#ai', es: 'IA', en: 'AI' },
  { href: '#resume', es: 'Experiencia', en: 'Experience' },
  { href: '#projects', es: 'Proyectos', en: 'Projects' },
  { href: '#contact', es: 'Contacto', en: 'Contact' },
];

const iconButton =
  'text-slate-600 dark:text-slate-300 p-2 rounded-full hover:bg-slate-200 dark:hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400';

const Header = React.memo(({
  language,
  isDarkMode,
  onToggleDarkMode,
  onToggleLanguage,
  onExportPDF,
  isLanguageLoading
}) => (
  <nav className="fixed top-0 left-0 right-0 z-40 border-b border-slate-200/70 dark:border-white/5 bg-white/75 dark:bg-ink-950/70 backdrop-blur-md" role="navigation">
    <div className="container mx-auto px-6 py-3 flex justify-between items-center">
      <a
        href="#home"
        className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white"
        aria-label="Go to home section"
      >
        <span className="grid place-items-center w-9 h-9 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 text-ink-950 text-sm font-extrabold">
          SV
        </span>
        <span className="hidden sm:inline">{portfolioData.name}</span>
      </a>
      <ul className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300">
        {NAV.map((item) => (
          <li key={item.href}>
            <a href={item.href} className="hover:text-violet-600 dark:hover:text-cyan-300 transition-colors">
              {item[language] || item.es}
            </a>
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-1 sm:gap-2">
        <button onClick={onExportPDF} title="Descargar CV en PDF" aria-label="Download CV as PDF" className={iconButton}>
          <DownloadIcon className="w-5 h-5" />
        </button>
        <button
          onClick={onToggleDarkMode}
          title={isDarkMode ? 'Activar modo claro' : 'Activar modo oscuro'}
          aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          className={iconButton}
        >
          <ThemeToggleIcon className="w-5 h-5" />
        </button>
        <button
          onClick={onToggleLanguage}
          className="text-xs font-semibold tracking-wide text-slate-700 dark:text-slate-200 px-3 py-1.5 rounded-full border border-slate-300 dark:border-white/15 hover:border-violet-400 dark:hover:border-cyan-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 flex items-center gap-2"
          aria-label="Toggle language between Spanish and English"
          disabled={isLanguageLoading}
        >
          {isLanguageLoading ? <Spinner /> : 'ES / EN'}
        </button>
      </div>
    </div>
  </nav>
));

Header.displayName = 'Header';

export default Header;
