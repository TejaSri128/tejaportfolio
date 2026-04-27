'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';

const certifications = [
  {
    title: 'Java Programming',
    issuer: 'NPTEL',
    icon: 'AcademicCapIcon',
    color: '#1E3A8A',
    description: 'Core Java concepts, OOPs, data structures, and algorithmic problem solving.',
  },
  {
    title: 'SQL Certification',
    issuer: 'HackerRank',
    icon: 'CircleStackIcon',
    color: '#2563EB',
    description: 'Advanced SQL queries, joins, aggregations, and database optimization.',
  },
  {
    title: 'Google Cloud Skills',
    issuer: 'Google Cloud Platform',
    icon: 'CloudIcon',
    color: '#3B82F6',
    description: 'Cloud fundamentals, deployment, and GCP services hands-on certification.',
  },
];

const achievements = [
  {
    title: '2nd Prize — Java Coding Competition',
    year: '2025',
    icon: 'TrophyIcon',
    color: '#D97706',
    description: 'Secured second place in a competitive Java coding contest at institutional level.',
  },
  {
    title: 'Techno Club Event Coordinator',
    year: '2024–2026',
    icon: 'UserGroupIcon',
    color: '#2563EB',
    description: 'Coordinated technical and cultural events as an active member of the Techno Club.',
  },
  {
    title: 'Multiple Technical & Cultural Events',
    year: '2022–2026',
    icon: 'StarIcon',
    color: '#7C3AED',
    description: 'Active participant in various inter-college technical fests and cultural programs.',
  },
];

const education = [
  {
    degree: 'B.Tech — Information Technology',
    institution: 'Seshadri Rao Gudlavalleru Engineering College',
    year: '2022 – 2026 (Expected)',
    score: 'CGPA: 9.03 / 10',
    icon: 'AcademicCapIcon',
    color: '#1E3A8A',
    current: true,
  },
  {
    degree: 'Class 12th — Intermediate (MPC)',
    institution: 'Narayana Junior College',
    year: '2020 – 2022',
    score: '97%',
    icon: 'BookOpenIcon',
    color: '#2563EB',
    current: false,
  },
  {
    degree: 'Class 10th — SSC',
    institution: 'ASSISI English Medium High School',
    year: '2019 – 2020',
    score: '98%',
    icon: 'BookmarkIcon',
    color: '#3B82F6',
    current: false,
  },
];

export default function CertificationsSection() {
  return (
    <section id="certifications" className="py-20 bg-background">
      <div className="container max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14 section-reveal">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary bg-primary/8 border border-primary/20 rounded-full px-4 py-1.5 mb-4">
            <Icon name="TrophyIcon" size={12} />
            Credentials & Achievements
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-4">
            Certifications & Achievements
          </h2>
          <p className="text-muted-foreground text-base max-w-xl mx-auto">
            Verified credentials, academic excellence, and recognition across technical competitions
            and leadership roles.
          </p>
        </div>

        {/* Certifications */}
        <div className="mb-14">
          <h3 className="text-lg font-bold text-foreground mb-6 flex items-center gap-2 section-reveal">
            <span
              className="w-1 h-5 rounded-full inline-block"
              style={{ background: 'linear-gradient(#1E3A8A, #2563EB)' }}
            />
            Certifications
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {certifications.map((cert, idx) => (
              <div
                key={cert.title}
                className="cert-card bg-card border border-border rounded-2xl p-6 flex flex-col gap-4 section-reveal"
                style={{ transitionDelay: `${idx * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${cert.color}15` }}
                  >
                    <Icon
                      name={cert.icon as Parameters<typeof Icon>[0]['name']}
                      size={20}
                      style={{ color: cert.color } as React.CSSProperties}
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground text-sm leading-tight">{cert.title}</h4>
                    <p
                      className="text-xs font-semibold mt-1"
                      style={{ color: cert.color }}
                    >
                      {cert.issuer}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{cert.description}</p>
                <div
                  className="flex items-center gap-1.5 text-xs font-semibold"
                  style={{ color: cert.color }}
                >
                  <Icon name="CheckBadgeIcon" size={14} />
                  Certified
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="mb-14">
          <h3 className="text-lg font-bold text-foreground mb-6 flex items-center gap-2 section-reveal">
            <span
              className="w-1 h-5 rounded-full inline-block"
              style={{ background: 'linear-gradient(#D97706, #F59E0B)' }}
            />
            Achievements
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {achievements.map((ach, idx) => (
              <div
                key={ach.title}
                className="cert-card bg-card border border-border rounded-2xl p-6 section-reveal"
                style={{ transitionDelay: `${idx * 0.1}s` }}
              >
                <div className="flex items-start gap-3 mb-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${ach.color}15` }}
                  >
                    <Icon
                      name={ach.icon as Parameters<typeof Icon>[0]['name']}
                      size={18}
                      style={{ color: ach.color } as React.CSSProperties}
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground text-sm leading-tight">{ach.title}</h4>
                    <span className="text-xs text-muted-foreground">{ach.year}</span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{ach.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Education Timeline */}
        <div>
          <h3 className="text-lg font-bold text-foreground mb-6 flex items-center gap-2 section-reveal">
            <span
              className="w-1 h-5 rounded-full inline-block"
              style={{ background: 'linear-gradient(#1E3A8A, #3B82F6)' }}
            />
            Education
          </h3>
          <div className="space-y-4">
            {education.map((edu, idx) => (
              <div
                key={edu.degree}
                className="relative flex gap-5 section-reveal"
                style={{ transitionDelay: `${idx * 0.1}s` }}
              >
                {/* Timeline dot */}
                <div className="flex flex-col items-center">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm"
                    style={{ background: `linear-gradient(135deg, ${edu.color}, ${edu.color}cc)` }}
                  >
                    <Icon
                      name={edu.icon as Parameters<typeof Icon>[0]['name']}
                      size={18}
                      className="text-white"
                    />
                  </div>
                  {idx < education.length - 1 && (
                    <div className="w-px flex-1 bg-border mt-2 min-h-4" />
                  )}
                </div>

                {/* Education Card */}
                <div
                  className="flex-1 bg-card border rounded-2xl p-5 mb-4 hover:shadow-md transition-all duration-300"
                  style={{
                    borderColor: edu.current ? `${edu.color}40` : 'var(--border)',
                    background: edu.current ? `${edu.color}04` : 'var(--card)',
                  }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        {edu.current && (
                          <span
                            className="text-xs font-semibold px-2 py-0.5 rounded-full"
                            style={{ color: edu.color, background: `${edu.color}15` }}
                          >
                            Current
                          </span>
                        )}
                      </div>
                      <h4 className="font-bold text-foreground text-base">{edu.degree}</h4>
                      <p className="text-sm text-muted-foreground mt-0.5">{edu.institution}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground mb-1">{edu.year}</div>
                      <div
                        className="text-sm font-bold"
                        style={{ color: edu.color }}
                      >
                        {edu.score}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}