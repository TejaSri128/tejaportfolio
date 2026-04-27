'use client';

import React, { useEffect, useRef, useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Skill {
  name: string;
  level: number;
}

interface SkillCategory {
  title: string;
  icon: string;
  color: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Languages',
    icon: 'CodeBracketIcon',
    color: '#1E3A8A',
    skills: [
      { name: 'Java', level: 88 },
      { name: 'Python', level: 82 },
      { name: 'C#', level: 85 },
      { name: 'SQL', level: 90 },
    ],
  },
  {
    title: 'Frontend',
    icon: 'ComputerDesktopIcon',
    color: '#2563EB',
    skills: [
      { name: 'Angular 17', level: 90 },
      { name: 'TypeScript', level: 88 },
      { name: 'JavaScript', level: 85 },
      { name: 'HTML5 / CSS3', level: 92 },
    ],
  },
  {
    title: 'Backend',
    icon: 'ServerIcon',
    color: '#1D4ED8',
    skills: [
      { name: 'ASP.NET Core', level: 87 },
      { name: 'Web API', level: 85 },
      { name: 'Entity Framework Core', level: 83 },
    ],
  },
  {
    title: 'Databases',
    icon: 'CircleStackIcon',
    color: '#1E40AF',
    skills: [
      { name: 'MySQL', level: 88 },
      { name: 'MongoDB', level: 75 },
    ],
  },
  {
    title: 'Cloud & DevOps',
    icon: 'CloudIcon',
    color: '#3B82F6',
    skills: [
      { name: 'Google Cloud Platform', level: 78 },
      { name: 'Git / GitHub', level: 88 },
    ],
  },
  {
    title: 'Tools',
    icon: 'WrenchScrewdriverIcon',
    color: '#2563EB',
    skills: [
      { name: 'VS Code', level: 95 },
      { name: 'Postman', level: 82 },
      { name: 'Visual Studio', level: 85 },
    ],
  },
  {
    title: 'Core Concepts',
    icon: 'LightBulbIcon',
    color: '#1E3A8A',
    skills: [
      { name: 'Data Structures & Algorithms', level: 85 },
      { name: 'Object-Oriented Programming', level: 90 },
      { name: 'REST API Design', level: 87 },
    ],
  },
];

function SkillBar({ skill, animated }: { skill: Skill; animated: boolean }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-medium text-foreground">{skill.name}</span>
        <span className="text-xs font-semibold text-primary">{skill.level}%</span>
      </div>
      <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full rounded-full skill-bar-fill"
          style={
            {
              '--skill-width': `${skill.level}%`,
              background: 'linear-gradient(90deg, #1E3A8A, #2563EB, #3B82F6)',
              width: animated ? `${skill.level}%` : '0%',
              transition: 'width 1.4s cubic-bezier(0.16, 1, 0.3, 1)',
            } as React.CSSProperties
          }
        />
      </div>
    </div>
  );
}

function SkillCard({ category, animated }: { category: SkillCategory; animated: boolean }) {
  const isWide = category.title === 'Core Concepts';
  return (
    <div
      className={`bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300 section-reveal ${isWide ? 'md:col-span-2' : ''}`}
    >
      <div className="flex items-center gap-3 mb-5">
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center"
          style={{ background: `${category.color}15` }}
        >
          <Icon
            name={category.icon as Parameters<typeof Icon>[0]['name']}
            size={18}
            className="text-primary"
          />
        </div>
        <h3 className="font-semibold text-foreground text-base">{category.title}</h3>
      </div>
      <div className={isWide ? 'grid grid-cols-1 md:grid-cols-3 gap-x-8' : ''}>
        {category.skills.map((skill) => (
          <SkillBar key={skill.name} skill={skill} animated={animated} />
        ))}
      </div>
    </div>
  );
}

export default function SkillsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [animated, setAnimated] = React.useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="py-20 bg-muted/40">
      <div className="container max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-14 section-reveal">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary bg-primary/8 border border-primary/20 rounded-full px-4 py-1.5 mb-4">
            <Icon name="CodeBracketIcon" size={12} />
            Technical Proficiency
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-4">
            Skills & Technologies
          </h2>
          <p className="text-muted-foreground text-base max-w-xl mx-auto">
            A focused stack built through real projects — from Angular frontends to ASP.NET Core APIs
            and AI-powered backends.
          </p>
        </div>

        {/* Skills Grid — Bento Layout */}
        {/* 
          BENTO AUDIT:
          7 categories: Languages, Frontend, Backend, Databases, Cloud & DevOps, Tools, Core Concepts
          Row 1: [col-1: Languages] [col-2: Frontend]
          Row 2: [col-1: Backend] [col-2: Databases]
          Row 3: [col-1: Cloud & DevOps] [col-2: Tools]
          Row 4: [col-1+col-2: Core Concepts (md:col-span-2)]
          Placed 7/7 ✓
        */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {skillCategories.map((cat, idx) => (
            <div
              key={cat.title}
              className={cat.title === 'Core Concepts' ? 'md:col-span-2' : ''}
              style={{ transitionDelay: `${idx * 0.08}s` }}
            >
              <SkillCard category={cat} animated={animated} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}