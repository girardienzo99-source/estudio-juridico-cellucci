import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Instagram, MessageSquare, Phone } from 'lucide-react';
import { FIRM_INFO, PRACTICE_AREAS } from '../data/firmData';

export function ContactSection() {
  const [formData, setFormData] = useState({
    nombre: '',
    area: PRACTICE_AREAS[0].title,
    detalle: ''
  });
  const [copied, setCopied] = useState(false);
  const [showFloatingWa, setShowFloatingWa] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowFloatingWa(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const lines = [
      `Hola Dra. Elsa G. Cellucci, me comunico desde el sitio web de Cellucci y Asociados.`,
      `• Nombre: ${formData.nombre.trim() || 'Consulta Web'}`,
      `• Especialidad: ${formData.area}`,
      formData.detalle.trim() ? `• Motivo: ${formData.detalle.trim()}` : ''
    ].filter(Boolean);

    const url = `https://wa.me/${FIRM_INFO.phoneRaw}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(FIRM_INFO.phoneDisplay);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contacto" className="contact-section">
      <div className="container contact-grid">
        {/* Left: Clean Direct Advertising Invitation */}
        <motion.div
          className="contact-info-col"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
        >
          <span className="eyebrow-gold">CONTACTO CONFIDENCIAL</span>
          <h2 className="section-title-light font-serif-editorial">
            Hablemos con <em className="gold-shimmer-text">absoluta reserva.</em>
          </h2>
          <p className="contact-lead">
            Atención personalizada online y presencial a cargo de la{' '}
            <strong>{FIRM_INFO.principal}</strong> ({FIRM_INFO.registration}).
          </p>

          <div className="contact-direct-list">
            <div className="contact-direct-row">
              <div>
                <span className="direct-label">LÍNEA DIRECTA & WHATSAPP</span>
                <a href="tel:+543585623377" className="direct-phone font-serif-editorial">
                  +54 9 {FIRM_INFO.phoneDisplay}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyPhone}
                className="copy-minimal-btn"
                aria-label="Copiar teléfono"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? 'Copiado' : 'Copiar'}</span>
              </button>
            </div>

            <div className="contact-direct-row">
              <div>
                <span className="direct-label">INSTAGRAM OFICIAL</span>
                <a
                  href={FIRM_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="direct-ig-link"
                >
                  <Instagram size={17} />
                  <span>{FIRM_INFO.instagramHandle}</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Sleek Minimalist Form */}
        <motion.div
          className="contact-form-col"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <form onSubmit={handleSubmit} className="consultation-form-clean">
            <h3 className="form-clean-heading font-serif-editorial">Solicitar entrevista</h3>

            <div className="form-field">
              <label htmlFor="nombre">Nombre o empresa</label>
              <input
                id="nombre"
                name="nombre"
                type="text"
                required
                placeholder="Su nombre completo"
                value={formData.nombre}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label htmlFor="area">Área de consulta</label>
              <select id="area" name="area" value={formData.area} onChange={handleChange}>
                {PRACTICE_AREAS.map((area) => (
                  <option key={area.id} value={area.title}>
                    {area.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="detalle">Breve motivo (opcional)</label>
              <textarea
                id="detalle"
                name="detalle"
                rows={3}
                placeholder="Describa brevemente su inquietud..."
                value={formData.detalle}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn-gold-primary btn-full">
              <Phone size={15} />
              <span>Enviar consulta por WhatsApp</span>
              <ArrowUpRight size={16} />
            </button>

            <p className="form-clean-note">Comunicación protegida bajo secreto profesional.</p>
          </form>
        </motion.div>
      </div>

      {/* Discreet Floating WhatsApp Pill (appears smoothly after scrolling past Hero) */}
      <a
        href={FIRM_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`floating-wa-button ${showFloatingWa ? 'is-visible' : ''}`}
        aria-label="Contactar por WhatsApp"
      >
        <MessageSquare size={18} />
        <span>WhatsApp</span>
      </a>
    </section>
  );
}
