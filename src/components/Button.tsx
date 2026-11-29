import type { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  /** When missing, the button renders as visibly unavailable instead of a dead link. */
  href?: string;
  variant?: 'primary' | 'ghost';
  icon?: ReactNode;
  download?: boolean;
  openInNewTab?: boolean;
  /** Text for the tooltip and screen readers when the link is unavailable. */
  unavailableHint?: string;
}

export function Button({
  children,
  href,
  variant = 'ghost',
  icon,
  download = false,
  openInNewTab = false,
  unavailableHint = 'Link not available yet',
}: ButtonProps) {
  const className = `btn btn--${variant}`;
  const content = (
    <>
      {icon && <span className="btn__icon" aria-hidden="true">{icon}</span>}
      <span>{children}</span>
    </>
  );

  if (!href) {
    return (
      <span className={`${className} btn--unavailable`} aria-disabled="true" title={unavailableHint}>
        {content}
        <span className="visually-hidden"> ({unavailableHint})</span>
      </span>
    );
  }

  const isExternal = /^https?:\/\//.test(href);
  const opensInNewTab = isExternal || openInNewTab;
  return (
    <a
      className={className}
      href={href}
      download={download || undefined}
      {...(opensInNewTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {content}
    </a>
  );
}
