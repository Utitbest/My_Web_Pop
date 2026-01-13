import { memo } from "react"
import { Github, Linkedin, Twitter } from "lucide-react"

export const Footer = memo(function Footer() {
  return (
    <footer className="relative py-12 border-t border-border/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <a href="#" className="text-xl font-bold text-foreground hover:scale-105 transition-transform" data-hover>
            <span className="text-primary">{"<"}</span>
            UT
            <span className="text-primary">{"/>"}</span>
          </a>

          <p className="text-sm text-muted-foreground text-center">
            © {new Date().getFullYear()} Utitbest Akpan. All rights reserved. ❤️
          </p>

          <div className="flex items-center gap-4">
            {[
              { icon: Github, href: "https://github.com/Utitbest", label: "GitHub" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/utitbest/", label: "LinkedIn" },
              { icon: Twitter, href: "https://x.com/utitbest", label: "Twitter" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                className="p-2 text-muted-foreground hover:text-primary hover:scale-110 hover:-translate-y-0.5 transition-all"
                data-hover
                aria-label={label}
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
})
