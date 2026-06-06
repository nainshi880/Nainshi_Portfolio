import { Github, Linkedin, Mail, Code2 } from "lucide-react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-border mt-20">
      <div className="mx-auto w-[min(1200px,92%)] py-12 grid md:grid-cols-3 gap-8">
        <div>
          <a href="#home" className="flex items-center gap-2 font-display font-bold">
            <span className="grid place-items-center w-9 h-9 rounded-xl bg-primary/15 text-primary">
              <Code2 className="w-4 h-4" />
            </span>
            <span>Nainshi<span className="text-primary">.</span></span>
          </a>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs">
            Full Stack Developer crafting scalable, user-centric web experiences.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-3">Navigation</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-foreground transition">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-3">Connect</h4>
          <div className="flex items-center gap-3">
            <a aria-label="GitHub" href="https://github.com/nainshi880" target="_blank" rel="noreferrer" className="w-10 h-10 grid place-items-center rounded-xl glass hover:text-primary transition">
              <Github className="w-4 h-4" />
            </a>
            <a aria-label="LinkedIn" href="https://www.linkedin.com/in/nainshi-jaiswal-416087295" target="_blank" rel="noreferrer" className="w-10 h-10 grid place-items-center rounded-xl glass hover:text-primary transition">
              <Linkedin className="w-4 h-4" />
            </a>
            <a aria-label="Email" href="mailto:nainshijaiswal24@gmail.com" className="w-10 h-10 grid place-items-center rounded-xl glass hover:text-primary transition">
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto w-[min(1200px,92%)] py-6 text-xs text-muted-foreground flex flex-col sm:flex-row gap-2 justify-between">
          <span>© 2026 Nainshi Jaiswal. All Rights Reserved.</span>
          <span>Built with React, TypeScript, Tailwind & Motion.</span>
        </div>
      </div>
    </footer>
  );
}
