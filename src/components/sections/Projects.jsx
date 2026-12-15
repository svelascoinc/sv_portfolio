import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import SectionTitle from '../common/SectionTitle';

const Projects = React.memo(({ language }) => (
  <section id="projects" className="py-20 md:py-24">
    <div className="container mx-auto px-6">
      <SectionTitle eyebrow="05 · projects" title={portfolioData.projects.title[language]} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {portfolioData.projects.items.map((project, index) => (
          <article
            key={index}
            className="group flex flex-col rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-ink-800/50 p-6 transition hover:-translate-y-1 hover:border-cyan-400/50 hover:shadow-xl hover:shadow-cyan-900/20"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-violet-600 dark:text-cyan-300">
              {project.category}
            </p>
            <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">{project.title[language]}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 flex-1">
              {project.description[language]}
            </p>
            {project.tags && (
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tags">
                {project.tags.map((tag) => (
                  <li key={tag} className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 dark:bg-white/5 dark:text-slate-300">
                    {tag}
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </div>
  </section>
));

Projects.displayName = 'Projects';

export default Projects;
