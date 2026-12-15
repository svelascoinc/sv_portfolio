import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import { LinkedInIcon, GitHubIcon } from '../common/Icons';

const Contact = React.memo(({ language }) => (
  <section id="contact" className="py-20 md:py-24">
    <div className="container mx-auto px-6">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-700 via-violet-800 to-cyan-800 px-6 py-14 sm:px-12 text-center shadow-2xl shadow-violet-900/30">
        <div className="absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
        <div className="relative">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">{portfolioData.contact.title[language]}</h2>
          <p className="mt-4 text-lg text-violet-100 max-w-2xl mx-auto">{portfolioData.contact.description[language]}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={`mailto:${portfolioData.email}`}
              className="inline-block rounded-full bg-white px-8 py-3 font-bold text-violet-800 hover:bg-cyan-50 transition-colors shadow-lg"
              aria-label={`Send email to ${portfolioData.email}`}
            >
              {portfolioData.contact.buttonText[language]}
            </a>
            <a
              href={portfolioData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10 transition-colors"
            >
              <LinkedInIcon className="w-5 h-5" aria-hidden="true" /> LinkedIn
            </a>
            <a
              href={portfolioData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10 transition-colors"
            >
              <GitHubIcon className="w-5 h-5" aria-hidden="true" /> GitHub
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
));

Contact.displayName = 'Contact';

export default Contact;
