import { useRef, type MouseEvent, type ReactNode } from 'react';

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
  const dialogRef = useRef<HTMLDialogElement>(null);

  if (src) {
    return (
      <>
        <button
          className="media media--interactive"
          type="button"
          style={style}
          aria-label={`View ${alt} full size`}
          onClick={() => dialogRef.current?.showModal()}
        >
          <img src={src} alt={alt} loading="lazy" decoding="async" />
        </button>
        <dialog
          className="image-lightbox"
          ref={dialogRef}
          aria-label={`Full-size image: ${alt}`}
          onClick={(event: MouseEvent<HTMLDialogElement>) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
        >
          <button
            className="image-lightbox__close"
            type="button"
            aria-label="Close image preview"
            onClick={() => dialogRef.current?.close()}
          >
            <span aria-hidden="true">&times;</span>
          </button>
          <img src={src} alt={alt} />
        </dialog>
      </>
    );
  }

  return (
    <div className="media media--placeholder" style={style} role="img" aria-label={`${alt} (placeholder)`}>
      <span className="media__icon" aria-hidden="true">{icon}</span>
      {label && <span className="media__label">{label}</span>}
    </div>
  );
}
