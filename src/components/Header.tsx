import { useEffect, useRef, useState } from 'react';
import { FaBars, FaXmark } from 'react-icons/fa6';
import { navItems, profile } from '../data/profile';
import { useActiveSection } from '../hooks/useActiveSection';

const sectionIds = navItems.map((item) => item.id);

type Page = 'home' | 'journal' | 'certificates';

const getNavHref = (id: string, page: Page) => {
  if (id === 'journal') return './journal.html';
  if (id === 'certificates') return './certificates.html';
  return page === 'home' ? `#${id}` : `./index.html#${id}`;
};

export function Header({ page }: { page: Page }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const active = useActiveSection(sectionIds);

  // Escape closes the mobile menu and returns focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header className="header">
      <div className="header__inner container">
        <a
          className="header__brand"
          href={page === 'home' ? '#top' : './index.html#top'}
          onClick={() => setOpen(false)}
        >
          {profile.firstName} Villafuerte
        </a>

        <button
          ref={buttonRef}
          type="button"
          className="header__toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <FaXmark aria-hidden="true" /> : <FaBars aria-hidden="true" />}
        </button>

        <nav id="primary-nav" className="nav" aria-label="Primary" data-open={open}>
          <ul>
            {navItems.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={getNavHref(id, page)}
                  aria-current={
                    page === id ? 'page' : page === 'home' && active === id ? 'location' : undefined
                  }
                  onClick={() => setOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
