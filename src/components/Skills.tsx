import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Container,
  Cpu,
  Database,
  GitBranch,
  Layers,
  MessageSquareCode,
  Network,
  SearchCode,
  Settings,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';
import { portfolioData, SkillCategory } from '../data/portfolioData';

function getSkillIcon(skillName: string) {
  switch (skillName) {
    case 'Python':
      return <Code2 className="h-3.5 w-3.5 text-[#C6A66B]" />;
    case 'Java':
      return <Terminal className="h-3.5 w-3.5 text-[#527C69]" />;
    case 'Machine Learning':
      return <Cpu className="h-3.5 w-3.5 text-[#527C69]" />;
    case 'Deep Learning':
      return <Network className="h-3.5 w-3.5 text-[#527C69]" />;
    case 'Natural Language Processing':
      return <MessageSquareCode className="h-3.5 w-3.5 text-[#527C69]" />;
    case 'Generative AI':
      return <Sparkles className="h-3.5 w-3.5 text-[#527C69]" />;
    case 'Large Language Models':
      return <BrainCircuit className="h-3.5 w-3.5 text-[#C6A66B]" />;
    case 'FastAPI':
      return <Zap className="h-3.5 w-3.5 text-[#C6A66B]" />;
    case 'Streamlit':
      return <Layers className="h-3.5 w-3.5 text-[#527C69]" />;
    case 'SQL':
      return <Database className="h-3.5 w-3.5 text-[#527C69]" />;
    case 'FAISS':
      return <SearchCode className="h-3.5 w-3.5 text-[#C6A66B]" />;
    case 'Git':
      return <GitBranch className="h-3.5 w-3.5 text-[#527C69]" />;
    case 'Docker':
      return <Container className="h-3.5 w-3.5 text-[#C6A66B]" />;
    default:
      return <Code2 className="h-3.5 w-3.5 text-[#C6A66B]" />;
  }
}

function getCategoryHeaderIcon(iconKey: SkillCategory['iconKey']) {
  const cls = 'h-5 w-5 text-[#C6A66B]';
  switch (iconKey) {
    case 'code':
      return <Code2 className={cls} />;
    case 'brain':
      return <BrainCircuit className={cls} />;
    case 'layers':
      return <Layers className={cls} />;
    case 'database':
      return <Database className={cls} />;
    case 'terminal':
      return <Terminal className={cls} />;
  }
}

