import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { FIRM_INFO, HERO_SCENES } from '../data/firmData';

const SCENE_DURATION_MS = 7000;

export function HeroReel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { scrollY } = useScroll();

  const heroParallaxY = useTransform(scrollY, [0, 700], [0, 140]);
  const heroCopyOpacity = useTransform(scrollY, [0, 460], [1, 0]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SCENES.length);
    }, SCENE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [activeIndex]);

  const activeScene = HERO_SCENES[activeIndex];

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

        {/* Clean, luminous chiaroscuro gradient that lets the real photography shine */}
        <div className="hero-gradient-overlay" />
      </motion.div>

      {/* Clean Advertising Editorial Composition */}
      <motion.div className="container hero-campaign-body" style={{ opacity: heroCopyOpacity }}>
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
            <a
              href={FIRM_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-primary"
            >
              <span>Agendar Consulta</span>
              <ArrowUpRight size={16} />
            </a>

            <a href="#especialidades" className="btn-text-editorial">
              <span>Explorar áreas de práctica</span>
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </motion.div>

      {/* Minimalist Advertising Bottom Bar: Signature left + Sleek scene pills right */}
      <div className="hero-bottom-bar">
        <div className="container hero-bottom-inner">
          <div className="hero-signature-minimal">
            <span className="sig-name font-serif-editorial">{FIRM_INFO.principal}</span>
            <span className="sig-divider">|</span>
            <span className="sig-role">{FIRM_INFO.shortCredentials}</span>
          </div>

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
