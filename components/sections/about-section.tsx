"use client"

import { memo } from "react"
import { SectionWrapper } from "@/components/section-wrapper"
import { GlassCard } from "@/components/glass-card"
import { Code2, Palette, Rocket, Zap } from "lucide-react"

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable, scalable code that stands the test of time.",
  },
  {
    icon: Palette,
    title: "Design Focus",
    description: "Crafting interfaces that are both beautiful and functional.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description: "Optimizing for speed and delivering seamless experiences.",
  },
  {
    icon: Zap,
    title: "Innovation",
    description: "Exploring cutting-edge technologies and pushing boundaries.",
  },
]

export const AboutSection = memo(function AboutSection() {
  return (
    <SectionWrapper id="about" className="bg-linear-to-b from-transparent via-primary/5 to-transparent">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary font-mono text-sm uppercase tracking-widest">About Me</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-balance">
            Passionate About Building
            <br />
            <span className="text-primary">Digital Excellence</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 order-2 md:order-2 lg:order-1">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I&apos;m a full-stack developer with over 5 years of experience creating digital products that make a
              difference. My journey started with a curiosity about how things work on the web, and it evolved into a
              passion for building immersive, user-centric experiences.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Currently, I specialize in building modern web applications using React, Next.js, and Node.js. I&apos;m
              particularly interested in Web3 technologies, creative coding, and pushing the boundaries of what&apos;s
              possible in the browser.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              When I&apos;m not coding, you&apos;ll find me exploring new technologies, contributing to open source, or
              sharing knowledge with the developer community.
            </p>
          </div>

          {/* <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <div key={item.title} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <GlassCard className="p-6 h-full">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </GlassCard>
              </div>
            ))}
          </div> */}
         <div className="relative max-w-lg mx-auto p-6 bg-linear-to-r from-gray-100 via-white to-gray-100 rounded-2xl shadow-2xl border border-gray-200 hover:shadow-3xl transition-shadow order-1 md:order-1 lg:order-2">
            <img
              src="/Utitbest.png"
              alt="Portfolio Screenshot"
              className="w-full h-112 rounded-xl object-cover"
            />
            <div className="absolute -top-2 -left-2 w-16 h-16 border-t-4 border-l-4 border-primary rounded-tl-xl"></div>
            <div className="absolute -bottom-2 -right-2 w-16 h-16 border-b-4 border-r-4 border-primary rounded-br-xl"></div>
          </div>


        </div>
      </div>
    </SectionWrapper>
  )
})
