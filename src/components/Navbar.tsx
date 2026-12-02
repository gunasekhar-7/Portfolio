import React, { useState, useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';
import { Terminal, Download, Menu, X, ArrowUpRight, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  onOpenTerminal?: () => void;
  onOpenResumeModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenTerminal, onOpenResumeModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['about', 'projects', 'experience', 'stack', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: '01 // About', href: '#about', id: 'about' },
    { label: '02 // Projects', href: '#projects', id: 'projects' },
    { label: '03 // Experience', href: '#experience', id: 'experience' },
    { label: '04 // Stack', href: '#stack', id: 'stack' },
    { label: '05 // Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 print:hidden transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled
          ? 'bg-surface-base/85 backdrop-blur-2xl border-b border-border-glass shadow-luxury'
          : 'bg-surface-base/55 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <div className="h-20 max-w-7xl mx-auto px-gutter flex items-center justify-between gap-space-md">
        {/* Brand Logo & Telemetry */}
        <a href="#about" className="flex items-center gap-space-md group">
          <div className="w-10 h-10 rounded-xl bg-surface-container-high border border-champagne/30 flex items-center justify-center font-display font-bold text-text-primary text-base shadow-glass transition-transform duration-200 group-hover:scale-105 group-hover:border-secondary/50">
            GD
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-space-xs">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-text-primary group-hover:text-secondary transition-colors">
                {portfolioData.personal.monogram}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-secondary animate-pulse" />
            </div>
            <span className="font-mono text-[11px] text-champagne/90 uppercase tracking-tight hidden sm:inline-block">
              {portfolioData.personal.status}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 p-1.5 rounded-xl bg-surface-container-low/90 border border-border-glass backdrop-blur-xl shadow-glass">
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`px-4 py-2 font-mono text-xs uppercase tracking-wide rounded-lg transition-[color,background-color,border-color] duration-200 ${
                  isActive
                    ? 'bg-surface-container-highest text-secondary font-semibold border border-secondary/30 shadow-sm'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface-container border border-transparent'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Actions Cluster */}
        <div className="flex items-center gap-2.5">
          {onOpenTerminal && (
            <button
              onClick={onOpenTerminal}
              title="Open Terminal Console"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-surface-container/90 hover:bg-surface-container-high border border-border-glass hover:border-secondary/40 text-secondary font-mono text-xs transition-[border-color,background-color] duration-200 cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5 text-secondary" />
              <span>TERMINAL</span>
            </button>
          )}

          {onOpenResumeModal ? (
            <button
              onClick={onOpenResumeModal}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-surface-container/90 hover:bg-surface-container-high text-text-primary hover:text-champagne font-mono text-xs transition-[color,border-color,background-color] duration-200 border border-border-glass hover:border-champagne/40 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-champagne" />
              <span>Resume.pdf</span>
            </button>
          ) : (
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-surface-container/90 hover:bg-surface-container-high text-text-primary hover:text-champagne font-mono text-xs transition-[color,border-color,background-color] duration-200 border border-border-glass hover:border-champagne/40"
            >
              <Download className="w-3.5 h-3.5 text-champagne" />
              <span>Resume.pdf</span>
            </a>
          )}

          <a
            href={portfolioData.personal.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="w-9 h-9 rounded-xl bg-surface-container/90 hover:bg-surface-container-high border border-border-glass hover:border-secondary/40 flex items-center justify-center text-text-secondary hover:text-text-primary transition-[color,border-color,background-color] duration-200"
          >
            <ArrowUpRight className="w-4 h-4" />
          </a>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
            className="lg:hidden p-2 rounded-xl bg-surface-container-high text-text-primary hover:bg-surface-container-highest border border-border-glass cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface-base/95 backdrop-blur-2xl border-b border-border-glass px-gutter py-5 space-y-3">
          <div className="flex items-center gap-2 pb-3 border-b border-border-glass">
            <ShieldCheck className="w-4 h-4 text-champagne" />
            <span className="font-mono text-xs text-champagne">{portfolioData.personal.status}</span>
          </div>
          <div className="flex flex-col space-y-1">
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-xl font-mono text-sm uppercase transition-colors ${
                  activeSection === item.id
                    ? 'bg-surface-container-highest text-secondary font-semibold border border-secondary/30'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface-container'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="pt-2 flex flex-col gap-2">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 rounded-xl bg-text-primary text-surface-base font-mono text-xs uppercase font-bold"
            >
              Get in Touch // Connect
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
