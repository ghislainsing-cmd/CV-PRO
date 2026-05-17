import React, { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Github, Linkedin, Mail, Download, ArrowRight, Menu, X } from 'lucide-react';
import ContactModal from './ContactModal';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const mainRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const personalInfo = {
    name: "SINGBEOGO Aimé Ghislain",
    title: "Développeur Web & Créateur de Produits Digitaux",
    stats: [
      { label: "Années d'expérience", value: "3+" },
      { label: "Projets livrés", value: "20+" },
      { label: "Localisation", value: "Dakar, SN" }
    ],
    about: "Je suis passionné par la création d'expériences digitales modernes mêlant design premium, automatisation et intelligence artificielle. Je développe des applications web, des landing pages cinématographiques et des produits digitaux orientés business et innovation. Ma vision est de construire des solutions modernes et impactantes adaptées au marché africain."
  };

  const experiences = [
    {
      period: "2023 - Présent",
      title: "Développeur Frontend & UI/UX",
      company: "Freelance",
      description: "Développement de landing pages premium et interfaces modernes pour projets digitaux et startups."
    },
    {
      period: "2022 - Présent",
      title: "Créateur de Produits Digitaux",
      company: "Indépendant",
      description: "Création et vente de produits digitaux (ebooks, guides, systèmes business)."
    },
    {
      period: "2021 - 2023",
      title: "Développeur IoT & Systèmes Embarqués",
      company: "Projets Académiques & Personnels",
      description: "Développement de projets IoT et automatisation avec Arduino, ESP32 et modules GSM."
    }
  ];

  const skills = [
    { name: "Dev Frontend (React/Next)", level: 90 },
    { name: "UI/UX Design Premium", level: 85 },
    { name: "IA & Automatisation", level: 80 },
    { name: "Marketing & Copywriting", level: 75 },
    { name: "IoT & Systèmes", level: 70 }
  ];

  const education = [
    {
      year: "2023",
      degree: "Master en Informatique",
      institution: "Université de Dakar"
    },
    {
      year: "2020",
      degree: "Licence Génie Logiciel",
      institution: "Institut Polytechnique"
    }
  ];

  // Stable scroll handler ref
  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 30);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {

      // Hero entrance
      gsap.from(".hero-item", {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        delay: 0.2,
        ease: "power3.out"
      });

      // About
      gsap.from(".about-content", {
        scrollTrigger: { trigger: "#about", start: "top 85%" },
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out"
      });

      // Education
      gsap.from(".edu-card", {
        scrollTrigger: { trigger: "#education", start: "top 85%" },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out"
      });

      // Contact
      gsap.from(".contact-item", {
        scrollTrigger: { trigger: "#contact", start: "top 85%" },
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out"
      });

      // Experience cards — adaptive x offset
      mm.add({
        isDesktop: "(min-width: 768px)",
        isMobile:  "(max-width: 767px)"
      }, (context) => {
        const { isDesktop } = context.conditions;
        gsap.utils.toArray(".timeline-card").forEach((card, i) => {
          gsap.from(card, {
            scrollTrigger: { trigger: card, start: "top 85%" },
            x: isDesktop ? (i % 2 === 0 ? -60 : 60) : 0,
            y: isDesktop ? 0 : 30,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            onComplete: () => {
              const dot = card.querySelector('.timeline-dot');
              if (dot) gsap.to(dot, { scale: 1.6, opacity: 0, duration: 0.4, yoyo: true, repeat: 1 });
            }
          });
        });
      });

      // Skill circles
      gsap.utils.toArray(".skill-card").forEach((card) => {
        const circle  = card.querySelector('.skill-circle-progress');
        const counter = card.querySelector('.skill-counter');
        const target  = parseInt(card.dataset.level, 10);
        ScrollTrigger.create({
          trigger: card,
          start: "top 85%",
          onEnter: () => {
            gsap.to(circle, {
              strokeDashoffset: 283 - (283 * target) / 100,
              duration: 1.5,
              ease: "power2.inOut"
            });
            gsap.to({ val: 0 }, {
              val: target,
              duration: 1.5,
              ease: "power2.inOut",
              onUpdate: function () {
                counter.textContent = Math.round(this.targets()[0].val) + "%";
              }
            });
          }
        });
      });

    }, mainRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
  }, [menuOpen]);

  return (
    <div ref={mainRef} className="min-h-screen bg-primary text-background font-sans relative overflow-x-hidden">

      {/* ── Mobile Menu Overlay ─────────────────────────────── */}
      <div
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center
          bg-primary/97 backdrop-blur-xl transition-all duration-500
          ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      >
        <button
          onClick={() => setMenuOpen(false)}
          className="absolute top-6 right-6 p-3 text-background/70 hover:text-accent transition-colors"
          aria-label="Fermer le menu"
        >
          <X size={28} />
        </button>

        <nav className="flex flex-col items-center gap-8">
          {[
            { href: "#about", label: "À propos" },
            { href: "#experience", label: "Expérience" },
            { href: "#skills", label: "Compétences" },
            { href: "#education", label: "Formation" },
          ].map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="text-2xl font-serif italic text-background/80 hover:text-accent transition-colors"
            >
              {label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => { setMenuOpen(false); setModalOpen(true); }}
            className="mt-4 bg-accent text-primary px-8 py-3.5 rounded-full font-sans font-bold text-base hover:scale-[1.03] transition-transform duration-300"
          >
            Me contacter
          </button>
        </nav>
      </div>

      {/* ── Navbar ─────────────────────────────────────────── */}
      <header
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-3xl
          flex items-center justify-between
          px-5 py-3 rounded-full transition-all duration-500
          ${scrolled ? 'bg-white/5 backdrop-blur-xl border border-white/8 shadow-lg' : ''}`}
      >
        <span className="font-black tracking-tight text-lg text-background">SAG<span className="text-accent">.</span></span>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-background/75">
          <a href="#about"      className="hover:text-accent transition-colors">À propos</a>
          <a href="#experience" className="hover:text-accent transition-colors">Expérience</a>
          <a href="#skills"     className="hover:text-accent transition-colors">Compétences</a>
          <a href="#education"  className="hover:text-accent transition-colors">Formation</a>
        </nav>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 bg-accent text-primary
            px-5 py-2 rounded-full font-bold text-sm
            hover:scale-[1.03] transition-transform duration-300"
        >
          <Download size={14} /> Télécharger CV
        </a>

        {/* Mobile burger */}
        <button
          onClick={() => setMenuOpen(true)}
          className="md:hidden p-2 text-background/80 hover:text-accent transition-colors"
          aria-label="Ouvrir le menu"
        >
          <Menu size={26} />
        </button>
      </header>

      {/* ── Hero ───────────────────────────────────────────── */}
      <section
        id="hero"
        className="relative min-h-[100dvh] flex flex-col justify-center items-center
          px-6 pt-28 pb-16 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/50 to-primary pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center text-center w-full max-w-4xl gap-6">

          {/* Avatar */}
          <div className="hero-item w-24 h-24 sm:w-28 sm:h-28 md:w-36 md:h-36
            rounded-full bg-darkText border-2 border-accent/30 flex-shrink-0
            flex items-center justify-center
            shadow-[0_0_60px_rgba(212,168,67,0.12)]">
            <span className="font-serif italic text-2xl md:text-3xl text-accent/50">SAG</span>
            {/* ↑ Remplace par : <img src="votre-photo.jpg" className="w-full h-full rounded-full object-cover" /> */}
          </div>

          {/* Name */}
          <h1 className="hero-item font-black leading-[1.05] tracking-tighter w-full"
            style={{ fontSize: 'clamp(2rem, 7vw + 0.5rem, 5.5rem)' }}>
            {personalInfo.name}
          </h1>

          {/* Title */}
          <p className="hero-item font-serif italic text-accent/90 leading-snug px-2"
            style={{ fontSize: 'clamp(1.1rem, 2.5vw + 0.5rem, 2.25rem)' }}>
            {personalInfo.title}
          </p>

          {/* Stats */}
          <div className="hero-item flex flex-wrap justify-center gap-x-5 gap-y-2 font-mono text-background/55"
            style={{ fontSize: 'clamp(0.7rem, 1.5vw + 0.2rem, 0.9rem)' }}>
            {personalInfo.stats.map((stat, idx) => (
              <React.Fragment key={idx}>
                <span>
                  <span className="text-accent font-semibold">{stat.value}</span>
                  {" "}{stat.label.toLowerCase()}
                </span>
                {idx < personalInfo.stats.length - 1 && (
                  <span className="text-white/20 hidden sm:inline">|</span>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* CTAs */}
          <div className="hero-item flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <a
              href="#"
              download
              className="flex items-center justify-center gap-2
                bg-accent text-primary font-bold rounded-full
                px-7 py-4 sm:px-8
                hover:scale-[1.03] transition-transform duration-300"
            >
              <Download size={17} /> Télécharger CV
            </a>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="flex items-center justify-center gap-2
                border border-white/20 rounded-full font-bold
                px-7 py-4 sm:px-8
                hover:border-accent hover:text-accent transition-colors duration-300"
            >
              Me contacter <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </section>

      {/* ── À propos ───────────────────────────────────────── */}
      <section id="about" className="py-20 md:py-32 px-6 md:px-16 border-t border-white/5">
        <div className="max-w-6xl mx-auto grid md:grid-cols-[auto_2px_1fr] gap-8 md:gap-16 items-start about-content">

          <h2
            className="font-serif italic text-accent leading-tight"
            style={{ fontSize: 'clamp(2rem, 4vw + 0.5rem, 3.5rem)' }}
          >
            Ma<br className="hidden md:block" /> Vision.
          </h2>

          <div className="hidden md:block w-[2px] self-stretch bg-accent/20 rounded-full" />

          <p className="text-background/75 font-light leading-relaxed"
            style={{ fontSize: 'clamp(1rem, 1.5vw + 0.2rem, 1.25rem)' }}>
            {personalInfo.about}
          </p>
        </div>
      </section>

      {/* ── Expérience ─────────────────────────────────────── */}
      <section id="experience" className="py-20 md:py-32 px-6 md:px-16 bg-darkText/25 border-y border-white/5 overflow-hidden">
        <div className="max-w-5xl mx-auto relative">

          <h2
            className="font-bold text-center mb-16 md:mb-24"
            style={{ fontSize: 'clamp(1.6rem, 3vw + 0.5rem, 2.5rem)' }}
          >
            Expérience<span className="text-accent font-serif italic">.</span>
          </h2>

          {/* Vertical line */}
          <div className="absolute left-[18px] md:left-1/2 top-32 md:top-44 bottom-0
            w-px bg-accent/20 md:-translate-x-px rounded-full" />

          <div className="flex flex-col gap-10 md:gap-14">
            {experiences.map((exp, i) => (
              <div
                key={i}
                className={`timeline-card relative flex md:flex-row gap-4 md:gap-8
                  ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Dot */}
                <div className="absolute left-[11px] md:left-1/2 top-7
                  w-3.5 h-3.5 md:w-4 md:h-4
                  rounded-full bg-primary border-2 border-accent
                  md:-translate-x-1/2 z-10 timeline-dot" />

                {/* Spacer (desktop only) */}
                <div className="hidden md:block w-1/2 flex-shrink-0" />

                {/* Card */}
                <div className="flex-1 pl-10 md:pl-0">
                  <div
                    className="bg-darkText/50 border border-white/6 rounded-[1.25rem] md:rounded-[1.75rem]
                      p-5 md:p-8 shadow-xl
                      hover:bg-darkText/70 hover:scale-[1.01]
                      transition-all duration-300"
                  >
                    <span className="font-mono text-accent text-xs md:text-sm
                      bg-accent/10 px-3 py-1 rounded-full inline-block mb-4">
                      {exp.period}
                    </span>
                    <h3 className="font-bold text-lg md:text-xl mb-1">{exp.title}</h3>
                    <p className="font-serif italic text-background/55 text-sm md:text-base mb-3">
                      {exp.company}
                    </p>
                    <p className="text-background/65 text-sm md:text-base leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Compétences ────────────────────────────────────── */}
      <section id="skills" className="py-20 md:py-32 px-6 md:px-16">
        <div className="max-w-5xl mx-auto">
          <h2
            className="font-bold text-center mb-16 md:mb-24"
            style={{ fontSize: 'clamp(1.6rem, 3vw + 0.5rem, 2.5rem)' }}
          >
            Compétences<span className="text-accent font-serif italic">.</span>
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
            {skills.map((skill, i) => (
              <div
                key={i}
                data-level={skill.level}
                className="skill-card bg-darkText/40 border border-white/6 rounded-[1.25rem] md:rounded-[1.75rem]
                  p-4 md:p-6 flex flex-col items-center gap-3 md:gap-4
                  hover:bg-darkText/60 hover:scale-[1.02]
                  transition-all duration-300"
              >
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor"
                      strokeWidth="7" className="text-white/6" />
                    <circle
                      cx="50" cy="50" r="45" fill="none"
                      stroke="currentColor" strokeWidth="7"
                      strokeLinecap="round"
                      className="text-accent skill-circle-progress"
                      strokeDasharray="283" strokeDashoffset="283"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="skill-counter font-mono font-bold text-sm md:text-base text-background">
                      0%
                    </span>
                  </div>
                </div>
                <h3 className="font-semibold text-center text-xs md:text-sm text-background/85 leading-tight">
                  {skill.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Formation ──────────────────────────────────────── */}
      <section id="education" className="py-16 md:py-24 px-6 md:px-16 bg-darkText/20 border-y border-white/5">
        <div className="max-w-3xl mx-auto">
          <h2
            className="font-bold mb-10 md:mb-12"
            style={{ fontSize: 'clamp(1.4rem, 2.5vw + 0.5rem, 2rem)' }}
          >
            Formation<span className="text-accent font-serif italic">.</span>
          </h2>

          <div className="flex flex-col gap-4">
            {education.map((edu, i) => (
              <div
                key={i}
                className="edu-card bg-darkText/50 border border-white/6 rounded-[1.25rem]
                  p-5 md:p-6 flex flex-row items-center justify-between gap-4
                  hover:bg-darkText/70 transition-colors duration-300"
              >
                <div className="min-w-0">
                  <h3 className="font-bold text-base md:text-lg truncate">{edu.degree}</h3>
                  <p className="text-background/55 text-sm mt-0.5 truncate">{edu.institution}</p>
                </div>
                <span className="font-mono text-accent bg-accent/10 px-3 py-1.5 rounded-full text-xs md:text-sm flex-shrink-0">
                  {edu.year}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ────────────────────────────────────────── */}
      <section id="contact" className="relative py-24 md:py-36 px-6 md:px-16 overflow-hidden text-center">
        {/* Glow blob */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[min(600px,100%)] aspect-square bg-accent/5 rounded-full blur-[120px]" />
        </div>

        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center gap-6 md:gap-8">
          <h2
            className="contact-item font-serif italic text-accent leading-tight"
            style={{ fontSize: 'clamp(2rem, 5vw + 0.5rem, 4rem)' }}
          >
            Travaillons ensemble
          </h2>

          <p className="contact-item text-background/60 text-base md:text-lg leading-relaxed">
            Prêt à donner vie à votre prochain projet ambitieux&nbsp;?
          </p>

          <div className="contact-item flex flex-col sm:flex-row flex-wrap justify-center gap-3 w-full">
            {[
              { icon: Mail,     label: "Email",    href: "mailto:contact@example.com" },
              { icon: Linkedin, label: "LinkedIn", href: "#" },
              { icon: Github,   label: "GitHub",   href: "#" }
            ].map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                className="flex items-center justify-center gap-2
                  px-6 py-3.5 rounded-full
                  bg-darkText border border-white/10
                  hover:border-accent/60 hover:text-accent hover:-translate-y-0.5
                  transition-all duration-300 text-sm font-medium"
              >
                <Icon size={18} className="opacity-60" /> {label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="contact-item mt-2
              inline-flex items-center justify-center gap-2
              bg-background text-primary font-bold rounded-full
              px-9 py-4 text-base md:text-lg w-full sm:w-auto
              hover:scale-[1.03] transition-transform duration-300
              shadow-[0_0_50px_rgba(245,243,238,0.15)]"
          >
            Envoyer un message
          </button>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────── */}
      <footer className="bg-darkText border-t border-white/5 rounded-t-[2rem] md:rounded-t-[3rem] py-10 px-6 md:px-16">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">

          <span className="font-black text-lg tracking-tight">
            Ghislain<span className="text-accent">.</span>
          </span>

          <span className="text-background/35 text-xs md:text-sm order-3 md:order-none">
            Fait avec le vibe coding © {new Date().getFullYear()}
          </span>

          <div className="flex items-center gap-2 bg-primary/50 px-4 py-2 rounded-full border border-white/6">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse block" />
            <span className="font-mono text-xs text-background/70">En ligne</span>
          </div>
        </div>
      </footer>

      {/* ── Contact Modal ────────────────────────────────── */}
      <ContactModal open={modalOpen} onClose={() => setModalOpen(false)} />

    </div>
  );
}
