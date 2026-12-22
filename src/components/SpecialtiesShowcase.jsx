import React, { useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ClipboardCheck, FileCheck } from 'lucide-react';
import { FEATURED_COMPACT_SERVICE, PRACTICE_AREAS } from '../data/firmData';

export function SpecialtiesShowcase({ selectedId, onSelectId, onOpenConsultation }) {
  const activeArea = PRACTICE_AREAS.find((a) => a.id === selectedId) || PRACTICE_AREAS[0];
  const pillNavRef = useRef(null);

  const handlePillSelect = (areaId, event) => {
    onSelectId(areaId);
    const btn = event.currentTarget;
    const container = pillNavRef.current;
    if (btn && container && container.scrollWidth > container.clientWidth) {
      const targetLeft = btn.offsetLeft - container.clientWidth / 2 + btn.offsetWidth / 2;
      container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
  };

  return (
    <section id="especialidades" className="specialties-section">
      <div className="container">
        <div className="specialties-header-row">
          <div>
            <span className="eyebrow-gold">ÁREAS DE PRÁCTICA</span>
            <h2 className="section-title-light font-serif-editorial">
              Especialidades <em className="gold-shimmer-text">Jurídicas</em>
            </h2>
          </div>
          <p className="specialties-intro-note">
            Deslice y seleccione un área para ver su alcance e iniciar una consulta específica.
          </p>
        </div>

        {/* Single-row horizontal swipeable selector on mobile; clean wrapped pills on desktop */}
        <div
          ref={pillNavRef}
          className="specialties-pill-nav"
          role="tablist"
          aria-label="Áreas de práctica"
        >
          {PRACTICE_AREAS.map((area) => {
            const isSelected = area.id === activeArea.id;
            return (
              <button
                key={area.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={(e) => handlePillSelect(area.id, e)}
                className={`specialty-pill-btn ${isSelected ? 'is-selected' : ''}`}
              >
                <span className="pill-num">{area.number}</span>
                <span>{area.title}</span>
              </button>
            );
          })}
        </div>

        {/* Advertising Split Stage */}
        <div className="specialty-campaign-showcase">
          <div className="specialty-visual-window">
            <AnimatePresence mode="sync">
              <motion.img
                key={activeArea.id}
                src={activeArea.image}
                alt={activeArea.title}
                className="specialty-pure-img"
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              />
            </AnimatePresence>
            <div className="specialty-visual-vignette" />
            <span className="specialty-visual-tag">{activeArea.category}</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeArea.id}
              className="specialty-editorial-pane"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.38, ease: 'easeOut' }}
            >
              <div className="specialty-refs-clean">
                {activeArea.legalRefs.map((ref) => (
                  <span key={ref} className="ref-minimal-tag">
                    {ref}
                  </span>
                ))}
              </div>

              <h3 className="specialty-pane-title font-serif-editorial">{activeArea.title}</h3>
              <p className="specialty-pane-tagline font-serif-editorial">
                <em>{activeArea.tagline}</em>
              </p>

              <p className="specialty-pane-desc">{activeArea.description}</p>

              <ul className="specialty-clean-list">
                {activeArea.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <div className="specialty-pane-actions">
                <button
                  type="button"
                  onClick={() =>
                    onOpenConsultation({
                      area: activeArea.title,
                      mode:
                        activeArea.id === 'derecho-penal'
                          ? 'Urgencia Penal 24h'
                          : 'Consulta Online'
                    })
                  }
                  className="btn-gold-primary"
                >
                  <span>{activeArea.ctaLabel || `Consultar sobre ${activeArea.title}`}</span>
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Featured Compact Card: Asesoría y Gestión Administrativa */}
        <motion.div
          className="compact-admin-card"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="compact-admin-icon-box" aria-hidden="true">
            <FileCheck size={22} />
          </div>

          <div className="compact-admin-body">
            <div className="compact-admin-top-meta">
              <span className="compact-admin-eyebrow">{FEATURED_COMPACT_SERVICE.eyebrow}</span>
              <div className="compact-admin-chips">
                {FEATURED_COMPACT_SERVICE.pills.map((pill) => (
                  <span key={pill} className="compact-chip">
                    <ClipboardCheck size={12} />
                    <span>{pill}</span>
                  </span>
                ))}
              </div>
            </div>

            <h3 className="compact-admin-title font-serif-editorial">
              {FEATURED_COMPACT_SERVICE.title}
            </h3>

            <p className="compact-admin-text">{FEATURED_COMPACT_SERVICE.text}</p>
          </div>

          <div className="compact-admin-cta-col">
            <button
              type="button"
              onClick={() =>
                onOpenConsultation({
                  area: FEATURED_COMPACT_SERVICE.areaTitle,
                  mode: 'Consulta Online',
                  presetTopic: 'Trámites públicos, privados o presentaciones online'
                })
              }
              className="btn-gold-primary compact-admin-btn"
            >
              <span>{FEATURED_COMPACT_SERVICE.cta}</span>
              <ArrowUpRight size={16} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
