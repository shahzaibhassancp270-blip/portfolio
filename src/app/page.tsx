"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Download, Mail, MapPin, Menu, X } from "lucide-react";

const HeroScene = dynamic(() => import("@/components/HeroScene"), {
  ssr: false,
  loading: () => <div className="scene-loading" aria-hidden="true" />,
});

const navItems = ["Home", "About", "Skills", "Experience", "Projects", "DevOps Lab", "Contact"];

const skills = [
  ["Cloud", ["AWS", "EC2", "Ubuntu Server", "SSH"]],
  ["Operating Systems", ["Linux", "Ubuntu", "Command Line"]],
  ["Containerization", ["Docker", "Kubernetes"]],
  ["CI/CD", ["Jenkins", "Git", "GitHub"]],
  ["Infrastructure as Code", ["Terraform"]],
  ["Programming", ["Python", "JavaScript", "TypeScript"]],
] as const;

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [sent, setSent] = useState<"idle" | "loading" | "success" | "error">("idle");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
      document.documentElement.style.setProperty("--scroll-progress", `${Math.min(progress, 100)}%`);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["home", "about", "skills", "experience", "projects", "lab", "contact"];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-35% 0px -55%", threshold: [0.05, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tiltSelector = ".glass-panel, .skill-chip, .pipeline-node, .button-primary, .contact-links a, .section-heading h2, .hero h1, .hero h2, .contact-copy h2";
    let activeElement: HTMLElement | null = null;

    const clearTilt = () => {
      activeElement?.style.removeProperty("--tilt-x");
      activeElement?.style.removeProperty("--tilt-y");
      activeElement = null;
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;

      const target = event.target instanceof Element
        ? event.target.closest<HTMLElement>(tiltSelector)
        : null;

      if (target !== activeElement) {
        clearTilt();
        activeElement = target;
      }

      if (!target) return;

      const bounds = target.getBoundingClientRect();
      const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
      const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
      const angle = target.matches(".glass-panel") ? 4 : 6;

      target.style.setProperty("--tilt-x", `${(-vertical * angle).toFixed(2)}deg`);
      target.style.setProperty("--tilt-y", `${(horizontal * angle).toFixed(2)}deg`);
    };

    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", clearTilt);

    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", clearTilt);
      clearTilt();
    };
  }, []);

  async function submitContact(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent("loading");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error();
      setSent("success");
      form.reset();
    } catch {
      setSent("error");
    }
  }

  return (
    <main id="main-content">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <div className="noise" />
      <div className="scroll-progress" />
      <nav className={`nav ${scrolled ? "nav-scrolled" : ""}`} aria-label="Primary navigation">
        <a className="brand" href="#home" aria-label="Go to home"><span>SH</span></a>
        <div id="primary-menu" className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase() === "devops lab" ? "lab" : item.toLowerCase()}`}
              className={activeSection === (item.toLowerCase() === "devops lab" ? "lab" : item.toLowerCase()) ? "active" : ""}
              aria-current={activeSection === (item.toLowerCase() === "devops lab" ? "lab" : item.toLowerCase()) ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </div>
        <a className="nav-connect" href="#contact">Let&apos;s talk <ArrowUpRight size={15} /></a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen} aria-controls="primary-menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      <section className="hero" id="home">
        <div className="hero-grid" />
        <div className="hero-orb orb-one" />
        <div className="hero-orb orb-two" />
        <div className="hero-copy">
          <p className="eyebrow"><span /> Available for opportunities</p>
          <p className="hello">HELLO, I&apos;M</p>
          <h1><span>SHAHZAIB</span><br />HASSAN</h1>
          <h2>Engineering Reliable Infrastructure.<br /><em>Automating the Future.</em></h2>
          <p className="hero-description">I&apos;m a Software Engineering professional passionate about DevOps, AWS Cloud, Linux, containerization, and infrastructure automation.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore My Work <ArrowDown size={16} /></a>
            <a className="button button-secondary" href="/resume.pdf"><Download size={16} /> Download Resume</a>
          </div>
          <div className="hero-meta">
            <span><MapPin size={14} /> Lahore, Pakistan</span>
            <span className="status-dot" />
          </div>
        </div>
        <div className="hero-visual" role="img" aria-label="Interactive 3D portrait of Shahzaib Hassan">
          <HeroScene />
          <div className="identity-tag"><span>01</span><div><b>Digital Identity</b><small>Shahzaib Hassan</small></div></div>
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
      </section>

      <section className="section about" id="about">
        <div className="section-heading"><h2>Beyond the Code.<br /><span>Building What&apos;s Next.</span></h2></div>
        <div className="about-grid">
          <div className="about-copy">
            <p>I&apos;m Shahzaib Hassan, a Software Engineering professional with a strong interest in DevOps Engineering, cloud computing, and infrastructure automation.</p>
            <p>My journey revolves around understanding how applications are developed, deployed, automated, and maintained.</p>
          </div>
          <div className="focus-cards">
            {[
              ["01", "Cloud & Infrastructure", "Exploring AWS services, cloud infrastructure, Linux environments, and server management."],
              ["02", "DevOps & Automation", "Developing knowledge of containerization, CI/CD pipelines, scripting, and infrastructure automation."],
              ["03", "Software Engineering", "Combining software engineering knowledge with modern application development and deployment practices."],
            ].map(([number, title, text]) => (
              <article className="focus-card glass-panel" key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="skills">
        <div className="section-heading"><h2>My Engineering <span>Arsenal.</span></h2></div>
        <div className="skills-grid">
          {skills.map(([category, items]) => (
            <article className="skill-category glass-panel" key={category}>
              <div className="skill-category-title"><span>+</span><h3>{category}</h3></div>
              <div className="skill-items">{items.map((item) => <span className="skill-chip" key={item}>{item}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="experience">
        <div className="section-heading"><h2>My Professional <span>Journey.</span></h2></div>
        <div className="timeline">
          <div className="timeline-line"><span /></div>
          <article className="experience-card glass-panel">
            <div className="experience-logo" aria-hidden="true">OI</div>
            <div className="experience-main"><p>JAN 2026 — APR 2026</p><h3>Oasis Infobyte</h3><h4>Mobile Application Developer Intern</h4></div>
            <span className="internship">INTERNSHIP</span>
          </article>
        </div>
      </section>

      <section className="section" id="projects">
        <div className="section-heading"><h2>Selected Work <span>&amp; Projects.</span></h2></div>
        <article className="project-feature">
          <div className="browser-shell glass-panel">
            <div className="browser-bar"><div><i /><i /><i /></div><span>seomacho.app</span></div>
            <div className="browser-content">
              <aside><b>SEO MACHO</b><span>Dashboard</span><span>Research</span><span>Writing</span><span>Optimization</span></aside>
              <div className="seo-dashboard"><div className="metric-row"><span><small>Articles</small><b>19</b></span><span><small>AI Agents</small><b>19</b></span><span><small>Workflow</small><b>Live</b></span></div><div className="chart"><div /><div /><div /><div /><div /><div /><div /></div></div>
            </div>
          </div>
          <div className="project-info glass-panel"><p>FEATURED PROJECT <span>01</span></p><h3>SEO MACHO</h3><p className="project-category">AI-powered SEO content production</p><p>SEO Macho brings keyword research, AI-assisted writing, SEO audits, content optimization, and publishing into one browser-based workflow.</p><div className="badges"><span>Next.js 16</span><span>AI Agents</span><span>Supabase</span><span>SSE</span></div><p className="architecture"><b>19 AI agents</b><span>Research · Writing · Optimization</span></p></div>
        </article>
      </section>

      <section className="section lab" id="lab">
        <div className="section-heading"><h2>Inside My <span>DevOps Universe.</span></h2></div>
        <div className="pipeline glass-panel" role="list" aria-label="Conceptual software delivery pipeline">
          {[
            ["Developer", "D"],
            ["GitHub", "GH"],
            ["Jenkins", "JK"],
            ["Docker", "DK"],
            ["AWS EC2", "AWS"],
            ["Deployed App", "APP"],
          ].map(([name, mark], index) => (
            <div className="pipeline-node-wrap" key={name} role="listitem">
              <div className="pipeline-node"><b aria-hidden="true">{mark}</b><span>{name}</span></div>
              {index < 5 && <div className="pipeline-line" aria-hidden="true"><i /></div>}
            </div>
          ))}
        </div>
        <p className="concept-note">Conceptual infrastructure visualization — not a live deployment.</p>
      </section>

      <section className="section education-cert" id="education">
        <div>
          <div className="section-heading compact"><h2>Education</h2></div>
          <article className="education-card glass-panel"><div className="school-mark" aria-hidden="true">SU</div><p className="credential-date">MAR 2023 — JAN 2027</p><h3>The Superior University</h3><h4>Bachelor of Science in Software Engineering</h4><span className="credential-type">Bachelor&apos;s degree</span></article>
        </div>
        <div id="certifications">
          <div className="section-heading compact"><h2>Certifications</h2></div>
          <article className="certificate-card glass-panel"><div className="certificate-preview"><span>NAVTTC</span><b>Mobile Application<br />Development</b><small>TRAINING CERTIFICATE</small></div><div className="certificate-copy"><p className="credential-date">PROFESSIONAL TRAINING</p><h3>Mobile Application Development</h3><p>National Vocational &amp; Technical Training Commission</p><span className="credential-type">Certificate details</span></div></article>
        </div>
      </section>

      <section className="section contact" id="contact">
        <div className="contact-copy"><h2>Let&apos;s Build Something <span>Extraordinary.</span></h2><p>I&apos;m always interested in connecting with developers, cloud professionals, and technology enthusiasts. Let&apos;s connect, collaborate, and explore opportunities.</p><div className="contact-links"><a href="mailto:shahzaib.devaiandml@gmail.com"><Mail size={18} /><span><small>Email</small>shahzaib.devaiandml@gmail.com</span></a><a href="https://www.linkedin.com/in/shahzaib-hassan-devops-engineer/" target="_blank" rel="noreferrer"><b className="social-text">in</b><span><small>LinkedIn</small>Shahzaib Hassan</span></a></div></div>
        <form className="contact-form glass-panel" onSubmit={submitContact}>
          <div className="form-row"><label>Name<input name="name" required /></label><label>Email<input name="email" type="email" required /></label></div>
          <label>Subject<input name="subject" required /></label>
          <label>Message<textarea name="message" required rows={5} /></label>
          <button className="button button-primary" type="submit" disabled={sent === "loading"}>{sent === "loading" ? "Sending..." : "Send Message"} <ArrowUpRight size={16} /></button>
          {sent === "success" && <p className="form-status success" role="status">Your message was sent successfully.</p>}
          {sent === "error" && <p className="form-status error" role="alert">Unable to send your message right now. Please try again later or use the email or LinkedIn links.</p>}
        </form>
      </section>

      <footer><div><a className="brand" href="#home"><span>SH</span></a><p>Engineering the Future,<br />One Deployment at a Time.</p></div><div className="footer-links"><a href="#home">Home</a><a href="#about">About</a><a href="#projects">Projects</a><a href="#contact">Contact</a></div><div className="footer-social"><a href="https://www.linkedin.com/in/shahzaib-hassan-devops-engineer/" aria-label="LinkedIn" className="social-text">in</a><a href="mailto:shahzaib.devaiandml@gmail.com" aria-label="Email"><Mail size={18} /></a><a href="#home" aria-label="Back to top"><ArrowDown size={18} className="rotate" /></a></div><p className="copyright">© {new Date().getFullYear()} Shahzaib Hassan</p></footer>
    </main>
  );
}
