import { motion } from "motion/react";
import { GraduationCap, MapPin } from "lucide-react";
import { Section } from "./Section";

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About Me"
      title="Crafting reliable, scalable products."
    >
      <div className="grid lg:grid-cols-[1.5fr_1fr] gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl p-8 text-muted-foreground leading-relaxed text-[15px] md:text-base"
        >
          <p>
            I'm a <span className="text-foreground font-medium">Full Stack Developer</span> with
            expertise in React.js, Next.js, Node.js, Express.js, and MongoDB for building
            scalable web applications. Experienced in developing real-time applications,
            REST APIs, authentication systems, and responsive user interfaces.
          </p>
          <p className="mt-4">
            I bring strong problem-solving skills with a focus on
            <span className="text-foreground font-medium"> performance optimization, clean code</span>,
            and delivering efficient user-centric solutions.
          </p>

          <div className="mt-8 grid grid-cols-3 gap-4">
            {[
              { k: "10+", v: "Projects" },
              { k: "5+", v: "Tech Stack" },
              { k: "∞", v: "Curiosity" },
            ].map((s) => (
              <div key={s.v} className="rounded-xl border border-border p-4">
                <div className="text-2xl font-bold text-gradient">{s.k}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.v}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass rounded-2xl p-8 relative overflow-hidden"
        >
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-primary/20 blur-3xl rounded-full" />
          <div className="relative">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono">
              <GraduationCap className="w-3.5 h-3.5" /> Education
            </div>
            <h3 className="mt-4 text-2xl font-semibold">B.Tech in Computer Science & Engineering</h3>
            <p className="mt-2 text-muted-foreground">Ajay Kumar Garg Engineering College</p>
            <div className="mt-4 flex items-center gap-3 text-sm text-muted-foreground">
              <span className="px-3 py-1 rounded-full bg-card border border-border font-mono">
                2023 – 2027
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" /> Ghaziabad, India
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
