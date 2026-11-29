import { useEffect, useState } from 'react';

/** Tracks which section is under the top of the viewport, for nav highlighting. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string>('');

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      // A thin band a little below the header: the section crossing it is "current".
      { rootMargin: '-90px 0px -65% 0px', threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));

    // Clear the highlight when the hero is on screen.
    const hero = document.getElementById('top');
    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.boundingClientRect.top >= -10) setActive('');
      },
      { rootMargin: '-90px 0px -65% 0px', threshold: 0 },
    );
    if (hero) heroObserver.observe(hero);

    return () => {
      observer.disconnect();
      heroObserver.disconnect();
    };
  }, [ids]);

  return active;
}
