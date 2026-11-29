import { FaEye, FaEnvelope, FaLocationDot, FaUser } from 'react-icons/fa6';
import { profile } from '../data/profile';
import { Button } from './Button';
import { Reveal } from './Reveal';
import { SocialLinks } from './SocialLinks';

function Avatar() {
  if (profile.avatar) {
    return (
      <div className="avatar">
        <img src={profile.avatar} alt={`Portrait of ${profile.name}`} />
      </div>
    );
  }
  return (
    <div className="avatar avatar--placeholder" role="img" aria-label="Profile photo placeholder">
      <FaUser aria-hidden="true" />
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="hero container" aria-labelledby="hero-title">
      <Reveal className="hero__layout">
        <Avatar />
        <div className="hero__identity">
          <h1 id="hero-title">{profile.name}</h1>
          <p className="hero__role">{profile.role}</p>
          <p className="hero__location">
            <FaLocationDot aria-hidden="true" />
            <span>{profile.location}</span>
          </p>
        </div>
      </Reveal>

      <Reveal className="hero__details">
        <p className="hero__intro">{profile.intro}</p>
        <div className="hero__actions">
          <Button variant="primary" href={profile.cvUrl} openInNewTab icon={<FaEye />}>
            View Resume
          </Button>
          <Button href={`mailto:${profile.email}`} icon={<FaEnvelope />}>
            {profile.email}
          </Button>
          <SocialLinks />
        </div>
      </Reveal>
    </section>
  );
}
