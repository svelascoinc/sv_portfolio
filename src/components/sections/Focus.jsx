import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import SectionTitle from '../common/SectionTitle';
import { FocusIcon } from '../common/Icons';

const Focus = React.memo(({ language }) => (
  <section id="focus" className="py-20 md:py-24 bg-white dark:bg-ink-900/60">
    <div className="container mx-auto px-6">
      <SectionTitle eyebrow="02 · focus" title={portfolioData.focus.title[language]} />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {portfolioData.focus.items.map((item) => (
          <article
            key={item.icon}
            className="group rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-ink-800/60 p-6 transition hover:-translate-y-1 hover:border-violet-400/60 hover:shadow-xl hover:shadow-violet-900/20"
          >
            <span className="grid place-items-center w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-400/20 text-violet-600 dark:text-cyan-300">
              <FocusIcon name={item.icon} className="w-6 h-6" />
            </span>
            <h3 className="mt-5 text-lg font-semibold text-slate-900 dark:text-white">{item.title[language]}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.text[language]}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
));

Focus.displayName = 'Focus';

export default Focus;
