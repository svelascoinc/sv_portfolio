import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import { MailIcon, LinkedInIcon, GitHubIcon, DownloadIcon, CheckIcon } from '../common/Icons';

const social =
  'grid place-items-center w-11 h-11 rounded-full border border-slate-300 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-violet-600 dark:hover:text-cyan-300 hover:border-violet-400 dark:hover:border-cyan-300/60 transition-colors';

// Tarjeta "pipeline": muestra visualmente la idea de calidad dentro del pipeline
const PipelineCard = ({ language }) => (
  <div className="gradient-border shadow-2xl shadow-violet-900/20">
    <div className="rounded-[calc(1rem-1px)] bg-white dark:bg-ink-900 p-5 sm:p-6">
      <div className="flex items-center gap-2 mb-5">
        <span className="w-3 h-3 rounded-full bg-rose-400/80" />
        <span className="w-3 h-3 rounded-full bg-amber-300/80" />
        <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
        <span className="ml-3 font-mono text-xs text-slate-500 dark:text-slate-400">quality-pipeline.yml</span>
      </div>
      <ol className="space-y-3">
        {portfolioData.pipeline.map((stage, i) => (
          <li
            key={i}
            className="flex items-center gap-3 animate-stage"
            style={{ animationDelay: `${150 + i * 140}ms` }}
          >
            <span className="grid place-items-center w-6 h-6 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <CheckIcon className="w-3.5 h-3.5" />
            </span>
            <span className="font-mono text-sm text-slate-700 dark:text-slate-200">{stage[language]}</span>
            <span className="ml-auto h-1.5 w-16 sm:w-24 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 opacity-80" />
          </li>
        ))}
      </ol>
      <p className="mt-5 pt-4 border-t border-slate-200 dark:border-white/10 font-mono text-xs text-emerald-600 dark:text-emerald-400">
        {language === 'es' ? '✓ listo para producción' : '✓ ready for production'}
      </p>
    </div>
  </div>
);

const Hero = React.memo(({ language, onExportPDF }) => (
  <section id="home" className="relative overflow-hidden">
    {/* Fondo: cuadrícula y luces de color */}
    <div className="absolute inset-0 bg-grid" aria-hidden="true" />
    <div className="absolute -top-32 -left-24 w-96 h-96 rounded-full bg-violet-600/30 blur-3xl animate-float" aria-hidden="true" />
    <div className="absolute top-40 -right-24 w-96 h-96 rounded-full bg-cyan-500/20 blur-3xl animate-float" style={{ animationDelay: '-4s' }} aria-hidden="true" />

    <div className="relative container mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 grid lg:grid-cols-2 gap-12 items-center">
      <div className="text-center lg:text-left">
        <p className="inline-flex items-center gap-2 rounded-full border border-violet-300 dark:border-violet-400/30 bg-violet-50 dark:bg-violet-500/10 px-4 py-1.5 text-sm font-medium text-violet-700 dark:text-violet-200 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-cyan-400" aria-hidden="true" />
          QA → DevOps · 📍 {portfolioData.location}
        </p>
        <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white animate-fade-in">
          <span className="text-gradient">{portfolioData.name}</span>
        </h1>
        <p className="mt-5 text-lg sm:text-xl md:text-2xl font-semibold text-slate-800 dark:text-slate-100 animate-slide-up">
          {portfolioData.title[language]}
        </p>
        <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 animate-slide-up">
          {portfolioData.tagline[language]}
        </p>

        <div className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start animate-slide-up">
          <a
            href={`mailto:${portfolioData.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-cyan-700 px-6 py-3 font-semibold text-white shadow-lg shadow-violet-900/30 hover:brightness-110 transition"
            aria-label={`Send email to ${portfolioData.email}`}
          >
            <MailIcon className="w-5 h-5" aria-hidden="true" />
            {portfolioData.contact.title[language]}
          </a>
          <button
            onClick={onExportPDF}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 dark:border-white/15 px-6 py-3 font-semibold text-slate-800 dark:text-slate-100 hover:border-violet-400 dark:hover:border-cyan-300/60 transition-colors"
          >
            <DownloadIcon className="w-5 h-5" aria-hidden="true" />
            {portfolioData.contact.cvText[language]}
          </button>
        </div>

        <div className="mt-6 flex gap-3 justify-center lg:justify-start">
          <a href={portfolioData.linkedin} target="_blank" rel="noopener noreferrer" className={social} aria-label="Visit LinkedIn profile">
            <LinkedInIcon className="w-5 h-5" />
          </a>
          <a href={portfolioData.github} target="_blank" rel="noopener noreferrer" className={social} aria-label="Visit GitHub profile">
            <GitHubIcon className="w-5 h-5" />
          </a>
        </div>

        <dl className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl mx-auto lg:mx-0">
          {portfolioData.highlights.map((h, i) => (
            <div key={i} className="rounded-xl border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] px-3 py-3 text-center lg:text-left">
              <dt className="sr-only">{h.label[language]}</dt>
              <dd>
                <span className="block text-xl font-bold text-gradient">{h.value}</span>
                <span className="block text-xs text-slate-600 dark:text-slate-400 mt-0.5">{h.label[language]}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="max-w-md w-full mx-auto lg:ml-auto">
        <PipelineCard language={language} />
      </div>
    </div>
  </section>
));

Hero.displayName = 'Hero';

export default Hero;
