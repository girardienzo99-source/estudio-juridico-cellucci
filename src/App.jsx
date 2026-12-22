import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Instagram, Menu, Phone, X } from 'lucide-react';
import { FIRM_INFO, PRACTICE_AREAS, TRUST_STRIP } from './data/firmData';
import { CellucciMonogramLogo } from './components/BrandMarks';
import { HeroReel } from './components/HeroReel';
import { AboutPrincipal } from './components/AboutPrincipal';
import { SpecialtiesShowcase } from './components/SpecialtiesShowcase';
import { EditorialInsights } from './components/EditorialInsights';
import { ContactSection } from './components/ContactSection';
import { ConsultationModal, InstagramChannelModal } from './components/ConsultationModal';

const NAV_LINKS = [
  { id: 'estudio', label: 'El Estudio' },
  { id: 'especialidades', label: 'Especialidades' },
  { id: 'analisis', label: 'Análisis' },
  { id: 'contacto', label: 'Contacto' }
];

const TRUST_TARGET_MAP = {
  'M.P. 2-2279': { section: 'estudio', areaId: null },
  'Penal & Civil': { section: 'especialidades', areaId: 'derecho-penal' },
  'Investigación Criminal': { section: 'especialidades', areaId: 'investigacion-criminal' },
  'Riesgo & Seguridad': { section: 'especialidades', areaId: 'valuacion-riesgo' }
};