function SkillPanel({ category, delay = 0 }: { category: SkillCategory; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className="luxury-panel group relative rounded-sm p-5 sm:p-6"
    >
      {/* Corner "+" Precision Ticks matching Reference Screenshot */}
      <span className="pointer-events-none absolute -left-[5px] -top-[5px] font-mono text-[10px] leading-none text-[#C6A66B]/70">
        +
      </span>
      <span className="pointer-events-none absolute -right-[5px] -top-[5px] font-mono text-[10px] leading-none text-[#C6A66B]/70">
        +
      </span>
      <span className="pointer-events-none absolute -bottom-[5px] -left-[5px] font-mono text-[10px] leading-none text-[#C6A66B]/70">
        +
      </span>
      <span className="pointer-events-none absolute -bottom-[5px] -right-[5px] font-mono text-[10px] leading-none text-[#C6A66B]/70">
        +
      </span>

      {/* Top Schematic Header */}
      <div className="flex items-start justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded border border-[#C6A66B]/30 bg-[#080B0A]/80 transition-colors group-hover:border-[#C6A66B]/60">
          {getCategoryHeaderIcon(category.iconKey)}
        </div>

        {/* Decorative mini node circuit SVG */}
        <svg
          width="52"
          height="24"
          viewBox="0 0 52 24"
          fill="none"
          aria-hidden="true"
          className="opacity-55 transition-opacity group-hover:opacity-90"
        >
          <path d="M2 12 H18 L24 5 H42" stroke="#C6A66B" strokeWidth="1" strokeOpacity="0.65" />
          <path d="M18 12 L24 19 H42" stroke="#527C69" strokeWidth="1" strokeOpacity="0.75" />
          <circle cx="45" cy="5" r="2.2" stroke="#C6A66B" strokeWidth="1" />
          <circle cx="45" cy="19" r="2.2" stroke="#527C69" strokeWidth="1" />
        </svg>
      </div>

      {/* Category Label */}
      <h3 className="mt-4 font-mono text-xs font-medium tracking-[0.16em] text-[#F5F2EA]">
        <span className="text-[#C6A66B]">{category.number}</span>
        <span className="mx-1.5 text-[#C6A66B]/50">/</span>
        <span>{category.title}</span>
      </h3>

      {/* Skill Pills (No Ratings or Percentages) */}
      <div className="mt-4 flex flex-wrap gap-2.5">
        {category.skills.map((skill) => (
          <span
            key={skill.name}
            className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition-all duration-300 ${
              skill.featured
                ? 'border-[#C6A66B]/50 bg-gradient-to-r from-[#C6A66B]/14 to-[#527C69]/12 text-[#F5F2EA] shadow-[0_0_14px_rgba(198,166,107,0.12)] hover:border-[#C6A66B]'
                : 'border-[#527C69]/35 bg-[#080B0A]/80 text-[#F5F2EA]/90 hover:border-[#C6A66B]/55'
            }`}
          >
            {getSkillIcon(skill.name)}
            <span>{skill.name}</span>
          </span>
        ))}
      </div>
    </motion.div>
  );
}

function CentralNeuralEmblem() {
  return (
    <div className="relative flex items-center justify-center py-4 lg:py-0">
      {/* Ambient Emerald + Gold Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(82,124,105,0.28)_0%,rgba(198,166,107,0.1)_45%,transparent_72%)] blur-2xl"
      />

      <svg
        viewBox="0 0 320 320"
        className="relative h-64 w-64 sm:h-72 sm:w-72 lg:h-[310px] lg:w-[310px]"
        aria-label="Central Geometric AI Neural Emblem"
      >
        {/* Outer Orbital Rings */}
        <circle cx="160" cy="160" r="118" stroke="#527C69" strokeOpacity="0.32" strokeWidth="1" fill="none" />
        <circle
          cx="160"
          cy="160"
          r="98"
          stroke="#C6A66B"
          strokeOpacity="0.38"
          strokeWidth="1"
          strokeDasharray="4 6"
          fill="none"
        />

        {/* Sacred Geometric Hexagons */}
        <polygon
          points="160,48 257,104 257,216 160,272 63,216 63,104"
          stroke="#C6A66B"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          fill="rgba(16,23,19,0.45)"
        />
        <polygon
          points="160,72 236,116 236,204 160,248 84,204 84,116"
          stroke="#527C69"
          strokeOpacity="0.55"
          strokeWidth="1"
          fill="none"
        />
        <polygon
          points="160,96 215,128 215,192 160,224 105,192 105,128"
          stroke="#C6A66B"
          strokeOpacity="0.4"
          strokeWidth="1"
          fill="none"
        />

        {/* Intersecting Neural Mesh Lines */}
        <g stroke="#C6A66B" strokeOpacity="0.28" strokeWidth="0.9">
          <line x1="160" y1="48" x2="160" y2="272" />
          <line x1="63" y1="104" x2="257" y2="216" />
          <line x1="257" y1="104" x2="63" y2="216" />
          <line x1="160" y1="48" x2="236" y2="204" />
          <line x1="160" y1="48" x2="84" y2="204" />
          <line x1="160" y1="272" x2="236" y2="116" />
          <line x1="160" y1="272" x2="84" y2="116" />
        </g>

        {/* Circuit Trace Extensions to Panels (Visible on Desktop) */}
        <g className="hidden lg:inline" stroke="#C6A66B" strokeOpacity="0.45" strokeWidth="1.2">
          {/* Top-left branch to 01 */}
          <path d="M90 88 L44 42 L8 42" fill="none" />
          {/* Mid-left branch to 02 */}
          <path d="M42 160 L6 160" fill="none" />
          {/* Bottom-left branch to 03 */}
          <path d="M90 232 L44 278 L8 278" fill="none" />
          {/* Top-right branch to 04 */}
          <path d="M230 88 L276 42 L312 42" fill="none" />
          {/* Bottom-right branch to 05 */}
          <path d="M230 232 L276 278 L312 278" fill="none" />
        </g>

        {/* Outer Ring Nodes */}
        {[
          [160, 48, '#C6A66B'],
          [257, 104, '#527C69'],
          [257, 216, '#C6A66B'],
          [160, 272, '#527C69'],
          [63, 216, '#C6A66B'],
          [63, 104, '#527C69'],
        ].map(([cx, cy, color], idx) => (
          <g key={idx}>
            <circle cx={Number(cx)} cy={Number(cy)} r="7" fill="#080B0A" stroke={String(color)} strokeWidth="1.2" />
            <circle cx={Number(cx)} cy={Number(cy)} r="2.8" fill={String(color)} />
          </g>
        ))}

        {/* Inner Core Glowing Node */}
        <circle cx="160" cy="160" r="18" fill="rgba(198,166,107,0.12)" stroke="#C6A66B" strokeOpacity="0.65" strokeWidth="1" />
        <circle cx="160" cy="160" r="6" fill="#F5F2EA" />
      </svg>
    </div>
  );
}

export function Skills() {
  const { skills } = portfolioData;
  const [cat01, cat02, cat03, cat04, cat05] = skills.categories;

  return (
    <section id="skills" className="relative scroll-mt-16 overflow-hidden py-20 sm:py-24 lg:py-28">
      {/* Subtle Ambient Emerald Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(82,124,105,0.14)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C6A66B]/60" />
            <Settings className="h-3.5 w-3.5 text-[#C6A66B]" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[#C6A66B]">
              {skills.eyebrow}
            </span>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C6A66B]/60" />
          </div>

          <h2 className="mt-4 font-serif text-[clamp(2.2rem,4.6vw,3.65rem)] font-medium leading-[1.08] text-[#F5F2EA]">
            {skills.headingPrefix}
            <br />
            My{' '}
            <span className="relative inline-block gold-gradient-text font-semibold">
              {skills.headingAccent.replace('My ', '')}
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C6A66B] to-transparent opacity-75"
              />
            </span>
          </h2>

          <p className="mt-5 text-sm leading-relaxed text-[#A5AAA5] sm:text-base">
            {skills.subtitle}
          </p>
        </motion.div>

        {/* Desktop 3-Column Connected Neural Architecture (lg+) */}
        <div className="mt-14 hidden items-center gap-6 lg:grid lg:grid-cols-12">
          {/* Left Column: Categories 01, 02, 03 */}
          <div className="space-y-6 lg:col-span-4">
            <SkillPanel category={cat01} delay={0.05} />
            <SkillPanel category={cat02} delay={0.1} />
            <SkillPanel category={cat03} delay={0.15} />
          </div>

          {/* Center Column: Neural Graphic with Circuit Connectors */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center justify-center lg:col-span-4"
          >
            <CentralNeuralEmblem />
          </motion.div>

          {/* Right Column: Categories 04, 05 */}
          <div className="space-y-8 lg:col-span-4">
            <SkillPanel category={cat04} delay={0.12} />
            <SkillPanel category={cat05} delay={0.18} />
          </div>
        </div>

        {/* Tablet & Mobile Responsive Layout (< lg) */}
        <div className="mt-10 lg:hidden">
          <div className="mb-8 flex justify-center">
            <CentralNeuralEmblem />
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {skills.categories.map((cat, idx) => (
              <div
                key={cat.number}
                className={cat.number === '02' ? 'sm:col-span-2' : ''}
              >
                <SkillPanel category={cat} delay={idx * 0.05} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
