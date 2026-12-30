import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

export function About() {
  const { owner, about } = portfolioData;

  return (
    <section
      id="about"
      className="relative scroll-mt-16 overflow-hidden bg-[#101713]/45 py-20 sm:py-24 lg:py-28"
    >
      {/* Top & Bottom Champagne Gold Hairline Rules */}
      <div className="gold-hairline absolute inset-x-0 top-0" aria-hidden="true" />
      <div className="gold-hairline absolute inset-x-0 bottom-0" aria-hidden="true" />

      {/* Midnight Emerald Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(82,124,105,0.2)_0%,transparent_70%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-12 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(82,124,105,0.14)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[#C6A66B]">
              {about.eyebrow}
            </span>
            <span className="h-px w-16 bg-[#C6A66B]/40" />
          </div>

          <h2 className="mt-3 font-serif text-[clamp(2.15rem,4.5vw,3.5rem)] font-medium leading-tight text-[#F5F2EA]">
            {about.heading}
          </h2>
          <p className="mt-1 font-serif text-base italic text-[#A5AAA5] sm:text-lg">
            {about.subItalic}
          </p>
        </motion.div>

        {/* Main Split Content: Left Portrait + Right Bio & Panels */}
        <div className="mt-10 grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-10 lg:gap-14">
          {/* Left: Cinematic Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[360px] md:col-span-5 md:max-w-none"
          >
            <div className="group relative border border-[#C6A66B]/35 bg-[#080B0A] p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.6),0_0_40px_rgba(82,124,105,0.16)]">
              {/* Outer Corner Accents */}
              <span className="pointer-events-none absolute -left-1 -top-1 h-4 w-4 border-l-2 border-t-2 border-[#C6A66B]" />
              <span className="pointer-events-none absolute -right-1 -top-1 h-4 w-4 border-r-2 border-t-2 border-[#C6A66B]" />
              <span className="pointer-events-none absolute -bottom-1 -left-1 h-4 w-4 border-b-2 border-l-2 border-[#C6A66B]" />
              <span className="pointer-events-none absolute -bottom-1 -right-1 h-4 w-4 border-b-2 border-r-2 border-[#C6A66B]" />

              {/* Portrait Container */}
              <div className="relative aspect-[424/544] overflow-hidden border border-[#C6A66B]/20 bg-[radial-gradient(circle_at_50%_38%,rgba(82,124,105,0.32)_0%,rgba(16,23,19,0.96)_62%,#080B0A_100%)] pt-8">
                {/* Top-left Chamfered Tag matching reference */}
                <div
                  className="absolute left-0 top-0 z-10 border-b border-r border-[#C6A66B]/40 bg-[#080B0A]/85 px-3.5 py-1.5 backdrop-blur-sm"
                  style={{ clipPath: 'polygon(0 0, 100% 0, 90% 100%, 0 100%)' }}
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C6A66B]">
                    {owner.portraitLabel}
                  </span>
                </div>

                <img
                  src={owner.portraitImage}
                  alt="Portrait of Arul Kumar, Aspiring AI Engineer"
                  loading="lazy"
                  width={1066}
                  height={1280}
                  className="h-full w-full object-contain object-bottom transition-transform duration-700 group-hover:scale-[1.02]"
                />

                {/* Subtle Emerald Bottom Vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B0A]/45 via-transparent to-transparent"
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Bio & 3 Info Panels */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col md:col-span-7"
          >
            <h3 className="font-serif text-2xl font-medium text-[#F5F2EA] sm:text-3xl">
              {about.greeting}
            </h3>

            <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#A5AAA5] sm:text-[15px]">
              {about.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            {/* Info Panels */}
            <div className="mt-7 space-y-3.5">
              {about.infoPanels.map((panel) => (
                <div
                  key={panel.label}
                  className="luxury-panel rounded-sm px-5 py-4"
                >
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[#C6A66B]">
                    {panel.label}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#F5F2EA] sm:text-base">
                    {panel.primary}
                  </p>
                  <p className="mt-0.5 text-xs text-[#A5AAA5] sm:text-sm">
                    {panel.secondary}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom 3-Item Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mt-12 grid grid-cols-1 divide-y divide-[#C6A66B]/15 border border-[#C6A66B]/20 bg-[#080B0A]/75 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        >
          {about.bottomStrip.map((item) => (
            <div
              key={item.number}
              className="flex items-center justify-center gap-3 px-5 py-4 text-center"
            >
              <span className="font-mono text-xs text-[#C6A66B]">{item.number}</span>
              <span className="text-[#C6A66B]/50">—</span>
              <span className="font-serif text-base text-[#F5F2EA] sm:text-lg">
                {item.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
