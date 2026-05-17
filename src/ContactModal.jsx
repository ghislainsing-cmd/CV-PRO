import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { X, MessageCircle, Mail, Linkedin, Github, Send, MapPin, Clock } from 'lucide-react';

const PROJECT_CHIPS = [
  'Landing Page Premium',
  'Application Web',
  'Automatisation IA',
  'Collaboration',
  'Design UI/UX',
  'Autre',
];

export default function ContactModal({ open, onClose }) {
  const overlayRef = useRef(null);
  const panelRef   = useRef(null);

  const [selectedChips, setSelectedChips] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', message: '', budget: '' });
  const [sent, setSent] = useState(false);

  // GSAP open / close
  useEffect(() => {
    if (!overlayRef.current || !panelRef.current) return;

    if (open) {
      document.body.style.overflow = 'hidden';
      gsap.set(overlayRef.current, { display: 'flex' });
      gsap.fromTo(overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: 'power2.out' }
      );
      gsap.fromTo(panelRef.current,
        { opacity: 0, y: 32, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: 'power3.out', delay: 0.05 }
      );
    } else {
      gsap.to(panelRef.current,  { opacity: 0, y: 24, scale: 0.97, duration: 0.25, ease: 'power2.in' });
      gsap.to(overlayRef.current, {
        opacity: 0, duration: 0.3, ease: 'power2.in', delay: 0.1,
        onComplete: () => {
          if (overlayRef.current) gsap.set(overlayRef.current, { display: 'none' });
          document.body.style.overflow = '';
        }
      });
    }
  }, [open]);

  const toggleChip = (chip) => {
    setSelectedChips(prev =>
      prev.includes(chip) ? prev.filter(c => c !== chip) : [...prev, chip]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => { setSent(false); onClose(); }, 2500);
  };

  const contactLinks = [
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      sub: 'Réponse rapide',
      color: '#25D366',
      href: 'https://wa.me/00226XXXXXXXX',
    },
    {
      icon: Mail,
      label: 'Email',
      sub: 'Sous 24 h',
      color: '#D4A843',
      href: 'mailto:contact@singbeogo.dev',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      sub: 'Profil professionnel',
      color: '#0A66C2',
      href: '#',
    },
    {
      icon: Github,
      label: 'GitHub',
      sub: 'Code & projets',
      color: '#E8E4DD',
      href: '#',
    },
  ];

  return (
    <div
      ref={overlayRef}
      style={{ display: 'none' }}
      className="fixed inset-0 z-[60] items-end sm:items-center justify-center
        bg-primary/70 backdrop-blur-md px-0 sm:px-4"
      onClick={(e) => e.target === overlayRef.current && onClose()}
    >
      <div
        ref={panelRef}
        className="relative w-full sm:max-w-2xl max-h-[92dvh] sm:max-h-[90vh]
          overflow-y-auto overscroll-contain
          bg-[#13131A] border border-white/8
          rounded-t-[2rem] sm:rounded-[2rem]
          shadow-[0_32px_80px_rgba(0,0,0,0.6),0_0_0_1px_rgba(212,168,67,0.06)]
          scrollbar-thin"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Glow accent top */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-16 bg-accent/5 blur-2xl rounded-full pointer-events-none" />

        {/* ── Header ── */}
        <div className="flex items-start justify-between px-6 sm:px-8 pt-7 pb-5 border-b border-white/6">
          <div>
            <h2 className="font-black text-xl sm:text-2xl text-background tracking-tight">
              Me contacter
            </h2>
            <p className="text-background/45 text-sm mt-1 font-light">
              Discutons de votre prochain projet.
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/6 hover:bg-white/12 flex items-center justify-center
              transition-colors duration-200 flex-shrink-0 mt-0.5"
          >
            <X size={15} className="text-background/60" />
          </button>
        </div>

        <div className="px-6 sm:px-8 py-6 space-y-8">

          {/* ── Contact rapide ── */}
          <div>
            <p className="font-mono text-xs text-accent/70 uppercase tracking-widest mb-4">
              Contact direct
            </p>
            <div className="grid grid-cols-2 gap-3">
              {contactLinks.map(({ icon: Icon, label, sub, color, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 p-4 rounded-xl
                    bg-white/[0.04] border border-white/6
                    hover:border-white/14 hover:bg-white/[0.07]
                    hover:-translate-y-0.5
                    transition-all duration-250"
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: color + '18' }}
                  >
                    <Icon size={16} style={{ color }} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-background/90 truncate">{label}</div>
                    <div className="text-xs text-background/40 truncate">{sub}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* ── Type de projet ── */}
          <div>
            <p className="font-mono text-xs text-accent/70 uppercase tracking-widest mb-4">
              Quel est votre besoin ?
            </p>
            <div className="flex flex-wrap gap-2">
              {PROJECT_CHIPS.map((chip) => {
                const active = selectedChips.includes(chip);
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => toggleChip(chip)}
                    className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-200
                      ${active
                        ? 'bg-accent text-primary shadow-[0_0_14px_rgba(212,168,67,0.3)]'
                        : 'bg-white/5 text-background/60 border border-white/8 hover:border-white/18 hover:text-background/85'
                      }`}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── Formulaire ── */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="font-mono text-xs text-accent/70 uppercase tracking-widest">
              Votre message
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs text-background/40 font-medium">Nom</label>
                <input
                  type="text"
                  required
                  placeholder="Votre nom"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className="w-full bg-white/[0.04] border border-white/8 rounded-xl px-4 py-3
                    text-sm text-background placeholder-background/25
                    focus:outline-none focus:border-accent/50
                    focus:shadow-[0_0_0_3px_rgba(212,168,67,0.08)]
                    transition-all duration-200"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-background/40 font-medium">Email</label>
                <input
                  type="email"
                  required
                  placeholder="votre@email.com"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="w-full bg-white/[0.04] border border-white/8 rounded-xl px-4 py-3
                    text-sm text-background placeholder-background/25
                    focus:outline-none focus:border-accent/50
                    focus:shadow-[0_0_0_3px_rgba(212,168,67,0.08)]
                    transition-all duration-200"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-background/40 font-medium">Budget estimé (optionnel)</label>
              <input
                type="text"
                placeholder="Ex : 500 000 FCFA, 1 000 €…"
                value={form.budget}
                onChange={e => setForm(f => ({ ...f, budget: e.target.value }))}
                className="w-full bg-white/[0.04] border border-white/8 rounded-xl px-4 py-3
                  text-sm text-background placeholder-background/25
                  focus:outline-none focus:border-accent/50
                  focus:shadow-[0_0_0_3px_rgba(212,168,67,0.08)]
                  transition-all duration-200"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-background/40 font-medium">Message</label>
              <textarea
                required
                rows={4}
                placeholder="Décrivez votre projet ou votre besoin…"
                value={form.message}
                onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                className="w-full bg-white/[0.04] border border-white/8 rounded-xl px-4 py-3
                  text-sm text-background placeholder-background/25 resize-none
                  focus:outline-none focus:border-accent/50
                  focus:shadow-[0_0_0_3px_rgba(212,168,67,0.08)]
                  transition-all duration-200"
              />
            </div>

            {/* CTA */}
            <button
              type="submit"
              disabled={sent}
              className={`w-full flex items-center justify-center gap-2
                py-4 rounded-xl font-bold text-sm
                transition-all duration-300
                ${sent
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                  : 'bg-accent text-primary hover:scale-[1.02] hover:shadow-[0_0_28px_rgba(212,168,67,0.35)] active:scale-[0.98]'
                }`}
            >
              {sent ? (
                <>✓ Message envoyé — À très bientôt !</>
              ) : (
                <><Send size={16} /> Envoyer la demande</>
              )}
            </button>
          </form>

          {/* ── Disponibilité ── */}
          <div className="border-t border-white/6 pt-6 flex flex-col sm:flex-row gap-4
            text-xs text-background/35 font-light">
            <div className="flex items-center gap-2">
              <MapPin size={13} className="text-accent/50 flex-shrink-0" />
              <span>Basé au Burkina Faso — Ouvert aux collaborations internationales.</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={13} className="text-accent/50 flex-shrink-0" />
              <span>Disponible pour missions freelance et projets innovants.</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
