import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Instagram, Menu, X } from 'lucide-react';
import { FIRM_INFO, TRUST_STRIP } from './data/firmData';
import { CellucciMonogramLogo } from './components/BrandMarks';
import { HeroReel } from './components/HeroReel';
import { AboutPrincipal } from './components/AboutPrincipal';
import { SpecialtiesShowcase } from './components/SpecialtiesShowcase';
import { EditorialInsights } from './components/EditorialInsights';
import { ContactSection } from './components/ContactSection';

const NAV_LINKS = [
  { href: '#estudio', label: 'El Estudio' },
  { href: '#especialidades', label: 'Especialidades' },
  { href: '#analisis', label: 'Análisis' },
  { href: '#contacto', label: 'Contacto' }
];

function CampaignInterlude() {
  const bannerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start']
  });

  const yMove = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);
  const scaleMove = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.01, 1.08]);

  return (
    <section ref={bannerRef} className="campaign-interlude" aria-label="Visión Estratégica">
      <div className="campaign-interlude-media">
        <motion.img
          src="/images/courthouse-dusk.jpg"
          alt="Arquitectura judicial al anochecer"
          className="campaign-interlude-img"
          style={{ y: yMove, scale: scaleMove }}
          loading="lazy"
        />
        <div className="campaign-interlude-overlay" />
      </div>

      <div className="container campaign-interlude-body">
        <span className="eyebrow-gold">CELLUCCI Y ASOCIADOS • VISIÓN ESTRATÉGICA</span>
        <h2 className="campaign-quote font-serif-editorial">
          “En cada causa, el rigor técnico marca la diferencia entre{' '}
          <em className="gold-shimmer-text">reaccionar y prevalecer.</em>”
        </h2>
        <a
          href={FIRM_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline-clean"
        >
          <span>Coordinar consulta confidencial</span>
          <ArrowUpRight size={15} />
        </a>
      </div>
    </section>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    const onResize = () => {
      if (window.innerWidth > 1024) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div className="app-shell">
      {/* Sleek Minimal Sticky Header */}
      <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
        <div className="container header-inner">
          <a href="#inicio" className="header-brand-link">
            <CellucciMonogramLogo variant="horizontal" />
          </a>

          <nav className="header-nav" aria-label="Navegación principal">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="header-nav-link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a
              href={FIRM_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="header-ig-link"
              aria-label="Instagram @abogonline"
            >
              <Instagram size={16} />
              <span>{FIRM_INFO.instagramHandle}</span>
            </a>

            <a
              href={FIRM_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-sm"
            >
              <span>Consultar</span>
              <ArrowUpRight size={14} />
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              className="mobile-nav-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <div className="container mobile-nav-inner">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="mobile-nav-link font-serif-editorial"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href={FIRM_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-primary btn-full"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span>WhatsApp • {FIRM_INFO.phoneDisplay}</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* 1. Advertising Hero with Moving Realistic Photography */}
        <HeroReel />

        {/* 2. Serene Institutional Trust Strip (Replaces noisy scrolling ticker) */}
        <section className="trust-strip" aria-label="Credenciales institucionales">
          <div className="container trust-strip-grid">
            {TRUST_STRIP.map((item) => (
              <div key={item.value} className="trust-item">
                <span className="trust-value font-serif-editorial">{item.value}</span>
                <span className="trust-label">{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Warm Alabaster Parchment Profile — Dra. Elsa G. Cellucci */}
        <AboutPrincipal />

        {/* 4. Visual Specialties Split Stage with Pure Moving Photography */}
        <SpecialtiesShowcase />

        {/* 5. Billboard Architectural Moving Interlude */}
        <CampaignInterlude />

        {/* 6. Clean Editorial Magazine Highlights (@abogonline) */}
        <EditorialInsights />

        {/* 7. Minimalist Direct Contact & Consultation */}
        <ContactSection />
      </main>

      <footer className="site-footer">
        <div className="container footer-minimal-row">
          <div className="footer-brand-group">
            <CellucciMonogramLogo variant="horizontal" />
            <p className="footer-tagline">
              {FIRM_INFO.principal} • {FIRM_INFO.registration} • {FIRM_INFO.jurisdiction}
            </p>
          </div>

          <div className="footer-nav-inline">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
            <a href={FIRM_INFO.instagramUrl} target="_blank" rel="noopener noreferrer">
              {FIRM_INFO.instagramHandle}
            </a>
          </div>
        </div>

        <div className="container footer-copyright">
          <span>
            © {new Date().getFullYear()} {FIRM_INFO.name} — {FIRM_INFO.legalSubtitle}
          </span>
          <span>Tel / WhatsApp: +54 9 {FIRM_INFO.phoneDisplay}</span>
        </div>
      </footer>
    </div>
  );
}
