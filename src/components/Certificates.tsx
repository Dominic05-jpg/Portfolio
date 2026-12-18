import { FaAward } from 'react-icons/fa6';
import { certificates } from '../data/certificates';
import { ImagePlaceholder } from './ImagePlaceholder';
import { Section } from './Section';

export function Certificates() {
  return (
    <Section id="certificates" title="Certificates" subtitle="Workshops and seminars.">
      <ul className="grid grid--certs">
        {certificates.map((cert) => (
          <li className="card cert" key={cert.title}>
            <ImagePlaceholder
              src={cert.image}
              alt={`${cert.title} certificate`}
              icon={<FaAward />}
              label="Certificate image"
              ratio="4/3"
            />
            <div className="cert__body">
              <h3>
                {cert.url ? (
                  <a className="cert__link" href={cert.url} target="_blank" rel="noopener noreferrer">
                    {cert.title}
                  </a>
                ) : (
                  cert.title
                )}
              </h3>
              <p>{cert.issuer}</p>
              {cert.description && <p>{cert.description}</p>}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
