import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Instagram, X } from 'lucide-react';
import { EDITORIAL_POSTS, FIRM_INFO, PRACTICE_AREAS } from '../data/firmData';

const POST_TO_AREA = {
  'narcotrafico-ley-23737': PRACTICE_AREAS[0].title,
  'alerta-comercios-inspectores': PRACTICE_AREAS[4].title,
  'dolo-eventual-vs-culpa': PRACTICE_AREAS[0].title,
  'asociacion-ilicita-lavado': PRACTICE_AREAS[1].title
};

export function EditorialInsights({ onOpenConsultation, onOpenInstagram }) {
  const [activePost, setActivePost] = useState(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const carouselRef = useRef(null);

  useEffect(() => {
    if (!activePost) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActivePost(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activePost]);

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    const cardWidth = el.firstElementChild ? el.firstElementChild.offsetWidth + 16 : el.clientWidth;
    const idx = Math.round(el.scrollLeft / cardWidth);
    setActiveSlide(Math.min(EDITORIAL_POSTS.length - 1, Math.max(0, idx)));
  };

  const scrollToSlide = (index) => {
    const el = carouselRef.current;
    if (!el || !el.children[index]) return;
    el.scrollTo({
      left: el.children[index].offsetLeft - el.offsetLeft,
      behavior: 'smooth'
    });
    setActiveSlide(index);
  };

  const handleConsultFromPost = (post) => {
    const targetArea = POST_TO_AREA[post.id] || PRACTICE_AREAS[0].title;
    setActivePost(null);
    window.setTimeout(() => {
      onOpenConsultation({
        area: targetArea,
        mode: 'Consulta Online',
        presetTopic: post.title
      });
    }, 80);
  };

  return (
    <section id="analisis" className="insights-section">
      <div className="container">
        <div className="insights-header-row">
          <div>
            <span className="eyebrow-gold">CRITERIO JURÍDICO • {FIRM_INFO.instagramHandle}</span>
            <h2 className="section-title-light font-serif-editorial">
              Análisis & <em className="gold-shimmer-text">Prevención Legal</em>
            </h2>
          </div>

          <button type="button" onClick={onOpenInstagram} className="btn-outline-clean">
            <Instagram size={16} />
            <span>Ver perfil {FIRM_INFO.instagramHandle}</span>
            <ArrowUpRight size={15} />
          </button>
        </div>

        {/* 2x2 Magazine Grid on Desktop; Horizontal Swipe Carousel on Mobile */}
        <div
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          className="editorial-magazine-grid"
        >
          {EDITORIAL_POSTS.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.07 }}
              className="magazine-card"
              onClick={() => setActivePost(post)}
              tabIndex={0}
              role="button"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActivePost(post);
                }
              }}
              aria-label={`Leer análisis sobre ${post.title}`}
            >
              <div className="magazine-card-top">
                <span className="magazine-category">{post.category}</span>
                <h3 className="magazine-title font-serif-editorial">{post.title}</h3>
                <p className="magazine-accent font-serif-editorial">
                  <em>{post.accentWord}</em>
                </p>
                <p className="magazine-hook">{post.hook}</p>
              </div>

              <div className="magazine-card-footer">
                <span className="magazine-author">
                  {FIRM_INFO.shortPrincipal} • {FIRM_INFO.registration}
                </span>
                <span className="magazine-cta">
                  <span>Leer síntesis</span>
                  <ArrowRight size={15} />
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Mobile Carousel Indicators */}
        <div className="mobile-carousel-dots" role="tablist" aria-label="Publicaciones">
          {EDITORIAL_POSTS.map((post, idx) => (
            <button
              key={post.id}
              type="button"
              role="tab"
              aria-selected={idx === activeSlide}
              aria-label={`Publicación ${idx + 1}: ${post.title}`}
              onClick={() => scrollToSlide(idx)}
              className={`carousel-dot ${idx === activeSlide ? 'is-active' : ''}`}
            />
          ))}
        </div>
      </div>

      {/* Clean Editorial Reader Modal */}
      <AnimatePresence>
        {activePost && (
          <motion.div
            className="editorial-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePost(null)}
          >
            <motion.div
              className="editorial-modal-dialog"
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-post-title"
            >
              <button
                type="button"
                className="editorial-modal-close"
                onClick={() => setActivePost(null)}
                aria-label="Cerrar síntesis"
              >
                <X size={19} />
              </button>

              <span className="eyebrow-gold">{activePost.category}</span>

              <h3 id="modal-post-title" className="editorial-modal-title font-serif-editorial">
                {activePost.title}
              </h3>
              <p className="editorial-modal-sub font-serif-editorial">
                <em>{activePost.accentWord}</em>
              </p>

              <p className="editorial-modal-deepdive">{activePost.deepDive}</p>

              {activePost.comparisonLeft && activePost.comparisonRight && (
                <div className="modal-comparison-grid">
                  <div className="modal-comparison-box">
                    <span>{activePost.comparisonLeft.heading}</span>
                    <p>{activePost.comparisonLeft.body}</p>
                    <em>{activePost.comparisonLeft.quote}</em>
                  </div>
                  <div className="modal-comparison-box">
                    <span>{activePost.comparisonRight.heading}</span>
                    <p>{activePost.comparisonRight.body}</p>
                    <em>{activePost.comparisonRight.quote}</em>
                  </div>
                </div>
              )}

              {activePost.bullets && (
                <ul className="editorial-modal-list">
                  {activePost.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}

              <div className="editorial-modal-actions">
                <button
                  type="button"
                  onClick={() => handleConsultFromPost(activePost)}
                  className="btn-gold-primary"
                >
                  <span>Consultar este tema con la Dra. Cellucci</span>
                  <ArrowUpRight size={16} />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActivePost(null);
                    window.setTimeout(() => onOpenInstagram(), 80);
                  }}
                  className="btn-outline-clean"
                >
                  <Instagram size={16} />
                  <span>{FIRM_INFO.instagramHandle}</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
