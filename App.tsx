import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BRAND_COLORS, SECTIONS } from './constants';
import { AppState } from './types';
import GeminiAssistant from './components/GeminiAssistant';
import Lightbox from './components/Lightbox';
import { Copy, X, Menu } from 'lucide-react';

function App() {
  const [appState, setAppState] = useState<AppState>(AppState.INTRO);
  const [activeSectionId, setActiveSectionId] = useState<string>(SECTIONS[0].id);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState<{ show: boolean; text: string }>({ show: false, text: '' });

  const activeSection = SECTIONS.find(s => s.id === activeSectionId) || SECTIONS[0];

  const copyToClipboard = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setToast({ show: true, text: `Copiado: ${hex}` });
    setTimeout(() => setToast({ show: false, text: '' }), 2000);
  };

  const handleImageClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.tagName === 'IMG' && target.hasAttribute('data-lightbox')) {
      setLightboxSrc((target as HTMLImageElement).src);
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-brand-bg text-brand-text font-satoshi selection:bg-brand-accent selection:text-black">
      
      {/* Background Animation */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.02] font-clash text-[15vw] whitespace-nowrap select-none animate-marquee leading-none text-brand-accent">
        JLM DESIGN JLM DESIGN JLM DESIGN JLM DESIGN JLM DESIGN
      </div>

      <AnimatePresence mode="wait">
        {/* INTRO SCREEN */}
        {appState === AppState.INTRO && (
          <motion.div
            key="intro"
            className="absolute inset-0 flex flex-col items-center justify-center z-50 bg-brand-bg"
            exit={{ opacity: 0, y: -50, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
              className="w-[90%] max-w-md text-center"
            >
              <img 
                src="https://i.postimg.cc/0yj1VzmW/logo-JLM-removebg-preview.png" 
                alt="JLM Design" 
                className="w-64 mx-auto mb-8 drop-shadow-2xl" 
              />
              <h1 className="font-clash text-4xl md:text-6xl uppercase tracking-widest mb-4">
                JLM <span className="block text-brand-muted text-xs md:text-sm tracking-[0.5em] mt-2 font-satoshi font-medium">Design and Vinyl</span>
              </h1>
              <p className="text-brand-muted/80 text-lg mb-12 font-light tracking-wide">Manual de Identidad Corporativa v1.0</p>
              
              <div className="w-16 h-[1px] bg-brand-accent/50 mx-auto mb-12" />

              <button
                onClick={() => setAppState(AppState.DASHBOARD)}
                className="group relative px-10 py-4 bg-transparent border border-brand-accent text-brand-accent font-bold uppercase tracking-[0.15em] text-sm overflow-hidden transition-all hover:text-black hover:shadow-[0_0_30px_rgba(179,122,50,0.4)]"
              >
                <span className="relative z-10">Entrar al Manual</span>
                <div className="absolute inset-0 bg-brand-accent transform -translate-x-full transition-transform duration-300 group-hover:translate-x-0 z-0" />
              </button>
            </motion.div>
          </motion.div>
        )}

        {/* DASHBOARD SCREEN */}
        {appState === AppState.DASHBOARD && (
          <motion.div
            key="dashboard"
            className="absolute inset-0 flex flex-col md:flex-row z-10"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Mobile Menu Header */}
            <div className="md:hidden flex items-center justify-between p-6 border-b border-white/5 bg-brand-panel backdrop-blur-md z-50 relative">
              <span className="font-clash font-bold text-xl text-brand-accent">JLM Manual</span>
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                 {mobileMenuOpen ? <X /> : <Menu />}
              </button>
            </div>

            {/* SIDEBAR */}
            <div className={`
              fixed inset-0 md:static md:inset-auto z-40 bg-brand-panel backdrop-blur-xl md:backdrop-blur-none md:bg-brand-bg/50
              w-full md:w-80 border-r border-white/5 flex flex-col transition-transform duration-300
              ${mobileMenuOpen ? 'translate-x-0 top-[73px]' : '-translate-x-full top-[73px] md:translate-x-0 md:top-auto'}
            `}>
              <div className="p-8 border-b border-white/5 hidden md:block">
                <h2 className="font-clash text-xl tracking-widest text-white">INDICE</h2>
              </div>
              <nav className="flex-1 overflow-y-auto py-4">
                <ul className="space-y-1">
                  {SECTIONS.map((section) => (
                    <li key={section.id}>
                      <button
                        onClick={() => {
                          setActiveSectionId(section.id);
                          setMobileMenuOpen(false);
                        }}
                        className={`w-full text-left px-8 py-4 text-sm font-medium transition-all duration-300 border-l-2 ${
                          activeSectionId === section.id
                            ? 'border-brand-accent bg-gradient-to-r from-brand-accent/10 to-transparent text-brand-accent'
                            : 'border-transparent text-brand-muted hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {section.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="p-8 border-t border-white/5">
                <button 
                  onClick={() => setAppState(AppState.INTRO)}
                  className="text-brand-muted hover:text-brand-accent text-xs uppercase tracking-widest transition-colors flex items-center gap-2"
                >
                  <X className="w-3 h-3" /> Salir
                </button>
              </div>
            </div>

            {/* CONTENT AREA */}
            <div 
              className="flex-1 relative overflow-y-auto scroll-smooth" 
              onClick={handleImageClick}
            >
              <motion.div
                key={activeSection.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="p-6 md:p-20 max-w-6xl mx-auto min-h-full"
              >
                <header className="mb-16">
                  <h2 className="font-clash text-4xl md:text-6xl lg:text-7xl mb-4 text-white leading-none uppercase">
                    {activeSection.title.split('. ')[1] || activeSection.title}
                  </h2>
                  <span className="block text-brand-accent text-lg tracking-wider font-medium">
                    {activeSection.subtitle}
                  </span>
                </header>

                <div className="content-body">
                  {activeSection.content}

                  {/* Special rendering for Colors section */}
                  {activeSection.id === 'colores' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
                      {BRAND_COLORS.map((color) => (
                        <div 
                          key={color.hex}
                          onClick={() => copyToClipboard(color.hex)}
                          className="group relative bg-white/5 border border-white/5 rounded-lg overflow-hidden cursor-pointer transition-all hover:-translate-y-1 hover:border-brand-muted"
                        >
                          <div 
                            className="h-32 w-full transition-transform duration-500 group-hover:scale-105" 
                            style={{ backgroundColor: color.bg, borderBottom: color.border ? '1px solid #333' : 'none' }}
                          />
                          <div className="p-5">
                            <span className="block font-bold text-white mb-1">{color.name}</span>
                            <span className="font-mono text-sm text-brand-muted">{color.hex}</span>
                          </div>
                          <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div className="flex items-center gap-2 text-white font-bold text-xs tracking-widest">
                              <Copy className="w-4 h-4" /> COPIAR
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                
                {/* Footer padding */}
                <div className="h-32" />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* UTILS */}
      <GeminiAssistant />
      
      <Lightbox 
        src={lightboxSrc} 
        onClose={() => setLightboxSrc(null)} 
      />

      {/* TOAST */}
      <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-[200] bg-brand-accent text-black px-6 py-3 rounded-full font-bold shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-all duration-500 ${toast.show ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'}`}>
        {toast.text}
      </div>

    </div>
  );
}

export default App;