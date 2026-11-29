import { socials } from '../data/profile';

export function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <ul className={`socials ${className}`.trim()} aria-label="Social media">
      {socials.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`}>
            <Icon aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
