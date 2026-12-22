import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PRACTICE_AREAS } from '../data/firmData';

export function SpecialtiesShowcase({ selectedId, onSelectId, onOpenConsultation }) {
  const activeArea = PRACTICE_AREAS.find((a) => a.id === selectedId) || PRACTICE_AREAS[0];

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
            Seleccione un área para ver su alcance técnico e iniciar una consulta específica.
          </p>
        </div>

        {/* Clean Horizontal Selector Pills */}
        <div className="specialties-pill-nav" role="tablist" aria-label="Áreas de práctica">
          {PRACTICE_AREAS.map((area) => {
            const isSelected = area.id === activeArea.id;
            return (
              <button
                key={area.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectId(area.id)}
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
                  <span>Consultar sobre {activeArea.title}</span>
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
