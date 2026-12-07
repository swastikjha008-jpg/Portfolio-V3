import { ArrowDown, ArrowUp, MapPin } from "lucide-react";
import { ContactSection } from "./components/contact-section";
import Elias from "./components/elias-author-hero";
import { KeyboardSection } from "./components/keyboard-section";
import { ProjectShowcase } from "./components/project-showcase";
import { Startup } from "./components/startup";
import { site } from "./lib/site";

const socialLinks = [
  { label: "GitHub", href: site.github },
  { label: "LinkedIn", href: site.linkedin },
  { label: "X", href: site.x },
];

export function App() {
  return (
    <>
      <a className="skip-link" href="#projects">Skip to projects</a>
      <Startup />
      <main id="portfolio-start" tabIndex={-1}>
        <Elias
          brand={{ name: "SJ.", href: "#top" }}
          name={{ first: "Swastik", last: "Jha" }}
          navLinks={{
            left: [{ label: "Work", href: "#projects" }, { label: "Stack", href: "#tech-stack" }],
            right: [{ label: "About", href: "#about" }, { label: "Contact", href: "#contact" }],
          }}
          navCta={{ label: "Let’s talk", href: `mailto:${site.email}` }}
          navStatus={{ label: "Based in", detail: site.location }}
          intro={{
            roles: [site.title],
            headline: ["I build for the web.", "Then I build what runs it."],
            description: "I’m Swastik, a developer working across full-stack web applications, applied AI, and cloud infrastructure.",
          }}
          portrait={{ src: site.portrait, alt: "Swastik Jha in a hoodie and headphones", width: 960, height: 1440 }}
          socialLinks={socialLinks}
        />

        <div className="hero-footer">
          <div className="shell hero-footer-inner">
            <span className="mono"><MapPin size={14} aria-hidden /> {site.location}</span>
            <a className="mono" href="#projects">View projects <ArrowDown size={15} aria-hidden /></a>
          </div>
        </div>

        <ProjectShowcase />
        <KeyboardSection />

        <section id="about" className="page-section about-section" aria-labelledby="about-title">
          <div className="shell about-grid">
            <div>
              <div className="section-label"><span /> About</div>
              <h2 id="about-title">A little about me<span>.</span></h2>
            </div>
            <div className="about-copy">
              <p>I’m Swastik Jha, a developer and computer science student based in Lucknow, India. I started programming with C++ in 2025, and since then, my curiosity has taken me from building web applications to designing backend systems, working with cloud infrastructure, and exploring decentralized technologies.</p>
              <p>Today, I’m focused on Web3 development across Solana and Ethereum, building smart contracts with Rust and Solidity while exploring blockchain infrastructure and AI-powered developer tools.</p>
              <p>I enjoy bringing ideas to life through thoughtful design, reliable engineering, and a deep understanding of how things work behind the scenes. For me, every project is an opportunity to learn something new and become a better engineer.</p>
            </div>
          </div>
        </section>

        <ContactSection />
      </main>

      <footer className="site-footer">
        <div className="shell">
          <span>© {new Date().getFullYear()} Swastik Jha</span>
          <a className="text-link" href="#top">Back to top <ArrowUp size={15} aria-hidden /></a>
        </div>
      </footer>
    </>
  );
}
