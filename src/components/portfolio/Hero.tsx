import { motion } from "motion/react";
import { ArrowRight, Download, Mail, Github, Linkedin, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-primary/20 blur-3xl animate-blob" />
        <div className="absolute top-40 right-10 w-96 h-96 rounded-full bg-secondary/20 blur-3xl animate-blob [animation-delay:-4s]" />
        <div className="absolute bottom-10 left-1/3 w-80 h-80 rounded-full bg-accent/20 blur-3xl animate-blob [animation-delay:-8s]" />
        <div className="absolute inset-0 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      <div className="mx-auto w-[min(1200px,92%)] grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
        <div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="text-5xl md:text-7xl font-bold leading-[1.05]"
          >
            Hi, I'm <span className="text-primary">Nainshi Jaiswal</span>
            <br />
            <span className="text-foreground/90">Full Stack Developer</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg text-muted-foreground max-w-xl"
          >
            Building scalable web applications and exceptional digital experiences with
            React, Next.js, Node.js & MongoDB.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:shadow-[var(--shadow-glow)] transition-all"
            >
              View Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass text-foreground font-medium hover:bg-white/10 transition"
            >
              <Mail className="w-4 h-4" /> Contact Me
            </a>
            <a
              href="https://drive.google.com/file/d/1k0zlBWGCqyM3-NDQyxuqovUUnyurLgya/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-border text-foreground font-medium hover:border-primary/60 transition"
            >
              <Download className="w-4 h-4" /> Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-10 flex items-center gap-5 text-muted-foreground"
          >
            <a href="https://github.com/nainshi880" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-primary transition">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/nainshi-jaiswal-416087295" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-primary transition">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="mailto:nainshijaiswal24@gmail.com" aria-label="Email" className="hover:text-primary transition">
              <Mail className="w-5 h-5" />
            </a>
          </motion.div>
        </div>

        {/* Code card visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute -inset-6 bg-gradient-to-br from-primary/30 via-accent/20 to-secondary/30 blur-3xl rounded-3xl" />
          <div className="relative glass rounded-3xl p-1 shadow-[var(--shadow-elevated)]">
            <div className="rounded-[1.4rem] bg-card/90 overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
                <span className="w-2.5 h-2.5 rounded-full bg-destructive/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-primary/80" />
                <span className="ml-3 text-xs text-muted-foreground font-mono">developer.tsx</span>
              </div>
              <pre className="p-5 text-[13px] leading-relaxed font-mono text-muted-foreground overflow-x-auto">
{`const `}<span className="text-accent">dev</span>{` = {
  `}<span className="text-primary">name</span>{`: `}<span className="text-secondary">"Nainshi Jaiswal"</span>{`,
  `}<span className="text-primary">role</span>{`: `}<span className="text-secondary">"Full Stack Developer"</span>{`,
  `}<span className="text-primary">stack</span>{`: [
    `}<span className="text-secondary">"React"</span>{`, `}<span className="text-secondary">"Next.js"</span>{`,
    `}<span className="text-secondary">"Node.js"</span>{`, `}<span className="text-secondary">"MongoDB"</span>{`,
  ],
  `}<span className="text-primary">passion</span>{`: `}<span className="text-secondary">"building things"</span>{`,
  `}<span className="text-primary">open</span>{`: `}<span className="text-accent">true</span>{`,
};`}
              </pre>
              <div className="px-5 pb-5 flex items-center gap-2 text-xs text-muted-foreground font-mono">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                Currently building real-time apps
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
