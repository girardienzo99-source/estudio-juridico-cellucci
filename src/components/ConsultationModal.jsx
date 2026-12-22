import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Calendar,
  Check,
  Copy,
  Instagram,
  Phone,
  ShieldCheck,
  Sparkles,
  X
} from 'lucide-react';
import { FIRM_INFO, PRACTICE_AREAS } from '../data/firmData';
import {
  buildSecureWhatsAppUrl,
  openSafeExternalUrl,
  sanitizeUserText,
  validateAllowedOption
} from '../utils/security';

const ALLOWED_AREAS = PRACTICE_AREAS.map((a) => a.title);
const MODALITIES = ['Consulta Online', 'Entrevista Presencial', 'Urgencia Penal 24h'];
const SCHEDULES = ['Lo antes posible', 'Turno Mañana (9 a 13 h)', 'Turno Tarde (16 a 20 h)'];
const MAX_NAME_LEN = 80;
const MAX_DETAIL_LEN = 500;

export function ConsultationModal({ modalState, onClose }) {
  const { open, area, mode, presetTopic } = modalState;
  const lastSubmitRef = useRef(0);

  const [form, setForm] = useState({
    nombre: '',
    area: ALLOWED_AREAS[0],
    modalidad: MODALITIES[0],
    horario: SCHEDULES[0],
    detalle: '',
    trap: ''
  });
  const [error, setError] = useState('');
  const [preparedBrief, setPreparedBrief] = useState(null);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  useEffect(() => {
    if (!open) return;
    const validArea = validateAllowedOption(area, ALLOWED_AREAS);
    const validMode = MODALITIES.includes(mode) ? mode : MODALITIES[0];
    setForm((prev) => ({
      ...prev,
      area: validArea,
      modalidad: validMode,
      detalle: presetTopic ? sanitizeUserText(`Consulta sobre: ${presetTopic}. `, MAX_DETAIL_LEN) : prev.detalle
    }));
    setError('');
    setPreparedBrief(null);
  }, [open, area, mode, presetTopic]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const handlePrepare = (e) => {
    e.preventDefault();
    if (form.trap) return;

    const now = Date.now();
    if (now - lastSubmitRef.current < 2500) return;

    const cleanName = sanitizeUserText(form.nombre, MAX_NAME_LEN).trim();
    if (cleanName.length < 2) {
      setError('Ingrese su nombre o razón social (mínimo 2 caracteres).');
      return;
    }

    lastSubmitRef.current = now;
    setError('');

    const cleanArea = validateAllowedOption(form.area, ALLOWED_AREAS);
    const cleanMode = MODALITIES.includes(form.modalidad) ? form.modalidad : MODALITIES[0];
    const cleanSchedule = SCHEDULES.includes(form.horario) ? form.horario : SCHEDULES[0];
    const cleanDetail = sanitizeUserText(form.detalle, MAX_DETAIL_LEN).trim();

    const lines = [
      'Hola Dra. Elsa G. Cellucci, solicito asesoramiento desde el sitio web de Cellucci y Asociados.',
      `• Nombre: ${cleanName}`,
      `• Especialidad: ${cleanArea}`,
      `• Modalidad: ${cleanMode}`,
      `• Disponibilidad: ${cleanSchedule}`,
      cleanDetail ? `• Motivo: ${cleanDetail}` : ''
    ].filter(Boolean);

    const waUrl = buildSecureWhatsAppUrl(FIRM_INFO.phoneRaw, lines);
    const plainSummary = lines.join('\n');

    setPreparedBrief({
      waUrl,
      plainSummary,
      cleanName,
      cleanArea,
      cleanMode,
      cleanSchedule
    });

    // Attempt direct launch when browser allows popups, while always showing interactive ticket on screen
    openSafeExternalUrl(waUrl);
  };

  const handleCopySummary = async () => {
    if (!preparedBrief) return;
    try {
      await navigator.clipboard.writeText(preparedBrief.plainSummary);
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2400);
    } catch {
      setCopiedBrief(false);
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(FIRM_INFO.phoneDisplay);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2400);
    } catch {
      setCopiedPhone(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="editorial-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="editorial-modal-dialog concierge-modal-dialog"
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="concierge-modal-title"
          >
            <button
              type="button"
              className="editorial-modal-close"
              onClick={onClose}
              aria-label="Cerrar asistente de consulta"
            >
              <X size={19} />
            </button>

            <div className="modal-lawyer-header">
              <img
                src={FIRM_INFO.portraitImage}
                alt={FIRM_INFO.principal}
                className="modal-lawyer-avatar"
              />
              <div>
                <span className="eyebrow-gold modal-eyebrow-tight">
                  ATENCIÓN DIRECTA • {FIRM_INFO.registration}
                </span>
                <p className="modal-lawyer-name font-serif-editorial">{FIRM_INFO.principal}</p>
              </div>
            </div>

            {!preparedBrief ? (
              <>
                <h3 id="concierge-modal-title" className="editorial-modal-title font-serif-editorial">
                  Coordinar Consulta Jurídica
                </h3>
                <p className="concierge-lead">
                  Seleccione la modalidad y el área para derivar su consulta con prioridad al
                  WhatsApp directo del estudio (<strong>+54 9 {FIRM_INFO.phoneDisplay}</strong>).
                </p>

                <form onSubmit={handlePrepare} className="concierge-form" noValidate>
                  <div className="hp-trap-field" aria-hidden="true">
                    <input
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.trap}
                      onChange={(e) => setForm((p) => ({ ...p, trap: e.target.value }))}
                    />
                  </div>

                  {/* Interactive Modality Selector Pills */}
                  <div className="concierge-mode-group" role="radiogroup" aria-label="Modalidad">
                    {MODALITIES.map((item) => {
                      const active = form.modalidad === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setForm((p) => ({ ...p, modalidad: item }))}
                          className={`concierge-mode-pill ${active ? 'is-active' : ''}`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>

                  <div className="concierge-grid-2">
                    <div className="form-field">
                      <label htmlFor="concierge-nombre">Nombre o empresa</label>
                      <input
                        id="concierge-nombre"
                        type="text"
                        required
                        maxLength={MAX_NAME_LEN}
                        placeholder="Ej. Martín Gómez"
                        value={form.nombre}
                        onChange={(e) => {
                          setError('');
                          setForm((p) => ({
                            ...p,
                            nombre: sanitizeUserText(e.target.value, MAX_NAME_LEN)
                          }));
                        }}
                      />
                    </div>

                    <div className="form-field">
                      <label htmlFor="concierge-horario">Franja preferida</label>
                      <select
                        id="concierge-horario"
                        value={form.horario}
                        onChange={(e) => setForm((p) => ({ ...p, horario: e.target.value }))}
                      >
                        {SCHEDULES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="form-field">
                    <label htmlFor="concierge-area">Especialidad requerida</label>
                    <select
                      id="concierge-area"
                      value={form.area}
                      onChange={(e) =>
                        setForm((p) => ({
                          ...p,
                          area: validateAllowedOption(e.target.value, ALLOWED_AREAS)
                        }))
                      }
                    >
                      {PRACTICE_AREAS.map((a) => (
                        <option key={a.id} value={a.title}>
                          {a.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field">
                    <div className="form-label-row">
                      <label htmlFor="concierge-detalle">Síntesis del caso (opcional)</label>
                      <span className="char-counter">
                        {form.detalle.length}/{MAX_DETAIL_LEN}
                      </span>
                    </div>
                    <textarea
                      id="concierge-detalle"
                      rows={3}
                      maxLength={MAX_DETAIL_LEN}
                      placeholder="Indique brevemente el motivo de su consulta..."
                      value={form.detalle}
                      onChange={(e) =>
                        setForm((p) => ({
                          ...p,
                          detalle: sanitizeUserText(e.target.value, MAX_DETAIL_LEN)
                        }))
                      }
                    />
                  </div>

                  {error && (
                    <p className="form-security-alert" role="alert">
                      {error}
                    </p>
                  )}

                  <div className="concierge-actions-row">
                    <button type="submit" className="btn-gold-primary btn-flex-1">
                      <Calendar size={16} />
                      <span>Confirmar y Abrir WhatsApp</span>
                      <ArrowUpRight size={16} />
                    </button>

                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      className="btn-outline-clean"
                      title="Copiar número directo"
                    >
                      {copiedPhone ? <Check size={15} /> : <Copy size={15} />}
                      <span>{copiedPhone ? 'Número copiado' : FIRM_INFO.phoneDisplay}</span>
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div className="concierge-ticket-view">
                <div className="ticket-status-badge">
                  <Sparkles size={15} />
                  <span>Consulta lista para envío directo</span>
                </div>

                <h3 id="concierge-modal-title" className="editorial-modal-title font-serif-editorial">
                  Solicitud Preparada
                </h3>

                <div className="ticket-summary-box">
                  <p>
                    <strong>Solicitante:</strong> {preparedBrief.cleanName}
                  </p>
                  <p>
                    <strong>Área:</strong> {preparedBrief.cleanArea}
                  </p>
                  <p>
                    <strong>Modalidad:</strong> {preparedBrief.cleanMode} ({preparedBrief.cleanSchedule})
                  </p>
                  <p>
                    <strong>Destinatario:</strong> {FIRM_INFO.principal} (+54 9 {FIRM_INFO.phoneDisplay})
                  </p>
                </div>

                <div className="ticket-buttons-stack">
                  <a
                    href={preparedBrief.waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold-primary btn-full"
                  >
                    <Phone size={15} />
                    <span>Abrir Conversación en WhatsApp</span>
                    <ArrowUpRight size={16} />
                  </a>

                  <div className="ticket-secondary-row">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="btn-outline-clean btn-flex-1"
                    >
                      {copiedBrief ? <Check size={15} /> : <Copy size={15} />}
                      <span>{copiedBrief ? 'Mensaje copiado' : 'Copiar mensaje'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPreparedBrief(null)}
                      className="btn-outline-clean"
                    >
                      <span>Editar datos</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            <p className="concierge-footer-note">
              <ShieldCheck size={14} className="inline-shield-icon" />
              <span>Confidencialidad garantizada por secreto profesional ({FIRM_INFO.registration}).</span>
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Clean Official Instagram @abogonline Channel Modal so clicking @abogonline
 * always provides immediate interactive response even in popup-restricted views.
 */
export function InstagramChannelModal({ open, onClose }) {
  const [copiedHandle, setCopiedHandle] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(FIRM_INFO.instagramHandle);
      setCopiedHandle(true);
      window.setTimeout(() => setCopiedHandle(false), 2200);
    } catch {
      setCopiedHandle(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="editorial-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="editorial-modal-dialog ig-channel-dialog"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="ig-modal-title"
          >
            <button
              type="button"
              className="editorial-modal-close"
              onClick={onClose}
              aria-label="Cerrar ventana Instagram"
            >
              <X size={19} />
            </button>

            <div className="modal-lawyer-header">
              <img
                src={FIRM_INFO.portraitImage}
                alt={FIRM_INFO.principal}
                className="modal-lawyer-avatar"
              />
              <div>
                <span className="eyebrow-gold modal-eyebrow-tight">
                  CANAL OFICIAL DE DIVULGACIÓN
                </span>
                <p className="modal-lawyer-name font-serif-editorial">{FIRM_INFO.principal}</p>
              </div>
            </div>
            <h3 id="ig-modal-title" className="editorial-modal-title font-serif-editorial">
              {FIRM_INFO.instagramHandle}
            </h3>
            <p className="editorial-modal-sub font-serif-editorial">
              <em>{FIRM_INFO.principal} • {FIRM_INFO.registration}</em>
            </p>
            <p className="editorial-modal-deepdive">{FIRM_INFO.credentials}</p>

            <div className="editorial-modal-actions">
              <a
                href={FIRM_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => openSafeExternalUrl(FIRM_INFO.instagramUrl)}
                className="btn-gold-primary"
              >
                <Instagram size={16} />
                <span>Abrir Instagram Oficial</span>
                <ArrowUpRight size={16} />
              </a>

              <button type="button" onClick={handleCopy} className="btn-outline-clean">
                {copiedHandle ? <Check size={15} /> : <Copy size={15} />}
                <span>{copiedHandle ? 'Usuario copiado' : 'Copiar @abogonline'}</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
