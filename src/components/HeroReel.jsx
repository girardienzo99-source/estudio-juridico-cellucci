import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { FIRM_INFO, HERO_SCENES, PRACTICE_AREAS } from '../data/firmData';

const SCENE_DURATION_MS = 7000;

const SCENE_TO_AREA = {
  penal: PRACTICE_AREAS[0].title,
  investigacion: PRACTICE_AREAS[1].title,
  riesgo: PRACTICE_AREAS[3].title
};

export function HeroReel({ onOpenConsultation, onNavigate }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [portraitTilt, setPortraitTilt] = useState({ rx: 0, ry: 0 });
  const { scrollY } = useScroll();

  const heroParallaxY = useTransform(scrollY, [0, 700], [0, 140]);
  const heroCopyOpacity = useTransform(scrollY, [0, 520], [1, 0.1]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SCENES.length);
    }, SCENE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [activeIndex]);

  const activeScene = HERO_SCENES[activeIndex];
  const mappedArea = SCENE_TO_AREA[activeScene.id] || PRACTICE_AREAS[0].title;

  const handlePortraitMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setPortraitTilt({
      rx: (0.5 - y) * 4,
      ry: (x - 0.5) * 5
    });
  };

  const resetPortraitTilt = () => setPortraitTilt({ rx: 0, ry: 0 });

  return (
    <section
      id="inicio"
      className="hero-section"
      aria-label="Estudio Jurídico Cellucci y Asociados"
    >
      {/* Full-bleed Photorealistic Moving Cinema Stage */}
      <motion.div className="hero-media-stage" style={{ y: heroParallaxY }}>
        <AnimatePresence mode="sync">
          <motion.div
            key={activeScene.id}
            className="hero-scene-layer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src={activeScene.image}
              alt={activeScene.label}
              className={`hero-photo-img hero-kb--${activeScene.motionVariant}`}
            />
          </motion.div>
        </AnimatePresence>

        <div className="hero-gradient-overlay" />
      </motion.div>

      {/* Primera Plana 2-Column Editorial Composition: Campaign Copy + Principal Lawyer Portrait */}
      <motion.div className="container hero-campaign-body" style={{ opacity: heroCopyOpacity }}>
        <div className="hero-frontpage-grid">
          {/* Left Column: Campaign Headline & Actions */}
          <div className="hero-campaign-max">
            <p className="hero-eyebrow">
              <span>{activeScene.tag}</span>
              <span className="eyebrow-dot">•</span>
              <span className="eyebrow-mp">{FIRM_INFO.registration}</span>
            </p>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeScene.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <h1 className="hero-headline font-serif-editorial">
                  <span>{activeScene.headlineTop}</span>
                  <em className="gold-shimmer-text">{activeScene.headlineAccent}</em>
                </h1>

                <p className="hero-lead">{activeScene.caption}</p>
              </motion.div>
            </AnimatePresence>

            <div className="hero-cta-row">
              <button
                type="button"
                onClick={() => onOpenConsultation({ area: mappedArea, mode: 'Consulta Online' })}
                className="btn-gold-primary"
              >
                <span>Agendar Consulta</span>
                <ArrowUpRight size={16} />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('especialidades')}
                className="btn-text-editorial"
              >
                <span>Explorar áreas de práctica</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* Right Column: Primera Plana Editorial Portrait of Dra. Elsa G. Cellucci */}
          <motion.div
            className="hero-portrait-col"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            onMouseMove={handlePortraitMove}
            onMouseLeave={resetPortraitTilt}
          >
            <button
              type="button"
              onClick={() =>
                onOpenConsultation({
                  area: mappedArea,
                  mode: 'Entrevista Presencial'
                })
              }
              className="hero-portrait-card"
              style={{
                transform: `perspective(1100px) rotateX(${portraitTilt.rx}deg) rotateY(${portraitTilt.ry}deg)`
              }}
              aria-label={`Coordinar consulta directa con ${FIRM_INFO.principal}`}
            >
              <span className="hero-portrait-gold-offset" aria-hidden="true" />

              <div className="hero-portrait-frame">
                <img
                  src={FIRM_INFO.portraitImage}
                  alt={`${FIRM_INFO.principal} — Abogada Titular`}
                  className="hero-portrait-img"
                />
                <div className="hero-portrait-vignette" />

                <div className="hero-portrait-nameplate">
                  <span className="nameplate-role">
                    ABOGADA TITULAR • {FIRM_INFO.registration}
                  </span>
                  <span className="nameplate-name font-serif-editorial">
                    {FIRM_INFO.principal}
                  </span>
                  <span className="nameplate-cred">Diplomada en Investigación Criminal</span>
                </div>
              </div>
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Minimalist Advertising Bottom Bar */}
      <div className="hero-bottom-bar">
        <div className="container hero-bottom-inner">
          <button
            type="button"
            onClick={() => onNavigate('estudio')}
            className="hero-signature-minimal hero-signature-btn"
          >
            <span className="sig-name font-serif-editorial">{FIRM_INFO.principal}</span>
            <span className="sig-divider">|</span>
            <span className="sig-role">{FIRM_INFO.shortCredentials}</span>
          </button>

          <div className="hero-scene-switcher" role="tablist" aria-label="Escenas principales">
            {HERO_SCENES.map((scene, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={scene.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`scene-pill ${isActive ? 'is-active' : ''}`}
                >
                  <span className="scene-pill-num">{scene.index}</span>
                  <span className="scene-pill-label">{scene.label}</span>
                  <span className="scene-pill-bar">
                    {isActive && (
                      <motion.span
                        key={`fill-${activeIndex}`}
                        className="scene-pill-fill"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: SCENE_DURATION_MS / 1000, ease: 'linear' }}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
