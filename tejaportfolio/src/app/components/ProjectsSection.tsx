'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Project {
  id: number;
  title: string;
  date: string;
  description: string;
  technologies: string[];
  learnings: string[];
  githubUrl: string;
  category: string;
  accentColor: string;
  icon: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'AI-Driven SQL Automation',
    date: 'August 2025',
    description:
      'Developed an AI-powered SQL automation system integrating Claude AI with Snowflake using a Python-based MCP server for dynamic query execution. Enables natural language to SQL automation, allowing users to query structured data without writing SQL manually.',
    technologies: ['Python', 'Snowflake', 'Claude AI', 'MCP', 'SQL'],
    learnings: ['AI-driven query generation', 'Error handling & validation', 'MCP server architecture'],
    githubUrl: 'https://github.com/TejaSri128',
    category: 'AI / Automation',
    accentColor: '#1E3A8A',
    icon: 'CpuChipIcon',
  },
  {
    id: 2,
    title: 'Student Management System',
    date: 'February 2026',
    description:
      'Built a full-stack Student Management System with JWT authentication, role-based authorization, and complete CRUD operations with search and pagination. Secure API design with ASP.NET Core Web API and Angular frontend.',
    technologies: ['Angular', 'TypeScript', 'ASP.NET Core', 'EF Core', 'SQL', 'JWT'],
    learnings: ['JWT Auth & RBAC', 'Secure API design', 'Full-stack architecture'],
    githubUrl: 'https://github.com/TejaSri128',
    category: 'Full Stack',
    accentColor: '#2563EB',
    icon: 'AcademicCapIcon',
  },
  {
    id: 3,
    title: 'Spotify-App Music Streaming UI',
    date: 'March 2026',
    description:
      'Built a Spotify-inspired music streaming UI using Angular 17 with responsive design and component-based architecture. Features routing, dynamic playlists, and a polished dark-mode interface.',
    technologies: ['Angular 17', 'TypeScript', 'SCSS', 'HTML5', 'CSS3'],
    learnings: ['Component-based UI', 'Angular routing', 'Responsive design'],
    githubUrl: 'https://github.com/TejaSri128',
    category: 'Frontend',
    accentColor: '#3B82F6',
    icon: 'MusicalNoteIcon',
  },
];

function ProjectCard({ project }: { project: Project }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="project-card bg-card border border-border rounded-2xl overflow-hidden flex flex-col section-reveal cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Card Header */}
      <div
        className="h-40 relative flex items-center justify-center overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${project.accentColor}18, ${project.accentColor}08)`,
          borderBottom: `1px solid ${project.accentColor}20`,
        }}
      >
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `linear-gradient(${project.accentColor}15 1px, transparent 1px), linear-gradient(90deg, ${project.accentColor}15 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
          }}
        />
        <div
          className="relative w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg transition-transform duration-300"
          style={{
            background: `linear-gradient(135deg, ${project.accentColor}, ${project.accentColor}cc)`,
            transform: hovered ? 'scale(1.1) rotate(-3deg)' : 'scale(1) rotate(0deg)',
          }}
        >
          <Icon name={project.icon as Parameters<typeof Icon>[0]['name']} size={28} className="text-white" />
        </div>

        {/* Category badge */}
        <div className="absolute top-4 right-4">
          <span
            className="text-xs font-semibold px-3 py-1 rounded-full border"
            style={{
              color: project.accentColor,
              borderColor: `${project.accentColor}40`,
              background: `${project.accentColor}10`,
            }}
          >
            {project.category}
          </span>
        </div>

        {/* Date badge */}
        <div className="absolute top-4 left-4">
          <span className="text-xs font-medium text-muted-foreground bg-card/80 backdrop-blur-sm border border-border rounded-full px-3 py-1">
            {project.date}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-6">
        <h3 className="text-lg font-bold text-foreground mb-3 leading-tight">{project.title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{project.description}</p>

        {/* Tech Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs font-medium px-2.5 py-1 rounded-md border"
              style={{
                color: project.accentColor,
                borderColor: `${project.accentColor}30`,
                background: `${project.accentColor}08`,
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Key Learnings */}
        <div className="mb-5">
          <div className="flex items-center gap-1.5 mb-2">
            <Icon name="AcademicCapIcon" size={13} className="text-muted-foreground" />
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Key Learnings
            </span>
          </div>
          <ul className="space-y-1">
            {project.learnings.map((l) => (
              <li key={l} className="flex items-start gap-2 text-xs text-muted-foreground">
                <span className="mt-1.5 w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                {l}
              </li>
            ))}
          </ul>
        </div>

        {/* GitHub Button */}
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold border-2 transition-all duration-300"
          style={{
            color: hovered ? '#FFFFFF' : project.accentColor,
            borderColor: project.accentColor,
            background: hovered ? project.accentColor : 'transparent',
          }}
        >
          <Icon name="CodeBracketIcon" size={15} />
          View on GitHub
        </a>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14 section-reveal">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary bg-primary/8 border border-primary/20 rounded-full px-4 py-1.5 mb-4">
            <Icon name="RocketLaunchIcon" size={12} />
            Featured Work
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-4">
            Projects Showcase
          </h2>
          <p className="text-muted-foreground text-base max-w-xl mx-auto">
            Real-world applications spanning AI automation, full-stack web development, and modern
            frontend engineering.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <div key={project.id} style={{ transitionDelay: `${idx * 0.1}s` }}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="text-center mt-12 section-reveal">
          <a
            href="https://github.com/TejaSri128"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-muted-foreground border border-border hover:border-primary hover:text-primary hover:bg-primary/5 transition-all duration-300"
          >
            <Icon name="CodeBracketIcon" size={15} />
            View All Projects on GitHub
            <Icon name="ArrowTopRightOnSquareIcon" size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}