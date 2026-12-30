import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Info, X } from 'lucide-react';
import { PageLoader } from './components/PageLoader';
import { ParticleCanvas } from './components/ParticleCanvas';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';

interface NoticeState {
  title: string;
  message: string;
}

export function App() {
  const [notice, setNotice] = useState<NoticeState | null>(null);

  const handleNotice = useCallback((title: string, message: string) => {
    setNotice({ title, message });
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 6500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  return (
    <div className="relative min-h-screen bg-[#080B0A] text-[#F5F2EA]">
      <PageLoader />
      <ParticleCanvas />
      <Navbar />

      <main className="relative z-10">
        <Hero onNotice={handleNotice} />
        <About />
        <Skills />
        <Projects onNotice={handleNotice} />
        <Education onNotice={handleNotice} />
        <Contact />
      </main>

      <Footer onNotice={handleNotice} />
      <BackToTop />

      {/* Honest Interactive Status Toast for Unconfigured Placeholders */}
      <AnimatePresence>
        {notice && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-4 right-4 z-50 mx-auto max-w-md rounded-lg border border-[#C6A66B]/55 bg-[#101713]/96 p-4 shadow-[0_18px_48px_rgba(0,0,0,0.7)] backdrop-blur-md sm:left-6 sm:right-auto"
          >
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A66B]" />
              <div className="flex-1 text-xs leading-relaxed">
                <p className="font-semibold text-[#C6A66B]">{notice.title}</p>
                <p className="mt-1 text-[#A5AAA5]">{notice.message}</p>
              </div>
              <button
                type="button"
                onClick={() => setNotice(null)}
                aria-label="Dismiss notification"
                className="cursor-pointer rounded p-1 text-[#A5AAA5] hover:text-[#F5F2EA]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
