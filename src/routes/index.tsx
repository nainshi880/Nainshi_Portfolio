import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Achievements } from "@/components/portfolio/Achievements";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nainshi Jaiswal — Full Stack Developer" },
      {
        name: "description",
        content:
          "Portfolio of Nainshi Jaiswal, a Full Stack Developer building scalable web apps with React, Next.js, Node.js and MongoDB.",
      },
      { property: "og:title", content: "Nainshi Jaiswal — Full Stack Developer" },
      {
        property: "og:description",
        content:
          "Full Stack Developer specializing in React, Next.js, Node.js and MongoDB. Explore projects, skills, and ways to collaborate.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Nainshi Jaiswal",
          jobTitle: "Full Stack Developer",
          email: "mailto:nainshijaiswal24@gmail.com",
          url: "https://github.com/nainshi880",
          sameAs: [
            "https://github.com/nainshi880",
            "https://www.linkedin.com/in/nainshi-jaiswal-416087295",
          ],
          alumniOf: "Ajay Kumar Garg Engineering College",
          knowsAbout: [
            "React.js", "Next.js", "Node.js", "Express.js",
            "MongoDB", "PostgreSQL", "TypeScript", "JavaScript",
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Achievements />
      <Contact />
      <Footer />
    </main>
  );
}
