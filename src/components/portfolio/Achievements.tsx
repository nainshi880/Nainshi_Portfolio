import { motion } from "motion/react";
import { Trophy, Cpu, Layers, ShieldCheck } from "lucide-react";
import { Section } from "./Section";

const items = [
  { icon: Cpu, title: "Strong DSA Foundation", desc: "Solid grasp of data structures & algorithms applied to real problems." },
  { icon: Layers, title: "Full Stack Expertise", desc: "End-to-end ownership from database schema to polished UI." },
  { icon: Trophy, title: "Scalable Web Apps", desc: "Built and shipped production-grade features with clean architecture." },
  { icon: ShieldCheck, title: "Secure REST & Auth", desc: "JWT-based authentication and well-designed REST APIs." },
];

export function Achievements() {
  return (
    <Section
      id="achievements"
      eyebrow="Achievements"
      title="What I bring to the table."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {items.map((it, i) => {
          const Icon = it.icon;
          return (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl p-6"
            >
              <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary grid place-items-center mb-4">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-semibold">{it.title}</h3>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{it.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
