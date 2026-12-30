import { Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface FooterProps {
  onNotice: (title: string, message: string) => void;
}

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({ onNotice }: FooterProps) {
  const { owner, socials } = portfolioData;

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative bg-[#080B0A] pb-10 pt-12">
      <div className="gold-hairline absolute inset-x-0 top-0" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        {/* Top Row: Brand & Links */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <div>
            <p className="font-serif text-xl font-semibold tracking-[0.14em] text-[#F5F2EA]">
              {owner.brandMark}
            </p>
            <p className="mt-1 text-xs font-medium text-[#C6A66B]">{owner.role}</p>
            <p className="mt-3 font-serif text-sm italic text-[#A5AAA5]">
              “Building Intelligence. Creating Possibilities.”
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#A5AAA5]"
          >
            {FOOTER_LINKS.map((link, idx) => (
              <span key={link.id} className="inline-flex items-center gap-4">
                <a
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.id);
                  }}
                  className="transition-colors hover:text-[#C6A66B]"
                >
                  {link.label}
                </a>
                {idx < FOOTER_LINKS.length - 1 && (
                  <span aria-hidden="true" className="text-[#C6A66B]/30">
                    |
                  </span>
                )}
              </span>
            ))}
          </nav>
        </div>

        {/* Middle Divider + Social Row */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#C6A66B]/15 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[#A5AAA5]/80">
            © 2026 {owner.name}. All Rights Reserved.
          </p>

          <div className="flex items-center gap-4 text-xs text-[#A5AAA5]">
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C6A66B]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
            <span className="text-[#C6A66B]/30">|</span>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C6A66B]"
            >
              <Linkedin className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
            <span className="text-[#C6A66B]/30">|</span>
            <a
              href={socials.email ? `mailto:${socials.email}` : '#contact'}
              onClick={(e) => {
                if (!socials.email) {
                  e.preventDefault();
                  onNotice(
                    'Email Address Placeholder',
                    'Add your email in src/data/portfolioData.ts to activate direct email links.'
                  );
                }
              }}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C6A66B]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
