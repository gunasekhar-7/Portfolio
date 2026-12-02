import React, { useState } from 'react';
import { portfolioData, Project } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import { Code2, ArrowRight, Filter, Search, X } from 'lucide-react';

export const ProjectsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Featured');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = [
    'Featured',
    'All',
    'AI & ML',
    'Autonomous Agents',
    'Enterprise Systems',
    'Full-Stack & Cloud'
  ];

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProjects = portfolioData.projects.filter((p) => {
    const matchesCategory =
      selectedCategory === 'All'
        ? true
        : selectedCategory === 'Featured'
          ? Boolean(p.featured)
          : p.category === selectedCategory;

    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    return (
      p.title.toLowerCase().includes(normalizedQuery) ||
      p.subtitle.toLowerCase().includes(normalizedQuery) ||
      p.summary.toLowerCase().includes(normalizedQuery) ||
      p.tags.some((t) => t.toLowerCase().includes(normalizedQuery))
    );
  });

  return (
    <section id="projects" className="w-full max-w-7xl mx-auto px-gutter py-24">
      {/* SECTION HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="h-2 w-2 rounded-full bg-secondary"></span>
            <span className="font-mono text-xs text-secondary uppercase tracking-widest font-semibold">
              02 // CURATED WORK & PRODUCTION REPOSITORIES
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-text-primary tracking-tight">
            Selected Architectural Projects & AI Systems
          </h2>
        </div>
        <p className="text-on-surface-variant text-sm sm:text-base max-w-md">
          Autonomous agents, deep predictive networks, and high-concurrency microservice architectures built for production environments.
        </p>
      </div>

      {/* CATEGORY FILTER TABS & SEARCH */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10 pb-4 border-b border-border-glass">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 text-xs font-mono text-text-muted mr-2">
            <Filter className="w-3.5 h-3.5" />
            <span>FILTER:</span>
          </div>
          {categories.map((cat) => {
            const count = cat === 'All'
              ? portfolioData.projects.length
              : cat === 'Featured'
                ? portfolioData.projects.filter((p) => Boolean(p.featured)).length
                : portfolioData.projects.filter((p) => p.category === cat).length;
            const isActive = selectedCategory === cat;

            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl font-mono text-xs uppercase tracking-wide transition-[color,background-color,border-color,box-shadow] duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-text-primary text-surface-base font-bold shadow-glass border border-text-primary'
                    : 'bg-surface-container-low/80 text-text-secondary hover:text-text-primary hover:bg-surface-container border border-border-glass'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search className="w-3.5 h-3.5 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              const val = e.target.value;
              setSearchQuery(val);
              if (val.trim() && selectedCategory === 'Featured') {
                setSelectedCategory('All');
              }
            }}
            placeholder="Search all 31 repos, stack..."
            aria-label="Search projects"
            className="w-full pl-9 pr-8 py-2 rounded-xl bg-surface-container-low/80 border border-border-glass text-text-primary placeholder:text-text-muted font-mono text-xs focus:outline-none focus:border-secondary transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary p-0.5 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* ASYMMETRIC BENTO PROJECT GRID */}
      {filteredProjects.length === 0 ? (
        <div className="p-10 rounded-2xl bg-surface-container-low/70 border border-border-glass luxury-card text-center space-y-2">
          <p className="font-mono text-sm text-text-secondary">
            No matching projects found for "{searchQuery}" in {selectedCategory}.
          </p>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="font-mono text-xs text-secondary hover:underline cursor-pointer"
          >
            [ Reset Filters ]
          </button>
        </div>
      ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-surface-container-low/80 hover:bg-surface-container/95 border border-border-glass hover:border-border-glass-hover backdrop-blur-xl luxury-card transition-[transform,background-color,border-color,box-shadow] duration-300 group hover:-translate-y-1"
          >
            <div className="space-y-4">
              {/* Card Meta Header */}
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className={`px-3 py-1 rounded-full font-mono text-[11px] uppercase font-medium border ${
                  project.featured
                    ? 'bg-champagne/10 border-champagne/30 text-champagne'
                    : 'bg-secondary/10 border-secondary/20 text-secondary'
                }`}>
                  {project.metricBadge}
                </span>
                <span className="font-mono text-[11px] text-text-muted tabular-nums">
                  {project.year} // {project.status}
                </span>
              </div>

              {/* Title & Subtitle */}
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-text-primary group-hover:text-secondary transition-colors leading-snug">
                  {project.title}
                </h3>
                <p className="font-mono text-[11px] text-primary/90 mt-1">
                  {project.subtitle}
                </p>
                <p className="text-sm text-on-surface-variant mt-3 leading-relaxed">
                  {project.summary}
                </p>
              </div>

              {/* Tech Chips */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md bg-surface-container-high/90 border border-border-glass text-text-secondary font-mono text-xs"
                  >
                    {tag}
                  </span>
                ))}
                {project.tags.length > 4 && (
                  <span className="px-2 py-1 rounded-md bg-surface-container text-text-muted font-mono text-xs">
                    +{project.tags.length - 4}
                  </span>
                )}
              </div>

              {/* Inline Telemetry Visual */}
              {project.metricProgress && (
                <div className="p-3.5 rounded-xl bg-surface-container-lowest/90 border border-border-glass mt-3">
                  <div className="flex justify-between items-center text-xs font-mono text-text-muted mb-2 gap-2">
                    <span className="uppercase truncate">{project.metricLabel || 'SYSTEM BENCHMARK'}</span>
                    <span className="text-secondary font-semibold tabular-nums shrink-0">{project.metricScore}</span>
                  </div>
                  <div className="w-full bg-surface-container-high h-1 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-primary-container to-secondary h-full rounded-full transition-transform duration-500"
                      style={{ width: `${project.metricProgress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Action Vectors */}
            <div className="flex items-center justify-between pt-5 mt-6 border-t border-border-glass">
              <button
                onClick={() => setActiveProject(project)}
                className="inline-flex items-center gap-1 font-mono text-xs text-secondary hover:text-text-primary font-semibold transition-colors group-hover:translate-x-0.5 cursor-pointer"
              >
                <span>[ View Architecture ]</span>
                <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
              </button>

              <div className="flex items-center gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-text-muted hover:text-champagne transition-colors"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>[ Repo ]</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      )}

      {selectedCategory === 'Featured' && (
        <div className="mt-10 flex justify-center">
          <button
            onClick={() => setSelectedCategory('All')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-surface-container/90 hover:bg-surface-container-high border border-border-glass hover:border-secondary/40 text-secondary font-mono text-xs uppercase tracking-wider luxury-card transition-[border-color,background-color] duration-200 cursor-pointer"
          >
            <span>Explore All {portfolioData.projects.length} Repositories</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Architecture Deep Dive Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
};
