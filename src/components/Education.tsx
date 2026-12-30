import { motion } from 'framer-motion';
import { ArrowRight, Award, Calendar, ChevronDown, Cloud, Cpu, Sparkles } from 'lucide-react';
import { CertificateItem, portfolioData } from '../data/portfolioData';

interface EducationProps {
  onNotice: (title: string, message: string) => void;
}

function getCertIcon(type: CertificateItem['iconType']) {
  const cls = 'h-5 w-5 text-[#C6A66B]';
  switch (type) {
    case 'cloud':
      return <Cloud className={cls} />;
    case 'ai':
      return <Cpu className={cls} />;
    case 'internship':
      return <Award className={cls} />;
  }
}

export function Education({ onNotice }: EducationProps) {
  const { education } = portfolioData;

  const handleCertClick = (cert: CertificateItem) => {
    if (cert.credentialUrl) {
      window.open(cert.credentialUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    onNotice(
      'Verified Certificate Slot',
      'Only verified certificates supplied by Arul Kumar should be linked here. Update title, issuer, completionDate, and credentialUrl in src/data/portfolioData.ts.'
    );
  };

  return (
    <section id="education" className="relative scroll-mt-16 overflow-hidden py-20 sm:py-24 lg:py-28">
      <div className="gold-hairline absolute inset-x-0 top-0" aria-hidden="true" />

      {/* Subtle Ambient Emerald Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(82,124,105,0.16)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[#C6A66B]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{education.eyebrow}</span>
          </div>

          <h2 className="mt-3 font-serif text-[clamp(2.25rem,4.6vw,3.65rem)] font-medium leading-[1.08] text-[#F5F2EA]">
            {education.headingPrefix}
            <br />
            <span className="gold-gradient-text font-semibold">{education.headingAccent}</span>
          </h2>

          <p className="mt-4 font-serif text-base italic text-[#A5AAA5] sm:text-lg">
            {education.quote}
          </p>
        </motion.div>

        {/* Two-Column Education + Certifications Grid */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* PART 01 — EDUCATION */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="border-b border-[#C6A66B]/20 pb-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#C6A66B]">
                PART 01 — EDUCATION
              </p>
            </div>

            <div className="relative mt-7 pl-9">
              {/* Vertical Gold Timeline Rail */}
              <div
                aria-hidden="true"
                className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-[#C6A66B] via-[#C6A66B]/45 to-transparent"
              />
              {/* Top Glowing Node */}
              <span
                aria-hidden="true"
                className="absolute left-0 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#C6A66B]/20 shadow-[0_0_10px_rgba(198,166,107,0.45)]"
              >
                <span className="h-2 w-2 rounded-full bg-[#C6A66B]" />
              </span>

              <p className="font-mono text-sm font-semibold tracking-wider text-[#F5F2EA]">
                {education.degree.period}
              </p>

              {/* Degree Card */}
              <div className="luxury-panel relative mt-4 rounded-lg p-5 sm:p-6">
                {/* Timeline connector dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[32.5px] top-7 h-2 w-2 rounded-full bg-[#C6A66B]"
                />

                <h3 className="font-serif text-xl font-semibold text-[#F5F2EA] sm:text-2xl">
                  {education.degree.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#C6A66B]">
                  {education.degree.institution}
                </p>

                <div className="mt-4 inline-flex items-center gap-2 text-xs text-[#A5AAA5]">
                  <Calendar className="h-3.5 w-3.5 text-[#C6A66B]/80" />
                  <span>{education.degree.expectedGraduation}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* PART 02 — CERTIFICATIONS */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="border-b border-[#C6A66B]/20 pb-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#C6A66B]">
                PART 02 — CERTIFICATIONS
              </p>
            </div>

            <h3 className="mt-6 font-serif text-2xl font-medium text-[#F5F2EA] sm:text-[26px]">
              Certifications &amp; Achievements
            </h3>

            <div className="mt-5 space-y-4">
              {education.certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="luxury-panel flex flex-col justify-between gap-4 rounded-lg p-4 sm:flex-row sm:items-center sm:p-5"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[#C6A66B]/35 bg-[#080B0A]">
                      {getCertIcon(cert.iconType)}
                    </div>
                    <div>
                      <h4 className="font-serif text-lg font-semibold leading-snug text-[#F5F2EA]">
                        {cert.title}
                      </h4>
                      <p className="mt-0.5 text-xs text-[#C6A66B]">{cert.issuer}</p>
                      <p className="mt-1.5 font-mono text-[11px] text-[#A5AAA5]">
                        {cert.completionDate}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCertClick(cert)}
                    className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 self-start rounded border border-[#C6A66B]/40 bg-[#080B0A]/80 px-3.5 py-2 text-xs font-medium text-[#F5F2EA] transition-all hover:border-[#C6A66B] hover:text-[#C6A66B] sm:self-center"
                  >
                    <span>View Certificate</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#C6A66B]" />
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* PART 03 — CONTINUOUS LEARNING */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="mt-20 border-t border-[#C6A66B]/15 pt-14 text-center"
        >
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#C6A66B]/50 sm:w-20" />
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#C6A66B]">
              {education.continuousLearning.eyebrow}
            </span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#C6A66B]/50 sm:w-20" />
          </div>

          <div className="mt-6 font-serif text-[clamp(2rem,4.5vw,3.4rem)] font-medium leading-[1.16] text-[#C6A66B]">
            <p>{education.continuousLearning.line1}</p>
            <p>
              {education.continuousLearning.line2Prefix}{' '}
              <em className="italic">{education.continuousLearning.line2Accent}</em>
            </p>
            <p>
              {education.continuousLearning.line3Prefix}{' '}
              <em className="italic">{education.continuousLearning.line3Accent}</em>
            </p>
          </div>

          <div className="mt-6 flex items-center justify-center gap-4" aria-hidden="true">
            <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#C6A66B]/50" />
            <Sparkles className="h-3.5 w-3.5 text-[#C6A66B]" />
            <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#C6A66B]/50" />
          </div>

          <a
            href="#contact"
            aria-label="Scroll to Contact section"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="mt-5 inline-flex h-8 w-8 items-center justify-center rounded-full text-[#A5AAA5] transition-colors hover:text-[#C6A66B]"
          >
            <ChevronDown className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
