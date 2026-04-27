'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';

const experiences = [
  {
    company: 'SmartInternz',
    role: 'Generative AI with IBM Cloud',
    type: 'Virtual Internship',
    duration: 'March 2025 – June 2025',
    location: 'Remote',
    logo: 'CloudIcon',
    accentColor: '#2563EB',
    responsibilities: [
      'Built AI applications using IBM Cloud and Watson Studio — text generation, summarization, and chatbot workflows',
      'Learned cloud deployment, model lifecycle management, and real-time inference pipelines',
      'Completed 60+ hours of hands-on bootcamps, courses, and project work under industry mentors',
      'Acquired technical and professional competencies working on real-world generative AI challenges',
    ],
    skills: ['IBM Cloud', 'Watson Studio', 'Generative AI', 'Cloud Deployment', 'NLP'],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 bg-muted/40">
      <div className="container max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14 section-reveal">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary bg-primary/8 border border-primary/20 rounded-full px-4 py-1.5 mb-4">
            <Icon name="BriefcaseIcon" size={12} />
            Professional Experience
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-4">
            Internship & Work Experience
          </h2>
          <p className="text-muted-foreground text-base max-w-xl mx-auto">
            Hands-on industry exposure through structured internship programs with real-world project
            deliverables.
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="relative flex gap-6 section-reveal"
            >
              {/* Timeline line */}
              <div className="flex flex-col items-center">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md"
                  style={{ background: 'linear-gradient(135deg, #1E3A8A, #2563EB)' }}
                >
                  <Icon name={exp.logo as Parameters<typeof Icon>[0]['name']} size={22} className="text-white" />
                </div>
                <div className="w-px flex-1 bg-border mt-3 min-h-8" />
              </div>

              {/* Card */}
              <div className="flex-1 bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300 mb-8">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                        style={{ color: '#2563EB', background: '#2563EB15', border: '1px solid #2563EB30' }}
                      >
                        {exp.type}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                    <p className="text-base font-semibold text-primary mt-0.5">{exp.company}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-1">
                      <Icon name="CalendarIcon" size={13} />
                      <span className="font-medium">{exp.duration}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Icon name="MapPinIcon" size={13} />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-border mb-4" />

                {/* Responsibilities */}
                <ul className="space-y-2.5 mb-5">
                  {exp.responsibilities.map((resp, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <div
                        className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                        style={{ background: '#2563EB' }}
                      />
                      {resp}
                    </li>
                  ))}
                </ul>

                {/* Skills Used */}
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs font-medium px-2.5 py-1 rounded-md"
                      style={{
                        color: '#1E3A8A',
                        background: '#1E3A8A10',
                        border: '1px solid #1E3A8A25',
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Currently Seeking */}
          <div className="section-reveal">
            <div className="flex gap-6">
              <div className="flex flex-col items-center">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border-2 border-dashed"
                  style={{ borderColor: '#2563EB40' }}
                >
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ background: '#2563EB', animation: 'pulse_dot 2s ease-in-out infinite' }}
                  />
                </div>
              </div>
              <div
                className="flex-1 border-2 border-dashed rounded-2xl p-5 mb-8"
                style={{ borderColor: '#2563EB30', background: '#2563EB05' }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ background: '#22C55E', animation: 'pulse_dot 2s ease-in-out infinite' }}
                  />
                  <span className="text-xs font-semibold text-green-600 uppercase tracking-wide">
                    Currently Available
                  </span>
                </div>
                <p className="text-sm font-semibold text-foreground">
                  Seeking Full Stack Developer / SDE opportunities
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Open to full-time roles, internships, and collaborative projects
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}