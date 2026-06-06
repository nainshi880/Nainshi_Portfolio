import { motion } from "motion/react";
import { Mail, Github, Linkedin, ArrowUpRight, Send, Loader2 } from "lucide-react";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Section } from "./Section";
import { toast } from "sonner";

const EMAIL = "nainshijaiswal24@gmail.com";
const GITHUB_URL = "https://github.com/nainshi880";
const LINKEDIN_URL = "https://www.linkedin.com/in/nainshi-jaiswal-416087295";

const contacts = [
  { icon: Mail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: Github, label: "GitHub", value: "github.com/nainshi880", href: GITHUB_URL },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/nainshi-jaiswal-416087295", href: LINKEDIN_URL },
];

const SERVICE_ID = "service_1p5vdsm";
const TEMPLATE_ID = "template_3qarhh8";
const PUBLIC_KEY = "GjlmMGHu5LovQOCXJ";

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    const formData = new FormData(formRef.current);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || name.length > 100) return toast.error("Please enter a valid name (max 100 chars).");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 255) return toast.error("Please enter a valid email.");
    if (!message || message.length > 2000) return toast.error("Message must be 1-2000 characters.");

    setLoading(true);
    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, { publicKey: PUBLIC_KEY });
      toast.success("Message sent! I'll get back to you soon.");
      formRef.current.reset();
    } catch (err) {
      console.error(err);
      toast.error("Failed to send. Please try again or email directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section
      id="contact"
      eyebrow="Get In Touch"
      title="Let's build something great."
      description="Open to internships, full-time SDE roles, and exciting collaborations."
    >
      <div className="relative overflow-hidden glass rounded-3xl p-8 md:p-12">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary/20 blur-3xl rounded-full" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-secondary/20 blur-3xl rounded-full" />

        <div className="relative grid lg:grid-cols-[1.2fr_1fr] gap-10">
          <div>
            <h3 className="text-3xl md:text-4xl font-bold">
              Have a project in mind?{" "}
              <span className="text-gradient">Let's talk.</span>
            </h3>
            <p className="mt-3 text-muted-foreground max-w-md">
              Drop me a message — I'll get back within a day.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-card/60 border border-border hover:border-primary/50 text-sm font-medium transition"
              >
                <Mail className="w-4 h-4 text-primary" />
                {EMAIL}
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-card/60 border border-border hover:border-primary/50 text-sm font-medium transition"
              >
                <Github className="w-4 h-4 text-primary" />
                GitHub
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-card/60 border border-border hover:border-primary/50 text-sm font-medium transition"
              >
                <Linkedin className="w-4 h-4 text-primary" />
                LinkedIn
              </a>
            </div>

            <form ref={formRef} onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  maxLength={100}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-card/60 border border-border focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/30 transition text-foreground placeholder:text-muted-foreground"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your email"
                  maxLength={255}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-card/60 border border-border focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/30 transition text-foreground placeholder:text-muted-foreground"
                />
              </div>
              <textarea
                name="message"
                placeholder="Your message"
                rows={5}
                maxLength={2000}
                required
                className="w-full px-4 py-3 rounded-xl bg-card/60 border border-border focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/30 transition text-foreground placeholder:text-muted-foreground resize-none"
              />
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:shadow-[var(--shadow-glow)] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</>
                ) : (
                  <><Send className="w-4 h-4" /> Send Message</>
                )}
              </button>
            </form>
          </div>

          <div className="space-y-3">
            {contacts.map((c, i) => {
              const Icon = c.icon;
              return (
                <motion.a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="group flex items-center justify-between gap-4 p-4 rounded-2xl bg-card/60 border border-border hover:border-primary/50 transition"
                >
                  <span className="flex items-center gap-4">
                    <span className="w-10 h-10 rounded-xl bg-primary/10 text-primary grid place-items-center">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span>
                      <span className="block text-xs text-muted-foreground">{c.label}</span>
                      <span className="block text-foreground font-medium text-sm">{c.value}</span>
                    </span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}
