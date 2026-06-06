import { motion } from "motion/react";
import { Github, ExternalLink } from "lucide-react";
import { Section } from "./Section";
import chatApp from "@/assets/project-chatapp.jpg";
import storeIt from "@/assets/project-storeit.jpg";
import jobPortal from "@/assets/project-jobportal.jpg";

const projects = [
  {
    title: "ChatApp",
    image: chatApp,
    description:
      "A real-time chat application featuring secure authentication, instant messaging, user management, and a fully responsive interface.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "JWT"],
    github: "https://github.com/nainshi880",
    demo: "#",
    features: ["Real-time messaging", "Auth & authorization", "Modern chat UI"],
  },
  {
    title: "StoreIt",
    image: storeIt,
    description:
      "A cloud-based file storage and management platform that lets users upload, organize, and securely access files from anywhere.",
    stack: ["Next.js", "TypeScript", "Tailwind", "MongoDB", "REST API"],
    github: "https://github.com/nainshi880",
    demo: "#",
    features: ["Secure uploads", "Cloud storage", "File organization"],
  },
  {
    title: "Job Portal",
    image: jobPortal,
    description:
      "A full-stack job portal enabling companies to post jobs and candidates to apply seamlessly through a secure, scalable platform.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT", "RBAC"],
    github: "https://github.com/nainshi880",
    demo: "#",
    features: ["JWT auth", "Role-based access", "Application tracking"],
  },
];

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Selected Work"
      title="Projects I'm proud of."
      description="Real-world full-stack applications built end-to-end — from data model to polished UI."
    >
      <div className="space-y-16">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className={`grid lg:grid-cols-2 gap-8 items-center ${
              i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
            }`}
          >
            <div className="group relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/30 via-accent/20 to-secondary/30 blur-3xl rounded-3xl opacity-60 group-hover:opacity-100 transition-opacity" />
              <div className="relative glass rounded-2xl p-1 overflow-hidden">
                <img
                  src={p.image}
                  alt={`${p.title} preview`}
                  width={1280}
                  height={800}
                  loading="lazy"
                  className="rounded-2xl w-full h-auto transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
            </div>

            <div>
              <div className="text-xs font-mono text-primary mb-2">0{i + 1} · Project</div>
              <h3 className="text-3xl md:text-4xl font-bold">{p.title}</h3>
              <p className="mt-4 text-muted-foreground leading-relaxed">{p.description}</p>

              <ul className="mt-5 grid sm:grid-cols-2 gap-2 text-sm text-muted-foreground">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {p.stack.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-md bg-card border border-border text-xs font-mono text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex gap-3">
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass hover:bg-white/10 text-sm transition"
                >
                  <Github className="w-4 h-4" /> GitHub
                </a>
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:shadow-[var(--shadow-glow)] transition"
                >
                  <ExternalLink className="w-4 h-4" /> Live Demo
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
