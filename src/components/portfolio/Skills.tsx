import { motion } from "motion/react";
import { Code, Layout, Server, Database, Wrench, Sparkles } from "lucide-react";
import { Section } from "./Section";

const groups = [
  { icon: Code, title: "Languages", items: ["Java", "Python", "JavaScript", "TypeScript"] },
  { icon: Layout, title: "Frontend", items: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS"] },
  { icon: Server, title: "Backend", items: ["Node.js", "Express.js"] },
  { icon: Database, title: "Database", items: ["MongoDB", "PostgreSQL"] },
  { icon: Wrench, title: "Tools", items: ["Git", "GitHub", "Postman", "REST APIs", "JWT Auth"] },
  { icon: Sparkles, title: "Core", items: ["Full Stack", "DSA", "Problem Solving", "Responsive Design", "Performance"] },
];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="My toolbox for building the web."
      description="A modern stack focused on speed, reliability, and great developer experience."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {groups.map((g, i) => {
          const Icon = g.icon;
          return (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ y: -4 }}
              className="group glass rounded-2xl p-6 relative overflow-hidden"
            >
              <div className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: "linear-gradient(135deg, oklch(0.78 0.18 165 / 0.25), transparent)" }}
              />
              <div className="relative">
                <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary grid place-items-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-lg">{g.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <span
                      key={it}
                      className="px-3 py-1 rounded-full text-xs bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/40 transition"
                    >
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
