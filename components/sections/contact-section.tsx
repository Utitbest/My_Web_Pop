"use client"

import type React from "react"
import { memo, useState } from "react"
import { SectionWrapper } from "@/components/section-wrapper"
import { GlassCard } from "@/components/glass-card"
import { Mail, MapPin, Send, Phone } from "lucide-react"
import { useEmail } from "@/hooks/emailJs"

export const ContactSection = memo(function ContactSection() {
  const { sendEmail, loading } = useEmail()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    sendEmail(formData, () => {
      setFormData({ name: "", email: "", message: "" }) 
    })
  }

  return (
    <SectionWrapper id="contact" className="bg-linear-to-b from-transparent via-primary/5 to-transparent">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary font-mono text-sm uppercase tracking-widest">Contact</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 text-balance">
            Let&apos;s Work <span className="text-primary">Together</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Have a project in mind? I&apos;d love to hear about it. Drop me a message and let&apos;s create something
            amazing.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 max-w-5xl mx-auto">
          <div className="lg:col-span-2 space-y-6">

            <GlassCard className="p-6" hoverEffect={false}>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="text-foreground font-medium">utitbesta@gmail.com</p>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-6" hoverEffect={false}>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Contact</p>
                  <p className="text-foreground font-medium">+234 8063308044</p>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-6" hoverEffect={false}>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="text-foreground font-medium">Uyo, Akwa Ibom State, Nigeria</p>
                </div>
              </div>
            </GlassCard>

            <div className="pt-6">
              <p className="text-muted-foreground text-sm leading-relaxed">
                I&apos;m currently available for freelance projects and full-time opportunities. Let&apos;s build
                something great together.
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <GlassCard className="p-8" hoverEffect={false}>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-input border border-border focus:border-primary focus:ring-1 focus:ring-primary text-foreground placeholder:text-muted-foreground transition-colors outline-none"
                      placeholder="Utitbest Akpan"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-input border border-border focus:border-primary focus:ring-1 focus:ring-primary text-foreground placeholder:text-muted-foreground transition-colors outline-none"
                      placeholder="utitbesta@gmail.com"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-input border border-border focus:border-primary focus:ring-1 focus:ring-primary text-foreground placeholder:text-muted-foreground transition-colors outline-none resize-none"
                    placeholder="Tell me about your project..."
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 hover:scale-[1.02] hover:shadow-[0_0_30px_oklch(0.75_0.18_195/0.5)] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                  data-hover
                >
                 {loading ? (
                    <>
                      <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></span>
                      Sending...
                    </>
                  ) : ( 
                    <>
                      <Send size={18} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </GlassCard>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
})
