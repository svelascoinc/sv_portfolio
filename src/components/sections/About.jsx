import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import SectionTitle from '../common/SectionTitle';

const About = React.memo(({ language }) => (
  <section id="about" className="py-20 md:py-24">
    <div className="container mx-auto px-6 max-w-4xl">
      <SectionTitle eyebrow="01 · about" title={portfolioData.about.title[language]} />
      <div className="gradient-border">
        <div className="rounded-[calc(1rem-1px)] bg-white dark:bg-ink-900 p-6 sm:p-10 space-y-5 text-lg leading-relaxed text-slate-700 dark:text-slate-300">
          <p>{portfolioData.about.p1[language]}</p>
          <p>{portfolioData.about.p2[language]}</p>
        </div>
      </div>
    </div>
  </section>
));

About.displayName = 'About';

export default About;
