import { lazy, Suspense } from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

const NeuralSphere3D = lazy(() =>
  import('./NeuralSphere3D').then((m) => ({ default: m.NeuralSphere3D }))
);

interface HeroProps {
  onNotice: (title: string, message: string) => void;
}

export function Hero({ onNotice }: HeroProps) {
  const { owner, socials, resume } = portfolioData;

  const handleExploreWork = () => {
    const workEl = document.getElementById('work');
    if (workEl) {
      workEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDownloadResume = () => {
    if (resume.url) {
      const link = document.createElement('a');
      link.href = resume.url;
      link.download = resume.fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }

    onNotice(
      'Resume Not Attached Yet',
      'Place your PDF at public/resume/Arul_Kumar_Resume.pdf and set resume.url in src/data/portfolioData.ts to enable direct resume downloads.'
    );
  };

  const handleEmailClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!socials.email) {
      e.preventDefault();
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      onNotice(
        'Email Address Placeholder',
        'Set your actual email address in src/data/portfolioData.ts to activate direct email links.'
      );
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-20 pb-12 sm:pt-24 sm:pb-16 lg:pt-20"
    >
      {/* Architectural Grid + Radial Emerald Glow */}
      <div
        aria-hidden="true"
        className="bg-luxury-grid pointer-events-none absolute inset-0 opacity-75 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(82,124,105,0.22)_0%,transparent_70%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(198,166,107,0.08)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Copy & Actions Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left"
          >
            {/* Role Badge */}
            <div className="inline-flex items-center rounded-full border border-[#C6A66B]/40 bg-[#101713]/90 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#C6A66B] shadow-[0_0_24px_rgba(198,166,107,0.12)]">
              {owner.role}
            </div>

            {/* Availability Status */}
            <div className="mt-4 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#A5AAA5]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#527C69] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#6FA88E] shadow-[0_0_8px_#527C69]" />
              </span>
              <span>{owner.statusBadge}</span>
            </div>

            {/* Owner Name */}
            <p className="mt-6 text-sm font-medium uppercase tracking-[0.38em] text-[#F5F2EA] sm:text-base">
              {owner.name}
            </p>

            {/* Editorial Display Heading */}
            <h1 className="mt-3 font-serif text-[clamp(2.5rem,5.8vw,4.85rem)] font-medium leading-[1.04] tracking-tight text-[#F5F2EA]">
              {owner.taglineLine1}{' '}
              <span className="gold-gradient-text font-semibold">{owner.taglineAccent1}</span>
              <br />
              {owner.taglineLine2}{' '}
              <span className="gold-gradient-text font-semibold">{owner.taglineAccent2}</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#A5AAA5] sm:text-base md:text-lg">
              {owner.heroDescription}
            </p>

            {/* Primary & Secondary CTA Buttons */}
            <div className="mt-8 flex w-full max-w-md flex-col gap-3.5 sm:w-auto sm:max-w-none sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={handleExploreWork}
                className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-gradient-to-r from-[#C6A66B] to-[#DFC38C] px-6 py-3 text-sm font-semibold text-[#080B0A] shadow-[0_0_28px_rgba(198,166,107,0.32)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_36px_rgba(198,166,107,0.5)] sm:w-auto"
              >
                <span className="font-mono text-xs tracking-wide">[</span>
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                <span className="font-mono text-xs tracking-wide">]</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadResume}
                className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-[#C6A66B]/45 bg-[#101713]/80 px-6 py-3 text-sm font-medium text-[#F5F2EA] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C6A66B] hover:bg-[#101713] hover:text-[#C6A66B] sm:w-auto"
              >
                <span className="font-mono text-xs text-[#C6A66B]">[</span>
                <Download className="h-4 w-4 text-[#C6A66B]" />
                <span>Download Resume</span>
                <span className="font-mono text-xs text-[#C6A66B]">]</span>
              </button>
            </div>

            {/* Social Links */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4 text-xs text-[#A5AAA5] sm:gap-5 lg:justify-start">
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C6A66B]"
              >
                <Github className="h-3.5 w-3.5 text-[#A5AAA5]" />
                <span>GitHub</span>
              </a>
              <span className="text-[#C6A66B]/30">|</span>
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C6A66B]"
              >
                <Linkedin className="h-3.5 w-3.5 text-[#A5AAA5]" />
                <span>LinkedIn</span>
              </a>
              <span className="text-[#C6A66B]/30">|</span>
              <a
                href={socials.email ? `mailto:${socials.email}` : '#contact'}
                onClick={handleEmailClick}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C6A66B]"
              >
                <Mail className="h-3.5 w-3.5 text-[#A5AAA5]" />
                <span>Email</span>
              </a>
            </div>
          </motion.div>

          {/* 3D AI Neural Network Sphere */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center lg:col-span-5"
          >
            <Suspense
              fallback={
                <div className="flex aspect-square w-full max-w-[460px] items-center justify-center">
                  <div className="h-56 w-56 animate-pulse rounded-full border border-[#C6A66B]/25 bg-[#101713]/40" />
                </div>
              }
            >
              <NeuralSphere3D />
            </Suspense>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
