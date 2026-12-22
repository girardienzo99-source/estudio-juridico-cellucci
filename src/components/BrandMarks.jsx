import React from 'react';

/**
 * Exact vector recreation of the @abogonline monogram identity:
 * [ C ] | CELLUCCI / Y ASOCIADOS / — / ESTUDIO JURÍDICO
 */
export function CellucciMonogramLogo({ variant = 'horizontal', className = '' }) {
  if (variant === 'seal') {
    return (
      <div
        className={`brand-seal ${className}`}
        aria-label="Sello Cellucci y Asociados Estudio Jurídico"
      >
        <div className="brand-seal-inner">
          <div className="monogram-box">
            <span>C</span>
          </div>
          <div className="monogram-text-col">
            <span className="monogram-title">CELLUCCI</span>
            <span className="monogram-sub">Y ASOCIADOS</span>
            <span className="monogram-rule" />
            <span className="monogram-caption">ESTUDIO JURÍDICO</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`brand-logo-horizontal ${className}`}
      aria-label="Cellucci y Asociados Estudio Jurídico"
    >
      <div className="monogram-box">
        <span>C</span>
      </div>
      <div className="monogram-text-col">
        <span className="monogram-title">CELLUCCI</span>
        <span className="monogram-sub">Y ASOCIADOS</span>
        <span className="monogram-rule" />
        <span className="monogram-caption">ESTUDIO JURÍDICO</span>
      </div>
    </div>
  );
}
