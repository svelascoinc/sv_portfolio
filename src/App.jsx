import React, { useRef } from 'react';
import ErrorBoundary from './components/common/ErrorBoundary';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Focus from './components/sections/Focus';
import AiWork from './components/sections/AiWork';
import Resume from './components/sections/Resume';
import Projects from './components/sections/Projects';
import Contact from './components/sections/Contact';
import CVComponentForPDF from './components/CVComponentForPDF';
import { useTheme } from './hooks/useTheme';
import { useLanguageDetection } from './hooks/useLanguageDetection';
import { portfolioData } from './data/portfolioData';
import { generatePDF } from './utils/pdfGenerator';

function App() {
  const { isDarkMode, toggleTheme } = useTheme();
  const { language, toggleLanguage, isLanguageLoading } = useLanguageDetection();
  const cvRef = useRef();

  const handleExportPDF = async () => {
    try {
      if (cvRef.current) {
        await generatePDF(cvRef.current, `CV_Samuel_Velasco_${language.toUpperCase()}.pdf`);
      }
    } catch (error) {
      console.error('Error exporting PDF:', error);
    }
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-slate-50 dark:bg-ink-950 text-slate-800 dark:text-slate-200 font-sans transition-colors duration-300">
        {/* Hidden CV Component for PDF Export: oculto también para lectores de pantalla y buscadores (evita un segundo h1 y contenido duplicado) */}
        <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', top: 0 }}>
          <CVComponentForPDF ref={cvRef} data={portfolioData} language={language} />
        </div>

        {/* Header */}
        <Header 
          language={language}
          isDarkMode={isDarkMode}
          onToggleDarkMode={toggleTheme}
          onToggleLanguage={toggleLanguage}
          onExportPDF={handleExportPDF}
          isLanguageLoading={isLanguageLoading}
        />

        {/* Main Content */}
        <main className="pt-16">
          <Hero language={language} onExportPDF={handleExportPDF} />
          <About language={language} />
          <Focus language={language} />
          <AiWork language={language} />
          <Resume language={language} />
          <Projects language={language} />
          <Contact language={language} />
        </main>

        {/* Footer */}
        <Footer language={language} />
      </div>
    </ErrorBoundary>
  );
}

export default App;
