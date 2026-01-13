"use client"

import { ArrowDown, Github, Linkedin, Twitter } from "lucide-react"
import { AnimatedText } from "@/components/animated-text"
import { memo } from "react"

export const HeroSection = memo(function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="container mx-auto px-6 pt-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            <span className="inline-block px-4 py-2 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm font-mono">
              Full-Stack Developer & Creative Technologist
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
            <AnimatedText text="Crafting Digital" className="text-foreground" delay={0.2} />
            <br />
            <AnimatedText text="Experiences" className="text-primary" delay={0.4} />
          </h1>

          <p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed animate-fade-in-up"
            style={{ animationDelay: "0.6s" }}
          >
            I build immersive web applications and interactive experiences that push the boundaries of what&apos;s
            possible on the web.
          </p>

          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in-up"
            style={{ animationDelay: "0.8s" }}
          >
            <a
              href="#projects"
              className="px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 hover:scale-105 hover:shadow-[0_0_30px_oklch(0.75_0.18_195/0.5)] active:scale-[0.98] transition-all"
              data-hover
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-8 py-4 rounded-lg border border-border bg-transparent text-foreground font-semibold hover:border-primary/50 hover:bg-primary/5 hover:scale-105 active:scale-[0.98] transition-all"
              data-hover
            >
              Get in Touch
            </a>
          </div>

          <div className="flex items-center justify-center gap-6 animate-fade-in-up" style={{ animationDelay: "1s" }}>
            {[
              { icon: Github, href: "https://github.com/Utitbest", label: "GitHub" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/utitbest/", label: "LinkedIn" },
              { icon: Twitter, href: "https://x.com/utitbest", label: "Twitter" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                className="p-3 rounded-full border border-border/50 text-muted-foreground hover:text-primary hover:border-primary/50 hover:scale-110 hover:-translate-y-0.5 transition-all"
                data-hover
                target="_blank"
                aria-label={label}
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in-up"
        style={{ animationDelay: "1.2s" }}
      >
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors animate-bounce"
          data-hover
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ArrowDown size={20} />
        </a>
      </div>
    </section>
  )
})
