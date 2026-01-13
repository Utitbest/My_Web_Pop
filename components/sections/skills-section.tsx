"use client"

import { memo } from "react"
import { SectionWrapper } from "@/components/section-wrapper"

const skillCategories = [
  {
    title: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "PostgreSQL", "MongoDB", "GraphQL", "REST APIs"],
  },
  {
    title: "Tools & Platforms",
    skills: ["Git", "Docker", "AWS", "Vercel", "Figma", "VS Code"],
  }
]

export const SkillsSection = memo(function SkillsSection() {
  return (
    <SectionWrapper id="skills">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary font-mono text-sm uppercase tracking-widest">Tech Stack</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 text-balance">
            Skills & <span className="text-primary">Technologies</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className="space-y-4 animate-fade-in-up"
              style={{ animationDelay: `${categoryIndex * 0.1}s` }}
            >
              <h3 className="text-lg font-semibold text-foreground border-b border-border/50 pb-2">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-sm rounded-lg border border-border/50 bg-card/30 text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/5 hover:scale-105 hover:shadow-[0_0_20px_oklch(0.75_0.18_195/0.3)] transition-all cursor-default"
                    data-hover
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
})
