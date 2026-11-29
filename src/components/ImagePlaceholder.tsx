import type { ReactNode } from 'react';

interface ImagePlaceholderProps {
  /** Real image path. When empty, a placeholder block is drawn instead. */
  src?: string;
  alt: string;
  icon: ReactNode;
  label?: string;
  ratio?: '16/9' | '4/3';
}

/** Shows a real image when one is set, otherwise a neutral placeholder with an icon. */
export function ImagePlaceholder({ src, alt, icon, label, ratio = '16/9' }: ImagePlaceholderProps) {
  const style = { aspectRatio: ratio };

  if (src) {
    return (
      <div className="media" style={style}>
        <img src={src} alt={alt} loading="lazy" />
      </div>
    );
  }

  return (
    <div className="media media--placeholder" style={style} role="img" aria-label={`${alt} (placeholder)`}>
      <span className="media__icon" aria-hidden="true">{icon}</span>
      {label && <span className="media__label">{label}</span>}
    </div>
  );
}
