import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Printer, Calendar, ArrowUpRight, HelpCircle, CheckCircle } from 'lucide-react';

export interface LegalSection {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface LegalLayoutProps {
  title: string;
  lastUpdated: string;
  description: string;
  sections: LegalSection[];
}

export default function LegalLayout({ title, lastUpdated, description, sections }: LegalLayoutProps) {
  const [activeSection, setActiveSection] = useState(sections[0]?.id || '');

  // Track scroll position to update active TOC bullet
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180; // offset of Header + buffer

      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const { top, bottom } = element.getBoundingClientRect();
          const elementAbsoluteTop = top + window.scrollY;
          const elementAbsoluteBottom = bottom + window.scrollY;

          if (scrollPosition >= elementAbsoluteTop && scrollPosition < elementAbsoluteBottom) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100; // room for sticky header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(id);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="absolute top-16 left-0 right-0 min-h-screen bg-surface px-4 sm:px-6 lg:px-8 py-10 print:bg-white print:text-black">
      
      {/* Container sizing */}
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* UPPER HEADER COVER BAR */}
        <div className="bg-primary hover:bg-neutral-900 duration-500 rounded-3xl p-8 md:p-12 text-white shadow-lg border border-secondary/15 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 print:bg-white print:text-black print:shadow-none print:border-b print:border-gray-200 print:p-0">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-block bg-secondary/20 text-secondary font-mono text-[9px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full border border-secondary/20 print:hidden">
              Official Legal Document
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-white uppercase tracking-wide leading-tight print:text-black print:text-5xl">
              {title}
            </h1>
            <p className="text-white/70 text-xs sm:text-sm font-semibold print:text-black/80">
              {description}
            </p>
          </div>

          {/* SIDE INFO BUTTON BARS */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full md:w-auto shrink-0 print:hidden">
            <div className="bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 flex items-center gap-3 text-left">
              <Calendar className="text-secondary" size={20} />
              <div>
                <span className="block text-[8px] font-extrabold text-white/50 uppercase tracking-widest">Effective On:</span>
                <span className="block text-xs font-bold text-white font-mono">{lastUpdated}</span>
              </div>
            </div>

            <button 
              id="print-pdf-btn"
              onClick={handlePrint}
              className="bg-secondary hover:bg-white text-primary hover:text-primary border border-secondary/25 font-sans text-[11px] font-black uppercase tracking-widest rounded-2xl px-6 py-4 flex items-center justify-center gap-2.5 shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              <Printer size={15} /> Print / Save PDF
            </button>
          </div>
        </div>

        {/* MAIN BODY GRID WITH 2 COLUMNS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT SIDEBAR TABLE OF CONTENTS: sticky, desktop-only */}
          <div className="hidden lg:block lg:col-span-4 lg:sticky lg:top-24 space-y-6 print:hidden">
            <div className="bg-white border border-secondary/15 rounded-3xl p-6 shadow-sm space-y-4">
              <div>
                <span className="text-accent uppercase tracking-widest text-[9px] font-black">Quick Navigation</span>
                <h4 className="font-serif text-base font-bold text-primary uppercase">Table Of Contents</h4>
              </div>

              <div className="space-y-1">
                {sections.map((sec) => {
                  const isActive = activeSection === sec.id;
                  return (
                    <button
                      key={sec.id}
                      onClick={() => scrollToSection(sec.id)}
                      className={`w-[100%] text-left py-2.5 px-3.5 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-between group cursor-pointer ${
                        isActive 
                          ? 'bg-primary/5 text-primary border-l-4 border-primary pl-2' 
                          : 'bg-transparent text-gray-500 hover:bg-slate-50 hover:text-primary'
                      }`}
                    >
                      <span className="truncate">{sec.title}</span>
                      <ArrowUpRight 
                        size={12} 
                        className={`transition-transform duration-300 ${
                          isActive ? 'text-primary transform rotate-45' : 'text-gray-300 group-hover:text-primary'
                        }`} 
                      />
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[10px] text-gray-400 font-bold uppercase">
                <span>Arai Policy Index</span>
                <span>Active Weave</span>
              </div>
            </div>

            {/* Support Callout Box */}
            <div className="bg-secondary/10 border border-secondary/20 rounded-3xl p-6 space-y-3.5 text-primary shadow-sm">
              <div className="flex items-center gap-2.5">
                <HelpCircle size={18} className="text-accent" />
                <h5 className="font-serif font-extrabold text-sm uppercase">Need Clarification?</h5>
              </div>
              <p className="text-[11px] text-primary/80 leading-relaxed font-semibold">
                If you have queries with any of our standardized clauses, GST, or fitting protocols, dial support at hello@ariafashion.in directly.
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN CONTENT: Detailed h2 sections */}
          <div className="lg:col-span-8 bg-white border border-secondary/15 rounded-3xl p-6 md:p-10 shadow-sm space-y-12 select-text print:border-0 print:shadow-none print:p-0">
            {sections.map((sec) => (
              <section 
                key={sec.id} 
                id={sec.id} 
                className="scroll-mt-28 space-y-4 border-b border-gray-100 pb-8 last:border-b-0 last:pb-0"
              >
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-primary uppercase tracking-wide">
                    {sec.title}
                  </h2>
                </div>
                
                <div className="text-gray-600 text-xs sm:text-sm leading-relaxed space-y-4 font-medium print:text-black">
                  {sec.content}
                </div>
              </section>
            ))}
          </div>

        </div>

      </div>

      {/* Styled css print adjustment */}
      <style>{`
        @media print {
          body {
            background-color: white !important;
            color: black !important;
            font-size: 11pt !important;
          }
          header, footer, nav, #print-pdf-btn, .print\\:hidden {
            display: none !important;
          }
          .lg\\:col-span-8 {
            width: 100% !important;
          }
        }
      `}</style>

    </div>
  );
}
