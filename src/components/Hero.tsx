import React, { Suspense, lazy } from 'react';
import { portfolioData } from '../data/portfolioData';
import { ArrowDown, Download, Terminal, Cpu, Sparkles } from 'lucide-react';

const ThreeScene = lazy(() =>
  import('./ThreeScene').then((mod) => ({ default: mod.ThreeScene }))
);

interface HeroProps {
  onOpenTerminal?: () => void;
  onOpenResumeModal?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenTerminal, onOpenResumeModal }) => {
  return (
    <section id="about" className="relative w-full max-w-7xl mx-auto px-gutter pt-8 pb-16">
      {/* SYSTEM TELEMETRY STRIP */}
      <div className="flex flex-wrap items-center justify-between gap-space-sm mb-space-xl">
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-surface-container-low/90 border border-border-glass backdrop-blur-xl shadow-luxury">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
          </span>
          <span className="font-mono text-[11px] text-text-secondary uppercase tracking-wider font-medium">
            {portfolioData.personal.roles.join(' // ')}
          </span>
        </div>

        <div className="hidden md:flex items-center gap-4 font-mono text-xs text-text-muted tabular-nums">
          <span>LATENCY: <span className="text-text-secondary">{portfolioData.telemetry.latency}</span></span>
          <span className="text-border-glass">•</span>
          <span>STACK: <span className="text-text-secondary">{portfolioData.telemetry.stackRuntime.split('/')[0]}</span></span>
          <span className="text-border-glass">•</span>
          <span className="text-champagne font-medium">{portfolioData.telemetry.version}</span>
        </div>
      </div>

      {/* MAIN HEADLINE & SUBTITLE */}
      <div className="space-y-6 max-w-4xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-champagne/[0.08] border border-champagne/25 text-champagne font-mono text-xs tracking-wide">
          <Sparkles className="w-3.5 h-3.5" />
          <span>GUNASEKHAR DONKANA — PORTFOLIO 2026</span>
        </div>

        <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-tight text-text-primary leading-[1.06]">
          ENGINEERING{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-text-primary via-secondary to-primary">
            INTELLIGENCE
          </span>{' '}
          INTO SCALABLE SYSTEMS
        </h1>

        <p className="text-base sm:text-lg text-on-surface-variant max-w-3xl leading-relaxed">
          {portfolioData.personal.bioShort}
        </p>

        {/* CTA CLUSTER */}
        <div className="pt-2 flex flex-wrap items-center gap-3.5">
          <a
            href="#projects"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-text-primary hover:bg-secondary text-surface-base font-semibold text-sm shadow-luxury transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <span>Explore Projects ({portfolioData.projects.length})</span>
            <ArrowDown className="w-4 h-4" />
          </a>

          <button
            onClick={onOpenResumeModal}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-surface-container/90 hover:bg-surface-container-high border border-border-glass hover:border-champagne/40 backdrop-blur-xl text-text-primary font-semibold text-sm luxury-card transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 cursor-pointer"
          >
            <Download className="w-4 h-4 text-champagne" />
            <span>Download Full CV (PDF)</span>
          </button>

          {onOpenTerminal && (
            <button
              onClick={onOpenTerminal}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-surface-container-low/90 hover:bg-surface-container border border-border-glass hover:border-secondary/40 text-secondary font-mono text-xs transition-[border-color,background-color] duration-200 cursor-pointer"
            >
              <Terminal className="w-4 h-4" />
              <span>Interactive CLI</span>
            </button>
          )}
        </div>
      </div>

      {/* 3D INTERACTIVE HERO STAGE WITH LAYERED TELEMETRY */}
      <div className="relative w-full mt-12 rounded-2xl bg-surface-raised/80 border border-border-glass backdrop-blur-2xl luxury-card overflow-hidden group">
        {/* Background ambient radial gradients */}
        <div className="absolute -top-12 left-1/4 w-96 h-96 bg-primary-container/12 rounded-full blur-[110px] pointer-events-none" />
        <div className="absolute -bottom-12 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[110px] pointer-events-none" />

        {/* 3D Scene Viewport (Lazy-Loaded) */}
        <div className="w-full h-[420px] sm:h-[520px] bg-transparent mx-auto relative z-10">
          <Suspense
            fallback={
              <div className="w-full h-full flex items-center justify-center">
                <div className="flex flex-col items-center gap-3 text-center">
                  <div className="w-16 h-16 rounded-full border border-secondary/30 border-t-secondary animate-spin" />
                  <span className="font-mono text-xs text-text-muted uppercase tracking-wider">
                    Initializing 3D Neural Core...
                  </span>
                </div>
              </div>
            }
          >
            <ThreeScene className="w-full h-full" />
          </Suspense>
        </div>

        {/* OVERLAID ARCHITECTURAL METADATA HUD */}
        <div className="absolute top-4 left-4 z-20 pointer-events-none hidden sm:block">
          <div className="px-3.5 py-2 rounded-xl bg-surface-base/85 border border-border-glass backdrop-blur-md shadow-glass">
            <div className="flex items-center gap-1.5 text-text-muted font-mono text-[10px] uppercase">
              <Cpu className="w-3 h-3 text-secondary" />
              <span>NEURAL_TOPOLOGY_VIEWER</span>
            </div>
            <p className="font-mono text-xs text-secondary font-semibold tracking-tight mt-0.5">
              STATE: {portfolioData.telemetry.productionState}
            </p>
          </div>
        </div>

        <div className="absolute bottom-4 right-4 z-20 pointer-events-none hidden sm:block">
          <div className="px-3.5 py-2 rounded-xl bg-surface-base/85 border border-border-glass backdrop-blur-md text-right shadow-glass">
            <p className="font-mono text-[10px] text-text-muted uppercase">SPATIAL_COORDINATES</p>
            <p className="font-mono text-xs text-champagne font-medium tracking-tight mt-0.5">
              {portfolioData.personal.coordinates}
            </p>
          </div>
        </div>

        <div className="absolute bottom-4 left-4 z-20 pointer-events-none hidden sm:flex items-center gap-2">
          <div className="px-3 py-1.5 rounded-xl bg-surface-base/85 border border-border-glass backdrop-blur-md font-mono text-[11px] text-text-secondary">
            <span className="text-secondary font-semibold">DRAG & SCROLL</span> to rotate 3D neural core
          </div>
        </div>
      </div>
    </section>
  );
};
