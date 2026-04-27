'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

import Icon from '@/components/ui/AppIcon';

export default function HeroSection() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (titleRef.current) titleRef.current.classList.add('reveal-active');
      if (subtitleRef.current) subtitleRef.current.classList.add('reveal-active');
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center overflow-hidden blue-grid-bg"
    >
      {/* Background gradient blobs */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-10 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #2563EB 0%, transparent 70%)',
          transform: 'translate(30%, -30%)',
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-8 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #1E3A8A 0%, transparent 70%)',
          transform: 'translate(-30%, 30%)',
        }}
      />

      <div className="container max-w-7xl mx-auto px-6 pt-28 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left: Photo Column */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start section-reveal delay-100">
            {/* Profile Photo */}
            <div className="relative mb-8">
              {/* Decorative ring */}
              <div
                className="absolute inset-0 rounded-2xl"
                style={{
                  background: 'linear-gradient(135deg, #2563EB, #1E3A8A)',
                  transform: 'translate(8px, 8px)',
                  borderRadius: '1rem',
                }}
              />
              <div className="relative w-64 h-72 lg:w-72 lg:h-80 rounded-2xl overflow-hidden border-2 border-primary/20 shadow-2xl">
                <AppImage
                  src="/assets/images/teju_pass-1777299436524.jpeg"
                  alt="Rajulapati Tejasri — Full Stack Developer and SDE candidate, professional headshot in formal attire"
                  fill
                  className="object-cover object-top"
                  priority
                />
                {/* Subtle overlay for depth */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: 'linear-gradient(to top, rgba(30,58,138,0.15) 0%, transparent 60%)',
                  }}
                />
              </div>

              {/* Floating availability badge */}
              <div className="absolute -bottom-4 -right-4 bg-white border border-border rounded-xl px-4 py-2 shadow-lg flex items-center gap-2">
                <span
                  className="w-2 h-2 rounded-full bg-green-500"
                  style={{ animation: 'pulse_dot 2s ease-in-out infinite' }}
                />
                <span className="text-xs font-semibold text-foreground">Open to Work</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-6">
              <a
                href="https://linkedin.com/in/tejasrirajulapati"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-border bg-card flex items-center justify-center hover:border-primary hover:bg-primary hover:text-white transition-all duration-300 text-muted-foreground"
                aria-label="LinkedIn Profile"
              >
                <Icon name="LinkIcon" size={16} />
              </a>
              <a
                href="https://github.com/TejaSri128"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-border bg-card flex items-center justify-center hover:border-primary hover:bg-primary hover:text-white transition-all duration-300 text-muted-foreground"
                aria-label="GitHub Profile"
              >
                <Icon name="CodeBracketIcon" size={16} />
              </a>
              <a
                href="mailto:rajulapatiteja2005@gmail.com"
                className="w-10 h-10 rounded-full border border-border bg-card flex items-center justify-center hover:border-primary hover:bg-primary hover:text-white transition-all duration-300 text-muted-foreground"
                aria-label="Email Contact"
              >
                <Icon name="EnvelopeIcon" size={16} />
              </a>
              <a
                href="tel:+918919458961"
                className="w-10 h-10 rounded-full border border-border bg-card flex items-center justify-center hover:border-primary hover:bg-primary hover:text-white transition-all duration-300 text-muted-foreground"
                aria-label="Phone Contact"
              >
                <Icon name="PhoneIcon" size={16} />
              </a>
            </div>

            {/* Location */}
            <div className="flex items-center gap-2 mt-4 text-muted-foreground text-sm">
              <Icon name="MapPinIcon" size={14} className="text-primary" />
              <span>Pamarru, Andhra Pradesh</span>
            </div>
          </div>

          {/* Right: Content Column */}
          <div className="lg:col-span-8">
            {/* Eyebrow */}
            <div className="section-reveal delay-100">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary bg-primary/8 border border-primary/20 rounded-full px-4 py-1.5 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                B.Tech IT · CGPA 9.03/10 · Class of 2026
              </span>
            </div>

            {/* Name — masked text reveal */}
            <h1
              ref={titleRef}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-4 leading-none"
            >
              <span className="text-reveal-wrapper block">
                <span className="text-reveal-content">Rajulapati</span>
              </span>
              <span className="text-reveal-wrapper block">
                <span className="text-reveal-content delay-200" style={{ color: '#2563EB' }}>
                  Tejasri
                </span>
              </span>
            </h1>

            {/* Title badges */}
            <div ref={subtitleRef} className="flex flex-wrap gap-3 mb-6">
              <span className="text-reveal-wrapper">
                <span className="text-reveal-content delay-300 inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white hero-gradient">
                  <Icon name="CpuChipIcon" size={14} />
                  Full Stack Developer
                </span>
              </span>
              <span className="text-reveal-wrapper">
                <span className="text-reveal-content delay-400 inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-secondary border-2 border-secondary/30 bg-secondary/5">
                  <Icon name="CodeBracketSquareIcon" size={14} />
                  SDE Aspirant
                </span>
              </span>
            </div>

            {/* Bio */}
            <p className="text-base lg:text-lg leading-relaxed text-muted-foreground mb-8 max-w-2xl section-reveal delay-300">
              Motivated and detail-oriented Information Technology graduate with a strong foundation in
              programming and algorithms. Eager to apply skills in a dynamic, fast-paced environment to
              contribute to innovative projects — building full-stack solutions with Angular, ASP.NET Core,
              Python, and cloud technologies.
            </p>

            {/* Key Stats Row */}
            <div className="grid grid-cols-3 gap-4 mb-8 section-reveal delay-400">
              {[
                { value: '9.03', label: 'CGPA / 10', icon: 'AcademicCapIcon' },
                { value: '3+', label: 'Projects Built', icon: 'RocketLaunchIcon' },
                { value: '3+', label: 'Certifications', icon: 'TrophyIcon' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-card border border-border rounded-xl p-4 text-center shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300"
                >
                  <Icon name={stat.icon as Parameters<typeof Icon>[0]['name']} size={20} className="text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-xs text-muted-foreground font-medium mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 section-reveal delay-500">
              <a
                href="/assets/RAJULAPATI_TEJASRI_RESUME.pdf"
                download="Rajulapati_Tejasri_Resume.pdf"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
                style={{ background: 'linear-gradient(135deg, #1E3A8A, #2563EB)' }}
              >
                <Icon name="ArrowDownTrayIcon" size={16} />
                Download Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-primary border-2 border-primary/40 bg-primary/5 hover:bg-primary hover:text-white transition-all duration-300 hover:-translate-y-0.5"
              >
                <Icon name="EnvelopeIcon" size={16} />
                Hire Me
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
    </section>
  );
}