"use client"

import { memo } from "react"
import { SectionWrapper } from "@/components/section-wrapper"
import { GlassCard } from "@/components/glass-card"
import { ExternalLink, Github } from "lucide-react"
import Image from "next/image"

const projects = [
  {
    title: "Cafx Homepage",
    description:
      "An AI-powered crypto trading bot platform with autopilot execution, dual-wallet security, and real-time analytics for seamless decentralized trading.",
    image: "/cafx.png",
    tags: ["React", "Tailwindcss", "Node", "Email.js"],
    github: "https://github.com/Utitbest/cafx",
    live: "https://cafx.netlify.app/",
  },
  {
    title: "Audiophile",
    description:
      "A modern audiophile e‑commerce platform featuring product categories, immersive showcases, and a seamless shopping flow for premium audio gear.",
    image: "/audiophile.png",
    tags: ["Next.js", "Convex", "Netlify", "TailwindCSS"],
    github: "https://github.com/Utitbest/Hng_Project_Stage3_Utitbest",
    live: "https://ecommerce-utitbest.netlify.app/",
  },
  {
    title: "Chat-9 AI",
    description:
      "An AI‑powered chatbot platform with conversation memory, user customization, and a modern interface for seamless interaction.",
    image: "/chat9.png",
    tags: ["React", "OpenAI", "Gemini flash 2.0", "Node", "Firebase"],
    github: "https://github.com/Utitbest/Chat9Ai_Utitbest",
    live: "https://utitbest-ai-chatbot.netlify.app/",
  },
  {
    title: "RealChat App",
    description:
      "A modern real‑time chat platform with instant messaging, responsive design, and a streamlined user experience.",
    image: "/realchat.png",
    tags: ["HTML & CSS", "Javascript", "Node", "Firebase"],
    github: "https://github.com/Utitbest/Utitbest_RealChat_App",
    live: "https://realchatutitbest.netlify.app",
  },
  {
    title: "Daily News",
    description:
      "A modern digital newspaper platform with daily feeds, live updates, and curated sections for news, weather, fashion, and entertainment.",
    image: "/dailynews.png",
    tags: ["React", "TailwindCSS", "Node", "APIs"],
    github: "https://github.com/Utitbest/News_Paper_Utitbest",
    live: "https://utitbestnewspaper.netlify.app/",
  },
  {
    title: "Currency & Temperature Converter",
    description:
      "A dual‑purpose utility app featuring real‑time currency conversion and temperature calculations in a clean, responsive interface.",
    image: "/currencyconverter.png",
    tags: ["React", "Node", "APIs"],
    github: "https://github.com/Utitbest/Temperature_Currency_Convert",
    live: "https://currency-temperature.netlify.app",
  },
]

export const ProjectsSection = memo(function ProjectsSection() {
  return (
    <SectionWrapper id="projects" className="bg-linear-to-b from-transparent via-accent/5 to-transparent">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary font-mono text-sm uppercase tracking-widest">Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 text-balance">
            Featured <span className="text-primary">Projects</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={project.title} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <GlassCard className="group h-full">
                <div className="relative h-48 md:h-56 overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-card via-transparent to-transparent" />

                  <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-background/50 backdrop-blur-sm">
                    <a
                      href={project.github}
                      className="p-3 rounded-full bg-card/80 border border-border text-foreground hover:text-primary hover:border-primary hover:scale-110 transition-all"
                      data-hover
                      target="_blank"
                      aria-label="View GitHub repository"
                    >
                      <Github size={20} />
                    </a>
                    <a
                      href={project.live}
                      className="p-3 rounded-full bg-card/80 border border-border text-foreground hover:text-primary hover:border-primary hover:scale-110 transition-all"
                      data-hover
                      target="_blank"
                      aria-label="View live project"
                    >
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-2 py-1 text-xs rounded-md bg-primary/10 text-primary font-mono">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
})
