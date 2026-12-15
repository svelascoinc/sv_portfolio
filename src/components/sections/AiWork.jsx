import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import SectionTitle from '../common/SectionTitle';
import { FocusIcon } from '../common/Icons';

const AiWork = React.memo(({ language }) => (
  <section id="ai" className="relative overflow-hidden py-20 md:py-28">
    <div className="absolute inset-0 bg-gradient-to-b from-violet-100/60 via-transparent to-cyan-100/40 dark:from-violet-950/40 dark:via-ink-950 dark:to-cyan-950/30" aria-hidden="true" />
    <div className="relative container mx-auto px-6">
      <SectionTitle eyebrow="03 · ai" title={portfolioData.ai.title[language]} />
      <p className="-mt-8 mb-12 max-w-2xl mx-auto text-center text-lg text-slate-600 dark:text-slate-300">
        {portfolioData.ai.intro[language]}
      </p>
      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {portfolioData.ai.items.map((item, i) => (
          <article key={i} className="gradient-border">
            <div className="h-full rounded-[calc(1rem-1px)] bg-white dark:bg-ink-900 p-6 sm:p-7 flex gap-4">
              <span className="shrink-0 grid place-items-center w-10 h-10 rounded-lg bg-gradient-to-br from-violet-600 to-cyan-500 text-white">
                <FocusIcon name="ai" className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{item.title[language]}</h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">{item.text[language]}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
));

AiWork.displayName = 'AiWork';

export default AiWork;
