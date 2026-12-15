import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import ExperienceItem from '../ExperienceItem';
import SectionTitle from '../common/SectionTitle';

const card = 'rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-ink-800/50 p-6';
const subTitle = 'text-xl font-bold text-slate-900 dark:text-white mb-5';

const Resume = React.memo(({ language }) => (
  <section id="resume" className="py-20 md:py-24 bg-white dark:bg-ink-900/60">
    <div className="container mx-auto px-6">
      <SectionTitle eyebrow="04 · experience" title={portfolioData.resume.title[language]} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Experiencia: lo más importante, ocupa dos columnas */}
        <div className="lg:col-span-2">
          <h3 className={subTitle}>{portfolioData.resume.experienceTitle[language]}</h3>
          {portfolioData.experience.map((item, index) => (
            <ExperienceItem
              key={index}
              item={item}
              language={language}
              defaultOpen={index < 2}
              isLast={index === portfolioData.experience.length - 1}
            />
          ))}
        </div>

        {/* Lateral: habilidades, certificaciones y educación */}
        <aside className="space-y-8">
          <div className={card}>
            <h3 className={subTitle}>{portfolioData.resume.skillsTitle[language]}</h3>
            {portfolioData.skills.map((skillCategory, index) => (
              <div key={index} className="mb-5 last:mb-0">
                <h4 className="font-mono text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-2">
                  {typeof skillCategory.category === 'object' ? skillCategory.category[language] : skillCategory.category}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {skillCategory.items.map((item, i) => (
                    <span
                      key={i}
                      className="text-sm font-medium px-3 py-1 rounded-full border border-violet-200 bg-violet-50 text-violet-800 dark:border-violet-400/25 dark:bg-violet-500/10 dark:text-violet-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className={card}>
            <h3 className={subTitle}>{portfolioData.resume.certificationsTitle[language]}</h3>
            <ul className="space-y-3">
              {portfolioData.certifications.map((cert, index) => (
                <li key={index} className="flex gap-3">
                  <span className="mt-1.5 w-2 h-2 shrink-0 rounded-full bg-gradient-to-br from-violet-500 to-cyan-400" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-slate-800 dark:text-white leading-snug">{cert.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{cert.from}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className={card}>
            <h3 className={subTitle}>{portfolioData.resume.educationTitle[language]}</h3>
            <p className="font-semibold text-slate-800 dark:text-white">{portfolioData.education.degree[language]}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">{portfolioData.education.institution}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">{portfolioData.education.year}</p>
          </div>
        </aside>
      </div>
    </div>
  </section>
));

Resume.displayName = 'Resume';

export default Resume;
