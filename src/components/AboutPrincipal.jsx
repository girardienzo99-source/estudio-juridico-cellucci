import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { FIRM_INFO, PRACTICE_AREAS } from '../data/firmData';
import { CellucciMonogramLogo } from './BrandMarks';
import { MovingPhotoFrame } from './MovingPhotoFrame';

const PILLARS = [
  {
    num: '01',
    areaId: 'derecho-penal',
    title: 'Defensa Penal & Civil',
    text: 'Patrocinio estratégico enfocado en garantías, patrimonio y resultados concretos.'
  },
  {
    num: '02',
    areaId: 'investigacion-criminal',
    title: 'Investigación Criminal',
    text: 'Lectura técnica de pericias, evidencia y trazabilidad en causas complejas.'
  },
  {
    num: '03',
    areaId: 'valuacion-riesgo',
    title: 'Riesgo & Seguridad',
    text: 'Prevención situacional y protocolos legales para personas, comercios y empresas.'
  }
];

export function AboutPrincipal({ onOpenConsultation, onJumpToSpecialty }) {
  return (
    <section id="estudio" className="parchment-section">
      <div className="container about-grid">
        {/* Clean Gallery Moving Portrait */}
        <motion.div
          className="about-photo-col"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <MovingPhotoFrame
            src="/images/consultation-salon.jpg"
            alt="Sala privada de consulta jurídica Cellucci y Asociados"
            aspect="portrait"
            kenBurns="gentle-zoom"
          />

          <div className="about-floating-seal">
            <CellucciMonogramLogo variant="seal" />
          </div>
        </motion.div>

        {/* Airy Advertising Editorial Copy */}
        <motion.div
          className="about-copy-col"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow-on-light">DIRECCIÓN PROFESIONAL • {FIRM_INFO.registration}</span>

          <h2 className="section-title-dark font-serif-editorial">
            No esperamos el conflicto.{' '}
            <em className="text-oxblood-italic">Lo investigamos, lo medimos</em> y lo resolvemos.
          </h2>

          <p className="about-lead-dark">
            Bajo la dirección de la <strong>{FIRM_INFO.principal}</strong> —Abogada y Diplomada en
            Investigación Criminal—, <strong>Cellucci y Asociados</strong> integra litigación
            clásica, análisis criminológico y valuación preventiva del riesgo.
          </p>

          {/* Interactive Clickable Pillars — Clicking each jumps directly to that specialty */}
          <div className="about-clean-pillars">
            {PILLARS.map((item) => (
              <button
                key={item.num}
                type="button"
                onClick={() => onJumpToSpecialty(item.areaId)}
                className="clean-pillar-row clean-pillar-btn"
              >
                <span className="clean-pillar-num font-serif-monument">{item.num}</span>
                <div className="clean-pillar-main">
                  <h3 className="clean-pillar-title font-serif-editorial">{item.title}</h3>
                  <p className="clean-pillar-desc">{item.text}</p>
                </div>
                <ArrowRight size={16} className="clean-pillar-arrow" />
              </button>
            ))}
          </div>

          <div className="about-signature-clean">
            <div>
              <span className="signature-script font-serif-editorial">Elsa G. Cellucci</span>
              <span className="signature-caption">
                TITULAR • {FIRM_INFO.registration} • {FIRM_INFO.instagramHandle}
              </span>
            </div>

            <button
              type="button"
              onClick={() =>
                onOpenConsultation({
                  area: PRACTICE_AREAS[0].title,
                  mode: 'Entrevista Presencial'
                })
              }
              className="btn-oxblood-solid"
            >
              <span>Solicitar entrevista con la Dra.</span>
              <ArrowUpRight size={15} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
