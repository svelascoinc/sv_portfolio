import React from 'react';
import { portfolioData } from '../../data/portfolioData';

const Footer = React.memo(({ language }) => (
  <footer className="py-8 border-t border-slate-200 dark:border-white/10">
    <div className="container mx-auto px-6 flex flex-col sm:flex-row gap-2 items-center justify-between text-sm text-slate-500 dark:text-slate-400">
      <p>&copy; {new Date().getFullYear()} {portfolioData.name}</p>
      <p className="font-mono text-xs">
        {language === 'en'
          ? 'Every change passes tests, accessibility and Lighthouse in CI'
          : 'Cada cambio pasa pruebas, accesibilidad y Lighthouse en el CI'}
      </p>
    </div>
  </footer>
));

Footer.displayName = 'Footer';

export default Footer;
