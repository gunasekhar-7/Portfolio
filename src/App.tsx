import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MetricsStrip } from './components/MetricsStrip';
import { ProjectsSection } from './components/ProjectsSection';
import { TimelineSection } from './components/TimelineSection';
import { SkillsSection } from './components/SkillsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { TerminalDrawer } from './components/TerminalDrawer';
import { ResumeModal } from './components/ResumeModal';

export const App: React.FC = () => {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-surface-base text-on-surface selection:bg-secondary/20 selection:text-secondary">
      {/* AMBIENT VOLUMETRIC BACKDROPS & ARCHITECTURAL GRID */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10 print:hidden">
        <div className="absolute inset-0 bg-architectural-grid [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_55%,transparent_100%)] opacity-80" />
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[1000px] h-[520px] bg-gradient-to-b from-primary-container/20 via-secondary/10 to-transparent blur-[140px]" />
        <div className="absolute top-[1100px] -left-56 w-[420px] h-[420px] bg-secondary/[0.06] blur-[150px]" />
        <div className="absolute top-[2200px] -right-56 w-[420px] h-[420px] bg-primary-container/[0.08] blur-[150px]" />
        <div className="absolute bottom-0 left-1/3 w-[500px] h-[300px] bg-champagne/[0.04] blur-[150px]" />
      </div>

      {/* Navigation Header */}
      <Navbar
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenResumeModal={() => setResumeModalOpen(true)}
      />

      {/* Main Page Layout */}
      <main className="w-full pt-20 print:hidden">
        {/* 1. Hero Stage & 3D Interactive WebGL Viewport */}
        <Hero
          onOpenTerminal={() => setTerminalOpen(true)}
          onOpenResumeModal={() => setResumeModalOpen(true)}
        />

        {/* Floating KPI Metrics Strip */}
        <MetricsStrip />

        {/* 2. Curated Architectural Projects Bento Grid */}
        <ProjectsSection />

        {/* 3. Experience & Academic Timeline */}
        <TimelineSection />

        {/* 4. Engineering Capabilities & Tooling Matrix */}
        <SkillsSection />

        {/* 5. Accredited Certifications & Problem Solving */}
        <CertificationsSection />

        {/* 6. Communication Uplink & Contact Form */}
        <ContactSection onOpenResumeModal={() => setResumeModalOpen(true)} />
      </main>

      {/* Telemetry Footer */}
      <div className="print:hidden">
        <Footer onOpenTerminal={() => setTerminalOpen(true)} />
      </div>

      {/* Interactive Developer Terminal Shell */}
      <div className="print:hidden">
        <TerminalDrawer
          isOpen={terminalOpen}
          onClose={() => setTerminalOpen(false)}
        />
      </div>

      {/* Detailed CV Resume Viewer Modal */}
      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </div>
  );
};

export default App;
