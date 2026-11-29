import { useRef, useState, type UIEvent } from 'react';
import { FaChevronLeft, FaChevronRight, FaImage } from 'react-icons/fa6';
import { journal } from '../data/journal';
import { ImagePlaceholder } from './ImagePlaceholder';
import { Section } from './Section';

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

function JournalGallery({ title, images }: { title: string; images: string[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const handleScroll = (event: UIEvent<HTMLDivElement>) => {
    const track = event.currentTarget;
    setActiveSlide(Math.round(track.scrollLeft / track.clientWidth));
  };

  const goToSlide = (index: number) => {
    const track = trackRef.current;
    if (track) track.scrollTo({ left: index * track.clientWidth, behavior: 'smooth' });
  };

  return (
    <div className="journal__gallery">
      <div
        className="journal__gallery-track"
        ref={trackRef}
        onScroll={handleScroll}
        role="region"
        aria-label={`${title} documentation images`}
        tabIndex={0}
      >
        {images.map((image, index) => (
          <div
            className="journal__gallery-slide"
            key={`${title}-image-${index}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${images.length}`}
          >
            <ImagePlaceholder
              src={image || undefined}
              alt={`${title} documentation ${index + 1}`}
              icon={<FaImage />}
              label={`Add image ${index + 1}`}
            />
          </div>
        ))}
      </div>
      <div className="journal__gallery-controls">
        <button
          className="journal__gallery-button"
          type="button"
          onClick={() => goToSlide(activeSlide - 1)}
          disabled={activeSlide === 0}
          aria-label="Previous image"
        >
          <FaChevronLeft aria-hidden="true" />
        </button>
        <span aria-live="polite">{activeSlide + 1} / {images.length}</span>
        <button
          className="journal__gallery-button"
          type="button"
          onClick={() => goToSlide(activeSlide + 1)}
          disabled={activeSlide === images.length - 1}
          aria-label="Next image"
        >
          <FaChevronRight aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function Journal() {
  return (
    <Section id="journal" title="Journal" subtitle="Reflections from field trips, industry visits and public service.">
      <ul className="journal">
        {journal.map((entry) => (
          <li className="journal__item" key={entry.title}>
            <div className="journal__meta">
              <span className="journal__category">{entry.category}</span>
              {entry.date ? (
                <time dateTime={entry.date}>{formatDate(entry.date)}</time>
              ) : (
                <span className="journal__soon">Coming soon</span>
              )}
            </div>
            <h3>
              {entry.url ? <a href={entry.url}>{entry.title}</a> : entry.title}
            </h3>
            <p>{entry.excerpt}</p>
            {entry.images && entry.images.length > 0 && (
              <JournalGallery title={entry.title} images={entry.images} />
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
