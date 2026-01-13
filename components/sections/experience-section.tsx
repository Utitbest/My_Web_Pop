"use client"

import { memo } from "react"
import { SectionWrapper } from "@/components/section-wrapper"
import { GlassCard } from "@/components/glass-card"

const experiences = [
  {
    "role": "Web Development Tutor",
    "company": "Manful ICT Hub.",
    "period": "2023 — Present",
    "description": "Guiding students and professionals in mastering modern web technologies while architecting scalable frontend solutions. Delivering hands-on training in React, Next.js, and Node.js, with a focus on performance optimization, best practices, and real-world application design. Mentoring learners to build enterprise-ready projects and adopt industry-standard workflows.",
    "technologies": ["HTML & CSS", "React", "JavaScript", "Node", "Next.js", "Git"]
  }

]

const services = [
  {
    title: "Web Development",
    description: "Building modern, responsive web applications with cutting-edge technologies.",
  },
  {
    title: "UI/UX Design",
    description: "Creating intuitive and visually appealing user interfaces and experiences.",
  },
  {
    title: "Consulting",
    description: "Technical consulting and architecture planning for your digital projects.",
  },
]

export const ExperienceSection = memo(function ExperienceSection() {
  return (
    <SectionWrapper id="experience">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <div className="mb-10">
              <span className="text-primary font-mono text-sm uppercase tracking-widest">Experience</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-4 text-balance">
                Professional <span className="text-primary">Journey</span>
              </h2>
            </div>

            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <div key={exp.company} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <GlassCard className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3 gap-2">
                      <h3 className="text-lg font-semibold text-foreground">{exp.role}</h3>
                      <span className="text-sm text-muted-foreground font-mono">{exp.period}</span>
                    </div>
                    <p className="text-primary text-sm mb-3">{exp.company}</p>
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{exp.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs rounded-md border border-border/50 text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </GlassCard>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-10">
              <span className="text-primary font-mono text-sm uppercase tracking-widest">Services</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-4 text-balance">
                What I <span className="text-primary">Offer</span>
              </h2>
            </div>

            <div className="space-y-6">
              {services.map((service, index) => (
                <div key={service.title} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <GlassCard className="p-6 group">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                        <span className="text-2xl font-bold text-primary">{String(index + 1).padStart(2, "0")}</span>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
                      </div>
                    </div>
                  </GlassCard>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
})
