import React, { useState } from 'react';
import { ExternalLink, Globe, Image as ImageIcon, ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '@/src/config/siteConfig';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/src/components/ui/dialog';
import { Button } from '@/src/components/ui/button';

interface ProjectModalProps {
  project: ProjectItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  open,
  onOpenChange,
}) => {
  const [viewMode, setViewMode] = useState<'visual' | 'live'>('visual');

  if (!project) return null;

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) setViewMode('visual');
        onOpenChange(nextOpen);
      }}
    >
      <DialogContent className="max-w-5xl bg-[#001f30]/95 border-white/15 text-white p-6 sm:p-9">
        <DialogHeader className="pr-10">
          {/* Unboxed clean metadata line */}
          <div className="flex flex-wrap items-center gap-2 text-xs tracking-[0.14em] text-[hsl(var(--muted-foreground))] tabular-nums">
            <span className="text-white/90 font-medium">{project.number}</span>
            <span aria-hidden="true">·</span>
            <span>{project.industry}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className={project.isConcept ? 'text-amber-200/90' : 'text-white/80'}>
              {project.ownershipLabel}
            </span>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <DialogTitle className="text-3xl sm:text-5xl font-display tracking-tight text-white">
                {project.title}
              </DialogTitle>
              <DialogDescription className="mt-2 max-w-2xl text-sm sm:text-base text-[hsl(var(--muted-foreground))]">
                {project.description}
              </DialogDescription>
            </div>

            {/* Interactive View Switcher (Functional Segmented Buttons) */}
            <div className="flex items-center gap-1 p-1 rounded-lg bg-white/[0.06] border border-white/10 self-start sm:self-auto shrink-0">
              <button
                type="button"
                onClick={() => setViewMode('visual')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'visual'
                    ? 'bg-white text-[#001f30]'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                <ImageIcon className="h-3.5 w-3.5" />
                <span>Visual Preview</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('live')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'live'
                    ? 'bg-white text-[#001f30]'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                <Globe className="h-3.5 w-3.5" />
                <span>Live Embed</span>
              </button>
            </div>
          </div>
        </DialogHeader>

        {/* Browser Frame Preview Area */}
        <div className="overflow-hidden rounded-xl border border-white/15 bg-[#001420]">
          {/* Browser Top Chrome */}
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-[#001826] text-xs text-white/60">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            </div>
            <div className="truncate max-w-[240px] sm:max-w-md font-mono text-[11px] text-white/70">
              {project.url}
            </div>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-white/80 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>Open</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {viewMode === 'live' ? (
            <div className="relative w-full h-[420px] sm:h-[500px] bg-white">
              <iframe
                src={project.url}
                title={`${project.title} Live Website Preview`}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
          ) : project.customPreviewType === 'sunrelief-composite' ? (
            <div className="p-6 sm:p-8 bg-gradient-to-br from-[#fffdf7] via-[#fff9eb] to-[#f4f7fb] text-slate-900">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
                <div>
                  <p className="text-xs tracking-[0.16em] text-[#123B75] font-semibold">
                    SUN RELIEF ICE CREAM · GUJARAT, INDIA
                  </p>
                  <h4 className="mt-1 font-display text-2xl sm:text-3xl text-slate-900">
                    Naturally Delicious Ice Creams from Gujarat
                  </h4>
                </div>
                <span className="text-xs text-slate-500">
                  Genuine Product Photography from sunrelieficecream.in
                </span>
              </div>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {(project.secondaryImages || [project.screenshotUrl]).map(
                  (imgSrc, idx) => (
                    <div
                      key={imgSrc}
                      className="overflow-hidden rounded-lg border border-slate-200 bg-white p-3 flex flex-col justify-between"
                    >
                      <img
                        src={imgSrc}
                        alt={`${project.title} product showcase ${idx + 1}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-48 object-contain mx-auto"
                      />
                      <p className="mt-2 text-center text-xs text-slate-600 font-medium">
                        {idx === 0
                          ? 'Butter Scotch Crispy Cone'
                          : idx === 1
                          ? 'Signature Choco Candy'
                          : 'Family Celebration Pack'}
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>
          ) : (
            <div className="relative w-full max-h-[480px] overflow-y-auto bg-[#001420]">
              <img
                src={project.screenshotUrl}
                alt={`${project.title} — ${project.category} live website preview`}
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover object-top"
              />
            </div>
          )}
        </div>

        {/* Project Context & Deliverables */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2 border-t border-white/10">
          <div className="md:col-span-7 space-y-2">
            <h4 className="text-xs tracking-[0.18em] text-white/60">
              PROJECT CONTEXT
            </h4>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed">
              {project.extendedOverview}
            </p>
            {project.isConcept && (
              <p className="text-xs text-amber-200/85 pt-1">
                Note: This showcase is presented as an independent design reference and concept study.
              </p>
            )}
          </div>

          <div className="md:col-span-5 space-y-2">
            <h4 className="text-xs tracking-[0.18em] text-white/60">
              FOCUS AREAS
            </h4>
            <ul className="space-y-1.5 text-sm text-[hsl(var(--muted-foreground))]">
              {project.deliverables.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-white/50 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Modal Footer CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
          <span className="text-xs text-[hsl(var(--muted-foreground))]">
            Live URL: <span className="text-white/85">{project.url}</span>
          </span>
          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <Button
              variant="default"
              asChild
              className="w-full sm:w-auto"
            >
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>View Live Website</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
