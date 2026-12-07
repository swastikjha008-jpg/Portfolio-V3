import { IconBrandLinkedin } from "@tabler/icons-react";
import { ArrowUpRight, Mail } from "lucide-react";
import { siGithub, siX } from "simple-icons";
import { site } from "../lib/site";

export function ContactSection() {
  return (
    <section id="contact" className="page-section contact-section" aria-labelledby="contact-title">
      <div className="shell contact-panel">
        <div className="contact-intro">
          <div className="section-label"><span /> Contact</div>
          <h2 id="contact-title">Let’s<br />connect<span>.</span></h2>
          <a className="contact-email" href={`mailto:${site.email}`}>
            <Mail size={19} aria-hidden />
            <span>{site.email}</span>
            <ArrowUpRight size={20} aria-hidden />
          </a>
        </div>
        <div className="contact-links">
          <a className="contact-card contact-github" href={site.github} target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d={siGithub.path} /></svg>
            <span className="contact-card-copy"><strong>GitHub</strong><span>View my repositories</span></span>
            <ArrowUpRight className="contact-arrow" size={20} aria-hidden />
          </a>
          <a className="contact-card contact-linkedin" href={site.linkedin} target="_blank" rel="noreferrer">
            <IconBrandLinkedin stroke={1.75} aria-hidden />
            <span className="contact-card-copy"><strong>LinkedIn</strong><span>Connect with me</span></span>
            <ArrowUpRight className="contact-arrow" size={17} aria-hidden />
          </a>
          <a className="contact-card contact-x" href={site.x} target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d={siX.path} /></svg>
            <span className="contact-card-copy"><strong>X</strong><span>@SWASTIKJHA32878</span></span>
            <ArrowUpRight className="contact-arrow" size={17} aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
