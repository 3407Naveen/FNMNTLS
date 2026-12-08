'use client';

interface SectionHeaderProps {
  number: string;
  label: string;
  title?: string;
  description?: string;
  className?: string;
}

export default function SectionHeader({
  number,
  label,
  title,
  description,
  className = '',
}: SectionHeaderProps) {
  return (
    <div className={`section-header-component ${className}`}>
      <div className="section-header-meta">
        <span className="section-number-badge">{number}</span>
        <span className="section-header-divider" />
        <span className="section-label-text">{label}</span>
      </div>
      {title && <h2 className="headline-md section-title">{title}</h2>}
      {description && <p className="body-lg section-desc">{description}</p>}
    </div>
  );
}
