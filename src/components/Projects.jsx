import React, { useEffect, useState } from 'react';
import { ExternalLink, Eye, FolderCode, X } from 'lucide-react';
import { PROJECTS_DATA } from '../data/projects';

const FILTER_TABS = ['All', 'React.js', 'Tailwind CSS', 'HTML & JS'];

function ProjectVisualPreview({ project, tall = false }) {
  const heightClass = tall ? 'h-56 sm:h-64' : 'h-48';

  switch (project.themeVariant) {
    case 'obsidian-gold':
      return (
        <div
          className={`${heightClass} p-5 bg-[#152227] border-b border-[#34474C] flex flex-col justify-between relative overflow-hidden`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold tracking-[0.18em] text-[#62D9D4]">
              {project.previewBadge}
            </span>
            <span className="w-2 h-2 rounded-full bg-[#62D9D4]" aria-hidden="true" />
          </div>
          <div>
            <p className="font-display text-xl font-bold tracking-wide text-white">
              {project.previewHeadline}
            </p>
            <p className="text-xs text-[#C5D8DA] mt-1">{project.previewSubline}</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {project.previewItems.map((item) => (
              <span
                key={item}
                className="text-[11px] px-2.5 py-1 rounded bg-[#213238] border border-[#62D9D4]/30 text-[#C5D8DA]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      );

    case 'noir-oud':
      return (
        <div
          className={`${heightClass} p-5 bg-[#162429] border-b border-[#34474C] flex flex-col justify-between relative overflow-hidden`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold tracking-[0.18em] text-[#62D9D4]">
              {project.previewBadge}
            </span>
            <span className="text-[11px] uppercase tracking-wider text-[#C5D8DA]/80">
              100 ML
            </span>
          </div>
          <div className="border-l-2 border-[#62D9D4] pl-3.5">
            <p className="font-display text-xl font-bold tracking-wide text-white">
              {project.previewHeadline}
            </p>
            <p className="text-xs text-[#C5D8DA] mt-1">{project.previewSubline}</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {project.previewItems.map((item) => (
              <span
                key={item}
                className="text-[11px] px-2.5 py-1 rounded bg-[#213238] border border-[#62D9D4]/30 text-[#C5D8DA]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      );

    case 'heritage-tailor':
      return (
        <div
          className={`${heightClass} p-5 bg-[#162321] border-b border-[#34474C] flex flex-col justify-between relative overflow-hidden`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold tracking-[0.18em] text-[#62D9D4]">
              {project.previewBadge}
            </span>
            <span className="text-[11px] text-[#C5D8DA]">Custom Fit</span>
          </div>
          <div>
            <p className="font-display text-xl font-bold tracking-wide text-white">
              {project.previewHeadline}
            </p>
            <p className="text-xs text-[#C5D8DA] mt-1">{project.previewSubline}</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {project.previewItems.map((item) => (
              <span
                key={item}
                className="text-[11px] px-2.5 py-1 rounded bg-[#1e302d] border border-[#62D9D4]/30 text-[#C5D8DA]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      );

    case 'academic-form':
      return (
        <div
          className={`${heightClass} p-5 bg-[#15252c] border-b border-[#34474C] flex flex-col justify-between relative overflow-hidden`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold tracking-[0.18em] text-[#62D9D4]">
              {project.previewBadge}
            </span>
            <span className="text-[11px] text-[#62D9D4]">Validated Form</span>
          </div>
          <div>
            <p className="font-display text-xl font-bold tracking-wide text-white">
              {project.previewHeadline}
            </p>
            <p className="text-xs text-[#C5D8DA] mt-1">{project.previewSubline}</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {project.previewItems.map((item) => (
              <span
                key={item}
                className="text-[11px] px-2.5 py-1 rounded bg-[#1d313a] border border-[#62D9D4]/30 text-[#C5D8DA]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      );

    default:
      return (
        <div
          className={`${heightClass} p-5 bg-[#152227] border-b border-[#34474C] flex flex-col justify-between relative overflow-hidden`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold tracking-[0.18em] text-[#62D9D4]">
              {project.previewBadge}
            </span>
            <span className="text-[11px] text-[#62D9D4]">Live Filter</span>
          </div>
          <div>
            <p className="font-display text-xl font-bold tracking-wide text-white">
              {project.previewHeadline}
            </p>
            <p className="text-xs text-[#C5D8DA] mt-1">{project.previewSubline}</p>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {project.previewItems.map((item) => (
              <span
                key={item}
                className="text-[11px] text-center px-2 py-1 rounded bg-[#213238] border border-[#34474C] text-[#C5D8DA] truncate"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      );
  }
}

export default function Projects({ onNavigate }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'HTML & JS') {
      return project.tags.includes('HTML5') || project.tags.includes('JavaScript');
    }
    return project.tags.includes(activeFilter);
  });

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const goToContact = () => {
    setSelectedProject(null);
    if (onNavigate) {
      onNavigate('contact');
    } else {
      const contactEl = document.getElementById('contact');
      if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="reveal-section py-20 sm:py-24 px-5 sm:px-8 border-t border-[#34474C]/60"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#62D9D4] mb-2">
              SELECTED WORK
            </p>
            <h2
              id="projects-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight"
            >
              Projects
            </h2>
            <p className="mt-3 text-[#C5D8DA] text-base leading-relaxed">
              Featured live websites and frontend builds crafted with structured layouts, responsive components, and clean visual hierarchy.
            </p>
          </div>

          <div role="tablist" aria-label="Filter projects by technology" className="flex flex-wrap gap-2">
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#62D9D4] ${
                    isSelected
                      ? 'bg-[#62D9D4] text-[#18252A] font-semibold'
                      : 'bg-[#213238] border border-[#34474C] text-[#C5D8DA] hover:border-[#62D9D4] hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => {
            const hasLiveLink = project.liveUrl && project.liveUrl !== '#';
            const hasSourceLink = project.sourceUrl && project.sourceUrl !== '#';

            return (
              <article
                key={project.id}
                className="group rounded-2xl bg-[#213238] border border-[#34474C] hover:border-[#62D9D4] transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <ProjectVisualPreview project={project} />

                  <div className="p-6">
                    <p className="text-xs font-medium text-[#62D9D4] mb-1">
                      {project.subtitle}
                    </p>
                    <h3 className="font-display text-xl font-bold text-white group-hover:text-[#62D9D4] transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#C5D8DA] leading-relaxed">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2.5 py-1 rounded-md bg-[#18252A] border border-[#34474C] text-[#C5D8DA]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 bg-[#18252A]/60 border-t border-[#34474C] flex items-center justify-between gap-3">
                  {hasLiveLink ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#62D9D4] hover:text-[#7ce5e0] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#62D9D4] rounded"
                    >
                      <span>Live Website</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#62D9D4] hover:text-[#7ce5e0] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#62D9D4] rounded"
                    >
                      <Eye className="w-4 h-4" />
                      <span>Quick Preview</span>
                    </button>
                  )}

                  {hasSourceLink ? (
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-[#62D9D4] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#62D9D4] rounded"
                    >
                      <FolderCode className="w-4 h-4" />
                      <span>Source Code</span>
                    </a>
                  ) : hasLiveLink ? (
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C5D8DA] hover:text-[#62D9D4] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#62D9D4] rounded"
                    >
                      <Eye className="w-4 h-4" />
                      <span>Details</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={goToContact}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C5D8DA] hover:text-[#62D9D4] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#62D9D4] rounded"
                    >
                      <FolderCode className="w-4 h-4" />
                      <span>Request Demo</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl bg-[#213238] border border-[#34474C] overflow-hidden shadow-2xl"
          >
            <div className="relative">
              <ProjectVisualPreview project={selectedProject} tall />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-[#18252A]/90 border border-[#34474C] text-white hover:border-[#62D9D4] hover:text-[#62D9D4] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#62D9D4]">
                {selectedProject.subtitle}
              </p>
              <h3
                id="project-modal-title"
                className="mt-1 font-display text-2xl font-bold text-white"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#C5D8DA] leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/80 mb-2">
                  Key Highlights
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.previewItems.map((item) => (
                    <span
                      key={item}
                      className="text-xs px-3 py-1.5 rounded-lg bg-[#18252A] border border-[#34474C] text-[#C5D8DA]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/80 mb-2">
                  Technologies Used
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-md bg-[#18252A] border border-[#62D9D4]/30 text-[#62D9D4]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#34474C] flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2.5 rounded-lg border border-[#34474C] text-sm font-medium text-[#C5D8DA] hover:text-white hover:border-[#62D9D4] transition-colors cursor-pointer"
                >
                  Close
                </button>
                {selectedProject.liveUrl && selectedProject.liveUrl !== '#' ? (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#62D9D4] text-[#18252A] text-sm font-semibold hover:bg-[#7ce5e0] transition-colors"
                  >
                    <span>Visit Live Site</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={goToContact}
                    className="px-5 py-2.5 rounded-lg bg-[#62D9D4] text-[#18252A] text-sm font-semibold hover:bg-[#7ce5e0] transition-colors cursor-pointer"
                  >
                    Inquire About This Build
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
