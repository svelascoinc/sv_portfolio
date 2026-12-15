import React from 'react';

// Título de sección con una "etiqueta" pequeña encima, como en un tablero
const SectionTitle = ({ eyebrow, title, center = true }) => (
  <div className={center ? 'text-center mb-12 sm:mb-16' : 'mb-10'}>
    {eyebrow && (
      <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-violet-600 dark:text-cyan-300">
        {eyebrow}
      </p>
    )}
    <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">{title}</h2>
  </div>
);

export default SectionTitle;
