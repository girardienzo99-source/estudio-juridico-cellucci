import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Instagram,
  MessageSquare,
  Phone,
  RotateCcw,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { FIRM_INFO, PRACTICE_AREAS } from '../data/firmData';
import {
  buildSecureWhatsAppUrl,
  openSafeExternalUrl,
  sanitizeUserText,
  validateAllowedOption
} from '../utils/security';

const ALLOWED_AREAS = PRACTICE_AREAS.map((a) => a.title);
const MAX_NAME_LEN = 80;
const MAX_DETAIL_LEN = 500;
const SUBMIT_COOLDOWN_MS = 3000;

export function ContactSection({ onOpenConsultation, onOpenInstagram }) {
  const lastSubmitRef = useRef(0);

  const [formData, setFormData] = useState({
    nombre: '',
    area: ALLOWED_AREAS[0],
    detalle: '',
    companyFaxTrap: ''
  });
  const [formError, setFormError] = useState('');
  const [submittedTicket, setSubmittedTicket] = useState(null);
  const [copiedTicket, setCopiedTicket] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showFloatingWa, setShowFloatingWa] = useState(false);
  const [mobileFormExpanded, setMobileFormExpanded] = useState(false);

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
    setFormError('');

    if (name === 'nombre') {
      setFormData((prev) => ({ ...prev, nombre: sanitizeUserText(value, MAX_NAME_LEN) }));
      return;
    }
    if (name === 'area') {
      setFormData((prev) => ({ ...prev, area: validateAllowedOption(value, ALLOWED_AREAS) }));
      return;
    }
    if (name === 'detalle') {
      setFormData((prev) => ({ ...prev, detalle: sanitizeUserText(value, MAX_DETAIL_LEN) }));
      return;
    }
    if (name === 'companyFaxTrap') {
      setFormData((prev) => ({ ...prev, companyFaxTrap: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const now = Date.now();

    if (formData.companyFaxTrap) {
      return;
    }

    if (now - lastSubmitRef.current < SUBMIT_COOLDOWN_MS) {
      setFormError('Por favor aguarde unos segundos antes de enviar otra solicitud.');
      return;
    }

    const cleanName = sanitizeUserText(formData.nombre, MAX_NAME_LEN).trim();
    const cleanArea = validateAllowedOption(formData.area, ALLOWED_AREAS);
    const cleanDetail = sanitizeUserText(formData.detalle, MAX_DETAIL_LEN).trim();

    if (cleanName.length < 2) {
      setFormError('Por favor ingrese su nombre completo (mínimo 2 caracteres).');
      return;
    }

    lastSubmitRef.current = now;
    setFormError('');

    const lines = [
      'Hola Dra. Elsa G. Cellucci, me comunico desde el sitio web oficial de Cellucci y Asociados.',
      `• Nombre: ${cleanName}`,
      `• Especialidad: ${cleanArea}`,
      cleanDetail ? `• Motivo: ${cleanDetail}` : ''
    ].filter(Boolean);

    const safeUrl = buildSecureWhatsAppUrl(FIRM_INFO.phoneRaw, lines);

    setSubmittedTicket({
      cleanName,
      cleanArea,
      cleanDetail,
      plainText: lines.join('\n'),
      safeUrl
    });

    openSafeExternalUrl(safeUrl);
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

  const handleCopyTicket = async () => {
    if (!submittedTicket) return;
    try {
      await navigator.clipboard.writeText(submittedTicket.plainText);
      setCopiedTicket(true);
      window.setTimeout(() => setCopiedTicket(false), 2400);
    } catch {
      setCopiedTicket(false);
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

          <div className="contact-lawyer-presence">
            <img
              src={FIRM_INFO.portraitImage}
              alt={FIRM_INFO.principal}
              className="contact-lawyer-avatar"
              loading="lazy"
            />
            <div>
              <strong className="contact-lawyer-title font-serif-editorial">
                {FIRM_INFO.principal}
              </strong>
              <span className="contact-lawyer-sub">
                Trato directo sin intermediarios • {FIRM_INFO.registration}
              </span>
            </div>
          </div>

          <div className="contact-direct-list">
            <div className="contact-direct-row">
              <div>
                <span className="direct-label">LÍNEA DIRECTA & WHATSAPP</span>
                <button
                  type="button"
                  onClick={() => onOpenConsultation({ mode: 'Consulta Online' })}
                  className="direct-phone direct-phone-btn font-serif-editorial"
                >
                  +54 9 {FIRM_INFO.phoneDisplay}
                </button>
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
                <button type="button" onClick={onOpenInstagram} className="direct-ig-link direct-ig-btn">
                  <Instagram size={17} />
                  <span>{FIRM_INFO.instagramHandle}</span>
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Sleek Minimalist & Hardened Form (Collapsible on small phones to prevent infinite scroll) */}
        <motion.div
          className="contact-form-col"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <div className="mobile-quick-contact-bar">
            <button
              type="button"
              onClick={() => onOpenConsultation({ mode: 'Consulta Online' })}
              className="btn-gold-primary btn-full"
            >
              <Phone size={15} />
              <span>Agendar consulta rápida</span>
              <ArrowUpRight size={16} />
            </button>

            <button
              type="button"
              onClick={() => setMobileFormExpanded((prev) => !prev)}
              aria-expanded={mobileFormExpanded}
              className={`mobile-form-toggle-btn ${mobileFormExpanded ? 'is-open' : ''}`}
            >
              <span>
                {mobileFormExpanded
                  ? 'Ocultar formulario en pantalla'
                  : 'O escribir consulta detallada aquí'}
              </span>
              <ChevronDown size={16} />
            </button>
          </div>

          <div className={`contact-form-collapsible ${mobileFormExpanded ? 'is-expanded' : ''}`}>
          {!submittedTicket ? (
            <form onSubmit={handleSubmit} className="consultation-form-clean" noValidate>
              <h3 className="form-clean-heading font-serif-editorial">Solicitar entrevista</h3>

              <div className="hp-trap-field" aria-hidden="true">
                <label htmlFor="companyFaxTrap">No completar este campo</label>
                <input
                  id="companyFaxTrap"
                  name="companyFaxTrap"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.companyFaxTrap}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="nombre">Nombre o empresa</label>
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  required
                  minLength={2}
                  maxLength={MAX_NAME_LEN}
                  autoComplete="name"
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
                <div className="form-label-row">
                  <label htmlFor="detalle">Breve motivo (opcional)</label>
                  <span className="char-counter">
                    {formData.detalle.length}/{MAX_DETAIL_LEN}
                  </span>
                </div>
                <textarea
                  id="detalle"
                  name="detalle"
                  rows={3}
                  maxLength={MAX_DETAIL_LEN}
                  placeholder="Describa brevemente su inquietud..."
                  value={formData.detalle}
                  onChange={handleChange}
                />
              </div>

              {formError && (
                <p className="form-security-alert" role="alert">
                  {formError}
                </p>
              )}

              <button type="submit" className="btn-gold-primary btn-full">
                <Phone size={15} />
                <span>Enviar consulta por WhatsApp</span>
                <ArrowUpRight size={16} />
              </button>

              <p className="form-clean-note">
                <ShieldCheck size={14} className="inline-shield-icon" />
                <span>Comunicación cifrada y protegida bajo secreto profesional.</span>
              </p>
            </form>
          ) : (
            <div className="consultation-form-clean submitted-confirmation-box">
              <div className="ticket-status-badge">
                <Sparkles size={15} />
                <span>Solicitud generada correctamente</span>
              </div>

              <h3 className="form-clean-heading font-serif-editorial">Consulta lista para envío</h3>

              <div className="ticket-summary-box">
                <p>
                  <strong>Nombre:</strong> {submittedTicket.cleanName}
                </p>
                <p>
                  <strong>Especialidad:</strong> {submittedTicket.cleanArea}
                </p>
                {submittedTicket.cleanDetail && (
                  <p>
                    <strong>Motivo:</strong> {submittedTicket.cleanDetail}
                  </p>
                )}
              </div>

              <div className="ticket-buttons-stack">
                <a
                  href={submittedTicket.safeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-primary btn-full"
                >
                  <Phone size={15} />
                  <span>Abrir WhatsApp (+54 9 {FIRM_INFO.phoneDisplay})</span>
                  <ArrowUpRight size={16} />
                </a>

                <div className="ticket-secondary-row">
                  <button
                    type="button"
                    onClick={handleCopyTicket}
                    className="btn-outline-clean btn-flex-1"
                  >
                    {copiedTicket ? <Check size={15} /> : <Copy size={15} />}
                    <span>{copiedTicket ? 'Mensaje copiado' : 'Copiar consulta'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmittedTicket(null)}
                    className="btn-outline-clean"
                  >
                    <RotateCcw size={15} />
                    <span>Nueva consulta</span>
                  </button>
                </div>
              </div>
            </div>
          )}
          </div>
        </motion.div>
      </div>

      {/* Floating Interactive WhatsApp Button */}
      <button
        type="button"
        onClick={() => onOpenConsultation({ mode: 'Consulta Online' })}
        className={`floating-wa-button ${showFloatingWa ? 'is-visible' : ''}`}
        aria-label="Abrir asistente de consulta por WhatsApp"
      >
        <MessageSquare size={18} />
        <span>WhatsApp</span>
      </button>
    </section>
  );
}
