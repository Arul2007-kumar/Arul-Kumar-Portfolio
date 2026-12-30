import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Work' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Connect' },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#C6A66B]/20 bg-[#080B0A]/88 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.45)]'
          : 'border-b border-[#C6A66B]/10 bg-[#080B0A]/65 backdrop-blur-sm'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10"
      >
        {/* Brand Mark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#F5F2EA] sm:text-sm"
        >
          <span>{portfolioData.owner.brandMark}</span>
          <span className="text-[#C6A66B] transition-transform duration-300 group-hover:scale-125">•</span>
          <span className="text-[#C6A66B]">{portfolioData.owner.brandSuffix}</span>
        </a>

        {/* Right Controls matching reference screenshot + full desktop links */}
        <div className="flex items-center gap-3 sm:gap-5">
          {/* Desktop Navigation Links */}
          <div className="hidden items-center gap-5 md:flex">
            {NAV_ITEMS.filter((item) => item.id !== 'contact').map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative py-1 text-xs font-medium tracking-[0.08em] transition-colors ${
                    isActive ? 'text-[#C6A66B]' : 'text-[#A5AAA5] hover:text-[#F5F2EA]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#C6A66B]"
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* [ Connect ] Primary Nav Action */}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="rounded border border-[#C6A66B]/55 bg-[#101713]/80 px-3 py-1.5 font-mono text-[11px] font-medium tracking-wider text-[#C6A66B] transition-all hover:border-[#C6A66B] hover:bg-[#C6A66B]/12 hover:shadow-[0_0_16px_rgba(198,166,107,0.22)] sm:px-3.5"
          >
            [ Connect ]
          </a>

          {/* Compact Quick Links on tablet/small screens matching screenshot */}
          <div className="hidden items-center gap-2 text-xs text-[#A5AAA5] sm:flex md:hidden">
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('work');
              }}
              className="hover:text-[#F5F2EA]"
            >
              Work
            </a>
            <span className="text-[#C6A66B]/60">•</span>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('about');
              }}
              className="hover:text-[#F5F2EA]"
            >
              About
            </a>
          </div>

          {/* Hamburger Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-9 w-9 items-center justify-center rounded border border-[#C6A66B]/25 bg-[#101713]/70 text-[#F5F2EA] transition-colors hover:border-[#C6A66B]/60 hover:text-[#C6A66B] md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#C6A66B]/20 bg-[#080B0A]/96 backdrop-blur-lg md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`flex items-center justify-between rounded-md px-3 py-2.5 text-sm transition-colors ${
                      isActive
                        ? 'bg-[#101713] text-[#C6A66B] border border-[#C6A66B]/30'
                        : 'text-[#F5F2EA]/85 hover:bg-[#101713]/60 hover:text-[#C6A66B]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] text-[#A5AAA5]">
                      0{idx + 1}
                    </span>
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