function CampaignInterlude({ onOpenConsultation }) {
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
          src="/images/tribunales-rio-cuarto.jpg"
          alt="Tribunales de Río Cuarto, Provincia de Córdoba"
          className="campaign-interlude-img"
          style={{ y: yMove, scale: scaleMove }}
          loading="lazy"
        />
        <div className="campaign-interlude-overlay" />
      </div>

      <div className="container campaign-interlude-body">
        <span className="eyebrow-gold">TRIBUNALES DE RÍO CUARTO • LITIGACIÓN & ESTRATEGIA</span>
        <h2 className="campaign-quote font-serif-editorial">
          “En cada causa, el rigor técnico marca la diferencia entre{' '}
          <em className="gold-shimmer-text">reaccionar y prevalecer.</em>”
        </h2>
        <button
          type="button"
          onClick={() =>
            onOpenConsultation({
              area: PRACTICE_AREAS[0].title,
              mode: 'Consulta Online'
            })
          }
          className="btn-outline-clean"
        >
          <span>Coordinar consulta confidencial</span>
          <ArrowUpRight size={15} />
        </button>
      </div>
    </section>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');
  const [selectedSpecialtyId, setSelectedSpecialtyId] = useState(PRACTICE_AREAS[0].id);
  const [consultationModal, setConsultationModal] = useState({
    open: false,
    area: PRACTICE_AREAS[0].title,
    mode: 'Consulta Online',
    presetTopic: ''
  });
  const [igModalOpen, setIgModalOpen] = useState(false);

  const openConsultation = useCallback(({ area, mode, presetTopic } = {}) => {
    setMobileMenuOpen(false);
    setConsultationModal({
      open: true,
      area: area || PRACTICE_AREAS[0].title,
      mode: mode || 'Consulta Online',
      presetTopic: presetTopic || ''
    });
  }, []);

  const closeConsultation = useCallback(() => {
    setConsultationModal((prev) => ({ ...prev, open: false }));
  }, []);

  const scrollToSection = useCallback(
    (sectionId) => {
      const wasDrawerOpen = mobileMenuOpen;
      if (wasDrawerOpen) {
        setMobileMenuOpen(false);
      }
      setActiveSection(sectionId);

      const performScroll = () => {
        if (sectionId === 'inicio') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const el = document.getElementById(sectionId);
        if (!el) return;
        const headerOffset = 80;
        const targetY = el.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
      };

      if (wasDrawerOpen) {
        window.setTimeout(performScroll, 95);
      } else {
        performScroll();
      }
    },
    [mobileMenuOpen]
  );

  const jumpToSpecialty = useCallback(
    (areaId) => {
      if (areaId) {
        setSelectedSpecialtyId(areaId);
      }
      scrollToSection('especialidades');
    },
    [scrollToSection]
  );

  useEffect(() => {
    const sectionIds = ['inicio', 'estudio', 'especialidades', 'analisis', 'contacto'];
    const onScroll = () => {
      setScrolled(window.scrollY > 32);

      const probeY = window.scrollY + 180;
      let current = 'inicio';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probeY) {
          current = id;
        }
      }
      setActiveSection(current);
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
          <button
            type="button"
            onClick={() => scrollToSection('inicio')}
            className="header-brand-link header-brand-btn"
            aria-label="Ir al inicio"
          >
            <CellucciMonogramLogo variant="horizontal" />
          </button>

          <nav className="header-nav" aria-label="Navegación principal">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToSection(link.id)}
                className={`header-nav-link header-nav-btn ${
                  activeSection === link.id ? 'is-active' : ''
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              onClick={() => setIgModalOpen(true)}
              className="header-ig-link header-ig-btn"
              aria-label="Instagram @abogonline"
            >
              <Instagram size={16} />
              <span>{FIRM_INFO.instagramHandle}</span>
            </button>

            <button
              type="button"
              onClick={() => openConsultation({ mode: 'Consulta Online' })}
              className="btn-gold-sm btn-gold-sm-action"
            >
              <span>Consultar</span>
              <ArrowUpRight size={14} />
            </button>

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
                  <button
                    key={link.id}
                    type="button"
                    className={`mobile-nav-link mobile-nav-btn font-serif-editorial ${
                      activeSection === link.id ? 'is-active' : ''
                    }`}
                    onClick={() => scrollToSection(link.id)}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={16} className="mobile-nav-chevron" />
                  </button>
                ))}

                <button
                  type="button"
                  className="btn-gold-primary btn-full"
                  onClick={() => openConsultation({ mode: 'Consulta Online' })}
                >
                  <Phone size={15} />
                  <span>WhatsApp • {FIRM_INFO.phoneDisplay}</span>
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* 1. Advertising Hero with Moving Realistic Photography */}
        <HeroReel onOpenConsultation={openConsultation} onNavigate={scrollToSection} />

        {/* 2. Interactive Institutional Trust Strip */}
        <section className="trust-strip" aria-label="Credenciales institucionales">
          <div className="container trust-strip-grid">
            {TRUST_STRIP.map((item) => {
              const target = TRUST_TARGET_MAP[item.value] || { section: 'estudio', areaId: null };
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() =>
                    target.areaId
                      ? jumpToSpecialty(target.areaId)
                      : scrollToSection(target.section)
                  }
                  className="trust-item trust-item-btn"
                >
                  <span className="trust-value font-serif-editorial">{item.value}</span>
                  <span className="trust-label">{item.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* 3. Warm Alabaster Parchment Profile — Dra. Elsa G. Cellucci */}
        <AboutPrincipal
          onOpenConsultation={openConsultation}
          onJumpToSpecialty={jumpToSpecialty}
        />

        {/* 4. Visual Specialties Split Stage with Pure Moving Photography */}
        <SpecialtiesShowcase
          selectedId={selectedSpecialtyId}
          onSelectId={setSelectedSpecialtyId}
          onOpenConsultation={openConsultation}
        />

        {/* 5. Billboard Architectural Moving Interlude */}
        <CampaignInterlude onOpenConsultation={openConsultation} />

        {/* 6. Clean Editorial Magazine Highlights (@abogonline) */}
        <EditorialInsights
          onOpenConsultation={openConsultation}
          onOpenInstagram={() => setIgModalOpen(true)}
        />

        {/* 7. Minimalist Direct Contact & Consultation */}
        <ContactSection
          onOpenConsultation={openConsultation}
          onOpenInstagram={() => setIgModalOpen(true)}
        />
      </main>

      <footer className="site-footer">
        <div className="container footer-minimal-row">
          <div className="footer-brand-group">
            <button
              type="button"
              onClick={() => scrollToSection('inicio')}
              className="header-brand-btn"
            >
              <CellucciMonogramLogo variant="horizontal" />
            </button>
            <p className="footer-tagline">
              {FIRM_INFO.principal} • {FIRM_INFO.registration} • {FIRM_INFO.jurisdiction}
            </p>
          </div>

          <div className="footer-nav-inline">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToSection(link.id)}
                className="footer-nav-btn"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setIgModalOpen(true)}
              className="footer-nav-btn"
            >
              {FIRM_INFO.instagramHandle}
            </button>
          </div>
        </div>

        <div className="container footer-copyright">
          <span>
            © {new Date().getFullYear()} {FIRM_INFO.name} — {FIRM_INFO.legalSubtitle}
          </span>
          <button
            type="button"
            onClick={() => openConsultation({ mode: 'Consulta Online' })}
            className="footer-phone-btn"
          >
            Tel / WhatsApp: +54 9 {FIRM_INFO.phoneDisplay}
          </button>
        </div>
      </footer>

      {/* Global Interactive Consultation Concierge & Official @abogonline Channel Modals */}
      <ConsultationModal modalState={consultationModal} onClose={closeConsultation} />
      <InstagramChannelModal open={igModalOpen} onClose={() => setIgModalOpen(false)} />
    </div>
  );
}
