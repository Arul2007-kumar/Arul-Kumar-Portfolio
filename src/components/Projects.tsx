import { motion } from 'framer-motion';
import { Briefcase, ExternalLink, FolderGit2, Github, ImageIcon } from 'lucide-react';
import { portfolioData, ProjectItem } from '../data/portfolioData';

interface ProjectsProps {
  onNotice: (title: string, message: string) => void;
}

function ProjectCard({
  project,
  reversed,
  onNotice,
}: {
  project: ProjectItem;
  reversed: boolean;
  onNotice: (title: string, message: string) => void;
}) {
  const handleUnconfiguredAction = (kind: 'Project URL' | 'GitHub Repository') => {
    onNotice(
      `${kind} Not Configured`,
      `Update ${kind === 'Project URL' ? 'liveUrl' : 'githubUrl'} for ${project.tierLabel} in src/data/portfolioData.ts once your repository or live deployment is ready.`
    );
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="luxury-panel overflow-hidden rounded-lg"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Details Column */}
        <div
          className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10 ${
            reversed ? 'lg:order-2 lg:border-l lg:border-[#C6A66B]/15' : 'lg:order-1 lg:border-r lg:border-[#C6A66B]/15'
          }`}
        >
          <div>
            {/* Large Outline Numeral */}
            <div className="flex items-center justify-between">
              <span className="outline-numeral text-5xl font-semibold sm:text-6xl">
                {project.number}
              </span>
              {project.isPlaceholder && (
                <span className="rounded border border-[#C6A66B]/30 bg-[#080B0A]/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#C6A66B]">
                  Editable Slot
                </span>
              )}
            </div>

            {/* Category Tag */}
            <p className="mt-4 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#C6A66B]">
              {project.tierLabel}
            </p>

            {/* Project Title */}
            <h3 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-[#F5F2EA] sm:text-3xl">
              {project.title}
            </h3>

            {/* Description */}
            <p className="mt-4 text-sm leading-relaxed text-[#A5AAA5] sm:text-[15px]">
              {project.description}
            </p>

            {/* Tech Tags */}
            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#527C69]/40 bg-[#080B0A]/80 px-3 py-1 text-xs font-medium text-[#A5AAA5]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-[#C6A66B] to-[#DFC38C] px-5 py-2.5 text-xs font-semibold text-[#080B0A] shadow-[0_0_20px_rgba(198,166,107,0.28)] transition-all hover:-translate-y-0.5 sm:text-sm"
              >
                <span>View Project</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => handleUnconfiguredAction('Project URL')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-gradient-to-r from-[#C6A66B] to-[#DFC38C] px-5 py-2.5 text-xs font-semibold text-[#080B0A] shadow-[0_0_20px_rgba(198,166,107,0.24)] transition-all hover:-translate-y-0.5 sm:text-sm"
              >
                <span>View Project</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </button>
            )}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[#C6A66B]/40 bg-[#080B0A]/85 px-5 py-2.5 text-xs font-medium text-[#F5F2EA] transition-all hover:border-[#C6A66B] hover:text-[#C6A66B] sm:text-sm"
              >
                <Github className="h-4 w-4" />
                <span>GitHub Repository</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => handleUnconfiguredAction('GitHub Repository')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#C6A66B]/40 bg-[#080B0A]/85 px-5 py-2.5 text-xs font-medium text-[#F5F2EA] transition-all hover:border-[#C6A66B] hover:text-[#C6A66B] sm:text-sm"
              >
                <Github className="h-4 w-4" />
                <span>GitHub Repository</span>
              </button>
            )}
          </div>
        </div>

        {/* Screenshot Showcase Column */}
        <div
          className={`flex items-center justify-center bg-[#080B0A]/55 p-6 sm:p-8 lg:col-span-6 lg:p-10 ${
            reversed ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <div className="group w-full overflow-hidden rounded-lg border border-[#C6A66B]/25 bg-[#0A100D] shadow-[0_20px_50px_rgba(0,0,0,0.6),0_0_32px_rgba(82,124,105,0.12)] transition-transform duration-500 hover:scale-[1.01]">
            {/* Browser Chrome Bar */}
            <div className="flex items-center justify-between border-b border-[#C6A66B]/15 bg-[#101713] px-3.5 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#C6A66B]/45" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#527C69]/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#A5AAA5]/30" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A5AAA5]">
                {project.isPlaceholder ? 'PROJECT PREVIEW SLOT' : project.title}
              </span>
              <span className="w-8" />
            </div>

            {/* Screenshot or Clean Wireframe Placeholder */}
            {project.screenshotUrl ? (
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#080B0A]">
                <img
                  src={project.screenshotUrl}
                  alt={project.screenshotAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            ) : (
              <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_center,rgba(82,124,105,0.18)_0%,rgba(8,11,10,0.96)_72%)] p-6 text-center">
                <div className="bg-luxury-grid pointer-events-none absolute inset-0 opacity-40" />
                <div className="relative z-10 flex flex-col items-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-[#C6A66B]/40 bg-[#101713]/90 text-[#C6A66B]">
                    <ImageIcon className="h-5 w-5" />
                  </div>
                  <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-[#C6A66B]">
                    {project.tierLabel}
                  </p>
                  <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#A5AAA5]">
                    Supply your actual project screenshot in{' '}
                    <code className="text-[#F5F2EA]">public/images/</code> and set{' '}
                    <code className="text-[#F5F2EA]">screenshotUrl</code> in{' '}
                    <code className="text-[#F5F2EA]">portfolioData.ts</code>.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects({ onNotice }: ProjectsProps) {
  const { internship, projects } = portfolioData;

  return (
    <section
      id="work"
      className="relative scroll-mt-16 overflow-hidden bg-[#101713]/30 py-20 sm:py-24 lg:py-28"
    >
      <div className="gold-hairline absolute inset-x-0 top-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-[#C6A66B]">
            SELECTED WORKS
          </p>
          <div className="mt-3 flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-px w-12 bg-[#C6A66B]/40" />
            <span className="h-2 w-2 rotate-45 bg-[#C6A66B]" />
            <span className="h-px w-12 bg-[#C6A66B]/40" />
          </div>

          <h2 className="mt-4 font-serif text-[clamp(2.25rem,4.8vw,3.75rem)] font-medium leading-tight text-[#F5F2EA]">
            Ideas Into <span className="gold-gradient-text font-semibold">Intelligence.</span>
          </h2>
          <p className="mt-3 text-sm text-[#A5AAA5] sm:text-base">
            Exploring technology through practical AI-powered applications.
          </p>
        </motion.div>

        {/* Internship Highlight Card */}
        <motion.div
          id="experience"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="luxury-panel relative mt-12 scroll-mt-24 rounded-lg p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-[#C6A66B]/45 bg-[#080B0A] text-[#C6A66B]">
                <Briefcase className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#C6A66B]">
                  {internship.eyebrow}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-[#F5F2EA] sm:text-3xl">
                  {internship.role}
                </h3>
                <p className="mt-1 text-sm text-[#A5AAA5]">
                  Company:{' '}
                  <span className="font-medium text-[#F5F2EA]">{internship.company}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="rounded-md border border-[#C6A66B]/30 bg-[#080B0A]/80 px-4 py-2">
                <span className="block font-mono text-[10px] uppercase tracking-widest text-[#A5AAA5]">
                  COMPANY
                </span>
                <span className="text-sm font-medium text-[#C6A66B]">{internship.company}</span>
              </div>
              <div className="rounded-md border border-[#527C69]/40 bg-[#080B0A]/80 px-4 py-2">
                <span className="block font-mono text-[10px] uppercase tracking-widest text-[#A5AAA5]">
                  TYPE
                </span>
                <span className="text-sm font-medium text-[#F5F2EA]">{internship.type}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Two Large Alternating Project Showcases */}
        <div className="mt-10 space-y-10">
          {projects.map((project, idx) => (
            <ProjectCard
              key={project.number}
              project={project}
              reversed={idx % 2 === 1}
              onNotice={onNotice}
            />
          ))}
        </div>

        {/* Subtle Note on Editable Placeholders */}
        <div className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-[#A5AAA5]/80">
          <FolderGit2 className="h-3.5 w-3.5 text-[#C6A66B]/70" />
          <span>
            Project showcases preserve editable slots in{' '}
            <code className="text-[#C6A66B]">src/data/portfolioData.ts</code> until verified project details are supplied.
          </span>
        </div>
      </div>
    </section>
  );
}
