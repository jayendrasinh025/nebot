import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Eye } from 'lucide-react';
import { SELECTED_PROJECTS, ProjectItem } from '@/src/config/siteConfig';
import { SectionHeader } from '@/src/components/ui/section-header';
import { Button } from '@/src/components/ui/button';
import { ProjectModal } from '@/src/components/ProjectModal';

export const SelectedWork: React.FC = () => {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setImageErrors((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative py-24 sm:py-32 lg:py-40 px-4 sm:px-6 lg:px-8 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1280px]">
        <SectionHeader
          label="01 / SELECTED WORK"
          headline={
            <span id="work-heading">
              Digital experiences,{' '}
              <span className="italic text-white/72">made with intention.</span>
            </span>
          }
          supportingText="A selection of digital experiences crafted for businesses and brands across different industries."
        />

        {/* Alternating Editorial Project Showcases */}
        <div className="mt-16 sm:mt-24 space-y-24 sm:space-y-32 lg:space-y-40">
          {SELECTED_PROJECTS.map((project, index) => {
            const isEven = index % 2 === 1;
            const hasError = imageErrors[project.id];

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-90px' }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Visual Preview Column (7 cols on desktop) */}
                <div
                  className={`lg:col-span-7 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveProject(project)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveProject(project);
                      }
                    }}
                    aria-label={`Inspect ${project.title} project preview`}
                    className="group relative overflow-hidden rounded-2xl border border-white/15 bg-[#001a29] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                  >
                    {/* Subtle Browser Header Bar */}
                    <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#001521]/90 text-xs text-white/55">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-white/25" />
                        <span className="h-2 w-2 rounded-full bg-white/25" />
                        <span className="h-2 w-2 rounded-full bg-white/25" />
                      </div>
                      <span className="font-mono text-[11px] text-white/60 truncate max-w-[200px] sm:max-w-xs">
                        {project.displayUrl}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-white/70 group-hover:text-white transition-colors">
                        <Eye className="h-3 w-3" />
                        <span className="hidden sm:inline">Preview</span>
                      </span>
                    </div>

                    {/* Visual Media Slot */}
                    {project.customPreviewType === 'sunrelief-composite' && !hasError ? (
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#fffdf9] via-[#fff7e2] to-[#eef4fb] p-5 sm:p-8 flex flex-col justify-between transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]">
                        {/* Authentic Sun Relief Brand Header */}
                        <div className="flex items-start justify-between gap-4 border-b border-slate-200/80 pb-4">
                          <div>
                            <div className="text-[10px] sm:text-xs font-semibold tracking-[0.16em] text-[#123B75]">
                              SUN RELIEF ICE CREAM · GUJARAT
                            </div>
                            <h4 className="mt-1 font-display text-2xl sm:text-3xl md:text-4xl text-slate-900 leading-none">
                              Naturally Delicious Ice Creams
                            </h4>
                          </div>
                          <span className="text-[11px] font-medium text-[#E94B35] whitespace-nowrap shrink-0">
                            Real Milk Offerings
                          </span>
                        </div>

                        {/* Genuine Product Photography Triad from sunrelieficecream.in */}
                        <div className="my-auto py-3 grid grid-cols-3 gap-3 sm:gap-5 items-center">
                          {(project.secondaryImages || []).map((imgUrl, i) => (
                            <div
                              key={imgUrl}
                              className="rounded-xl bg-white shadow-sm border border-slate-200/70 p-2 sm:p-3 flex flex-col items-center"
                            >
                              <img
                                src={imgUrl}
                                alt={`${project.title} authentic product ${i + 1}`}
                                loading="lazy"
                                referrerPolicy="no-referrer"
                                onError={() => handleImageError(project.id)}
                                className="h-24 sm:h-36 md:h-40 w-full object-contain"
                              />
                              <span className="mt-1.5 text-[10px] sm:text-xs text-slate-700 font-medium truncate max-w-full">
                                {i === 0
                                  ? 'Butter Scotch Cone'
                                  : i === 1
                                  ? 'Choco Bar Candy'
                                  : 'Family Pack Tub'}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-200/80">
                          <span>Cones · Candies · Family Packs · Shrikhand</span>
                          <span className="font-medium text-[#123B75]">
                            sunrelieficecream.in
                          </span>
                        </div>
                      </div>
                    ) : !hasError ? (
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#001521]">
                        <img
                          src={project.screenshotUrl}
                          alt={`${project.title} — ${project.category} live website preview`}
                          loading={index === 0 ? 'eager' : 'lazy'}
                          referrerPolicy="no-referrer"
                          onError={() => handleImageError(project.id)}
                          className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#001521]/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        />
                      </div>
                    ) : (
                      /* Resilient Fallback Container */
                      <div className="aspect-[16/10] w-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#002b42] to-[#001724]">
                        <span className="text-xs tracking-[0.2em] text-white/50">
                          {project.industry}
                        </span>
                        <p className="mt-2 font-display text-3xl text-white">
                          {project.title}
                        </p>
                        <p className="mt-1 text-xs text-white/60">
                          {project.displayUrl}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Editorial Details Column (5 cols on desktop) */}
                <div
                  className={`lg:col-span-5 flex flex-col items-start ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  {/* Clean Unboxed Metadata with Typographic Separators */}
                  <div className="flex flex-wrap items-center gap-2 text-xs tracking-[0.14em] text-[hsl(var(--muted-foreground))] tabular-nums">
                    <span className="text-white font-medium">{project.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.industry}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                  </div>

                  {/* Ownership / Concept Distinction */}
                  <div className="mt-2 text-xs text-white/65">
                    {project.isConcept ? (
                      <span className="text-amber-200/90">
                        Independent Design Reference / Concept
                      </span>
                    ) : (
                      <span>Client Project · Developed by Nexbot</span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-4xl sm:text-5xl text-white font-normal tracking-tight leading-[1.05]">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-base sm:text-[17px] text-[hsl(var(--muted-foreground))] leading-relaxed">
                    {project.description}
                  </p>

                  {/* Unboxed Scope Highlights */}
                  <div className="mt-6 pt-5 border-t border-white/10 w-full">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-white/70">
                      {project.deliverables.map((item, i) => (
                        <React.Fragment key={item}>
                          <span>{item}</span>
                          {i < project.deliverables.length - 1 && (
                            <span aria-hidden="true" className="text-white/30">
                              /
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {/* Project Actions */}
                  <div className="mt-8 flex flex-wrap items-center gap-3.5">
                    <Button variant="default" asChild>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>View Live Website</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </Button>

                    <Button
                      variant="glass"
                      onClick={() => setActiveProject(project)}
                    >
                      <Eye className="h-4 w-4 text-white/75" />
                      <span>Project Details</span>
                    </Button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Interactive Project Preview Dialog */}
      <ProjectModal
        project={activeProject}
        open={Boolean(activeProject)}
        onOpenChange={(open) => {
          if (!open) setActiveProject(null);
        }}
      />
    </section>
  );
};
