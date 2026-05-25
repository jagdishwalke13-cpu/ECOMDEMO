import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Terminal, Activity, Eye, Code, X, ChevronUp, CheckCircle, HelpCircle } from 'lucide-react';
import { eventLogs, LoggedEvent } from '../lib/analytics';

interface SEOState {
  title: string;
  description: string;
  canonical: string;
  structuredData: any;
}

export default function AnalyticsOverlay() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'SEO' | 'EVENTS'>('EVENTS');
  const [logsList, setLogsList] = useState<LoggedEvent[]>([]);
  const [seoState, setSeoState] = useState<SEOState>({
    title: '',
    description: '',
    canonical: '',
    structuredData: null
  });
  const [justTriggered, setJustTriggered] = useState(false);

  useEffect(() => {
    // Sync current logs on mount
    setLogsList([...eventLogs]);

    const handleLogAdded = (e: CustomEvent<LoggedEvent>) => {
      setLogsList(prev => [e.detail, ...prev].slice(0, 50));
      // Trigger subtle pulse animation on floating pill
      setJustTriggered(true);
      setTimeout(() => setJustTriggered(false), 900);
    };

    const handleSeoUpdated = (e: CustomEvent<SEOState>) => {
      setSeoState(e.detail);
    };

    window.addEventListener('aria-analytics-logged' as any, handleLogAdded);
    window.addEventListener('aria-seo-updated' as any, handleSeoUpdated);

    // Seed default SEO qualities if not dispatched yet
    setSeoState({
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.getAttribute('content') || 'Rajasthan and Andhra loom weaves.',
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') || window.location.href,
      structuredData: document.getElementById('aria-jsonld-structured') 
        ? JSON.parse(document.getElementById('aria-jsonld-structured')?.textContent || 'null')
        : null
    });

    return () => {
      window.removeEventListener('aria-analytics-logged' as any, handleLogAdded);
      window.removeEventListener('aria-seo-updated' as any, handleSeoUpdated);
    };
  }, []);

  return (
    <div className="fixed bottom-20 right-4 z-[250] font-sans">
      <AnimatePresence>
        {!isOpen ? (
          /* Floating Trigger Pill */
          <motion.button
            key="trigger"
            onClick={() => setIsOpen(true)}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ 
              scale: 1, 
              opacity: 1,
              y: [0, -4, 0]
            }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{
              y: { repeat: Infinity, duration: 3.5, ease: "easeInOut" }
            }}
            className={`flex items-center gap-2 px-3.5 py-2.5 bg-dark border-2 border-secondary/35 text-white rounded-full shadow-2xl transition-all cursor-pointer font-semibold text-xs text-nowrap select-none ${justTriggered ? 'border-emerald-500 scale-105 shadow-emerald-500/20' : 'hover:border-primary/80'}`}
          >
            <span className="relative flex h-2 w-2">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${justTriggered ? 'bg-emerald-400' : 'bg-[#C9A96E]'}`}></span>
              <span className={`relative inline-flex rounded-full h-2 w-2 ${justTriggered ? 'bg-emerald-500' : 'bg-[#C9A96E]'}`}></span>
            </span>
            <Activity size={12} className={justTriggered ? 'animate-bounce text-emerald-400' : 'text-slate-300'} />
            <span className="font-mono tracking-wider text-[10px] sm:text-xs">
              {justTriggered ? 'EVENT FIRED!' : 'SEO & ANALYTICS AUDIT'}
            </span>
          </motion.button>
        ) : (
          /* Main Audit Panel Drawer */
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            className="w-80 sm:w-96 bg-dark/95 backdrop-blur-md border border-secondary/30 rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[400px] text-white"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-3 border-b border-white/10 bg-primary/25">
              <div className="flex items-center gap-2">
                <Terminal size={14} className="text-[#C9A96E]" />
                <span className="font-mono text-[10px] font-black uppercase tracking-widest text-[#C9A96E]">
                  Aria Core Real-Time Auditor
                </span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white p-1 hover:bg-white/5 rounded-full transition-all cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>

            {/* Tabs Bar */}
            <div className="flex border-b border-white/10 text-xs font-mono">
              <button
                onClick={() => setActiveTab('EVENTS')}
                className={`flex-1 py-2.5 text-center flex items-center justify-center gap-1.5 border-b-2 transition-all cursor-pointer font-bold ${activeTab === 'EVENTS' ? 'border-[#C9A96E] bg-white/5 text-[#C9A96E]' : 'border-transparent text-gray-400 hover:text-white'}`}
              >
                <Activity size={12} /> Events Logger ({logsList.length})
              </button>
              <button
                onClick={() => setActiveTab('SEO')}
                className={`flex-1 py-2.5 text-center flex items-center justify-center gap-1.5 border-b-2 transition-all cursor-pointer font-bold ${activeTab === 'SEO' ? 'border-[#C9A96E] bg-white/5 text-[#C9A96E]' : 'border-transparent text-gray-400 hover:text-white'}`}
              >
                <Code size={12} /> SEO & Schema
              </button>
            </div>

            {/* Panel Body */}
            <div className="flex-1 overflow-y-auto p-4 content-start">
              {activeTab === 'EVENTS' ? (
                /* Dynamic Analytics Event Stream logs */
                <div className="space-y-3">
                  {logsList.length === 0 ? (
                    <div className="text-center py-10 space-y-2">
                      <HelpCircle size={32} className="mx-auto text-gray-600 animate-pulse" />
                      <p className="text-xs text-gray-400 font-mono">Waiting for user actions...</p>
                      <p className="text-[10px] text-gray-500 font-mono">Tap "Add to Bag", browse items, or write reviews to trigger GA4/Pixel logs.</p>
                    </div>
                  ) : (
                    logsList.map((log) => (
                      <div key={log.id} className="p-3 rounded bg-zinc-900 border border-white/10 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className={`inline-block px-1.5 py-0.5 rounded text-[8px] font-black font-mono tracking-widest ${log.type === 'GA4' ? 'bg-amber-600 text-white' : log.type === 'Meta Pixel' ? 'bg-blue-600 text-white' : 'bg-zinc-800 text-slate-300'}`}>
                            {log.type}
                          </span>
                          <span className="text-[9px] font-mono text-gray-400">{log.timestamp}</span>
                        </div>
                        <div className="font-mono text-xs font-black text-emerald-400 tracking-wide break-all">
                          &rarr; {log.eventName}
                        </div>
                        {log.payload && Object.keys(log.payload).length > 0 && (
                          <pre className="text-[9px] font-mono bg-black/40 p-2 rounded text-slate-300 overflow-x-auto select-all max-h-24 scrollbar-hide">
                            {JSON.stringify(log.payload, null, 2)}
                          </pre>
                        )}
                      </div>
                    ))
                  )}
                </div>
              ) : (
                /* SEO inspect parameters plus JSON-LD schema printing */
                <div className="space-y-4">
                  <div className="space-y-2 text-xs font-mono">
                    <div className="bg-zinc-900 p-2.5 rounded border border-white/10 space-y-1">
                      <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Document Title:</span>
                      <p className="text-white text-xs select-all font-semibold leading-relaxed">{seoState.title}</p>
                    </div>

                    <div className="bg-zinc-900 p-2.5 rounded border border-white/10 space-y-1">
                      <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Description Meta:</span>
                      <p className="text-white text-xs select-all font-semibold leading-relaxed">{seoState.description}</p>
                    </div>

                    <div className="bg-zinc-900 p-2.5 rounded border border-white/10 space-y-1">
                      <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Canonical URL:</span>
                      <a href={seoState.canonical} target="_blank" rel="noopener noreferrer" className="text-[#C9A96E] hover:underline text-xs break-all block">
                        {seoState.canonical}
                      </a>
                    </div>
                  </div>

                  {/* Schema Object JSON Display */}
                  <div className="space-y-1.5">
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest font-mono block">Injected Schema (JSON-LD Structured Data):</span>
                    {seoState.structuredData ? (
                      <div className="relative group">
                        <pre className="text-[10px] font-mono bg-black text-teal-400 p-3 rounded-lg border border-teal-500/20 overflow-x-auto max-h-56 select-all scrollbar-hide focus:outline-none focus:ring-1 focus:ring-teal-500/40">
                          {JSON.stringify(seoState.structuredData, null, 2)}
                        </pre>
                        <span className="absolute top-2 right-2 flex h-2 w-2 select-none">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
                        </span>
                      </div>
                    ) : (
                      <div className="text-center py-4 bg-zinc-900 rounded border border-white/10">
                        <p className="text-[10px] font-mono text-gray-400">No Custom JSON-LD graph loaded for current route.</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-2 border-t border-white/10 bg-black/40 text-center font-mono text-[9px] text-gray-500 flex items-center justify-center gap-1">
              <CheckCircle size={10} className="text-emerald-500" />
              <span>Full compliance standards: Sitemap, robots.txt, SWR cached, GA4, FB Pixel tracking live.</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
